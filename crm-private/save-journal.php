<?php
declare(strict_types=1);

// Only fixed labels cross the audit boundary. Never store submitted values, request
// bodies, exception traces, free-form form messages or authentication material.
const SAVE_CLIENT_FIELDS = [
    'name'=>'ФИО клиента','phone'=>'Телефон клиента','noPhone'=>'Нет телефона','type'=>'Тип клиента','birthday'=>'Дата рождения',
    'passport'=>'Серия и номер паспорта','issued'=>'Кем выдан паспорт','code'=>'Код подразделения','address'=>'Адрес регистрации',
    'living'=>'Адрес проживания','source'=>'Источник клиента','files'=>'Вложения клиента','photos'=>'Фотографии клиента'
];
const SAVE_FIELD_NAMES = [
    'employee'=>'Ответственный сотрудник', 'client'=>'Клиент', 'branch'=>'Филиал', 'status'=>'Статус заказа',
    'start'=>'Начало комиссии', 'end'=>'Окончание комиссии', 'tariff'=>'Тариф', 'docs'=>'Документы',
    'no'=>'Номер заказа', 'created'=>'Дата создания', 'createdByName'=>'Автор заказа', 'type'=>'Тип заказа',
    'tags'=>'Пометки', 'color'=>'Цвет', 'custom'=>'Дополнительные поля', 'comments'=>'Комментарии',
    'operationHistory'=>'История операций', 'creationPayment'=>'Выплата', 'feePaid'=>'Оплаченная комиссия',
    'name'=>'Наименование товара', 'serial'=>'Серийный номер', 'description'=>'Описание и комплектация',
    'category'=>'Категория', 'specs'=>'Характеристики', 'storage'=>'Место хранения', 'photos'=>'Фотографии',
    'comment'=>'Предупреждение', 'price'=>'Цена на витрине', 'unitPrice'=>'Цена на витрине',
    'cost'=>'Сумма приёма', 'unitCost'=>'Сумма приёма', 'quantity'=>'Количество', 'batchMode'=>'Партия товара',
    'batchPriceMode'=>'Режим цены партии', 'pledgeCostMode'=>'Способ расчёта выплаты', 'pledgeBatchTotal'=>'Сумма за партию',
    'soldQuantity'=>'Продано', 'availableQuantity'=>'Остаток', 'returnedQuantity'=>'Возвращено',
    'writtenQuantity'=>'Списано', 'state'=>'Статус товара', 'sale'=>'Сумма продажи', 'saleDate'=>'Дата продажи',
    'commission'=>'Комиссия', 'commissionType'=>'Тип комиссии', 'consignTermDays'=>'Срок реализации',
    'consignReceivedAt'=>'Дата приёма', 'advanceTotal'=>'Аванс', 'advance'=>'Аванс',
    'purchasePending'=>'Состояние выплаты', 'repaid'=>'Погашено', 'items'=>'Товары', 'payment'=>'Финансовая операция'
];
const SAVE_FORM_REASONS = [
    'required'=>'Не заполнено обязательное поле.', 'invalid'=>'Значение поля не прошло проверку формы.',
    'quantity'=>'Количество должно быть целым числом от 1 до 1 000 000.',
    'processed'=>'Количество меньше уже обработанного количества товара.',
    'price'=>'Цена на витрине должна быть неотрицательной, с точностью до копеек.',
    'cost'=>'Некорректная сумма приёма или выплаты.', 'phone'=>'Не указан корректный телефон клиента.',
    'name'=>'Не указано наименование товара.', 'client'=>'Не указано ФИО клиента.',
    'funded'=>'Нельзя напрямую менять количество или сумму приёма уже оплаченного товара.',
    'locked'=>'Проданный или обработанный товар доступен только для просмотра.',
    'closed'=>'Заказ завершён. Сначала верните его в работу.',
    'changed'=>'Заказ изменился, пока карточка была открыта.',
    'conflict'=>'В другой сессии изменили те же данные. Не удалось объединить правки.',
    'dates'=>'Окончание комиссии должно быть позже даты начала.', 'tariff'=>'Некорректная ставка тарифа.',
    'term'=>'Срок реализации должен быть от 1 до 36 500 целых дней.',
    'commission'=>'Некорректная ставка комиссии магазина.', 'advance'=>'Некорректная сумма аванса.',
    'itemEmployee'=>'Не выбран ответственный за товар.',
    'itemAccess'=>'Ответственный за товар не имеет доступа к филиалу товара.',
    'employee'=>'Ответственный не выбран или недоступен в филиале.', 'payout'=>'Нет права на выплату в филиале.',
    'removeAccess'=>'Нет права удалять сохранённые товары из заказа.',
    'pending'=>'Сохранение заблокировано предыдущей ошибкой в этой вкладке.',
    'files'=>'Файлы карточки ещё не загружены.', 'deleted'=>'Карточка удалена.',
    'remove'=>'Нельзя удалить оплаченный или обработанный товар либо нет права на удаление.',
    'termAccess'=>'Нет права изменять срок реализации.'
];
const SAVE_EXPENSE_REASONS = [
    'expenseContextChanged'=>'Пока форма расхода была открыта, сменился сотрудник или филиал.',
    'expensePermission'=>'У сотрудника нет права провести расход в выбранном филиале.',
    'expenseStateChanged'=>'Данные изменились в другой вкладке. Нужно обновить страницу.',
    'expenseOrderChanged'=>'Заказ изменился, пока форма расхода была открыта.',
    'expenseOrderClosed'=>'Заказ завершён. Его нужно вернуть в работу.',
    'expenseOrderUnavailable'=>'Выбранный заказ больше недоступен.',
    'expenseOrderNumber'=>'Указан некорректный номер заказа.',
    'expenseOrderAmbiguous'=>'По указанному номеру найдено несколько заказов. Нужно выбрать заказ из списка.',
    'expenseOrderMissing'=>'Заказ с указанным номером недоступен в этом филиале.',
    'expenseAmountInvalid'=>'Указана некорректная сумма расхода.',
    'expenseAmountFormat'=>'Сумма расхода должна быть указана в рублях и копейках.',
    'expenseAmountTooLarge'=>'Сумма расхода слишком велика.',
    'expenseAmountRequired'=>'Сумма расхода должна быть больше нуля.',
    'expensePurpose'=>'Не указано основание расхода.',
    'expenseEmployee'=>'Ответственный сотрудник не выбран или недоступен в этом филиале.',
    'expensePartTotal'=>'Сумма по способам оплаты не совпадает с суммой расхода.',
    'expenseMethod'=>'Не выбран способ выплаты.',
    'expenseNoBankAccount'=>'В филиале нет действующего расчётного счёта.',
    'expenseBankAccount'=>'Не выбран действующий расчётный счёт филиала.',
    'expenseBankBalance'=>'Недостаточно средств на выбранном расчётном счёте.',
    'expenseCashBalance'=>'Недостаточно наличных в кассе филиала.',
    'expenseCardBalance'=>'Недостаточно средств по способу «Карта / СБП».',
    'expenseBrowserStorage'=>'Браузер не смог сохранить изменения расхода.',
    'expenseFormError'=>'Не удалось завершить проверку формы расхода.'
];

