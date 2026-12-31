<?php
declare(strict_types=1);
require_once __DIR__ . '/employees-auth.php';
require_once __DIR__ . '/save-journal.php';
require_once __DIR__ . '/openai.php';

function crmStaffChatModel(stdClass $state, stdClass $model): bool {
    return ($state->aiSettings->enabled ?? true) === true
        && ($model->enabled ?? false) === true && crmUsesOpenAi($model);
}

function crmCanonical(mixed $value): mixed {
    if ($value instanceof stdClass) {
        $props = get_object_vars($value);
        ksort($props, SORT_STRING);
        return (object) array_map('crmCanonical', $props);
    }
    return is_array($value) ? array_map('crmCanonical', $value) : $value;
}

function crmSame(mixed $left, mixed $right): bool {
    return json_encode(crmCanonical($left), JSON_THROW_ON_ERROR) === json_encode(crmCanonical($right), JSON_THROW_ON_ERROR);
}

function crmList(stdClass $state, string $key): array {
    $rows = $state->$key ?? [];
    if (!is_array($rows) || !array_is_list($rows)) { throw new InvalidArgumentException('Некорректный список ' . $key); }
    return $rows;
}

function crmIndex(array $rows): array {
    $index = [];
    foreach ($rows as $row) {
        $id = recordId($row);
        if (isset($index[$id])) { throw new InvalidArgumentException('Повторяющийся идентификатор.'); }
        $index[$id] = $row;
    }
    return $index;
}

function crmChanges(stdClass $before, stdClass $after, array $except = []): array {
    $fields = array_diff(array_unique([...array_keys(get_object_vars($before)), ...array_keys(get_object_vars($after))]), $except);
    return array_values(array_filter($fields, static fn ($field) => !crmSame($before->$field ?? null, $after->$field ?? null)));
}

function crmScopedFileReferences(stdClass $view): array {
    $files = taskFileReferences($view) + aiFileReferences($view);
    foreach ($view->clients ?? [] as $client) { addCardFileReferences($files, $client, true); }
    foreach ([...($view->orders ?? []), ...($view->deletedOrders ?? [])] as $order) {
        foreach ($order->items ?? [] as $item) { addCardFileReferences($files, $item, false); }
    }
    return $files;
}

final class StaffWorkspace {
    private const DIRECTORY_FIELDS = ['version','tags','rules','fields','sources','tariffs','categories','orderNumberingVersion'];
    private const OPERATION_RIGHTS = [
        'sell'=>'sell', 'purchase'=>'payout', 'loan'=>'payout', 'consignAdvance'=>'payout', 'ownerPay'=>'payout',
        'returnOwner'=>'collect', 'consignAdvanceReturn'=>'collect', 'consignRecovery'=>'collect', 'charges'=>'collect', 'income'=>'cashIncome',
        'cost'=>'cashExpense', 'refund'=>'return', 'writeoff'=>'writeoff', 'transfer'=>'transfer',
        'fund'=>'cash', 'withdraw'=>'cash', 'reversal'=>'reverse',
    ];
    private const ORDER_FIELDS = ['tags','color','custom','comments','operationHistory','employee','items','creationPayment','status','docs','start','end','tariff','consignTermDays'];
    private const ITEM_FIELDS = ['id','name','category','description','serial','specs','comment','photos','storage','custom','employee','price','unitPrice','commission','commissionType','ownerPercent','employeePercent'];
    private const ITEM_QUANTITY_FIELDS = ['quantity','availableQuantity','batchMode','batchPriceMode','pledgeCostMode','pledgeBatchTotal','cost','unitCost','consignTermDays','consignReceivedAt','advanceTotal','advancePending','advance','purchasePending','repaid','state'];
    private const BUY_STOCK_FIELDS = ['quantity','batchMode','availableQuantity'];
    public ?string $auditOrder = null;
    private array $branches;
    private array $people;
    private array $accounts;
    private array $orders;
    private array $ledger;
    private array $linkedChanges = [];
    private array $accessibleActiveOrders = [];
    private array $viewOrders;
    private stdClass $view;

    public function __construct(private stdClass $source, private stdClass $actor) {
        $this->branches = array_filter(crmIndex($source->branches), fn ($branch) => activeCrmRecord($branch) && $this->assignedTo($actor, $branch->id));
        $this->people = crmIndex($source->employees);
        $this->accounts = crmIndex($source->accounts ?? []);
        $this->orders = crmIndex([...$source->orders,...$source->deletedOrders]);
        $this->ledger = crmIndex($source->tx);
        foreach ($source->orders as $order) { if ($this->visibleOrder($order)) { $this->accessibleActiveOrders[$order->id] = $order; } }
        $this->view = $this->buildView();
        $this->viewOrders = crmIndex($this->view->orders);
    }

