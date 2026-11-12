'use strict';

(async function () {
  const host = document.getElementById('app');
  function fail(message) {
    host.replaceChildren();
    const panel = document.createElement('main');
    panel.className = 'card';
    panel.style.cssText = 'width:calc(100% - 32px);max-width:640px;margin:32px auto;padding:24px';
    const heading = document.createElement('h1');
    heading.textContent = 'Данные CRM не загружены';
    const detail = document.createElement('p');
    detail.textContent = message;
    const retry = document.createElement('button');
    retry.className = 'btn'; retry.textContent = 'Повторить загрузку';
    retry.onclick = () => location.reload();
    const recovery = document.createElement('a');
    recovery.href = 'maintenance.html'; recovery.className = 'btn';
    recovery.textContent = 'Проверить копию перед очисткой';
    const actions = document.createElement('div');
    actions.className = 'flex gap6 wrap'; actions.append(retry, recovery);
    panel.append(heading, detail, actions); host.append(panel);
  }
  try {
    const run = () => globalThis.CRMDataMaintenance.clearOnce(localStorage);
    const result = globalThis.navigator?.locks
      ? await navigator.locks.request('skupka-orders-cash-cleanup', run)
      : run();
    const script = document.createElement('script');
    script.src = 'app.js?v=111-item-salary';
    script.onerror = () => fail('Не удалось загрузить интерфейс. Результат очистки сохранён, она не будет выполнена повторно.');
    script.onload = () => {
      if (result.changed && typeof globalThis.toast === 'function') globalThis.toast('Заказы и касса очищены. Балансы — 0 ₽. Счета и шаблоны сохранены.');
    };
    document.body.append(script);
  } catch (error) {
    fail(error?.message || 'Не удалось прочитать сохранённые данные. Демонстрационные данные не загружались.');
  }
})();
