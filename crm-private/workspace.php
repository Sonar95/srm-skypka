<?php
declare(strict_types=1);

// The editor sends one logical save covering the order, its goods and cash entries.
const ROOT_COLLECTIONS = [
    'branches' => 'crm_branches', 'employees' => 'crm_employees', 'clients' => 'crm_clients',
    'orders' => 'crm_orders', 'deletedOrders' => 'crm_orders', 'tx' => 'crm_cash_transactions',
];
const FILTER_COLLECTIONS = [
    'categories' => 'crm_product_categories', 'savedOrderFilters' => 'crm_order_filters',
    'tags' => 'crm_filter_options', 'storage' => 'crm_filter_options', 'sources' => 'crm_filter_options',
];
const ROW_TABLES = [
    'crm_branches', 'crm_employees', 'crm_clients', 'crm_orders',
    'crm_cash_transactions', 'crm_items', 'crm_payments',
    'crm_product_categories', 'crm_filter_options', 'crm_order_filters', 'crm_order_filter_params',
];

function jsonText(mixed $value): string {
    return json_encode($value, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_PRESERVE_ZERO_FRACTION);
}

function recordId(mixed $row): string {
    if (!$row instanceof stdClass || !is_string($row->id ?? null)
        || !preg_match('/^[A-Za-z0-9_.:-]{1,128}$/D', $row->id)) {
        throw new InvalidArgumentException('Некорректный идентификатор записи.');
    }
    return $row->id;
}

function splitState(stdClass $state): array {
    if (($state->version ?? null) !== 1) {
        throw new InvalidArgumentException('Неизвестная версия данных.');
    }
    $settings = clone $state;
    $tables = array_fill_keys(ROW_TABLES, []);
    foreach (ROOT_COLLECTIONS as $key => $table) {
        if (!is_array($state->$key ?? null)) {
            throw new InvalidArgumentException('Отсутствует список ' . $key);
        }
        unset($settings->$key);
        foreach ($state->$key as $position => $row) {
            $id = recordId($row);
            if (isset($tables[$table][$id])) {
                throw new InvalidArgumentException('Повторяющийся идентификатор записи.');
            }
            $parent = clone $row;
            $childField = $table === 'crm_orders' ? 'items' : ($key === 'tx' ? 'parts' : null);
            if ($childField && property_exists($parent, $childField)) {
                if (!is_array($parent->$childField)) {
                    throw new InvalidArgumentException('Некорректные строки операции.');
                }
                foreach ($parent->$childField as $n => $child) {
                    if (!$child instanceof stdClass) {
                        throw new InvalidArgumentException('Некорректная строка операции.');
                    }
                    $childTable = $childField === 'items' ? 'crm_items' : 'crm_payments';
                    $childId = $childField === 'items' ? recordId($child) : (string)$n;
                    $childKey = $id . '/' . $childId;
                    if (isset($tables[$childTable][$childKey])) {
                        throw new InvalidArgumentException('Один товар указан дважды.');
                    }
                    $tables[$childTable][$childKey] = [$id, $n, $child];
                }
                // Preserve missing versus empty lists on older records.
                $parent->$childField = [];
            }
            $tables[$table][$id] = [$key, $position, $parent];
        }
    }
    foreach (FILTER_COLLECTIONS as $list => $table) {
        if (!property_exists($state, $list)) { continue; }
        if (!is_array($state->$list)) {
            // A legacy null collection is initialized by the screen when first opened.
            if ($state->$list === null) { continue; }
            throw new InvalidArgumentException('Некорректный список ' . $list);
        }
        // Empty markers preserve the distinction between an absent directory and an empty one.
        $settings->$list = [];
        foreach ($state->$list as $position => $entry) {
            // The CRM orders these lists by position. Older options may have no application ID.
            $id = $list . '/' . $position;
            if ($list === 'savedOrderFilters' && ($entry->filter ?? null) instanceof stdClass) {
                $entry = clone $entry;
                foreach (get_object_vars($entry->filter) as $name => $value) {
                    $name = (string)$name;
                    $parameter = (object)['name' => $name, 'value' => $value];
                    $tables['crm_order_filter_params'][$id . '/' . hash('sha256', $name)] = [$id, 0, $parameter];
                }
                $entry->filter = new stdClass();
            }
            $tables[$table][$id] = [$list, $position, $entry];
        }
    }
    return [$settings, $tables];
}

function mysqlConnection(array $config): PDO {
    $name = $config['database'];
    $host = $config['host'];
    $port = (string)$config['port'];
    $user = $config['user'];
    if (!$name || !$user || !preg_match('/^[a-zA-Z0-9_]+$/D', $name)
        || !preg_match('/^[a-zA-Z0-9.:-]+$/D', $host)
        || !ctype_digit($port) || (int)$port < 1 || (int)$port > 65535) {
        throw new RuntimeException('Проверьте параметры MySQL.');
    }
    $socket = $config['socket'];
    if ($socket && (!str_starts_with($socket, '/') || str_contains($socket, ';'))) {
        throw new RuntimeException('Проверьте путь сокета MySQL.');
    }
    $endpoint = $socket ? "unix_socket=$socket" : "host=$host;port=$port";
    return new PDO("mysql:$endpoint;dbname=$name;charset=utf8mb4", $user,
        $config['password'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_EMULATE_PREPARES => false, PDO::ATTR_TIMEOUT => $config['timeout_seconds']]);
}