    public function view(): stdClass { return $this->view; }
    private function assignedTo(stdClass $employee, string $branch): bool {
        return ($employee->allBranches ?? false) === true || in_array($branch, $employee->branches ?? [], true);
    }
    private function allow(string $permission): void {
        if ($permission === 'cash' || crmEmployeePermission($this->actor, $permission)) { return; }
        $name = ['sell'=>'продажу','payout'=>'выплату','collect'=>'приём оплаты','reverse'=>'сторнирование',
            'itemDelete'=>'удаление товара','orderDelete'=>'удаление заказа','transfer'=>'перемещение','return'=>'возврат',
            'reopen'=>'возврат заказа в работу','writeoff'=>'списание','templates'=>'документы',
            'templateEdit'=>'изменение шаблонов','templateDelete'=>'удаление шаблонов','taskDelete'=>'удаление задачи',
            'cashIncome'=>'регистрацию дохода','cashExpense'=>'регистрацию расхода'][$permission] ?? 'эту операцию';
        throw new AccessDenied('У сотрудника нет права на '.$name.'.');
    }
    private function verify(bool $condition, string $message = 'Запись недоступна с назначенными правами.'): void {
        if (!$condition) { throw new AccessDenied($message); }
    }
    private function branchAllowed(mixed $branch): bool { return is_string($branch) && isset($this->branches[$branch]); }
    private function visibleOrder(stdClass $order): bool {
        // A transfer can leave a zero-stock item at the previous branch for history.
        if (!$this->branchAllowed($order->branch ?? null)) { return false; }
        foreach ($order->items ?? [] as $item) {
            if (!$this->branchAllowed($item->branch ?? $order->branch)) { return false; }
        }
        return true;
    }
    private function assignedEmployee(mixed $id, string $branch, bool $optional = false, string $field = 'Сотрудник'): void {
        if ($optional && ($id === '' || $id === null)) { return; }
        $employee = is_string($id) ? ($this->people[$id] ?? null) : null;
        $this->verify(activeCrmRecord($employee) && ($this->assignedTo($employee, $branch) || crmIsAdmin($employee)), $field.' недоступен в этом филиале.');
    }

    private function buildView(): stdClass {
        $source = $this->source;
        $view = new stdClass();
        foreach (self::DIRECTORY_FIELDS as $key) { if (property_exists($source, $key)) { $view->$key = $source->$key; } }
        $view->branches = array_values($this->branches);
        $view->employees = [];
        foreach ($source->employees as $row) {
            $own = $row->id === $this->actor->id;
            if (!$own && !crmIsAdmin($row) && !array_filter($this->branches, fn ($branch) => $this->assignedTo($row, $branch->id))) { continue; }
            $visible = array_intersect_key(get_object_vars($row), array_fill_keys(['id','name','role','archived','disabled','active','allBranches','branches','startDate'], true));
            if (!$own) {
                $visible['branches'] = array_values(array_intersect($visible['branches'] ?? [], array_keys($this->branches)));
            } else {
                foreach (['login','salary','progressiveScale','salaryConditions','salaryConditionsCleared','salaryHistory','salaryUpdated','permissions','permissionsVersion'] as $name) {
                    if (isset($row->$name)) { $visible[$name] = $row->$name; }
                }
            }
            $view->employees[] = (object) $visible;
        }
        $canReadDocs = crmEmployeePermission($this->actor, 'templates');
        $view->orders = array_map(static function (stdClass $row) use ($canReadDocs): stdClass {
            if ($canReadDocs) { return $row; }
            $row = clone $row;
            $row->docs = [];
            return $row;
        }, array_values($this->accessibleActiveOrders));
        $view->deletedOrders = [];
        $clientIds = array_fill_keys(array_column($view->orders, 'client'), true);
        $view->clients = array_values(array_filter($source->clients, static fn ($row) => isset($clientIds[$row->id])));
        $view->tx = array_values(array_filter($source->tx, fn ($row) => $this->branchAllowed($row->branch ?? null)));
        foreach (['accounts','storage','taskBoards','shifts'] as $key) {
            $view->$key = array_values(array_filter($source->$key ?? [], fn ($row) => $this->branchAllowed($row->branch ?? null)));
        }
        $view->transfers = array_values(array_filter($source->transfers ?? [], fn ($row) => crmEmployeePermission($this->actor, 'transfer') && $this->branchAllowed($row->from ?? null) && $this->branchAllowed($row->to ?? null)));
        $view->schedules = array_values(array_filter($source->schedules ?? [], fn ($row) => isset($row->employee) && in_array($row->employee, array_column($view->employees,'id'), true) && (!isset($row->branch) || $this->branchAllowed($row->branch))));
        $view->scheduleExceptions = array_values(array_filter($source->scheduleExceptions ?? [], fn ($row) => $row->employee === $this->actor->id && $this->branchAllowed($row->branch ?? null)));
        $view->salaryRuns = array_values(array_filter($source->salaryRuns ?? [], fn ($row) => $row->employee === $this->actor->id && $this->branchAllowed($row->branch ?? null)));
        $view->journal = crmEmployeePermission($this->actor, 'journal')
            ? array_values(array_filter($source->journal ?? [], fn ($row) => $this->branchAllowed($row->branch ?? null))) : [];
        $view->templates = $canReadDocs ? ($source->templates ?? []) : [];
        $preferences = ($source->employeePreferences ?? new stdClass())->{$this->actor->id} ?? new stdClass();
        $view->aiSettings = (object) [
            'enabled'=>($source->aiSettings->enabled ?? true) === true,
            'hidden'=>($preferences->assistantHidden ?? false) === true,
        ];
        // Explicit public fields only. Provider identifies the server transport.
        $view->aiModels = [];
        foreach ($source->aiModels ?? [] as $model) {
            if (!$model instanceof stdClass || !crmStaffChatModel($source, $model)) { continue; }
            $view->aiModels[] = (object) [
                'id'=>$model->id, 'displayName'=>$model->displayName ?? $model->modelId,
                'provider'=>'OpenAI', 'enabled'=>true, 'order'=>(int) ($model->order ?? 0),
                'isDefault'=>($model->isDefault ?? false) === true,
            ];
        }
        $chat = $source->_staffAiChats->{$this->actor->id} ?? null;
        $view->aiMessages = $chat->messages ?? [];
        $view->aiSelectedModels = new stdClass();
        if (isset($chat->selected) && in_array($chat->selected, array_column($view->aiModels,'id'), true)) {
            $view->aiSelectedModels->{$this->actor->id} = $chat->selected;
        }
        $view->aiEvents = $source->aiEvents ?? [];
        $view->savedOrderFilters = $preferences->savedOrderFilters ?? [];
        $view->orderNumberSequence = crmActiveOrderSequence($source);
        return $view;
    }

