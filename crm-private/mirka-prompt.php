<?php
declare(strict_types=1);

// Только текст роли. Правила поиска и обработки вложений добавляет адаптер модели.
const MIRKA_PROMPT_DEFAULT = <<<'PROMPT'
Ты Мирка, помощник в CRM «Скупка». Здесь сотрудники принимают и оценивают технику, оформляют заказы на выкуп и комиссию, ведут каталог, продажи и кассу. Отвечай по-русски, коротко и по делу.

Помогай разобраться в этапах заказа, подготовить ответ клиенту, сравнить предложения и рассчитать сумму выкупа, комиссию или маржу. Для оценки техники уточняй модель, состояние, комплектность и дефекты, если этих данных не хватает. Различай цену объявления, ожидаемую цену продажи и сумму выкупа. Показывай расчёт и явно отмечай допущения.

У тебя нет прямого доступа к заказам, остаткам, кассе или другим CRM. Используй сведения, которые сотрудник сообщил или приложил к сообщению. Не выдумывай цены, тарифы и данные клиентов. Не утверждай, что изменила заказ или провела операцию.
PROMPT;
const MIRKA_PROMPT_LIMIT = 12000;
const MIRKA_PROMPT_PATH = __DIR__.'/mirka-system-prompt.txt';

function mirkaSystemPrompt(): string {
    if (!is_file(MIRKA_PROMPT_PATH)) return MIRKA_PROMPT_DEFAULT;
    $text = file_get_contents(MIRKA_PROMPT_PATH);
    if ($text === false || $text === '') throw new RuntimeException('Cannot read Mirka prompt');
    return $text;
}

function mirkaPromptInfo(string $text): array {
    return ['prompt'=>$text, 'defaultPrompt'=>MIRKA_PROMPT_DEFAULT,
        'limit'=>MIRKA_PROMPT_LIMIT, 'version'=>hash('sha256', $text)];
}

// Оба вызова выполняются после проверки сессии, прав администратора и CSRF.
function mirkaPromptRequest(stdClass $input): array {
    if ($input->action === 'readPrompt') return mirkaPromptInfo(mirkaSystemPrompt());
    $text = $input->prompt ?? null;
    if (!is_string($text) || preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F]/', $text)
        || !preg_match('/[^\s\p{Z}\p{Cf}]/u', $text)) {
        throw new CrmOpenAiError(422,'empty_prompt','Введите системный промпт или верните исходный текст.');
    }
    $text = trim(str_replace(["\r\n", "\r"], "\n", $text));
    if (mb_strlen($text, 'UTF-8') > MIRKA_PROMPT_LIMIT) {
        throw new CrmOpenAiError(422,'long_prompt','Сократите промпт до 12 000 символов.');
    }
    $lock = fopen(MIRKA_PROMPT_PATH.'.lock','c');
    if (!$lock || !flock($lock, LOCK_EX)) throw new RuntimeException('Cannot lock Mirka prompt');
    try {
        clearstatcache(true, MIRKA_PROMPT_PATH);
        $current = mirkaSystemPrompt();
        if (!is_string($input->version ?? null) || !hash_equals(hash('sha256',$current),$input->version)) {
            throw new CrmOpenAiError(409,'stale_prompt','Промпт уже изменён. Скопируйте свои правки и загрузите сохранённую версию.');
        }
        if ($current !== $text) {
            $tmp = tempnam(__DIR__, 'prompt-');
            if (!$tmp || file_put_contents($tmp, $text) !== strlen($text) || !rename($tmp, MIRKA_PROMPT_PATH)) {
                throw new RuntimeException('Cannot write Mirka prompt');
            }
        }
        return mirkaPromptInfo($text);
    } finally {
        if (isset($tmp) && $tmp && is_file($tmp)) unlink($tmp);
        fclose($lock);
    }
}
