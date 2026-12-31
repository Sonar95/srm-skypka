'use strict';

// Binary attachments live outside the JSON CRM state so 100 MB files never fill localStorage.
(function (root, factory) {
  const model = typeof module === 'object' && module.exports ? require('./tasks-model.js') : root.CRMTasksModel;
  const api = factory(root, model);
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CRMTasksFiles = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root, model) {
  function isUploadTimeout(error) {
    return error?.name === 'AbortError' || error?.code === 'request_timeout' || error?.status === 408 || error?.status === 504;
  }
  function storageError(error) {
    if (error?.name === 'QuotaExceededError') return new Error('Недостаточно места в браузере для вложений. Освободите место или выберите файл меньшего размера. Сообщение не отправлено.');
    if (error?.name === 'SecurityError' || error?.name === 'InvalidStateError') return new Error('Хранилище файлов недоступно в этом браузере. Проверьте разрешение на хранение данных.');
    return error instanceof Error ? error : new Error('Не удалось сохранить вложения. Повторите попытку.');
  }
  function createStore(environment = root) {
    let opening = null;
    const BlobType = environment.Blob || root.Blob;
    // Preview is selected by startup after this module loads. Keep its files in
    // this page's memory and never open the working CRM's attachment database.
    const previewRecords = new Map();
    const previewActive = () => Boolean(environment.CRMPreview) && !environment.CRMServer;
    function open() {
      if (opening) return opening;
      opening = new Promise((resolve, reject) => {
        if (!environment.indexedDB) return reject(new Error('Этот браузер не поддерживает хранение файлов.'));
        let settled = false;
        const request = environment.indexedDB.open(environment.CRMServer ? 'skupka-php-task-files-' + environment.CRMServer.fileScope : 'skupka-crm-task-files', 1);
        request.onupgradeneeded = () => {
          if (!request.result.objectStoreNames.contains('files')) request.result.createObjectStore('files', { keyPath: 'blobId' });
        };
        request.onblocked = () => { settled = true; reject(new Error('Хранилище файлов занято другой вкладкой. Закройте старые вкладки CRM и повторите попытку.')); };
        request.onerror = () => { settled = true; reject(storageError(request.error)); };
        request.onsuccess = () => {
          const db = request.result;
          if (settled) { db.close(); return; }
          db.onversionchange = () => { db.close(); opening = null; };
          resolve(db);
        };
      }).catch(error => { opening = null; throw storageError(error); });
      return opening;
    }
    async function transaction(mode, work) {
      const db = await open();
      return new Promise((resolve, reject) => {
        let tx, result, failure;
        try {
          tx = db.transaction('files', mode);
          tx.oncomplete = () => resolve(result);
          tx.onabort = () => reject(storageError(failure || tx.error));
          tx.onerror = () => { failure = failure || tx.error; };
          result = work(tx.objectStore('files'), error => { failure = error; });
        } catch (error) {
          failure = error;
          if (tx) { try { tx.abort(); } catch (_) { reject(storageError(error)); } }
          else reject(storageError(error));
        }
      });
    }
    function newId(prefix = 'task-file-') {
      const crypto = environment.crypto || root.crypto;
      if (crypto?.randomUUID) return prefix + crypto.randomUUID();
      if (!crypto?.getRandomValues) throw new Error('Не удалось создать идентификатор вложения.');
      return prefix + Array.from(crypto.getRandomValues(new Uint8Array(24)), byte => byte.toString(16).padStart(2, '0')).join('');
    }
    const chunkSize = 1024 * 1024;
    function server() {
      const current = environment.CRMServer;
      return current?.mode === 'mysql' && typeof current.taskFileRequest === 'function' ? current : null;
    }
    function remoteReference({name, type, size, blobId}) {
      const route = blobId.startsWith('crm-file-') ? '/api/v1/card-files/' : '/api/v1/task-files/';
      return {name, type, size, storage: 'server', blobId, url: route + blobId};
    }
    function cardReference(file) {
      if (file?.storage !== 'server' || typeof file.blobId !== 'string' || !/^crm-file-[A-Za-z0-9_-]{16,128}$/.test(file.blobId)
        || file.url !== '/api/v1/card-files/' + file.blobId || typeof file.name !== 'string' || !file.name.trim()
        || file.name.length > 255 || /[\\/\u0000-\u001f]/.test(file.name) || !Number.isSafeInteger(file.size)
        || file.size < 0 || file.size > model.LIMITS.fileBytes || typeof file.type !== 'string' || !/^[a-z0-9.+-]+\/[a-z0-9.+-]+$/.test(file.type)) {
        return null;
      }
      return remoteReference(file);
    }
    async function sendChunk(backend, url, blob, start, end, keepOnTimeout) {
      const options = {method: 'PUT', body: blob.slice(start, end), headers: {'Content-Type': 'application/octet-stream'}};
      const path = url + '?size=' + blob.size + '&offset=' + start;
      let receipt;
      try { receipt = await backend.taskFileRequest(path, options); }
      catch (error) {
        if (keepOnTimeout && isUploadTimeout(error)) throw error;
        if (!(error.name === 'AbortError' || error instanceof TypeError || [502, 503, 504].includes(error.status))) throw error;
        receipt = await backend.taskFileRequest(path, options);
      }
      if (receipt?.offset !== end) throw new Error('Сервер не подтвердил загрузку части файла.');
    }
    async function putRemote(backend, records, keepOnTimeout = false, onProgress) {
      const uploaded = [];
      try {
        for (const record of records) {
          const reference = remoteReference(record);
          uploaded.push(reference);
          let start = 0;
          do {
            const end = Math.min(start + chunkSize, record.size);
            await sendChunk(backend, reference.url, record.blob, start, end, keepOnTimeout);
            start = end;
            onProgress?.(start,record.size);
          } while (start < record.size);
        }
        return uploaded;
      } catch (error) {
        if (!keepOnTimeout || !isUploadTimeout(error)) {
          await Promise.allSettled(uploaded.map(file => backend.taskFileRequest(file.url, {method: 'DELETE'})));
        }
        throw error;
      }
    }
    async function putBatch(files) {
      if (!Array.isArray(files) || files.length > model.LIMITS.filesPerMessage) throw new Error('Можно прикрепить до 3 файлов к сообщению.');
      const records = files.map(file => {
        const info = model.validateAttachmentInfo(file);
        if (!(file instanceof BlobType)) throw new Error('Не удалось прочитать содержимое файла.');
        const blobId = newId();
        return { ...info, blobId, blob: file, createdAt: new Date().toISOString() };
      });
      if (!records.length) return [];
      const backend = server();
      if (backend) return putRemote(backend, records);
      if (environment.CRMServer?.mode === 'mysql') throw new Error('Обновите CRM для загрузки вложений на сервер.');
      if (previewActive()) {
        const ids = new Set();
        for (const record of records) {
          if (previewRecords.has(record.blobId) || ids.has(record.blobId)) throw new Error('Не удалось создать уникальный идентификатор вложения.');
          ids.add(record.blobId);
        }
        for (const record of records) previewRecords.set(record.blobId, record);
      } else {
        await transaction('readwrite', store => {
          for (const record of records) store.add(record);
        });
      }
      return records.map(({ name, type, size, blobId }) => ({ name, type, size, storage: 'indexeddb', blobId }));
    }
    async function putCard(blob, name, {blobId = newId('crm-file-'), keepOnTimeout = false, onProgress} = {}) {
      const backend = server();
      if (!backend) throw new Error('Войдите в рабочую CRM для загрузки файла.');
      const record = cardReference(remoteReference({ name, type: blob.type || 'application/octet-stream', size: blob.size, blobId }));
      if (!record) throw new Error('Не удалось прочитать файл. Допустимый размер — до 100 МБ.');
      const [reference] = await putRemote(backend, [{...record, blob}], keepOnTimeout, onProgress);
      return reference;
    }
    async function get(file) {
      const checked = cardReference(file) || model.validateAttachment(file);
      if (checked.storage === 'server') {
        const backend = server();
        if (!backend) throw new Error('Для открытия вложения войдите в рабочую CRM.');
        const blob = await backend.taskFileRequest(checked.url, {responseType: 'blob'});
        if (!(blob instanceof BlobType) || blob.size !== checked.size) throw new Error('Размер вложения не совпадает с сохранённым.');
        return blob.slice(0, blob.size, checked.type);
      }
      if (checked.storage !== 'indexeddb') {
        const encoded = checked.dataUrl.slice(checked.dataUrl.indexOf(',') + 1);
        const decode = environment.atob || root.atob;
        const bytes = Uint8Array.from(decode(encoded), character => character.charCodeAt(0));
        return new BlobType([bytes], { type: checked.type });
      }
      const result = {};
      if (previewActive()) result.record = previewRecords.get(checked.blobId);
      else {
        await transaction('readonly', (store, fail) => {
          const request = store.get(checked.blobId);
          request.onsuccess = () => { result.record = request.result; };
          request.onerror = () => fail(request.error);
        });
      }
      const record = result.record;
      if (!record) throw new Error('Файл не найден в этом браузере. Вложения доступны там, где были сохранены.');
      if (!(record.blob instanceof BlobType) || record.blob.size !== checked.size || record.size !== checked.size || record.type !== checked.type || record.name !== checked.name) {
        throw new Error('Сохранённый файл повреждён или его данные изменились.');
      }
      return record.blob;
    }
    async function removeBatch(files) {
      if (!Array.isArray(files)) throw new Error('Не удалось прочитать список вложений.');
      const backend = server();
      const remote = files.filter(file => file.storage === 'server').map(file => cardReference(file) || model.validateAttachment(file));
      if (remote.length && backend) {
        await backend.whenSaved();
        await Promise.all(remote.map(file => backend.taskFileRequest(file.url, {method: 'DELETE'})));
      }
      const refs = files.filter(file => file.storage === 'indexeddb').map(file => model.validateAttachment(file));
      if (!refs.length) return;
      if (previewActive()) {
        for (const ref of refs) previewRecords.delete(ref.blobId);
      } else {
        await transaction('readwrite', store => {
          for (const ref of refs) store.delete(ref.blobId);
        });
      }
    }
    async function migrate(file) {
      const backend = server();
      const reference = model.validateAttachment(file);
      if (!backend || reference.storage === 'server') return null;
      const blob = await get(reference);
      const [migrated] = await putRemote(backend, [{...reference, blob, blobId: newId()}]);
      return migrated;
    }
    // Separate keys in the existing local file store. Each account sees only its own outstanding photos.
    function orderPhotoKey(orderId) {
      const backend = server();
      if (!backend?.employeeId || !orderId) throw Error('Карточка недоступна.');
      return 'order-photo-retry:' + backend.employeeId + ':' + orderId;
    }
    async function readOrderPhotos(orderId) {
      const key = orderPhotoKey(orderId);
      const result = {};
      await transaction('readonly', (store, fail) => {
        const request = store.get(key);
        request.onsuccess = () => { result.photos = request.result?.photos; };
        request.onerror = () => fail(request.error);
      });
      return result.photos || [];
    }
    async function storeOrderPhotos(orderId, photos) {
      const blobId = orderPhotoKey(orderId);
      await transaction('readwrite', store => {
        if (photos.length) store.put({blobId, photos});
        else store.delete(blobId);
      });
    }
    return Object.freeze({ putBatch, putCard, cardReference, get, removeBatch, migrate, isUploadTimeout, readOrderPhotos, storeOrderPhotos });
  }
  return Object.freeze({ ...createStore(), createStore });
});
