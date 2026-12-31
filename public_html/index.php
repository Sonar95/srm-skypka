<?php
declare(strict_types=1);
$private = __DIR__ . '/../crm-private';
require_once $private . '/session.php';
require_once $private . '/employees-auth.php';
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
if (str_starts_with($path, '/api/')) { require $private . '/api.php'; return; }
header('Content-Type: text/html; charset=utf-8');
if (!secureRequest()) {
    http_response_code(403);
    echo '<!doctype html><meta charset="utf-8"><title>Скупка • CRM</title><h1>Для входа в CRM требуется HTTPS</h1><p><a href="https://crm.crm-3.ru/">Открыть по HTTPS</a></p>';
    return;
}
$config = require $private . '/config.php';
startCrmSession($config);
$_SESSION['login_csrf'] ??= bin2hex(random_bytes(32));
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf'] ?? null;
    if (!is_string($token) || !hash_equals($_SESSION['login_csrf'], $token)) {
        http_response_code(403);
        return;
    }
    if ($path === '/logout') {
        $_SESSION = [];
        session_regenerate_id(true);
        header('Location: /', true, 303);
        return;
    }
    $login = $_POST['login'] ?? '';
    $password = $_POST['password'] ?? '';
    try {
        $employee = null;
        $staffKey = null;
        if (!loginRateLimit($config)) {
            http_response_code(429);
            $error = 'Слишком много попыток. Повторите вход через несколько минут.';
        } elseif (is_string($login) && is_string($password) && strlen($login) <= 160 && strlen($password) <= 256) {
            $login = normalizedEmployeeLogin($login);
            if ($login === 'admin') {
                $adminRow = null;
                if (($config['storage'] ?? '') === 'mysql') {
                    $db = mysqlConnection($config['mysql']);
                    $adminRow = employeeRow($db, hash('sha256', $config['workspace']), 'admin');
                }
                if (adminPasswordMatches($adminRow, $password, $config)) {
                    $employee = 'admin';
                    if (isset($adminRow->passwordHash)) { $staffKey = employeeSessionKey($adminRow, $config); }
                }
            } elseif ($login !== '' && ($config['storage'] ?? '') === 'mysql') {
                $db = mysqlConnection($config['mysql']);
                $staff = employeeForLogin($db, hash('sha256', $config['workspace']), $login);
                if ($staff && employeePasswordMatches($password, (string) ($staff->passwordHash ?? ''))) {
                    $employee = $staff->id;
                    $staffKey = employeeSessionKey($staff, $config);
                }
            }
        }
        if ($employee !== null) {
            if (!session_regenerate_id(true)) { throw new RuntimeException('Session rotation failed'); }
            $_SESSION = ['employee' => $employee];
            if ($staffKey !== null) { $_SESSION['employeeKey'] = $staffKey; }
            header('Location: /', true, 303);
            return;
        }
        if ($error === '') {
            usleep(300000);
            http_response_code(401);
            $error = 'Неверный логин или пароль';
        }
    } catch (Throwable $failure) {
        error_log('CRM login unavailable (' . get_class($failure) . ')');
        http_response_code(503);
        $error = 'Сервис входа временно недоступен. Повторите попытку позже.';
    }
}
$token = htmlspecialchars($_SESSION['login_csrf'], ENT_QUOTES, 'UTF-8');
$hasSession = false;
if (isset($_SESSION['employee']) && $error === '') {
    try {
        if (($config['storage'] ?? '') === 'mysql') { $db ??= mysqlConnection($config['mysql']); }
        $hasSession = crmSessionEmployee($db ?? null, hash('sha256', $config['workspace']), $config) !== null;
    } catch (Throwable $failure) {
        error_log('CRM session unavailable (' . get_class($failure) . ')');
        http_response_code(503);
        $error = 'Сервис входа временно недоступен. Повторите попытку позже.';
    }
}
if ($hasSession && $error === '') {
    echo str_replace('<html lang="ru">', '<html lang="ru" data-crm-backend="php" data-logout-token="' . $token . '">',
        file_get_contents($private . '/index.html'));
    return;
}
?>
<!doctype html>
<html lang="ru">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>Вход в CRM</title><link rel="stylesheet" href="/style.css"></head>
<body><main class="auth-shell"><section class="card auth-card">
<h1>Вход в CRM</h1><p class="auth-subtitle">Введите логин и пароль сотрудника</p>
<form class="stack" method="post" action="/">
<input type="hidden" name="csrf" value="<?= $token ?>">
<label>Логин <input name="login" autocomplete="username" required autofocus></label>
<label>Пароль <input type="password" name="password" autocomplete="current-password" required></label>
<div class="formerror" role="alert"><?= $error ?></div>
<button class="btn primary auth-submit" type="submit">Войти</button>
</form></section></main></body></html>