    // Keep entries outside the session's view in place. Visible rows may be edited only by the caller's validators.
    private function mergeRows(array $original, array $visible, array $requested): array {
        $visibleById = crmIndex($visible);
        $requestedById = crmIndex($requested);
        $result = [];
        foreach ($original as $row) {
            if (!isset($visibleById[$row->id])) {
                $this->verify(!isset($requestedById[$row->id]));
                $result[] = $row;
            } elseif (isset($requestedById[$row->id])) {
                $result[] = $requestedById[$row->id];
                unset($requestedById[$row->id]);
            }
        }
        return [...array_values($requestedById), ...$result];
    }

    public function merge(stdClass $input, array $pendingFiles): stdClass {
        $this->verify(($input->version ?? null) === 1);
        $result = clone $this->source;
        // Use the canonical server record as the starting point. Configuration and other employees never come from staff submissions.
        foreach (['employees','branches','accounts','schedules','scheduleExceptions','salaryRuns','shifts','fields','tags','sources','categories','tariffs','storage'] as $key) {
            if (property_exists($input,$key)) { $this->verify(crmSame($input->$key, $this->view->$key ?? []), 'Сотруднику недоступно изменение справочников и настроек.'); }
        }
        $requestedOrders = crmIndex(crmList($input, 'orders'));
        $this->verifyTransfers($input, $requestedOrders);
        $result->tx = $this->mergeLedger($input, $requestedOrders);
        $this->auditOrder = null;
        $result->orders = $this->mergeOrders($input, $requestedOrders, $result);
        $this->auditOrder = null;
        $result->clients = $this->mergeClients($input, $requestedOrders);
        $result->transfers = $this->mergeRows($this->source->transfers ?? [], $this->view->transfers, crmList($input,'transfers'));
        $result->taskBoards = $this->mergeTaskBoards($input);
        $result->templates = $this->mergeTemplates($input);
        $result->journal = $this->mergeJournal($input, $requestedOrders);
        $preferences = clone ($this->source->employeePreferences ?? new stdClass());
        $filters = crmList($input,'savedOrderFilters');
        $this->verify(count($filters) <= 5);
        $employeePreferences = clone ($preferences->{$this->actor->id} ?? new stdClass());
        $employeePreferences->savedOrderFilters = $filters;
        $hidden = $input->aiSettings->hidden ?? null;
        if (is_bool($hidden)) { $employeePreferences->assistantHidden = $hidden; }
        if ($filters || ($employeePreferences->assistantHidden ?? false) || isset($preferences->{$this->actor->id})) {
            $preferences->{$this->actor->id} = $employeePreferences;
        }
        if (get_object_vars($preferences)) { $result->employeePreferences = $preferences; }
        $this->mergeChat($input, $result);
        $knownFiles = crmScopedFileReferences($this->view);
        $allFiles = crmScopedFileReferences($this->source);
        foreach (crmScopedFileReferences($input) as $id => $file) {
            $old = $knownFiles[$id] ?? null;
            $this->verify($old ? crmSame($old, $file) : !isset($allFiles[$id]) && isset($pendingFiles[$id]), 'Вложение недоступно в этом филиале.');
        }
        return $result;
    }

    private function mergeChat(stdClass $input, stdClass $result): void {
        $owner = $this->actor->id;
        $chat = clone ($this->source->_staffAiChats->$owner ?? new stdClass());
        $selected = $input->aiSelectedModels->$owner ?? null;
        if (is_string($selected) && in_array($selected, array_column($this->view->aiModels,'id'), true)) {
            $chat->selected = $selected;
        }
        if (isset($input->aiMessages) && !crmSame($input->aiMessages, $this->view->aiMessages)) {
            $rows = array_slice(crmList($input, 'aiMessages'), -100);
            crmIndex($rows);
            $chat->messages = [];
            foreach ($rows as $row) {
                $this->verify(in_array($row->role ?? null, ['user','bot'], true)
                    && is_string($row->text ?? null) && is_string($row->time ?? null) && empty($row->files));
                $message = (object) ['id'=>$row->id, 'role'=>$row->role, 'text'=>$row->text, 'time'=>$row->time];
                if ($row->role === 'bot' && in_array($row->attachment->type ?? null, ['txt','docx'], true)) {
                    $message->attachment = (object) ['type'=>$row->attachment->type];
                }
                $chat->messages[] = $message;
            }
        }
        if (!get_object_vars($chat)) { return; }
        $result->_staffAiChats = clone ($this->source->_staffAiChats ?? new stdClass());
        $result->_staffAiChats->$owner = $chat;
    }