function saveFieldLabel(string $field, int $position = 0): string {
    $label = SAVE_FIELD_NAMES[$field] ?? 'Другое поле';
    if (!$position) { return $label; }
    return 'Товар ' . $position . ' · ' . ($field === 'employee' ? 'Ответственный за товар' : $label);
}

// Independent of workspace revisions and of the failed transaction. Readers see
// either the previous complete file or its atomic replacement.
function saveJournalFile(string $workspace, ?array $add = null, bool $clear = false): array {
    $directory = __DIR__ . '/save-journal';
    $file = $directory . '/' . hash('sha256', $workspace) . '.json';
    $read = static function () use ($file): array {
        clearstatcache(true, $file);
        if (!is_file($file)) { return []; }
        return json_decode(file_get_contents($file), true, 16, JSON_THROW_ON_ERROR);
    };
    if (!$clear && !$add) { return $read(); }
    if (!is_dir($directory) && !@mkdir($directory,0700,true) && !is_dir($directory)) { throw new RuntimeException('Audit directory'); }
    $lock = fopen($file . '.lock', 'c');
    if (!$lock) { throw new RuntimeException('Audit lock'); }
    try {
        if (!flock($lock, LOCK_EX)) { throw new RuntimeException('Audit lock'); }
        $rows = $clear ? [] : $read();
        $ids = array_fill_keys(array_column($rows,'id'), true);
        $fresh = array_filter($add ?? [], static fn ($row) => !isset($ids[$row['id']]));
        if (!$clear && !$fresh) { return $rows; }
        $rows = array_slice(array_merge(array_values($fresh),$rows),0,2500);
        $data = jsonText($rows);
        $tmp = $file . '.' . bin2hex(random_bytes(8));
        if (file_put_contents($tmp,$data) !== strlen($data) || !rename($tmp,$file)) {
            throw new RuntimeException('Audit write');
        }
        return $rows;
    } finally {
        if (isset($tmp) && is_file($tmp)) { @unlink($tmp); }
        fclose($lock);
    }
}

