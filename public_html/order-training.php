<?php
declare(strict_types=1);
// Keep the lesson outside the public directory and validate the same session as the CRM.
$private = __DIR__ . '/../crm-private';
require_once $private . '/session.php';
require_once $private . '/employees-auth.php';
header('Cache-Control: private, no-store');
header('X-Content-Type-Options: nosniff');
header('Cross-Origin-Resource-Policy: same-origin');
if (!secureRequest()) { http_response_code(403); exit; }
if (!in_array($_SERVER['REQUEST_METHOD'], ['GET','HEAD'], true)) {
    header('Allow: GET, HEAD');
    http_response_code(405);
    exit;
}
try {
    $config = require $private . '/config.php';
    startCrmSession($config);
    $db = !empty($_SESSION['employeeKey']) && ($config['storage'] ?? '') === 'mysql'
        ? mysqlConnection($config['mysql']) : null;
    $employee = crmSessionEmployee($db, hash('sha256', $config['workspace']), $config);
    session_write_close();
    $db = null;
    if (!$employee) { http_response_code(403); exit; }
} catch (Throwable $failure) {
    http_response_code(503);
    exit;
}
$file = $private . '/order-training-20261213.mp4';
if (!is_readable($file)) { http_response_code(404); exit; }
$size = filesize($file);
$start = 0;
$end = $size - 1;
header('Content-Type: video/mp4');
header('Accept-Ranges: bytes');
if (isset($_SERVER['HTTP_RANGE'])) {
    if (!preg_match('/^bytes=(\d*)-(\d*)$/D', trim($_SERVER['HTTP_RANGE']), $match)
        || ($match[1] === '' && $match[2] === '')) {
        header("Content-Range: bytes */$size");
        http_response_code(416);
        exit;
    }
    if ($match[1] === '') {
        $start = max(0, $size - (int)$match[2]);
    } else {
        $start = (int)$match[1];
        if ($match[2] !== '') { $end = min($end, (int)$match[2]); }
    }
    if ($start > $end) {
        header("Content-Range: bytes */$size");
        http_response_code(416);
        exit;
    }
    http_response_code(206);
    header("Content-Range: bytes $start-$end/$size");
}
$remaining = $end - $start + 1;
header('Content-Length: ' . $remaining);
if ($_SERVER['REQUEST_METHOD'] === 'HEAD') { exit; }
$stream = fopen($file, 'rb');
fseek($stream, $start);
while ($remaining > 0 && !connection_aborted()) {
    $chunk = fread($stream, min(262144, $remaining));
    if ($chunk === false || $chunk === '') { break; }
    echo $chunk;
    $remaining -= strlen($chunk);
    flush();
}
fclose($stream);