    private function verifyTransfers(stdClass $input, array $orders): void {
        $old = crmIndex($this->view->transfers);
        $after = crmIndex(crmList($input,'transfers'));
        foreach ($old as $id => $entry) {
            $next = $after[$id] ?? null;
            $this->verify($next !== null);
            if (crmSame($entry,$next)) { continue; }
            $this->allow('transfer');
            $this->verify(($entry->status ?? '') === 'pending' && in_array($next->status ?? '', ['received','cancelled'], true)
                && !crmChanges($entry,$next,['status','received','destinationOrder','targetOrder','targetClient','targetItems','itemsApplied','itemNames','cancelled','cancelReason']));
            if ($entry->kind === 'items' && $next->status === 'received') {
                $source = $this->accessibleActiveOrders[$next->order ?? ''] ?? null;
                $target = $orders[$next->targetOrder ?? ''] ?? null;
                $this->verify($source !== null && $source->branch === $next->from && $target !== null && $target->branch === $next->to);
                $this->linkedChanges[$source->id]['transfer'] = $next;
            }
        }
        foreach ($after as $id => $entry) {
            if (isset($old[$id])) { continue; }
            $this->allow('transfer');
            $this->verify($this->branchAllowed($entry->from ?? null) && $this->branchAllowed($entry->to ?? null));
            if (($entry->kind ?? '') === 'items') {
                $source = $this->accessibleActiveOrders[$entry->order ?? ''] ?? null;
                $this->verify($source !== null && $source->branch === $entry->from);
                $target = $orders[$entry->targetOrder ?? ''] ?? null;
                $this->verify($target !== null && $this->visibleOrder($target) && $target->branch === $entry->to && ($target->sourceTransfer ?? '') === $entry->id);
                $this->linkedChanges[$source->id]['transfer'] = $entry;
            } else {
                $this->verify(($entry->kind ?? '') === 'money' && is_numeric($entry->amount ?? null) && $entry->amount > 0);
            }
        }
    }

    private function mergeLedger(stdClass $input, array $orders): array {
        $visible = crmIndex($this->view->tx);
        $after = crmIndex(crmList($input,'tx'));
        foreach ($visible as $id => $old) {
            $row = $after[$id] ?? null;
            $this->verify($row !== null, 'Удаление операций кассы доступно только администратору.');
            if (crmSame($old,$row)) { continue; }
            $this->allow('reverse');
            $reverse = $after[$row->reversedBy ?? ''] ?? null;
            $this->auditOrder = $old->order ?? null;
            $this->verify(!isset($old->reversedBy) && $reverse !== null && !isset($this->ledger[$reverse->id])
                && ($reverse->reversalOf ?? '') === $id && ($row->reversedByEmployee ?? '') === $this->actor->id
                && !crmChanges($old,$row,['reversedBy','reversedAt','reversedByEmployee']), 'Проведённую кассовую операцию нельзя редактировать напрямую.');
        }
        foreach ($after as $id => $row) {
            if (isset($visible[$id])) { continue; }
            $this->auditOrder = $row->order ?? null;
            $this->verify(!isset($this->ledger[$id]) && $this->branchAllowed($row->branch ?? null));
            $kind = $row->kind ?? '';
            $permission = self::OPERATION_RIGHTS[$kind] ?? '';
            if ($kind === 'reversal' && ($row->label ?? '') === 'Возврат выплаты за удалённый товар') { $permission = 'itemDelete'; }
            $this->verify($permission !== '', 'Недоступный вид операции кассы.');
            $this->allow($permission);
            $this->verify(empty($row->cancelled) && empty($row->reversedBy) && ($kind === 'reversal' || empty($row->reversalOf)));
            $this->assignedEmployee($row->employee ?? null, $row->branch, $kind === 'refund');
            $row->actorEmployee = $this->actor->id;
            $row->actor = $this->actor->name;
            $orderId = $row->order ?? '';
            if ($orderId !== '') {
                $order = $orders[$orderId] ?? null;
                $this->verify($order !== null && $this->visibleOrder($order) && $order->branch === $row->branch);
                $this->linkedChanges[$orderId][$kind] = true;
            } else {
                $this->verify(in_array($kind, ['fund','withdraw','income','cost','transfer','reversal'], true));
            }
            $this->verifyLedgerAmount($row);
            if ($kind === 'reversal') {
                $source = $visible[$row->reversalOf ?? ''] ?? null;
                $this->verify($source !== null && $source->branch === $row->branch && ($source->order ?? '') === $orderId && empty($source->cancelled) && empty($source->reversedBy) && empty($source->reversalOf));
                if ($permission === 'itemDelete') {
                    $oldItems = crmIndex($this->accessibleActiveOrders[$orderId]->items ?? []);
                    $newItems = crmIndex($orders[$orderId]->items ?? []);
                    $this->verify(in_array($source->kind, ['purchase','loan'], true) && $row->amount > 0 && $row->amount <= -$source->amount
                        && (bool) array_diff_key($oldItems, $newItems));
                } else {
                    $this->verify(($after[$source->id]->reversedBy ?? '') === $id && $row->amount == -$source->amount);
                    $parts = array_map(static function ($part): stdClass { $copy = clone $part; $copy->amount = -$part->amount; return $copy; }, $source->parts ?? []);
                    $this->verify(crmSame($parts,$row->parts));
                }
            }
            if ($kind === 'transfer') {
                $move = crmIndex(crmList($input,'transfers'))[$row->transfer ?? ''] ?? null;
                $this->verify($move !== null && $move->kind === 'money' && in_array($row->branch, [$move->from,$move->to], true));
                if ($move->from === $move->to) {
                    $parts = $row->parts;
                    $this->verify(count($parts) === 2 && $row->amount == 0 && ($parts[0]->account ?? '') === $move->account
                        && ($parts[1]->account ?? '') === $move->toAccount && $parts[0]->amount == -$move->amount && $parts[1]->amount == $move->amount);
                }
            }
        }
        return $this->mergeRows($this->source->tx, $this->view->tx, array_values($after));
    }

