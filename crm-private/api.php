<?php
declare(strict_types=1);
require_once __DIR__ . '/workspace.php';
require_once __DIR__ . '/task-attachments.php';
require_once __DIR__ . '/staff-workspace.php';
require_once __DIR__ . '/openai.php';
require_once __DIR__ . '/mirka-prompt.php';

$path = explode('?', $_SERVER['REQUEST_URI'] ?? '', 2)[0];
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $data): void {
    http_response_code($status);
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'HEAD') { echo jsonText($data); }
}
function failure(int $status, string $code, string $message): void {
    reply($status, ['error' => ['code' => $code, 'message' => $message]]);
}

function checkWorkspaceSession(array $record, stdClass $employee, array $config): void {
    if ($employee->id !== 'admin') {
        assertCurrentEmployee($record, $employee, $config);
        return;
    }
    // A concurrent password change can land between the session and workspace reads.
    $current = crmIndex($record['state']->employees ?? [])['admin'] ?? null;
    if (($current->passwordHash ?? null) !== ($employee->passwordHash ?? null)) {
        throw new AccessDenied('Пароль изменился. Войдите в CRM заново.');
    }
}

function workspaceResponse(?stdClass $state, int $revision, stdClass $employee, string $storage, string $fileScope): array {
    $admin = crmIsAdmin($employee);
    if ($admin) {
        $state = omitEmployeeCredentials($state);
        if ($state) {
            $state = crmOpenAiBrowserState($state, $fileScope);
            unset($state->_workspaceReceipts, $state->_staffAiChats);
            $state->orderNumberSequence = crmActiveOrderSequence($state);
        }
    } elseif ($state) { $state = (new StaffWorkspace($state,$employee))->view(); }
    return ['state'=>$state,'revision'=>$revision,'storage'=>$storage,'employeeId'=>$employee->id,'isAdmin'=>$admin,
        'csrf'=>$_SESSION['csrf'],'fileScope'=>$fileScope];
}

$routes = ['/api/v1/save-journal' => ['GET','POST','DELETE'], '/api/v1/status' => ['GET','HEAD'], '/api/v1/revision' => ['GET','HEAD'],
    '/api/v1/workspace' => ['GET','PUT'], '/api/v1/openai' => ['POST']];
