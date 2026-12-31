<?php
declare(strict_types=1);
function secureRequest(): bool {
    return in_array(strtolower($_SERVER['HTTPS'] ?? ''), ['on','1'], true);
}
function startCrmSession(array $config): void {
    session_name($config['session_name']);
    if (!session_start(['use_strict_mode'=>1,'use_only_cookies'=>1,'cookie_secure'=>1,
        'cookie_httponly'=>1,'cookie_samesite'=>'Strict','cookie_path'=>'/'])) {
        throw new RuntimeException('Session unavailable');
    }
}