    private function verifyLedgerAmount(stdClass $row): void {
        $amount = $row->amount ?? null;
        $this->verify((is_int($amount) || is_float($amount)) && is_finite((float) $amount) && abs($amount) <= 9000000000000);
        $parts = crmList($row,'parts');
        $sum = 0;
        foreach ($parts as $part) {
            $value = $part->amount ?? null;
            $this->verify($part instanceof stdClass && (is_int($value) || is_float($value)) && is_finite((float) $value));
            $method = $part->method ?? '';
            $this->verify(in_array($method, ['cash','card','bank'], true));
            if ($method === 'bank') {
                $account = $this->accounts[$part->account ?? ''] ?? null;
                $this->verify($account !== null && $account->branch === $row->branch && (empty($account->archived) || $row->kind === 'reversal'));
            } else { $this->verify(empty($part->account)); }
            if ($row->kind !== 'transfer') { $this->verify($amount * $value >= 0); }
            $sum += $value;
        }
        $this->verify(abs($sum - $amount) < 0.015, 'Сумма расчётов не совпадает с суммой операции.');
        if (in_array($row->kind, ['fund','income','charges','consignAdvanceReturn','consignRecovery'], true)) { $this->verify($amount > 0); }
        if (in_array($row->kind, ['withdraw','cost','purchase','loan','consignAdvance','ownerPay'], true)) { $this->verify($amount < 0); }
        if ($row->kind === 'writeoff') { $this->verify($amount == 0 && !$parts); }
        if (in_array($row->kind, ['sell','returnOwner'], true)) { $this->verify($amount >= 0); }
    }

    private function mergeOrders(stdClass $input, array $after, stdClass $result): array {
        $deleted = crmIndex(crmList($input,'deletedOrders'));
        $result->deletedOrders = $this->source->deletedOrders;
        foreach ($this->accessibleActiveOrders as $id => $old) {
            if (isset($after[$id])) { continue; }
            $this->auditOrder = (string)$id;
            $row = $deleted[$id] ?? null;
            $transfer = $this->linkedChanges[$id]['transfer'] ?? null;
            $this->verify($row !== null && ($old->status ?? '') !== 'closed' && is_string($row->deletedAt ?? null), 'Нельзя удалить завершённый заказ или убрать заказ из списка без оформления удаления.');
            $ignored = ['deletedAt','deletedBy','operationHistory'];
            if ($transfer) {
                $this->verify(($row->transferId ?? '') === $transfer->id && ($row->transferredTo ?? '') === $transfer->to
                    && empty($row->items) && !array_diff(array_column($old->items,'id'),$transfer->items ?? []));
                array_push($ignored,'transferId','transferredTo','items');
            } else { $this->allow('orderDelete'); }
            $this->verify(!crmChanges($this->rowInView($id),$row,$ignored));
            $copy = clone $old;
            if ($transfer) { $copy->transferId = $transfer->id; $copy->transferredTo = $transfer->to; $copy->items = []; }
            $copy->deletedAt = $row->deletedAt;
            $copy->deletedBy = $this->actor->id;
            $copy->operationHistory = $this->appendAuthored($old->operationHistory ?? [], $row->operationHistory ?? []);
            array_unshift($result->deletedOrders, $copy);
            unset($deleted[$id]);
        }
        foreach ($deleted as $id => $row) {
            // A previous soft-delete may still be in the browser's working copy.
            $old = $this->orders[$id] ?? null;
            $this->verify($old !== null && !empty($old->deletedAt) && ($old->deletedBy ?? '') === $this->actor->id && !isset($after[$id]));
        }
        foreach ($after as $id => $row) {
            $this->auditOrder = (string)$id;
            $this->verify($this->visibleOrder($row) && empty($row->deletedAt), 'Заказ удалён или филиал заказа либо товара недоступен сотруднику.');
            $old = $this->accessibleActiveOrders[$id] ?? null;
            if ($old === null) {
                $this->verify(!isset($this->orders[$id]) && in_array($row->status ?? '', ['active','draft'], true)
                    && in_array($row->type ?? '', ['buy','pledge','consign'], true));
                if (isset($row->sourceTransfer)) {
                    $transfer = $this->linkedChanges[$row->sourceOrder ?? '']['transfer'] ?? null;
                    $this->verify($transfer !== null && $transfer->id === $row->sourceTransfer && $transfer->targetOrder === $id);
                }
                $this->assignedEmployee($row->employee ?? null, $row->branch, $row->status === 'draft', 'Ответственный сотрудник');
                $row->createdByName = $this->actor->name;
                $this->appendAuthored([], $row->comments ?? []);
                $this->appendAuthored([], $row->operationHistory ?? []);
            } else {
                $base = $this->rowInView($id);
                if (crmSame($base,$row)) { $after[$id] = $old; continue; }
                $ops = $this->linkedChanges[$id] ?? [];
                $status = $row->status ?? '';
                $this->verify(in_array($status,['active','closed','draft'],true), 'Недопустимый статус заказа.');
                $allowed = self::ORDER_FIELDS;
                if ($status === 'active' && $old->status === 'closed' && !array_intersect_key($ops, array_flip(['refund','reversal','consignRecovery']))) { $this->allow('reopen'); }
                if ($status === 'closed' || $old->status === 'closed') { $allowed = [...$allowed,'closedAt','commissionBillingPaused','commissionPausedAt','previousCommissionAccrued','commissionBillingStart','tariffChanges']; }
                if ($old->status === 'draft' || crmEmployeePermission($this->actor,'collect')) {
                    $allowed = [...$allowed,'commissionBillingStart','tariffChanges','commissionBillingPaused','commissionPausedAt','previousCommissionAccrued'];
                } elseif (!isset($ops['transfer'])) {
                    $allowed = array_values(array_diff($allowed,['start','end','tariff','consignTermDays']));
                }
                if (isset($ops['transfer'])) { $allowed = [...$allowed,'transferredTo','transferId','transferHistory','sourceTransfer','sourceOrder','closedAt']; }
                if (array_intersect_key($ops, array_flip(['charges','returnOwner','consignAdvanceReturn','reversal']))) { $allowed[] = 'feePaid'; }
                $blocked = crmChanges($base,$row,$allowed);
                if ($blocked) {
                    throw new AccessDenied('Нельзя изменить через карточку заказа поле «'.implode('», «',array_unique(array_map('saveFieldLabel',$blocked))).'».');
                }
                if (($base->employee ?? null) !== ($row->employee ?? null)) { $this->assignedEmployee($row->employee ?? null, $row->branch, $status === 'draft', 'Ответственный сотрудник'); }
                $row->comments = $this->appendAuthored($old->comments ?? [], $row->comments ?? []);
                if (isset($row->operationHistory)) { $row->operationHistory = $this->appendAuthored($old->operationHistory ?? [], $row->operationHistory); }
                if (!crmSame($base->docs ?? [], $row->docs ?? [])) {
                    $this->allow('templates');
                    $this->appendAuthored($base->docs ?? [], $row->docs ?? []);
                } elseif (!crmEmployeePermission($this->actor, 'templates')) { $row->docs = $old->docs ?? []; }
            }
            $this->verifyItems($old,$row,$input);
        }
        return $this->mergeRows($this->source->orders,array_values($this->accessibleActiveOrders),array_values($after));
    }