function readWorkspace(PDO $db, string $workspace): array {
    // Lock the parent even with READ COMMITTED to read one coherent revision.
    $db->beginTransaction();
    try {
        $q = $db->prepare('SELECT revision, settings, last_request, last_hash FROM crm_workspaces WHERE id=? FOR SHARE');
        $q->execute([$workspace]);
        $meta = $q->fetch(PDO::FETCH_ASSOC);
        if (!$meta || !$meta['settings']) {
            $db->commit();
            return ['revision' => 0, 'state' => null];
        }
        $state = json_decode($meta['settings'], false, 512, JSON_THROW_ON_ERROR);
        foreach (ROOT_COLLECTIONS as $key => $_) { $state->$key = []; }
        $parents = [];
        foreach (ROW_TABLES as $table) {
            $q = $db->prepare("SELECT record_id, parent_key, payload FROM $table WHERE workspace_id=? ORDER BY parent_key, sort_index");
            $q->execute([$workspace]);
            foreach ($q as $row) {
                $object = json_decode($row['payload'], false, 512, JSON_THROW_ON_ERROR);
                $key = $row['parent_key'];
                if ($table === 'crm_items') {
                    $parents['crm_orders'][$key]->items[] = $object;
                } elseif ($table === 'crm_payments') {
                    $parents['crm_cash_transactions'][$key]->parts[] = $object;
                } elseif ($table === 'crm_order_filter_params') {
                    $parents['crm_order_filters'][$key]->filter->{$object->name} = $object->value;
                } else {
                    $state->{ $key }[] = $object;
                    $parents[$table][$row['record_id']] = $object;
                }
            }
        }
        $db->commit();
        return ['revision' => (int)$meta['revision'], 'state' => $state, 'lastRequest' => $meta['last_request'], 'lastHash' => $meta['last_hash']];
    } catch (Throwable $error) {
        if ($db->inTransaction()) { $db->rollBack(); }
        throw $error;
    }
}

final class RevisionConflict extends RuntimeException {}

function nextRevision(int $current, ?string $lastId, ?string $lastHash, stdClass $request, string $hash): int {
    if ($lastId === $request->requestId && $lastHash === $hash && $current === $request->revision + 1) {
        return $current; // Retry after a lost response.
    }
    if ($current !== $request->revision || $request->requestId === $lastId) {
        throw new RevisionConflict();
    }
    return $current + 1;
}

function saveWorkspace(PDO $db, string $workspace, stdClass $request, string $hash, array $split): int {
    [$settings, $tables] = $split;
    $db->beginTransaction();
    try {
        $db->prepare('INSERT INTO crm_workspaces(id) VALUES (?) ON DUPLICATE KEY UPDATE id=id')->execute([$workspace]);
        $q = $db->prepare('SELECT revision, last_request, last_hash FROM crm_workspaces WHERE id=? FOR UPDATE');
        $q->execute([$workspace]);
        $meta = $q->fetch(PDO::FETCH_ASSOC);
        $revision = nextRevision((int)$meta['revision'], $meta['last_request'], $meta['last_hash'], $request, $hash);
        if ($revision !== (int)$meta['revision']) {
            foreach ($tables as $table => $rows) {
                $old = $db->prepare("SELECT record_id, fingerprint FROM $table WHERE workspace_id=?");
                $old->execute([$workspace]);
                $remaining = $old->fetchAll(PDO::FETCH_KEY_PAIR);
                $insert = $db->prepare("INSERT INTO $table (workspace_id,record_id,parent_key,sort_index,payload,fingerprint) VALUES (?,?,?,?,?,?)");
                $update = $db->prepare("UPDATE $table SET parent_key=?,sort_index=?,payload=?,fingerprint=? WHERE workspace_id=? AND record_id=?");
                foreach ($rows as $id => [$parent, $position, $object]) {
                    $payload = jsonText($object);
                    $fingerprint = hash('sha256', $parent . '/' . $position . '/' . $payload);
                    if (!isset($remaining[$id])) {
                        $insert->execute([$workspace, $id, $parent, $position, $payload, $fingerprint]);
                    } elseif ($remaining[$id] !== $fingerprint) {
                        $update->execute([$parent, $position, $payload, $fingerprint, $workspace, $id]);
                    }
                    unset($remaining[$id]);
                }
                $delete = $db->prepare("DELETE FROM $table WHERE workspace_id=? AND record_id=?");
                foreach (array_keys($remaining) as $id) { $delete->execute([$workspace, $id]); }
            }
            $db->prepare('UPDATE crm_workspaces SET revision=?,settings=?,last_request=?,last_hash=? WHERE id=?')
               ->execute([$revision, jsonText($settings), $request->requestId, $hash, $workspace]);
        }
        $db->commit();
        return $revision;
    } catch (Throwable $error) {
        if ($db->inTransaction()) { $db->rollBack(); }
        throw $error;
    }
}

