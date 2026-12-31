(() => {
  'use strict';
  // Сохраняем незавершённый ввод при перерисовке настроек без записи в базу или localStorage.
  let saved, draft, pending, message = '', problem = false, conflict = false;
  const changed = () => saved && draft !== saved.prompt;
  window.addEventListener('beforeunload', event => {
    if (changed()) { event.preventDefault(); event.returnValue = true; }
  });
  function mount(request) {
    const card = document.querySelector('.ai-models-card');
    if (!card || card.querySelector('#mirkaPromptForm')) return;
    const form = document.createElement('form');
    form.id = 'mirkaPromptForm';
    form.className = 'mirka-prompt';
    form.innerHTML = `
      <div class="mirka-prompt-title">
        <h2><label for="mirkaPrompt">Системный промпт Мирки</label></h2>
        <span class="muted" data-count></span>
      </div>
      <p class="muted" id="mirkaPromptHint">Задайте роль Мирки, её задачи и стиль ответов. После сохранения новые инструкции действуют со следующего сообщения для всех сотрудников этой CRM.</p>
      <textarea id="mirkaPrompt" rows="10" aria-describedby="mirkaPromptHint" required disabled></textarea>
      <div class="mirka-prompt-actions">
        <button class="btn primary" type="submit" disabled>Сохранить промпт</button>
        <button class="btn" type="button" data-original disabled>Вернуть исходный текст</button>
      </div>
      <div class="mirka-prompt-feedback">
        <span role="status" aria-live="polite"></span>
        <button type="button" data-reload hidden>Загрузить сохранённую версию</button>
      </div>`;
    card.append(form);
    const field = form.querySelector('textarea'), reset = form.querySelector('[data-original]');
    const submit = form.querySelector('[type=submit]'), status = form.querySelector('[role=status]');
    const reload = form.querySelector('[data-reload]'), counter = form.querySelector('[data-count]');
    function update() {
      const current = draft ?? '';
      if (field.value !== current) field.value = current;
      const length = Array.from(current).length;
      const invalid = saved && (!current.trim() || length > saved.limit);
      field.disabled = !saved;
      field.readOnly = !!pending;
      submit.disabled = !!pending || !changed() || invalid || conflict;
      reset.disabled = !saved || !!pending || saved.defaultPrompt === current;
      submit.textContent = pending && saved ? 'Сохранение…' : 'Сохранить промпт';
      reload.hidden = !!pending || !(conflict || problem || changed());
      counter.textContent = saved ? length.toLocaleString('ru-RU') + ' / ' + saved.limit.toLocaleString('ru-RU') : '';
      status.textContent = pending ? (saved ? '' : 'Загружаем промпт…') :
        invalid ? (length > saved.limit ? 'Сократите текст до 12 000 символов.' : 'Промпт не может быть пустым.') :
        message || (changed() ? 'Есть несохранённые изменения' : '');
      status.classList.toggle('prompt-error', !!(invalid || problem));
    }
    function run(action) {
      if (!pending) {
        const input = action === 'savePrompt' ? { action, prompt: draft, version: saved.version } : { action };
        pending = Promise.resolve().then(() => request(input)).then(result => {
          if (typeof result?.prompt !== 'string' || !result.version) throw Error('Не удалось загрузить промпт.');
          saved = result;
          draft = result.prompt;
          conflict = problem = false;
          message = action === 'savePrompt' ? 'Промпт сохранён' : '';
        }).catch(error => {
          problem = true;
          if (error.status === 409 || error.code === 'stale_prompt') conflict = true;
          message = error.message || 'Ошибка соединения. Повторите попытку.';
        }).finally(() => { pending = null; });
      }
      update();
      pending.then(update);
    }
    field.oninput = () => {
      draft = field.value;
      if (!conflict) { problem = false; message = ''; }
      update();
    };
    reset.onclick = () => {
      draft = saved.defaultPrompt;
      if (!conflict) {
        problem = false;
        message = changed() ? 'Исходный текст подставлен. Нажмите «Сохранить промпт», чтобы применить его.' : '';
      }
      update();
    };
    reload.onclick = () => {
      if (changed() && !window.confirm('Заменить текущий текст сохранённой версией? Несохранённые правки будут потеряны.')) return;
      run('readPrompt');
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (!submit.disabled) run('savePrompt');
    };
    if (pending || !changed()) run('readPrompt');
    else update();
  }
  window.MirkaPrompt = {mount};
})();