    private function rowInView(string $id): stdClass {
        return $this->viewOrders[$id];
    }

    private function appendAuthored(array $before, array $after): array {
        $this->verify(array_is_list($after) && crmSame($before, array_slice($after,0,count($before))), 'Историю можно только дополнять.');
        for ($i=count($before); $i<count($after); $i++) {
            $this->verify($after[$i] instanceof stdClass);
            if (isset($after[$i]->actor)) { $after[$i]->actor = $this->actor->name; }
        }
        return $after;
    }

    private function mayEditUnpaidBuyStock(stdClass $order, stdClass $item): bool {
        if ($order->type !== 'buy' || $order->status !== 'active' || ($item->state ?? '') !== 'available'
            || ($item->availableQuantity ?? null) !== ($item->quantity ?? null)
            || !empty($item->soldQuantity) || !empty($item->returnedQuantity) || !empty($item->writtenQuantity)
            || !empty($item->transferFunding) || !empty($item->transferSourceId)) {
            return false;
        }
        foreach ($this->ledger as $tx) {
            if (($tx->order ?? '') !== $order->id || !in_array($tx->kind ?? '', ['purchase','sell','refund','writeoff','returnOwner'],true)) { continue; }
            $itemIds = array_unique([
                ...($tx->itemIds ?? []), ...array_column($tx->fundingLines ?? [], 'itemId'),
                ...array_keys((array) ($tx->itemQuantities ?? [])), ...array_column($tx->itemLines ?? [], 'itemId'),
            ]);
            if (!empty($tx->item)) { $itemIds[] = $tx->item; }
            if (!$itemIds || in_array($item->id,$itemIds,true)) { return false; }
        }
        foreach ($this->source->transfers ?? [] as $transfer) {
            if (($transfer->kind ?? '') !== 'items' || !in_array($transfer->status ?? '', ['pending','received'],true)) { continue; }
            if (($transfer->order ?? '') === $order->id && in_array($item->id,$transfer->items ?? [],true)) { return false; }
        }
        return true;
    }

