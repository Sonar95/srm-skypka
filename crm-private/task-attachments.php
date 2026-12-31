<?php
declare(strict_types=1);

const TASK_FILE_LIMIT = 100 * 1024 * 1024;
const TASK_FILE_CHUNK = 1024 * 1024;
const ORDER_PHOTO_LIMIT = 50 * 1024 * 1024;
const TASK_FILE_ROUTE = '/api/v1/task-files/';
const CARD_FILE_ROUTE = '/api/v1/card-files/';

final class OrderPhotoLimit extends RuntimeException {}

function taskFileNameValid(string $name): bool {
    return trim($name) !== '' && strlen($name) <= 1020 && !preg_match('~[\\\\/\x00-\x1f]~', $name);
}

function addServerFileReference(array &$references, mixed $file, string $route): void {
    if (($file->storage ?? null) !== 'server') { return; }
    $id = $file->blobId ?? null;
    $pattern = $route === CARD_FILE_ROUTE ? '/\Acrm-file-[A-Za-z0-9_-]{16,128}\z/' : '/\Atask-file-[A-Za-z0-9_-]{16,128}\z/';
    if (!is_string($id) || !preg_match($pattern, $id) || ($file->url ?? null) !== $route . $id
        || !is_int($file->size ?? null) || $file->size < 0 || $file->size > TASK_FILE_LIMIT
        || !is_string($file->name ?? null) || !taskFileNameValid($file->name)
        || ($route === CARD_FILE_ROUTE && (!is_string($file->type ?? null) || !preg_match('~\A[a-z0-9.+-]+/[a-z0-9.+-]+\z~', $file->type)))) {
        throw new InvalidArgumentException('Некорректная ссылка на вложение CRM.');
    }
    if (isset($references[$id]) && ($references[$id]->size !== $file->size || ($references[$id]->type ?? null) !== ($file->type ?? null))) {
        throw new InvalidArgumentException('Сведения об одном вложении не совпадают.');
    }
    $references[$id] = $file;
}

function taskFileReferences(?stdClass $settings): array {
    $references = [];
    foreach ((array) ($settings->taskBoards ?? []) as $board) {
        foreach ((array) ($board->tasks ?? []) as $task) {
            foreach ((array) ($task->messages ?? []) as $message) {
                foreach ((array) ($message->attachments ?? []) as $file) {
                    addServerFileReference($references, $file, TASK_FILE_ROUTE);
                }
            }
        }
    }
    return $references;
}

function savedTaskFileReferences(PDO $db, string $workspace): array {
    $query = $db->prepare('SELECT settings FROM crm_workspaces WHERE id=?');
    $query->execute([$workspace]);
    $settings = $query->fetchColumn();
    return taskFileReferences(is_string($settings) ? json_decode($settings, false, 128, JSON_THROW_ON_ERROR) : null);
}

function addCardFileReferences(array &$references, stdClass $card, bool $isClient): void {
    foreach ((array) ($card->photos ?? []) as $file) {
        addServerFileReference($references, $file, CARD_FILE_ROUTE);
    }
    if ($isClient) {
        foreach ((array) ($card->files ?? []) as $file) {
            addServerFileReference($references, $file, CARD_FILE_ROUTE);
        }
    }
}

function crmOrderPhotoSizes(stdClass $order): array {
    $sizes = [];
    foreach ($order->items ?? [] as $item) {
        foreach ((array) ($item->photos ?? []) as $photo) {
            if (($photo->storage ?? '') === 'server' && is_string($photo->blobId ?? null) && is_int($photo->size ?? null)) {
                $key = 'file:' . $photo->blobId;
                $sizes[$key] = max($sizes[$key] ?? 0, $photo->size);
                continue;
            }
            $data = is_string($photo) ? $photo : ($photo->data ?? '');
            if (!is_string($data) || !str_starts_with($data,'data:') || ($comma = strpos($data,',')) === false) { continue; }
            $payload = substr($data,$comma+1);
            if (stripos(substr($data,0,$comma),';base64') !== false) {
                $payload = str_replace(["\r","\n","\t"," "],'',$payload);
                $size = intdiv(strlen(rtrim($payload,'='))*3,4);
            } else {
                $size = strlen(rawurldecode($payload));
            }
            $sizes['data:' . hash('sha256',$data)] = $size;
        }
    }
    return $sizes;
}

function crmCheckOrderPhotoLimit(?stdClass $before, stdClass $after): void {
    $old = array_column([ ...($before->orders ?? []), ...($before->deletedOrders ?? []) ], null, 'id');
    foreach ([ ...($after->orders ?? []), ...($after->deletedOrders ?? []) ] as $order) {
        $sizes = crmOrderPhotoSizes($order);
        if (array_sum($sizes) <= ORDER_PHOTO_LIMIT) { continue; }
        $prior = $old[$order->id] ?? null;
        // Older cards can keep or remove their existing photos.
        if ($prior && !array_diff_assoc($sizes,crmOrderPhotoSizes($prior))) { continue; }
        throw new OrderPhotoLimit('На все фото товаров в карточке заказа отведено до 50 МБ.');
    }
}

