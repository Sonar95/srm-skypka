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
    recovery.href = 'maintenance.html?v=php-mysql-20261120-notices-removed'; recovery.className = 'btn';
    recovery.textContent = 'Проверить копию перед очисткой';
    const preview = document.createElement('a');
    preview.href = '?preview=1'; preview.className = 'btn primary';
    preview.textContent = 'Открыть макет без заказов';
    const actions = document.createElement('div');
    actions.className = 'flex gap6 wrap'; actions.append(preview, retry, recovery);
    panel.append(heading, detail, actions); host.append(panel);
  }
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(Error('Не удалось загрузить интерфейс. Проверьте соединение и повторите загрузку.'));
      document.body.append(script);
    });
  }
  try {
    // A preview never reads or clears an existing CRM, including damaged storage.
    const previewRequested = new URLSearchParams(location.search).get('preview') === '1';
    if (!previewRequested && document.documentElement?.dataset?.crmBackend === 'php') {
      await loadScript('preview.js?v=php-mysql-20261120');
      await loadScript('workspace-changes.js?v=php-mysql-20261211-live-sync');
      await loadScript('php-storage.js?v=2712-photo-retry-1');
      await globalThis.CRMPhpStorage.connect();
      await loadScript('app.js?v=3012-expense-journal-1');
      return;
    }
    if (previewRequested || localStorage.getItem(globalThis.CRMDataMaintenance.STORAGE_KEY) === null) {
      await loadScript('preview.js?v=php-mysql-20261120');
      await loadScript('app.js?v=3012-expense-journal-1');
      return;
    }
    const run = () => globalThis.CRMDataMaintenance.clearOnce(localStorage);
    const result = globalThis.navigator?.locks
      ? await navigator.locks.request('skupka-orders-cash-cleanup', run)
      : run();
    await loadScript('app.js?v=3012-expense-journal-1');
    if (result.changed && typeof globalThis.toast === 'function') globalThis.toast('Заказы и касса очищены. Балансы — 0 ₽. Счета и шаблоны сохранены.');
  } catch (error) {
    fail(error?.message || 'Не удалось прочитать сохранённые данные. Демонстрационные данные не загружались.');
  }
})();