    private function verifyItems(?stdClass $old, stdClass $row, stdClass $input): void {
        $before = crmIndex($old->items ?? []);
        $after = crmIndex(crmList($row,'items'));
        $ops = $this->linkedChanges[$row->id] ?? [];
        $transfer = isset($ops['transfer']) || isset($row->sourceTransfer) && $old === null;
        if ($transfer) { $this->allow('transfer'); }
        if (array_diff_key($before,$after) && !$transfer) { $this->allow('itemDelete'); }
        $relevant = [];
        foreach (crmList($input,'tx') as $tx) {
            if (isset($this->ledger[$tx->id]) || ($tx->order ?? '') !== $row->id) { continue; }
            $ids = $tx->itemIds ?? [];
            if (isset($tx->item)) { $ids[] = $tx->item; }
            if (($tx->kind ?? '') === 'reversal' && !empty($tx->reversalOf)) {
                $original = $this->ledger[$tx->reversalOf] ?? null;
                array_push($ids,...($original->itemIds ?? []));
            }
            foreach ($ids as $id) { $relevant[$id][$tx->kind] = true; }
        }
        foreach ($after as $id => $item) {
            $base = $before[$id] ?? null;
            if ($base && crmSame($base,$item)) { continue; }
            $this->verify(($item->branch ?? $row->branch) === $row->branch || ($base !== null && ($item->branch ?? '') === ($base->branch ?? '')), 'Филиал товара нельзя изменить без перемещения.');
            if (($item->employee ?? null) !== ($base->employee ?? null)) { $this->assignedEmployee($item->employee ?? null,$item->branch ?? $row->branch,true,'Товар '.(array_search($id,array_keys($after),true)+1).'. Ответственный за товар'); }
            if (!$base) {
                $this->verify(($item->state ?? 'available') === 'available' && empty($item->soldQuantity) && empty($item->writtenQuantity) && empty($item->returnedQuantity));
                if (isset($item->transferFunding) || isset($item->transferSourceId)) { $this->verify($transfer); }
                if ($row->status !== 'draft' && $row->type !== 'consign' && ($item->cost ?? 0) > 0 && !$transfer && empty($item->purchasePending)) {
                    $this->verify(isset($relevant[$id]['purchase']) || isset($relevant[$id]['loan']), 'Для приёма товара нужна проведённая выплата.');
                }
                continue;
            }
            if ($transfer || isset($relevant[$id]) && array_intersect_key($relevant[$id],array_flip(['sell','refund','writeoff','reversal','returnOwner','consignAdvanceReturn']))) {
                $this->verify(($item->branch ?? null) === ($base->branch ?? null) && ($item->name ?? null) === ($base->name ?? null));
                continue;
            }
            $allowed = self::ITEM_FIELDS;
            // Initial intake can set quantities and prices. Posted stock is changed by a ledger operation.
            $pending = $old->status === 'draft' || !empty($base->purchasePending) || !empty($base->advancePending);
            $quantityUnset = !isset($base->quantity);
            if ($pending || $quantityUnset) { array_push($allowed,...self::ITEM_QUANTITY_FIELDS); }
            if (isset($relevant[$id]['purchase']) || isset($relevant[$id]['loan']) || isset($relevant[$id]['consignAdvance'])) {
                array_push($allowed,...self::ITEM_QUANTITY_FIELDS);
            }
            if ($row->type === 'consign' && crmEmployeePermission($this->actor,'collect')) { array_push($allowed,'consignTermDays','consignReceivedAt'); }
            $blocked = crmChanges($base,$item,$allowed);
            if (array_intersect(self::BUY_STOCK_FIELDS,$blocked) && $row->status === 'active' && $this->mayEditUnpaidBuyStock($old,$base)) {
                $quantity = $item->quantity ?? null;
                $batch = $item->batchMode ?? '';
                $this->verify(is_int($quantity) && $quantity >= 1 && $quantity <= 1000000
                    && ($item->availableQuantity ?? null) === $quantity
                    && in_array($batch,['','true',false,true],true)
                    && ($quantity === 1 || $batch === true || $batch === 'true'),
                    'Количество, остаток и признак партии должны соответствовать друг другу.');
                $blocked = array_diff($blocked,self::BUY_STOCK_FIELDS);
            }
            if ($blocked) {
                $position = array_search($id,array_keys($after),true)+1;
                $labels = array_unique(array_map('saveFieldLabel',$blocked));
                $why = array_intersect($blocked,self::ITEM_QUANTITY_FIELDS)
                    ? 'После приёма товара изменение этих полей через карточку запрещено.'
                    : 'Эти поля нельзя менять напрямую при редактировании товара.';
                if ($blocked === ['batchMode'] && (bool)($base->batchMode ?? false) === (bool)($item->batchMode ?? false)) {
                    $why = 'Изменился формат значения. После приёма товара сервер не разрешает менять это поле.';
                }
                throw new AccessDenied('Товар '.$position.'. '.implode(', ',$labels).'. '.$why);
            }
        }
    }

    private function mergeClients(stdClass $input, array $orders): array {
        $visible = crmIndex($this->view->clients);
        $after = crmIndex(crmList($input,'clients'));
        $all = crmIndex($this->source->clients);
        $used = array_fill_keys(array_column($orders,'client'),true);
        foreach ($visible as $id => $old) { $this->verify(isset($after[$id])); }
        foreach ($used as $id => $_) { $this->verify($id === '' || isset($after[$id])); }
        foreach ($after as $id => $row) {
            if (isset($visible[$id])) { continue; }
            if (isset($all[$id])) {
                $this->verify(!isset($used[$id]) && crmSame($all[$id],$row) && array_filter($this->source->deletedOrders,
                    fn ($order) => $order->client === $id && ($order->deletedBy ?? '') === $this->actor->id && $this->branchAllowed($order->branch)) !== []);
                unset($after[$id]);
            } else { $this->verify(isset($used[$id])); }
        }
        return $this->mergeRows($this->source->clients,$this->view->clients,array_values($after));
    }