function aiFileReferences(?stdClass $settings): array {
    $references = [];
    foreach ((array) ($settings->aiMessages ?? []) as $message) {
        foreach ((array) ($message->files ?? []) as $file) {
            addServerFileReference($references, $file, CARD_FILE_ROUTE);
        }
    }
    return $references;
}

function savedCardFile(PDO $db, string $workspace, string $id): ?stdClass {
    foreach (['crm_items' => false, 'crm_clients' => true] as $table => $isClient) {
        $jsonPaths = $isClient ? "'$.photos[*].blobId', '$.files[*].blobId'" : "'$.photos[*].blobId'";
        $query = $db->prepare("SELECT payload FROM $table WHERE workspace_id=? AND JSON_SEARCH(payload, 'one', ?, NULL, $jsonPaths) IS NOT NULL");
        $query->execute([$workspace, $id]);
        while (($payload = $query->fetchColumn()) !== false) {
            $references = [];
            addCardFileReferences($references, json_decode($payload, false, 128, JSON_THROW_ON_ERROR), $isClient);
            if (isset($references[$id])) { return $references[$id]; }
        }
    }
    $query = $db->prepare('SELECT settings FROM crm_workspaces WHERE id=?');
    $query->execute([$workspace]);
    $settings = $query->fetchColumn();
    $state = is_string($settings) ? json_decode($settings, false, 512, JSON_THROW_ON_ERROR) : null;
    return aiFileReferences($state)[$id] ?? null;
}

function savedServerFile(PDO $db, string $workspace, string $id, bool $isCard): ?stdClass {
    return $isCard ? savedCardFile($db, $workspace, $id) : (savedTaskFileReferences($db, $workspace)[$id] ?? null);
}

function taskFileDirectory(string $workspace): string {
    return __DIR__ . '/task-attachments/' . $workspace;
}

function withTaskFileLock(string $workspace, callable $work): mixed {
    $directory = taskFileDirectory($workspace);
    if (!is_dir($directory) && !@mkdir($directory, 0700, true) && !is_dir($directory)) {
        throw new RuntimeException('Task attachment directory unavailable');
    }
    $lock = fopen($directory . '/.lock', 'c');
    if ($lock === false) { throw new RuntimeException('Task attachment lock unavailable'); }
    try {
        if (!flock($lock, LOCK_EX)) { throw new RuntimeException('Task attachment lock unavailable'); }
        return $work($directory);
    } finally {
        fclose($lock);
    }
}

function saveWorkspaceWithTaskFiles(PDO $db, string $workspace, stdClass $request, string $hash, array $split): int {
    $references = taskFileReferences($split[0]) + aiFileReferences($split[0]);
    foreach (['crm_items' => false, 'crm_clients' => true] as $table => $isClient) {
        foreach ($split[1][$table] as [, , $card]) {
            addCardFileReferences($references, $card, $isClient);
        }
    }
    if (!$references) { return saveWorkspace($db, $workspace, $request, $hash, $split); }
    return withTaskFileLock($workspace, static function (string $directory) use ($db, $workspace, $request, $hash, $split, $references): int {
        foreach ($references as $id => $file) {
            $path = $directory . '/' . $id;
            if (!is_file($path) || filesize($path) !== $file->size) {
                throw new InvalidArgumentException('Вложение CRM не загружено полностью.');
            }
        }
        return saveWorkspace($db, $workspace, $request, $hash, $split);
    });
}

function writeTaskFileChunk(string $path, int $size, int $offset, string $chunk): ?int {
    $partial = $path . '.' . $size . '.part';
    $complete = is_file($path);
    $file = fopen($complete ? $path : $partial, $complete ? 'rb' : 'c+b');
    if ($file === false) { throw new RuntimeException('Task attachment file unavailable'); }
    try {
        $length = fstat($file)['size'];
        $end = $offset + strlen($chunk);
        if ($offset > $length || $length > $size || ($complete && $length !== $size)) { return null; }
        if ($complete || $offset < $length) {
            if ($end > $length || fseek($file, $offset) !== 0
                || ($chunk !== '' && !hash_equals($chunk, (string) fread($file, strlen($chunk))))) { return null; }
        } else {
            if (fseek($file, $offset) !== 0) { throw new RuntimeException('Task attachment seek failed'); }
            if (fwrite($file, $chunk) !== strlen($chunk) || !fflush($file)) {
                ftruncate($file, $offset);
                throw new RuntimeException('Task attachment write failed');
            }
            $length = $end;
        }
    } finally {
        fclose($file);
    }
    if (!$complete && $length === $size && !rename($partial, $path)) {
        throw new RuntimeException('Task attachment commit failed');
    }
    return $end;
}