function crmActiveOrderSequence(?stdClass $state): int {
    if (empty($state->orders)) { return 0; }
    $number = max(0, (int) ($state->orderNumberSequence ?? 0));
    foreach ($state->orders as $row) { $number = max($number, (int) ($row->no ?? 0)); }
    return $number;
}

function crmAssignOrderNumbers(?stdClass $before, stdClass $after): void {
    if (!is_array($after->orders ?? null)) { throw new InvalidArgumentException('Отсутствует список заказов.'); }
    $old = array_column($before->orders ?? [],null,'id');
    $next = crmActiveOrderSequence($before);
    $used = [];
    $toNumber = [];
    foreach ($after->orders as $row) {
        $id = recordId($row);
        $saved = (int) ($old[$id]->no ?? 0);
        if ($saved > 0 && !isset($used[$saved])) {
            $row->no = $saved;
            $used[$saved] = true;
        } else { $toNumber[] = $row; }
    }
    // New orders are normally newest first in the request; number each in arrival order.
    foreach (array_reverse($toNumber) as $row) { $row->no = ++$next; }
    $after->orderNumberSequence = $after->orders ? $next : 0;
    $after->orderNumberingVersion = 1;
}

function crmRecentReceipt(?stdClass $state, string $employeeId, string $requestId): ?stdClass {
    foreach ($state->_workspaceReceipts ?? [] as $receipt) {
        if ($receipt->id === $requestId && $receipt->employee === $employeeId) { return $receipt; }
    }
    return null;
}

function crmRememberReceipt(?stdClass $before, stdClass $after, stdClass $request, string $employeeId, string $hash): void {
    $receipt = (object) ['id'=>$request->requestId, 'employee'=>$employeeId, 'hash'=>$hash,'revision'=>$request->revision+1];
    $after->_workspaceReceipts = array_slice([...($before->_workspaceReceipts ?? []), $receipt],-128);
}

function crmPaymentPools(stdClass $state): array {
    $known = []; $active = [];
    foreach ($state->accounts ?? [] as $account) {
        $known[$account->id] = $account;
        if (empty($account->archived)) { $active[$account->branch][] = $account->id; }
    }
    return [$known,$active];
}

function crmPaymentPool(stdClass $row, stdClass $part, array $accounts, array $active): ?string {
    $method = $part->method ?? '';
    if (!in_array($method,['cash','card','bank'],true) || !is_string($row->branch ?? null)) { return null; }
    if ($method !== 'bank') { return $row->branch . ':' . $method; }
    $branchAccounts = $active[$row->branch] ?? [];
    $id = ($part->account ?? '') ?: (count($branchAccounts) === 1 ? $branchAccounts[0] : '');
    if ($id === '') { return null; }
    $account = $accounts[$id] ?? null;
    if (!$account || $account->branch !== $row->branch || !empty($account->archived)) { return null; }
    return $row->branch . ':bank:' . $id;
}

function crmCheckNewOutflows(?stdClass $before, stdClass $after): void {
    $existing = array_fill_keys(array_column($before->tx ?? [],'id'),true);
    [$accounts,$active] = crmPaymentPools($after);
    $balances = []; $new = [];
    foreach ($after->tx ?? [] as $row) {
        if (!empty($row->cancelled)) { continue; }
        if (!isset($existing[$row->id])) { $new[] = $row; continue; }
        foreach ($row->parts ?? [] as $part) {
            $pool = crmPaymentPool($row,$part,$accounts,$active);
            if ($pool !== null) { $balances[$pool] = ($balances[$pool] ?? 0) + (float) $part->amount; }
        }
    }
    $outflows = ['withdraw','cost','purchase','loan','consignAdvance','ownerPay','refund','salary','transfer'];
    foreach (array_reverse($new) as $row) {
        $parts = [];
        $strict = in_array($row->kind ?? '',$outflows,true);
        foreach ($row->parts ?? [] as $part) {
            $pool = crmPaymentPool($row,$part,$accounts,$active);
            $amount = (float) $part->amount;
            if ($pool === null) {
                if ($strict && $amount < 0) { throw new OutflowConflict('Счёт для выплаты изменился. Проверьте способ расчёта.'); }
                continue;
            }
            $parts[$pool] = ($parts[$pool] ?? 0) + $amount;
        }
        foreach ($parts as $pool=>$amount) {
            $balance = $balances[$pool] ?? 0;
            if ($strict && $amount < 0 && round($balance+$amount,2) < 0) {
                throw new OutflowConflict('Остаток в кассе изменился. Проверьте сумму выплаты.');
            }
            $balances[$pool] = $balance + $amount;
        }
    }
}

final class OutflowConflict extends RuntimeException {}