function saveJournalRow(stdClass $actor, string $branch, ?stdClass $order, array $fields, string $reason, string $code, string $requestId, string $source, string $action = 'Ошибка сохранения'): array {
    $id = hash('sha256', jsonText([$actor->id, $requestId, $order->id ?? '', $source]));
    return [
        'id'=>'failed-'.substr($id,0,32), 'time'=>gmdate('Y-m-d\TH:i:s\Z'),
        'employeeId'=>$actor->id, 'actor'=>$actor->name ?? 'Admin', 'login'=>$actor->login ?? 'Admin',
        'branch'=>$branch, 'order'=>$order->id ?? null, 'orderNo'=>$order->no ?? null,
        'failed'=>true, 'action'=>$action, 'code'=>$code, 'source'=>$source,
        'fields'=>array_slice(array_values(array_unique($fields)),0,60), 'reason'=>$reason
    ];
}

function saveOrderDiff(?stdClass $before, stdClass $after): array {
    $out = [];
    foreach (crmChanges($before ?? new stdClass(),$after,['items','operationHistory']) as $key) {
        $out[] = saveFieldLabel((string)$key);
    }
    $old = crmIndex($before->items ?? []);
    foreach ($after->items ?? [] as $n=>$item) {
        if (!$item instanceof stdClass) { continue; }
        $id = $item->id ?? '';
        $prior = $old[$id] ?? null;
        if (!$prior) { $out[] = 'Добавление товара '.($n+1); }
        foreach (crmChanges($prior ?? new stdClass(),$item,['id']) as $key) {
            if (($prior->$key ?? '') === '' && ($item->$key ?? '') === '') { continue; }
            $out[] = saveFieldLabel((string)$key,$n+1);
        }
        unset($old[$id]);
    }
    if ($old) { $out[] = 'Удаление товара'; }
    return array_values(array_unique($out));
}

function saveJournalFailure(?array $context, string $code, string $reason): void {
    if (!$context) { return; }
    try {
        [$scope,$actor,$view,$input,$requestId,$guard] = $context;
        $branches = array_column($view->branches ?? [],'id');
        $before = crmIndex($view->orders ?? []);
        $clients = crmIndex($view->clients ?? []);
        $newClients = crmIndex($input->clients ?? []);
        $changes = [];
        foreach ($input->orders ?? [] as $o) {
            if (!$o instanceof stdClass || !is_string($o->id ?? null)) { continue; }
            $old = $before[$o->id] ?? null;
            $branch = $old->branch ?? $o->branch ?? '';
            if (!in_array($branch,$branches,true)) { continue; }
            $fields = saveOrderDiff($old,$o);
            if ($fields || ($guard->auditOrder ?? null) === $o->id) { $changes[$o->id]=[$branch,$old,$fields]; }
        }
        foreach ($input->deletedOrders ?? [] as $o) {
            $old = $before[$o->id ?? ''] ?? null;
            if ($old) { $changes[$old->id]=[$old->branch,$old,['Удаление заказа']]; }
        }
        $ledger = crmIndex($view->tx ?? []);
        foreach ($input->tx ?? [] as $tx) {
            $old = $before[$tx->order ?? ''] ?? null;
            if (!$old || crmSame($ledger[$tx->id ?? ''] ?? null,$tx)) { continue; }
            $changes[$old->id] ??= [$old->branch,$old,[]];
            $changes[$old->id][2][]='Финансовая операция';
        }
        // A client can have multiple orders. Resolve the edited card from the
        // new journal references, never from the order of rows in the table.
        $known = array_fill_keys(array_column($view->journal ?? [],'id'),true);
        $references = [];
        foreach ($input->journal ?? [] as $entry) {
            $id = $entry->order ?? null;
            if (!is_string($id) || !isset($before[$id]) || isset($known[$entry->id ?? ''])) { continue; }
            $references[$id] = true;
        }
        $byClient = [];
        foreach ($before as $id=>$old) { $byClient[$old->client ?? ''][$id] = true; }
        foreach ($clients as $cid=>$client) {
            if (!isset($newClients[$cid]) || crmSame($client,$newClients[$cid])) { continue; }
            $linked = $byClient[$cid] ?? [];
            $targets = array_intersect_key($linked,$changes) ?: array_intersect_key($linked,$references);
            if (!$targets && count($linked) === 1) { $targets=$linked; }
            foreach ($targets as $id=>$_) {
                $changes[$id] ??= [$before[$id]->branch,$before[$id],[]];
                foreach (crmChanges($client,$newClients[$cid]) as $key) {
                    if (($client->$key ?? '') === '' && ($newClients[$cid]->$key ?? '') === '') { continue; }
                    $changes[$id][2][] = SAVE_CLIENT_FIELDS[$key] ?? 'Данные клиента';
                }
            }
        }
        $rows=[];
        $blocked = $guard->auditOrder ?? null;
        if (!$changes && $branches) { $changes[] = [$branches[0],null,['Общие данные CRM']]; }
        foreach ($changes as $id=>[$branch,$order,$fields]) {
            $why = $reason;
            if ($blocked && $id !== $blocked && isset($changes[$blocked])) {
                $why = $changes[$blocked][0] === $branch && isset($before[$blocked])
                    ? 'Сохранение отклонено из-за ошибки в заказе №'.$before[$blocked]->no.'.'
                    : 'Сохранение отклонено из-за ошибки в другой карточке.';
            }
            $rows[]=saveJournalRow($actor,$branch,$order,$fields,$why,$code,$requestId,'Сервер');
            if (count($rows)>=100) { break; }
        }
        saveJournalFile($scope,$rows);
    } catch (Throwable $error) { error_log('CRM save audit failed: '.get_class($error)); }
}