function employeePendingFiles(string $workspace, string $owner, array $ids): array {
    $pending = [];
    foreach ($ids as $id) {
        $tag = @file_get_contents(taskFileDirectory($workspace) . '/.owner-' . $id);
        if (is_string($tag) && hash_equals($tag,$owner)) { $pending[$id] = true; }
    }
    return $pending;
}

function claimEmployeeUpload(PDO $db, string $workspace, string $directory, string $id, bool $isCard, string $owner): void {
    if (savedServerFile($db,$workspace,$id,$isCard)) { throw new AccessDenied('Файл уже прикреплён.'); }
    $path = $directory . '/' . $id;
    $tag = $directory . '/.owner-' . $id;
    if (is_file($tag)) {
        $current = file_get_contents($tag);
        if (is_string($current) && hash_equals($current,$owner)) { return; }
        throw new AccessDenied('Файл недоступен.');
    }
    if (is_file($path) || (glob($path . '.*.part') ?: [])) { throw new AccessDenied('Файл недоступен.'); }
    if (file_put_contents($tag, $owner) !== strlen($owner)) { throw new RuntimeException('Upload owner unavailable'); }
}

function taskFileRequest(PDO $db, string $workspace, string $id, string $method, bool $isCard = false, ?string $owner = null): void {
    if ($method === 'GET' || $method === 'HEAD') {
        $file = savedServerFile($db, $workspace, $id, $isCard);
        $path = taskFileDirectory($workspace) . '/' . $id;
        $handle = $file ? @fopen($path, 'rb') : false;
        if ($handle === false) { failure(404, 'file_missing', 'Вложение не найдено.'); return; }
        try {
            if (fstat($handle)['size'] !== $file->size) {
                failure(404, 'file_missing', 'Вложение не найдено.');
                return;
            }
            $inline = $isCard && ($_GET['download'] ?? null) !== '1' && in_array($file->type, [
                'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif', 'image/bmp',
                'image/tiff', 'image/heic', 'image/heif', 'image/svg+xml', 'image/x-icon',
            ], true);
            if ($inline) { header("Content-Security-Policy: sandbox; default-src 'none'"); }
            header('Content-Type: ' . ($inline ? $file->type : 'application/octet-stream'));
            header('Content-Disposition: ' . ($inline ? 'inline' : 'attachment') . "; filename*=UTF-8''" . rawurlencode($file->name));
            header('Content-Length: ' . $file->size);
            if ($method === 'GET') { fpassthru($handle); }
        } finally {
            fclose($handle);
        }
        return;
    }
    if ($method === 'DELETE') {
        withTaskFileLock($workspace, static function (string $directory) use ($db, $workspace, $id, $isCard, $owner): void {
            if ($owner !== null && !isset(employeePendingFiles($workspace, $owner, [$id])[$id])) { throw new AccessDenied('Файл недоступен.'); }
            if (savedServerFile($db, $workspace, $id, $isCard)) { return; }
            $path = $directory . '/' . $id;
            foreach ([$path, $directory . '/.owner-' . $id, ...(glob($path . '.*.part') ?: [])] as $entry) {
                if (is_file($entry) && !unlink($entry)) { throw new RuntimeException('Task attachment cleanup failed'); }
            }
        });
        http_response_code(204);
        return;
    }
    $rawSize = $_GET['size'] ?? null;
    $rawOffset = $_GET['offset'] ?? null;
    if (!is_string($rawSize) || !is_string($rawOffset) || !preg_match('/\A[0-9]{1,9}\z/', $rawSize)
        || !preg_match('/\A[0-9]{1,9}\z/', $rawOffset)) {
        failure(400, 'invalid_chunk', 'Некорректные параметры загрузки.');
        return;
    }
    $size = (int) $rawSize;
    $offset = (int) $rawOffset;
    if ($size > TASK_FILE_LIMIT || $offset > $size || $offset % TASK_FILE_CHUNK !== 0 || ($size > 0 && $offset === $size)) {
        failure(400, 'invalid_chunk', 'Некорректный диапазон загрузки.');
        return;
    }
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/octet-stream') {
        failure(415, 'content_type', 'Требуется двоичное содержимое файла.');
        return;
    }
    $chunk = file_get_contents('php://input', false, null, 0, TASK_FILE_CHUNK + 1);
    if ($chunk === false || strlen($chunk) !== min(TASK_FILE_CHUNK, $size - $offset)) {
        failure(400, 'invalid_chunk', 'Размер части файла не совпадает с заявленным.');
        return;
    }
    $end = withTaskFileLock($workspace, static function (string $directory) use ($db,$workspace,$id,$isCard,$owner,$size,$offset,$chunk): ?int {
        if ($owner !== null) { claimEmployeeUpload($db,$workspace,$directory,$id,$isCard,$owner); }
        return writeTaskFileChunk($directory . '/' . $id, $size, $offset, $chunk);
    });
    if ($end === null) { failure(409, 'chunk_conflict', 'Не удалось продолжить загрузку файла.'); return; }
    reply(200, ['offset' => $end]);
}
