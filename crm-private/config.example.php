<?php
declare(strict_types=1);

// Образец структуры. При обновлении сохраните существующий config.php.
// Для восстановления используйте workspace, salt и hash из защищённой копии.
return [
    'storage' => 'mysql',
    'workspace' => '',
    'salt' => '',
    'hash' => '',
    'mysql' => [
        'host' => 'localhost',
        'port' => 3306,
        'socket' => '',
        'database' => '',
        'user' => '',
        'password' => '',
        'timeout_seconds' => 5,
    ],
    'session_name' => 'CRMSESSION',
    'max_save_mib' => 12,
];