    private function mergeTemplates(stdClass $input): array {
        $requested = crmList($input,'templates');
        if (crmSame($this->view->templates,$requested)) { return $this->source->templates ?? []; }
        $this->allow('templates');
        $old = crmIndex($this->view->templates);
        $new = crmIndex($requested);
        if (array_diff_key($old,$new)) { $this->allow('templateDelete'); }
        foreach ($new as $id => $row) {
            if (!isset($old[$id]) || !crmSame($old[$id],$row)) { $this->allow('templateEdit'); }
        }
        $remaining = array_keys(array_intersect_key($old,$new));
        if ($remaining !== array_keys(array_intersect_key($new,$old))) { $this->allow('templateEdit'); }
        return $requested;
    }

    private function mergeTaskBoards(stdClass $input): array {
        $requested = crmList($input,'taskBoards');
        $old = crmIndex($this->view->taskBoards);
        $new = crmIndex($requested);
        if (array_diff_key($old,$new)) { $this->allow('taskBoardDelete'); }
        foreach ($new as $id => $board) {
            $base = $old[$id] ?? null;
            $this->verify($this->branchAllowed($board->branch ?? null));
            if (crmSame($base,$board)) { continue; }
            if ($base) { $this->verify($base->branch === $board->branch && !crmChanges($base,$board,['name','updatedAt','columns','tasks'])); }
            else { $this->verify(($board->authorId ?? '') === $this->actor->id); }
            $columns = crmIndex(crmList($board,'columns'));
            $removedColumns = array_diff_key(crmIndex($base->columns ?? []),$columns);
            if ($removedColumns) { $this->allow('taskCategoryDelete'); }
            $oldTasks = crmIndex($base->tasks ?? []);
            $newTasks = crmIndex(crmList($board,'tasks'));
            foreach (array_diff_key($oldTasks,$newTasks) as $task) {
                if (!isset($removedColumns[$task->columnId])) { $this->allow('taskDelete'); }
            }
            foreach ($newTasks as $taskId => $task) {
                $prior = $oldTasks[$taskId] ?? null;
                if (crmSame($prior,$task)) { continue; }
                $this->verify(!empty($task->archivedAt) || isset($columns[$task->columnId ?? '']));
                if (($task->assignee ?? '') !== ($prior->assignee ?? '')) { $this->assignedEmployee($task->assignee,$board->branch,true); }
                if (!$prior) { $this->verify(($task->authorId ?? '') === $this->actor->id); }
                else { $this->verify(!crmChanges($prior,$task,['title','due','color','assignee','columnId','updatedAt','completedAt','completedBy','completedByName','archivedAt','archivedBy','messages'])); }
                $this->verifyTaskMessages($prior->messages ?? [],crmList($task,'messages'));
            }
        }
        return $this->mergeRows($this->source->taskBoards ?? [],$this->view->taskBoards,$requested);
    }

    private function verifyTaskMessages(array $old, array $new): void {
        $before = crmIndex($old); $after = crmIndex($new);
        $this->verify(!array_diff_key($before,$after) && array_keys($before) === array_slice(array_keys($after),0,count($before)));
        foreach ($after as $id => $message) {
            $prior = $before[$id] ?? null;
            if (!$prior) {
                $this->verify(($message->authorId ?? '') === $this->actor->id && count($message->attachments ?? []) <= 3);
                $message->authorName = $this->actor->name;
                continue;
            }
            $this->verify(!crmChanges($prior,$message,['reactions']));
            $others = fn ($reactions) => array_filter(array_map(fn ($ids) => array_values(array_filter($ids, fn ($id) => $id !== $this->actor->id)),(array) $reactions));
            $this->verify(crmSame((object) $others($prior->reactions ?? []),(object) $others($message->reactions ?? [])));
        }
    }

    private function mergeJournal(stdClass $input, array $orders): array {
        $before = crmIndex($this->source->journal ?? []);
        $added = [];
        foreach (crmList($input,'journal') as $row) {
            $id = recordId($row);
            if (isset($before[$id])) { continue; }
            if (!$this->branchAllowed($row->branch ?? null)) { continue; }
            $orderId = $row->order ?? '';
            $order = $orders[$orderId] ?? $this->accessibleActiveOrders[$orderId] ?? null;
            $this->verify($orderId === '' || $order !== null);
            $added[$id] = (object) [
                'id'=>$id, 'time'=>gmdate('Y-m-d\TH:i:s\Z'), 'actor'=>$this->actor->name, 'login'=>$this->actor->login,
                'sessionId'=>substr((string) ($row->sessionId ?? ''),0,100), 'source'=>'crm', 'hostname'=>'crm.crm-3.ru',
                'branch'=>$row->branch, 'order'=>$orderId ?: null, 'action'=>substr((string) ($row->action ?? ''),0,1600),
                'reason'=>substr((string) ($row->reason ?? ''),0,1000), 'orderHistoryChecked'=>true,
            ];
        }
        return array_slice([...array_values($added), ...array_values($before)],0,2500);
    }
}

function assertCurrentEmployee(array $record, stdClass $employee, array $config): stdClass {
    $current = crmIndex($record['state']->employees ?? [])[$employee->id] ?? null;
    if (!activeCrmRecord($current) || !hash_equals(employeeSessionKey($current,$config),employeeSessionKey($employee,$config))
        || !crmSame($current,$employee)) { throw new RevisionConflict('Доступ сотрудника изменился.'); }
    return $current;
}

function staffFromCurrentRecord(array $record, stdClass $employee, array $config): StaffWorkspace {
    return new StaffWorkspace($record['state'],assertCurrentEmployee($record,$employee,$config));
}
