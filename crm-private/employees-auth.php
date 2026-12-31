<?php
declare(strict_types=1);
require_once __DIR__ . '/workspace.php';

final class AccessDenied extends RuntimeException {}

function activeCrmRecord(?stdClass $row): bool {
    return $row !== null && empty($row->archived) && empty($row->disabled) && ($row->active ?? true) !== false;
}

function normalizedEmployeeLogin(string $value): string {
    $value = trim($value);
    if (function_exists('mb_strtolower')) { return mb_strtolower($value, 'UTF-8'); }
    $upper = preg_split('//u', 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ', -1, PREG_SPLIT_NO_EMPTY);
    $lower = preg_split('//u', 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя', -1, PREG_SPLIT_NO_EMPTY);
    return strtr(strtolower($value), array_combine($upper, $lower));
}

function employeeRow(PDO $db, string $workspace, string $id): ?stdClass {
    $query = $db->prepare('SELECT payload FROM crm_employees WHERE workspace_id=? AND record_id=?');
    $query->execute([$workspace, $id]);
    $raw = $query->fetchColumn();
    return is_string($raw) ? json_decode($raw, false, 128, JSON_THROW_ON_ERROR) : null;
}

function employeeForLogin(PDO $db, string $workspace, string $login): ?stdClass {
    $query = $db->prepare('SELECT payload FROM crm_employees WHERE workspace_id=?');
    $query->execute([$workspace]);
    $found = null;
    while (($raw = $query->fetchColumn()) !== false) {
        $row = json_decode($raw, false, 128, JSON_THROW_ON_ERROR);
        if (($row->id ?? '') === 'admin' || normalizedEmployeeLogin((string) ($row->login ?? '')) !== $login) { continue; }
        if ($found !== null) { return null; }
        $found = $row;
    }
    return activeCrmRecord($found) ? $found : null;
}

function secureEmployeeDigest(string $digest): string {
    if (!preg_match('/\A[0-9a-f]{64}\z/D', $digest)) { throw new InvalidArgumentException('Некорректный пароль сотрудника.'); }
    $algorithm = defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_DEFAULT;
    return 'sha256:' . password_hash($digest, $algorithm);
}

function employeePasswordMatches(string $password, string $stored): bool {
    $digest = hash('sha256', $password);
    if (str_starts_with($stored, 'sha256:')) { return password_verify($digest, substr($stored, 7)); }
    return preg_match('/\A[0-9a-f]{64}\z/D', $stored) === 1 && hash_equals($stored, $digest);
}

function adminPasswordMatches(?stdClass $admin, string $password, array $config): bool {
    // The installation password is used only until Admin sets a password in CRM.
    if (isset($admin->passwordHash)) {
        return employeePasswordMatches($password, $admin->passwordHash);
    }
    return hash_equals($config['hash'], hash_pbkdf2('sha256', $password, $config['salt'], 600000, 64));
}

function employeeSessionKey(stdClass $employee, array $config): string {
    return hash_hmac('sha256', $employee->id . "\n" . ($employee->login ?? '') . "\n" . ($employee->passwordHash ?? ''), $config['salt']);
}

function crmSessionEmployee(?PDO $db, string $workspace, array $config): ?stdClass {
    $id = $_SESSION['employee'] ?? '';
    if (!is_string($id) || $id === '') { return null; }
    $employee = $db ? employeeRow($db, $workspace, $id) : null;
    if ($id === 'admin' && !isset($employee->passwordHash)) {
        return $employee ?? (object) ['id'=>'admin', 'role'=>'Администратор', 'permissions'=>['all']];
    }
    if (!$employee || ($id !== 'admin' && !activeCrmRecord($employee)) || !is_string($_SESSION['employeeKey'] ?? null)
        || !hash_equals(employeeSessionKey($employee, $config), $_SESSION['employeeKey'])) { return null; }
    return $employee;
}

function crmIsAdmin(stdClass $employee): bool {
    return $employee->id === 'admin' || ($employee->role ?? '') === 'Администратор' || in_array('all', $employee->permissions ?? [], true);
}

function crmEmployeePermission(stdClass $employee, string $permission): bool {
    if (crmIsAdmin($employee)) { return true; }
    $assigned = $employee->permissions ?? [];
    if ($permission === 'templates') { return (bool) array_intersect(['templates','templateEdit','templateDelete'], $assigned); }
    if (($employee->permissionsVersion ?? null) !== 2) {
        if (in_array('cash', $assigned, true) && in_array($permission, ['sell','payout','collect','cashIncome','cashExpense'], true)) { return true; }
        if (in_array('orders', $assigned, true) && $permission === 'writeoff') { return true; }
    }
    return in_array($permission, $assigned, true);
}

function loginRateLimit(array $config): bool {
    // Shared across browser sessions. The web server supplies the address.
    $directory = __DIR__ . '/login-limits';
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) { throw new RuntimeException('Login limit storage unavailable'); }
    $key = hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', $config['salt']);
    $file = fopen($directory . '/' . $key, 'c+');
    if (!$file) { throw new RuntimeException('Login limit unavailable'); }
    try {
        if (!flock($file, LOCK_EX)) { throw new RuntimeException('Login limit lock unavailable'); }
        $attempts = json_decode(stream_get_contents($file, 2048) ?: '[]', true) ?: [];
        $now = time();
        $attempts = array_values(array_filter($attempts, static fn ($at) => is_int($at) && $at > $now - 300));
        if (count($attempts) >= 15) { return false; }
        $attempts[] = $now;
        rewind($file);
        ftruncate($file, 0);
        fwrite($file, json_encode($attempts, JSON_THROW_ON_ERROR));
        return true;
    } finally { fclose($file); }
}

function omitEmployeeCredentials(?stdClass $state): ?stdClass {
    if (!$state) { return null; }
    $view = clone $state;
    $view->employees = array_map(static function (stdClass $row): stdClass {
        $copy = clone $row;
        unset($copy->password, $copy->passwordHash, $copy->apiKey, $copy->secret);
        return $copy;
    }, $state->employees ?? []);
    return $view;
}

function protectSavedEmployeeCredentials(stdClass $state, ?stdClass $previous, stdClass $actor): void {
    $old = array_column($previous->employees ?? [], null, 'id');
    if (isset($old['admin']) && !in_array('admin', array_column($state->employees, 'id'), true)) {
        throw new AccessDenied('Нельзя удалить администратора.');
    }
    $used = ['admin' => 'admin'];
    foreach ($state->employees as $row) {
        $id = recordId($row);
        $stored = $old[$id]->passwordHash ?? '';
        if ($id === 'admin') {
            if (!empty($row->passwordHash)) { throw new AccessDenied('Обновите страницу для смены пароля Admin.'); }
            unset($row->password, $row->passwordHash);
            if (isset($old[$id]->passwordHash)) { $row->passwordHash = $stored; }
            $row->login = 'Admin';
            $row->role = 'Администратор';
            $row->permissions = ['all'];
            continue;
        }
        $login = normalizedEmployeeLogin((string) ($row->login ?? ''));
        if ($login === '' || strlen($login) > 160 || isset($used[$login])) { throw new InvalidArgumentException('Укажите уникальный логин сотрудника.'); }
        $used[$login] = $id;
        $draft = $row->passwordHash ?? '';
        if (!is_string($draft)) { throw new InvalidArgumentException('Некорректный пароль сотрудника.'); }
        unset($row->password, $row->passwordHash);
        if ($actor->id === $id && !crmIsAdmin($row)) { throw new AccessDenied('Нельзя снять собственные права администратора.'); }
        if ($draft === '' || $draft === $stored) {
            if ($stored !== '') { $row->passwordHash = str_starts_with($stored, 'sha256:') ? $stored : secureEmployeeDigest($stored); }
        } elseif ($actor->id === $id) {
            throw new AccessDenied('Для смены своего пароля обновите страницу и введите текущий пароль.');
        } elseif (is_string($draft) && preg_match('/\A[0-9a-f]{64}\z/D', $draft)) {
            // Admin UI supplies a digest. Store a salted, slow verifier even for new and changed passwords.
            $row->passwordHash = str_starts_with($stored, 'sha256:') && password_verify($draft, substr($stored, 7))
                ? $stored : secureEmployeeDigest($draft);
        } else { throw new InvalidArgumentException('Некорректный пароль сотрудника.'); }
    }
}

// Apply an explicit password edit to the same transaction as the employee card.
// Neither the current nor the new password is part of the workspace or its receipts.
function applyEmployeePasswordChange(stdClass $state, ?stdClass $previous, stdClass $actor, stdClass $change, array $config): stdClass {
    $id = recordId($change);
    $target = array_column($state->employees, null, 'id')[$id] ?? null;
    if (!crmIsAdmin($actor) || !$target || ($id === 'admin' && $actor->id !== 'admin')) {
        throw new AccessDenied('Нет права менять пароль этой учётной записи.');
    }
    $password = $change->newPassword ?? null;
    if (!is_string($password) || trim($password) === '' || strlen($password) > 256) {
        throw new AccessDenied('Введите непустой пароль длиной до 256 байт.');
    }
    if ($id === $actor->id) {
        $current = $change->currentPassword ?? null;
        $original = array_column($previous->employees ?? [], null, 'id')[$id] ?? null;
        if (!$original || !is_string($current) || $current === '' || strlen($current) > 256) {
            throw new AccessDenied('Введите текущий пароль.');
        }
        if (!loginRateLimit($config)) { throw new AccessDenied('Слишком много попыток. Повторите через несколько минут.'); }
        $matches = $id === 'admin' ? adminPasswordMatches($original, $current, $config)
            : employeePasswordMatches($current, (string) ($original->passwordHash ?? ''));
        if (!$matches) { throw new AccessDenied('Неверный текущий пароль.'); }
        if ($current === $password) { throw new AccessDenied('Новый пароль совпадает с текущим.'); }
    }
    $target->passwordHash = secureEmployeeDigest(hash('sha256', $password));
    return $target;
}