function saveJournalRoute(string $method, string $scope, stdClass $actor, ?PDO $db, string $workspace, array $config): void {
    if ($method !== 'GET' && !hash_equals($_SESSION['csrf'],$_SERVER['HTTP_X_CRM_CSRF'] ?? '')) {
        throw new AccessDenied('Обновите страницу.');
    }
    if ($method === 'DELETE') {
        if (!crmIsAdmin($actor)) { throw new AccessDenied('Очищать журнал может только администратор.'); }
        saveJournalFile($scope,[],true);
        reply(200,['cleared'=>true]);
        return;
    }
    if ($method === 'GET') {
        if (!crmEmployeePermission($actor,'journal')) { throw new AccessDenied('Нет доступа к журналу.'); }
        $rows=saveJournalFile($scope);
        if (!crmIsAdmin($actor)) {
            $rows=array_filter($rows,static fn ($row)=>($actor->allBranches ?? false)===true || in_array($row['branch'],$actor->branches ?? [],true));
        }
        reply(200,['rows'=>array_values($rows)]);
        return;
    }
    $raw = file_get_contents('php://input',false,null,0,8193);
    if (strlen($raw)>8192 || explode(';',$_SERVER['CONTENT_TYPE'] ?? '')[0]!=='application/json') {
        throw new InvalidArgumentException();
    }
    $event=json_decode($raw,false,8,JSON_THROW_ON_ERROR);
    $code=$event->code ?? '';
    $expense = is_string($code) && isset(SAVE_EXPENSE_REASONS[$code]);
    $reason = is_string($code) ? (SAVE_EXPENSE_REASONS[$code] ?? SAVE_FORM_REASONS[$code] ?? null) : null;
    $orderId = $event->order ?? '';
    if ($reason === null || !is_string($orderId) || !is_string($event->requestId ?? null)
        || !preg_match('/^[a-z0-9-]{16,64}$/iD',$event->requestId) || !is_array($event->fields ?? null)) {
        throw new InvalidArgumentException();
    }
    $record=$db ? readWorkspace($db,$workspace) : $_SESSION['record'];
    checkWorkspaceSession($record,$actor,$config);
    $state=$record['state'];
    $view=crmIsAdmin($actor)?$state:(new StaffWorkspace($state,$actor))->view();
    $order=crmIndex($view->orders)[$orderId] ?? null;
    $branch=$order->branch ?? $event->branch ?? '';
    if (($orderId !== '' && !$order) || !in_array($branch,array_column($view->branches,'id'),true)) {
        throw new AccessDenied('Нет доступа к карточке.');
    }
    if ($expense) {
        saveJournalFile($scope,[saveJournalRow($actor,$branch,$order,[],$reason,$code,$event->requestId,'Форма','Ошибка расхода')]);
        reply(200,['recorded'=>true]);
        return;
    }
    $fields=[];
    foreach (array_slice($event->fields,0,60) as $field) {
        if (is_string($field) && str_starts_with($field,'c_')) {
            $fields[]=SAVE_CLIENT_FIELDS[substr($field,2)] ?? 'Данные клиента';
            continue;
        }
        if (!is_string($field) || !preg_match('/^(?:(\d{1,4})\.)?([a-zA-Z]+)$/D',$field,$m) || !isset(SAVE_FIELD_NAMES[$m[2]])) { continue; }
        $fields[]=saveFieldLabel($m[2],(int)$m[1]);
    }
    saveJournalFile($scope,[saveJournalRow($actor,$branch,$order,$fields,$reason,$code,$event->requestId,'Форма')]);
    reply(200,['recorded'=>true]);
}
