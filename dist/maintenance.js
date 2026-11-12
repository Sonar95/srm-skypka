'use strict';

// This page never loads app.js or seed data. It only edits an existing saved CRM.
(function (root) {
  const STORAGE_KEY = 'skupka-demo-v1';
  const BACKUP_PREFIX = 'skupka-orders-cash-backup-';
  const BACKUP_FORMAT = 'skupka-orders-cash-v1';
  // The owner authorized this specific cleanup. Never change this ID on rebuild.
  const CLEAR_REQUEST_ID = 'orders-cash-2026-11-11';
  const RECEIPT_KEY = 'skupka-completed-' + CLEAR_REQUEST_ID;
  const RECORD_KEYS = ['orders', 'deletedOrders', 'tx', 'transfers'];
  const NUMBERING_KEYS = ['orderNumberSequence', 'orderNumberingVersion'];
  const copy = value => JSON.parse(JSON.stringify(value));

  function readState(storage) {
    let raw;
    try { raw = storage.getItem(STORAGE_KEY); }
    catch { throw Error('Нет доступа к сохранённым данным. Очистка не выполнена.'); }
    if (raw === null) throw Error('В этом браузере нет сохранённой CRM. Откройте страницу в том браузере и по тому адресу, где находятся ваши заказы. Демонстрационные данные не загружались.');
    let state;
    try { state = JSON.parse(raw); }
    catch { throw Error('Сохранённые данные не читаются. Очистка остановлена, исходная запись не изменена.'); }
    if (!state || state.version !== 1 || !['orders', 'tx', 'accounts', 'templates', 'clients', 'branches'].every(key => Array.isArray(state[key])) ||
        ['deletedOrders', 'transfers'].some(key => state[key] !== undefined && !Array.isArray(state[key]))) {
      throw Error('Формат сохранённых данных не распознан. Очистка остановлена, исходная запись не изменена.');
    }
    return { raw, state };
  }

  function counts(state) {
    return Object.fromEntries(RECORD_KEYS.map(key => [key, (state[key] || []).length]));
  }

  function hasRecords(state) {
    return RECORD_KEYS.some(key => (state[key] || []).length > 0);
  }

  function writeState(storage, previous, next) {
    // Also detects writes from older versions without revision metadata.
    if (storage.getItem(STORAGE_KEY) !== previous.raw) throw Error('Данные изменились в другой вкладке. Обновите сведения и повторите действие.');
    const revision = Number(previous.state._meta?.revision) || 0;
    if (!Number.isSafeInteger(revision) || revision < 0 || revision >= Number.MAX_SAFE_INTEGER) throw Error('Не удалось проверить версию данных. Действие остановлено.');
    next._meta = { ...previous.state._meta, revision: revision + 1, schema: 2, updatedAt: new Date().toISOString(), writerId: 'maintenance-' + root.crypto.randomUUID() };
    const raw = JSON.stringify(next);
    try { storage.setItem(STORAGE_KEY, raw); }
    catch { throw Error('Не удалось сохранить изменения. Очистка не выполнена.'); }
    if (storage.getItem(STORAGE_KEY) !== raw) throw Error('Другая вкладка изменила данные во время сохранения. Закройте её и проверьте состояние CRM. Копия перед очисткой сохранена отдельно.');
    return next;
  }

  function clearRecords(storage, expectedRaw, requestId = null) {
    const previous = readState(storage);
    if (requestId && previous.state._maintenance?.completedRequests?.[requestId]) return { changed: false, state: previous.state };
    if (expectedRaw !== undefined && previous.raw !== expectedRaw) throw Error('После открытия подтверждения данные изменились. Проверьте обновлённые сведения и подтвердите очистку заново.');
    const changed = hasRecords(previous.state);
    if (!changed && !requestId) return { changed: false, state: previous.state };
    const createdAt = new Date().toISOString();
    const next = copy(previous.state);
    next._maintenance = { ...next._maintenance };
    if (changed) {
      const key = BACKUP_PREFIX + root.crypto.randomUUID();
      const backup = { format: BACKUP_FORMAT, createdAt, records: Object.fromEntries(RECORD_KEYS.map(name => [name, copy(previous.state[name] || [])])), numbering: Object.fromEntries(NUMBERING_KEYS.filter(name => Object.hasOwn(previous.state, name)).map(name => [name, previous.state[name]])) };
      const rawBackup = JSON.stringify(backup);
      try {
        if (storage.getItem(key) !== null) throw Error('Backup key collision');
        storage.setItem(key, rawBackup);
        if (storage.getItem(key) !== rawBackup) throw Error('Backup verification failed');
      } catch { throw Error('Не удалось сохранить копию перед очисткой. Заказы и касса не изменены.'); }
      next._maintenance.lastClear = { backupKey: key, createdAt, numberingResetVersion: 1 };
    }
    for (const name of RECORD_KEYS) next[name] = [];
    next.orderNumberSequence = 0;
    if (requestId) next._maintenance.completedRequests = { ...next._maintenance.completedRequests, [requestId]: createdAt };
    return { changed, state: writeState(storage, previous, next) };
  }

  function clearOnce(storage) {
    const previous = readState(storage);
    // A separate receipt also prevents an older tab/import from rearming this request.
    if (storage.getItem(RECEIPT_KEY) === 'done') return { changed: false, state: previous.state };
    const result = clearRecords(storage, previous.raw, CLEAR_REQUEST_ID);
    try {
      storage.setItem(RECEIPT_KEY, 'done');
      if (storage.getItem(RECEIPT_KEY) !== 'done') throw Error('Receipt verification failed');
    } catch { throw Error('Не удалось записать отметку о выполнении. Результат очистки сохранён; повторная очистка заблокирована. Освободите место и обновите страницу.'); }
    return result;
  }

  function readBackup(storage, state) {
    const key = state._maintenance?.lastClear?.backupKey;
    if (typeof key !== 'string' || !key.startsWith(BACKUP_PREFIX)) throw Error('Копия последней очистки не найдена.');
    let backup;
    try { backup = JSON.parse(storage.getItem(key)); } catch { /* Validated below. */ }
    if (backup?.format !== BACKUP_FORMAT || !RECORD_KEYS.every(name => Array.isArray(backup.records?.[name]))) throw Error('Копия последней очистки не читается. Данные CRM не изменены.');
    return backup;
  }

  function restoreRecords(storage) {
    const previous = readState(storage);
    if (hasRecords(previous.state)) throw Error('Уже появились новые заказы или операции. Восстановление остановлено, чтобы не заменить результаты тестирования.');
    const backup = readBackup(storage, previous.state);
    const next = copy(previous.state);
    for (const name of RECORD_KEYS) next[name] = copy(backup.records[name]);
    if (backup.numbering && typeof backup.numbering === 'object' && !Array.isArray(backup.numbering)) {
      for (const name of NUMBERING_KEYS) {
        if (Object.hasOwn(backup.numbering, name)) next[name] = backup.numbering[name];
        else delete next[name];
      }
    } else {
      // Older backups omitted the counter. Keep their numbering scheme and recover its maximum.
      next.orderNumberSequence = Math.max(0, ...[...next.orders, ...next.deletedOrders].map(order => Number.isSafeInteger(Number(order.no)) ? Number(order.no) : 0));
    }
    // Preserve edits to accounts, contracts and settings made after clearing.
    next._maintenance.lastClear = null;
    return writeState(storage, previous, next);
  }

  const api = { STORAGE_KEY, CLEAR_REQUEST_ID, RECEIPT_KEY, readState, counts, hasRecords, clearRecords, clearOnce, restoreRecords, readBackup };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CRMDataMaintenance = api;
  if (typeof document === 'undefined') return;
  if (!document.getElementById('clear')) return;

  const get = id => document.getElementById(id);
  let storage, currentRaw = null, confirmationRaw = null;
  try { storage = root.localStorage; } catch { /* readState reports the unavailable store. */ }
  function message(text, error = false) {
    get('result').textContent = text;
    get('result').className = error ? 'notice error' : 'notice';
    get('result').hidden = false;
  }
  function refresh() {
    get('confirmation').hidden = true;
    confirmationRaw = null;
    try {
      const { raw, state } = readState(storage), count = counts(state);
      currentRaw = raw;
      for (const key of RECORD_KEYS) get('count-' + key).textContent = String(count[key]);
      get('clear').disabled = !hasRecords(state);
      get('restore').hidden = !state._maintenance?.lastClear;
      get('restore').disabled = hasRecords(state);
      get('download').hidden = !state._maintenance?.lastClear;
      get('summary').hidden = false;
      get('empty').hidden = hasRecords(state);
      return state;
    } catch (error) {
      currentRaw = null;
      get('summary').hidden = true;
      get('clear').disabled = true;
      get('restore').hidden = true;
      get('download').hidden = true;
      get('empty').hidden = true;
      message(error.message, true);
      return null;
    }
  }
  get('refresh').onclick = () => { get('result').hidden = true; refresh(); };
  get('clear').onclick = () => {
    const state = refresh();
    if (state && hasRecords(state)) {
      confirmationRaw = currentRaw;
      get('confirmation').hidden = false;
      get('cancel').focus();
    }
  };
  get('cancel').onclick = () => { confirmationRaw = null; get('confirmation').hidden = true; get('clear').focus(); };
  get('confirm').onclick = () => {
    if (confirmationRaw === null) return;
    try {
      const result = clearRecords(storage, confirmationRaw);
      refresh();
      message(result.changed ? 'Заказы и денежные операции очищены во всех филиалах. Баланс кассы и каждого счёта — 0 ₽. Счета и шаблоны сохранены. Копия до очистки доступна ниже.' : 'Заказы и касса уже пусты. Ничего не изменено.');
    } catch (error) { refresh(); message(error.message, true); }
  };
  get('restore').onclick = () => {
    try { restoreRecords(storage); refresh(); message('Заказы и операции возвращены из копии. Текущие счета, шаблоны и настройки сохранены.'); }
    catch (error) { refresh(); message(error.message, true); }
  };
  get('download').onclick = () => {
    try {
      const backup = readBackup(storage, readState(storage).state);
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'crm-orders-cash-before-clear.json';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    } catch (error) { message(error.message, true); }
  };
  root.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY || event.key === null) {
      if (refresh()) message('Данные изменились в другой вкладке. Сведения обновлены; при необходимости выберите действие заново.');
    }
  });
  refresh();
})(globalThis);