preg_match('~\A/api/v1/(?:(task-files)/(task-file-[A-Za-z0-9_-]{16,128})|(card-files)/(crm-file-[A-Za-z0-9_-]{16,128}))\z~', $path, $fileRoute);
if ($fileRoute) { $routes[$path] = ['GET','HEAD','PUT','DELETE']; }
if (!isset($routes[$path])) { failure(404, 'not_found', 'Адрес не найден.'); return; }
if (!in_array($method, $routes[$path], true)) {
    header('Allow: ' . implode(', ', $routes[$path]));
    failure(405, 'method_not_allowed', 'Способ запроса недоступен.');
    return;
}
require_once __DIR__ . '/session.php';
if (!secureRequest()) { failure(403, 'https_required', 'Требуется HTTPS.'); return; }
try {
    $config = require __DIR__ . '/config.php';
    startCrmSession($config);
    if (!isset($_SESSION['employee'])) { failure(401, 'authentication_required', 'Войдите в CRM.'); return; }
    $storage = $config['storage'];
    if (!in_array($storage, ['mysql', 'session'], true)) { throw new RuntimeException('CRM_STORAGE'); }
    $db = $storage === 'mysql' ? mysqlConnection($config['mysql']) : null;
    $workspace = hash('sha256', $config['workspace']);
    $employee = crmSessionEmployee($db, $workspace, $config);
    if (!$employee) { failure(401, 'authentication_required', 'Войдите в CRM.'); return; }
    $admin = crmIsAdmin($employee);
    if ($path === '/api/v1/status') {
        if ($db) {
            $db->query('SELECT revision FROM crm_workspaces LIMIT 0');
            foreach (array_unique([...array_values(FILTER_COLLECTIONS), 'crm_order_filter_params']) as $table) {
                $db->query("SELECT record_id FROM $table LIMIT 0");
            }
        }
        reply(200, ['status' => 'ok', 'mode' => 'prototype', 'storage' => $storage, 'databaseConnected' => $db !== null]);
        return;
    }
    if ($path === '/api/v1/revision') {
        if ($db) {
            $query = $db->prepare('SELECT revision FROM crm_workspaces WHERE id=?');
            $query->execute([$workspace]);
            $revision = (int) $query->fetchColumn();
        } else { $revision = $_SESSION['record']['revision'] ?? 0; }
        reply(200,['revision'=>$revision]);
        return;
    }
    $_SESSION['csrf'] ??= bin2hex(random_bytes(32));
    $fileScope = $db ? $workspace : hash('sha256', $_SESSION['csrf']);
    if ($path === '/api/v1/save-journal') {
        saveJournalRoute($method,$fileScope,$employee,$db,$workspace,$config);
        return;
    }
    if ($path === '/api/v1/openai') {
        if (!hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CRM_CSRF'] ?? '')) {
            failure(403, 'session_expired', 'Сессия изменилась. Войдите в CRM заново.'); return;
        }
        if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
            failure(415, 'content_type', 'Требуется формат JSON.'); return;
        }
        $raw = file_get_contents('php://input', false, null, 0, 1024 * 1024 + 1);
        if (strlen($raw) > 1024 * 1024) { failure(413, 'too_large', 'Сократите текст запроса к Мирке.'); return; }
        $input = json_decode($raw, false, 128, JSON_THROW_ON_ERROR);
        $id = $input->id ?? null;
        $action = $input->action ?? null;
        // Only text chat uses the employee's session. Keys, connection tests and
        // attachment lookup in the administrator's history stay admin-only.
        if (!$admin && ($action !== 'chat' || isset($input->attachmentMessageId))) {
            failure(403, 'permission_denied', 'Для этой операции нужны права администратора.'); return;
        }
        if (in_array($action, ['readPrompt','savePrompt'], true)) {
            session_write_close();
            reply(200, mirkaPromptRequest($input));
            return;
        }
        if (!is_string($id) || !preg_match('/\A[A-Za-z0-9_.:-]{1,128}\z/', $id)
            || !in_array($action, ['check','saveKey','chat'], true)) {
            failure(422, 'openai_input', 'Не удалось определить модель или действие.'); return;
        }
        if ($db) {
            $query = $db->prepare('SELECT settings FROM crm_workspaces WHERE id=?');
            $query->execute([$workspace]);
            $settings = $query->fetchColumn();
            $aiState = is_string($settings) ? json_decode($settings, false, 512, JSON_THROW_ON_ERROR) : null;
        } else { $aiState = $_SESSION['record']['state'] ?? null; }
        $model = crmOpenAiModel($aiState, $id);
        if (!$admin && (!$model || !crmStaffChatModel($aiState, $model))) {
            failure(403, 'openai_model_disabled', 'Модель недоступна. Обратитесь к администратору.'); return;
        }
        if ($action === 'check') {
            $candidate = $input->model ?? $model;
            if (!$candidate instanceof stdClass) {
                failure(404, 'openai_model_missing', 'Модель OpenAI не найдена.'); return;
            }
            $name = crmOpenAiModelName($candidate);
            $key = crmOpenAiKeyValue($input->key ?? null);
            if (isset($input->key) && $key === '') {
                failure(422, 'openai_key_format', 'Проверьте формат ключа проекта OpenAI.'); return;
            }
            $key = $key ?: crmOpenAiStoredKey($fileScope, $model ?? (object) ['id'=>$id]);
            session_write_close();
            crmOpenAiCall($key, $name);
            reply(200, ['ok'=>true]);
            return;
        }
        if (!$model) { failure(404, 'openai_model_missing', 'Сначала сохраните модель OpenAI в CRM.'); return; }
        $name = crmOpenAiModelName($model);
        if ($action === 'saveKey') {
            $key = crmOpenAiKeyValue($input->key ?? null);
            if ($key === '') { failure(422, 'openai_key_format', 'Проверьте формат ключа проекта OpenAI.'); return; }
            crmOpenAiSaveKey($fileScope, $id, $key);
            // A revision notifies other sessions that the model's key status has changed.
            if ($db) {
                $db->prepare('UPDATE crm_workspaces SET revision=revision+1 WHERE id=?')->execute([$workspace]);
            } else { $_SESSION['record']['revision']++; }
            session_write_close();
            reply(200, ['configured'=>true]);
            return;
        }
        if (($model->enabled ?? false) !== true || ($aiState->aiSettings->enabled ?? true) !== true) {
            failure(403, 'openai_model_disabled', 'Включите модель в настройках ИИ-помощника.'); return;
        }
        $messages = crmOpenAiMessages($input->messages ?? null);
        $attachmentMessageId = $input->attachmentMessageId ?? null;
        if ($attachmentMessageId !== null) {
            if (!$db || $name !== 'gpt-6.1-sol') {
                failure(422, 'openai_files_unavailable', 'Вложения доступны в рабочей CRM с моделью GPT-6.1 Sol.'); return;
            }
            $messages = crmOpenAiAttachFiles($messages, $input->messages, $attachmentMessageId, $aiState, $workspace);
        }
        $params = json_decode((string) ($model->extraParams ?? ''), true);
        $params = is_array($params) && !array_is_list($params) ? $params : [];
        $key = crmOpenAiStoredKey($fileScope, $model);
        session_write_close();
        $guidance = mirkaSystemPrompt();
        if ($name === 'gpt-6.1-sol') {
            $body = crmOpenAiSearchPayload($name, $messages, $params);
            $body['instructions'] = $guidance . "\n" . $body['instructions'];
            $answer = crmOpenAiSearchAnswer(crmOpenAiCall($key, $name, $body, true, $attachmentMessageId !== null));
        } else {
            array_unshift($messages, ['role'=>'system','content'=>$guidance]);
            $body = array_replace($params, ['model'=>$name, 'messages'=>$messages, 'stream'=>false]);
            $completion = crmOpenAiCall($key, $name, $body);
            $answer = ['text'=>$completion['choices'][0]['message']['content'] ?? null];
        }
        $text = $answer['text'];
        if (!is_string($text) || trim($text) === '') {
            failure(502, 'openai_empty', 'OpenAI не вернул текст ответа.'); return;
        }
        reply(200, $answer);
        return;
    }
    if ($fileRoute) {
        if (!$db) { failure(503, 'files_unavailable', 'Серверное хранение файлов недоступно.'); return; }
        if (in_array($method, ['PUT','DELETE'], true) && !hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CRM_CSRF'] ?? '')) {
            failure(403, 'session_expired', 'Сессия изменилась. Войдите в CRM заново.');
            return;
        }
        $isCard = ($fileRoute[3] ?? '') === 'card-files';
        $id = $isCard ? $fileRoute[4] : $fileRoute[2];
        $uploadKey = hash_hmac('sha256', session_id(), $config['salt']);
        if (!$admin) {
            $record = readWorkspace($db, $workspace);
            $staff = staffFromCurrentRecord($record, $employee, $config);
            if (in_array($method, ['GET','HEAD'], true) && !isset(crmScopedFileReferences($staff->view())[$id])) {
                failure(404, 'file_missing', 'Вложение не найдено.'); return;
            }
            if (in_array($method, ['PUT','DELETE'], true) && !$staff->view()->branches) {
                failure(403, 'permission_denied', 'Нет доступа к филиалу.'); return;
            }
        }
        session_write_close();
        taskFileRequest($db, $workspace, $id, $method, $isCard, $admin ? null : $uploadKey);
        return;
    }
    if ($method === 'GET') {
        $record = $db ? readWorkspace($db, $workspace) : ($_SESSION['record'] ?? ['revision' => 0, 'state' => null]);
        checkWorkspaceSession($record, $employee, $config);
        $response = workspaceResponse($record['state'],$record['revision'],$employee,$storage,$fileScope);
        $receiptId = $_GET['receipt'] ?? null;
        if (is_string($receiptId) && preg_match('/^[a-z0-9-]{16,64}$/iD',$receiptId)) {
            $response['receiptRevision'] = crmRecentReceipt($record['state'],$employee->id,$receiptId)->revision ?? null;
        }
        reply(200,$response);
        return;
    }
    if (!hash_equals($_SESSION['csrf'], $_SERVER['HTTP_X_CRM_CSRF'] ?? '')) {
        failure(403, 'session_expired', 'Сессия изменилась. Откройте макет заново.');
        return;
    }
    if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') {
        failure(415, 'content_type', 'Требуется формат JSON.'); return;
    }
    $limit = $config['max_save_mib'] * 1024 * 1024;
    $raw = file_get_contents('php://input', false, null, 0, $limit + 1);
    if (strlen($raw) > $limit) { failure(413, 'too_large', 'Объём данных превышает ' . $config['max_save_mib'] . ' МБ.'); return; }
    $request = json_decode($raw, false, 128, JSON_THROW_ON_ERROR);
    if (!is_int($request->revision ?? null) || $request->revision < 0 || !($request->state ?? null) instanceof stdClass
        || !is_string($request->requestId ?? null) || !preg_match('/^[a-z0-9-]{16,64}$/iD', $request->requestId)) {
        throw new InvalidArgumentException('Некорректная версия или формат сохранения.');
    }
    $sync = ($request->sync ?? false) === true;
    unset($request->state->_workspaceReceipts);
    $passwordChange = $request->passwordChange ?? null;
    unset($request->passwordChange);
    if ($passwordChange !== null && (!$admin || !$db || !$sync || !$passwordChange instanceof stdClass)) {
        throw new AccessDenied('Смена пароля недоступна.');
    }
    $hash = hash('sha256', $employee->id . "\n" . jsonText($request->state));
    if ($passwordChange !== null) {
        $hash = hash_hmac('sha256', $hash . $request->requestId . jsonText($passwordChange), $config['salt']);
    }
    $record = $db ? readWorkspace($db,$workspace) : ($_SESSION['record'] ?? ['revision'=>0,'state'=>null]);
    checkWorkspaceSession($record, $employee, $config);
    $receipt = crmRecentReceipt($record['state'],$employee->id,$request->requestId);
    if ($receipt) {
        if (!hash_equals($receipt->hash,$hash)) { throw new RevisionConflict(); }
        reply(200, $sync ? workspaceResponse($record['state'],$record['revision'],$employee,$storage,$fileScope) : ['revision'=>$receipt->revision]);
        return;
    }
    if ($request->revision !== $record['revision']) {
        $lastId = $record['lastRequest'] ?? $record['lastId'] ?? null;
        $lastHash = $record['lastHash'] ?? $record['hash'] ?? null;
        $replay = nextRevision($record['revision'],$lastId,$lastHash,$request,$hash);
        reply(200,$sync ? workspaceResponse($record['state'],$replay,$employee,$storage,$fileScope) : ['revision'=>$replay]);
        return;
    }
    // A failed attempt is independent of both the workspace write and its receipt.
    // Revision retries are handled by the client and are not failed saves.
    $guard = $admin ? null : new StaffWorkspace($record['state'],$employee);
    $audit = [$fileScope,$employee,$guard ? $guard->view() : $record['state'],$request->state,$request->requestId,$guard];
    if ($admin) {
        // These private conversations never round-trip through the admin browser.
        unset($request->state->_staffAiChats);
        if (isset($record['state']->_staffAiChats)) {
            $request->state->_staffAiChats = $record['state']->_staffAiChats;
        }
        if (isset($record['state']->employeePreferences) && !isset($request->state->employeePreferences)) {
            $request->state->employeePreferences = $record['state']->employeePreferences;
        }
        if (!is_array($request->state->employees ?? null)) { throw new InvalidArgumentException('Ожидается список сотрудников.'); }
        protectSavedEmployeeCredentials($request->state,$record['state'],$employee);
        if ($passwordChange !== null) {
            $changedEmployee = applyEmployeePasswordChange($request->state, $record['state'], $employee, $passwordChange, $config);
        }
    } else {
        $staff = $guard;
        $uploadKey = hash_hmac('sha256', session_id(), $config['salt']);
        $uploadIds = employeePendingFiles($workspace, $uploadKey, array_keys(crmScopedFileReferences($request->state)));
        $request->state = $staff->merge($request->state, $uploadIds);
    }
    crmOpenAiPrepareWorkspace($request->state, $record['state'], $fileScope);
    crmAssignOrderNumbers($record['state'],$request->state);
    if ($sync) { crmCheckNewOutflows($record['state'],$request->state); }
    crmRememberReceipt($record['state'],$request->state,$request,$employee->id,$hash);
    $split = splitState($request->state);
    crmCheckOrderPhotoLimit($record['state'],$request->state);
    if ($db) {
        $revision = saveWorkspaceWithTaskFiles($db, $workspace, $request, $hash, $split);
        if (isset($changedEmployee) && $changedEmployee->id === $employee->id) {
            $_SESSION['employeeKey'] = employeeSessionKey($changedEmployee, $config);
        }
    } else {
        $revision = nextRevision($record['revision'], $record['lastId'] ?? null, $record['hash'] ?? null, $request, $hash);
        $_SESSION['record'] = ['state' => $request->state, 'revision' => $revision, 'lastId' => $request->requestId, 'hash' => $hash];
        if (!session_write_close()) { throw new RuntimeException('Session write failed'); }
    }
    $audit = null;
    $response = $sync ? workspaceResponse($request->state,$revision,$employee,$storage,$fileScope) : ['revision'=>$revision];
    if (isset($changedEmployee)) { $response['passwordChanged'] = true; }
    reply(200, $response);
} catch (CrmOpenAiError $error) {
    failure($error->status, $error->reason, $error->getMessage());
} catch (OrderPhotoLimit $error) {
    saveJournalFailure($audit ?? null,'order_photo_limit',$error->getMessage());
    failure(422,'order_photo_limit',$error->getMessage());
} catch (OutflowConflict $error) {
    saveJournalFailure($audit ?? null,'outflow_conflict',$error->getMessage());
    failure(422,'outflow_conflict',$error->getMessage());
} catch (AccessDenied $error) {
    saveJournalFailure($audit ?? null,'permission_denied',$error->getMessage());
    failure(403, 'permission_denied', $error->getMessage());
} catch (RevisionConflict $error) {
    failure(409, 'stale_revision', 'Данные уже изменены в другой вкладке.');
} catch (JsonException | InvalidArgumentException $error) {
    saveJournalFailure($audit ?? null,'invalid_state','Неверный формат данных карточки или операции.');
    failure(422, 'invalid_state', 'Не удалось принять данные макета. Проверьте формат записей.');
} catch (Throwable $error) {
    saveJournalFailure($audit ?? null,'storage_unavailable','Сервер не смог записать изменения в хранилище.');
    error_log('CRM storage unavailable (' . get_class($error) . ', code ' . $error->getCode() . ')');
    failure(503, 'storage_unavailable', 'Хранилище PHP недоступно. Проверьте настройки сервера и наличие таблиц.');
}
