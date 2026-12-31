'use strict';

// Keep task binaries outside localStorage, but include them in a portable backup.
(function (root, factory) {
  const backup = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = backup;
  root.CRMTasksBackup = backup;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  const ZIP32_LIMIT = 0xffffffff;
  const encoder = new TextEncoder();
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let value = n;
    for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ value >>> 1 : value >>> 1;
    crcTable[n] = value >>> 0;
  }
  const tooLarge = () => { throw Error('Резервная копия слишком велика для ZIP. Сохраните вложения отдельно.'); };
  const checkSize = value => {
    if (!Number.isSafeInteger(value) || value < 0 || value >= ZIP32_LIMIT) tooLarge();
  };
  async function checksum(blob) {
    let crc = 0xffffffff;
    // Bounded reads avoid allocating a second copy of a 100 MB attachment.
    for (let offset = 0; offset < blob.size; offset += 1024 * 1024) {
      const bytes = new Uint8Array(await blob.slice(offset, offset + 1024 * 1024).arrayBuffer());
      for (const byte of bytes) crc = crcTable[(crc ^ byte) & 255] ^ crc >>> 8;
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  async function zip(entries) {
    if (entries.length >= 0xffff) tooLarge();
    const parts = [], directory = [];
    let offset = 0, directorySize = 0;
    for (const entry of entries) {
      const name = encoder.encode(entry.name), size = entry.blob.size;
      checkSize(size);
      if (name.length > 0xffff) tooLarge();
      checkSize(offset + 30 + name.length + size);
      checkSize(directorySize + 46 + name.length);
      const crc = await checksum(entry.blob);
      const local = new Uint8Array(30), lh = new DataView(local.buffer);
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true); // UTF-8 names, stored without compression.
      lh.setUint16(12, 0x0021, true); // 1980-01-01; no current date dependency.
      lh.setUint32(14, crc, true);
      lh.setUint32(18, size, true);
      lh.setUint32(22, size, true);
      lh.setUint16(26, name.length, true);
      parts.push(local, name, entry.blob);
      const central = new Uint8Array(46), ch = new DataView(central.buffer);
      ch.setUint32(0, 0x02014b50, true);
      ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true);
      ch.setUint16(14, 0x0021, true);
      ch.setUint32(16, crc, true);
      ch.setUint32(20, size, true);
      ch.setUint32(24, size, true);
      ch.setUint16(28, name.length, true);
      ch.setUint32(42, offset, true);
      directory.push(central, name);
      directorySize += central.length + name.length;
      offset += local.length + name.length + size;
    }
    checkSize(offset + directorySize + 22);
    const end = new Uint8Array(22), eh = new DataView(end.buffer);
    eh.setUint32(0, 0x06054b50, true);
    eh.setUint16(8, entries.length, true);
    eh.setUint16(10, entries.length, true);
    eh.setUint32(12, directorySize, true);
    eh.setUint32(16, offset, true);
    return new Blob([...parts, ...directory, end], {type: 'application/zip'});
  }
  async function create(snapshot, getFile) {
    if (!snapshot || typeof snapshot !== 'object' || Array.isArray(snapshot)) throw Error('Данные резервной копии недоступны.');
    const json = new Blob([JSON.stringify(snapshot, null, 2)], {type: 'application/json'});
    const files = new Map();
    function add(file) {
      if (!['indexeddb', 'server'].includes(file?.storage)) return;
      if (typeof file.blobId !== 'string' || !/^[A-Za-z0-9_-]{1,150}$/.test(file.blobId)
        || !Number.isSafeInteger(file.size) || file.size < 0) throw Error('Не удалось прочитать сведения о вложении резервной копии.');
      checkSize(file.size);
      const previous = files.get(file.blobId);
      if (previous && (previous.size !== file.size || previous.type !== file.type || previous.name !== file.name)) throw Error('Сведения о сохранённом вложении не совпадают. Резервная копия не создана.');
      files.set(file.blobId, {...file});
    }
    for (const board of snapshot.taskBoards || []) for (const task of board.tasks || []) {
      for (const message of task.messages || []) for (const file of message.attachments || []) add(file);
    }
    for (const message of snapshot.aiMessages || []) {
      for (const file of message.files || []) add(file);
    }
    for (const client of snapshot.clients || []) {
      for (const file of client.photos || []) add(file);
      for (const file of client.files || []) add(file);
    }
    for (const order of [...(snapshot.orders || []), ...(snapshot.deletedOrders || [])]) {
      for (const item of order.items || []) for (const file of item.photos || []) add(file);
    }
    if (!files.size) return {blob: json, filename: 'crm-demo-backup.json'};
    if (files.size + 2 >= 0xffff) tooLarge();
    const read = getFile || (file => root.CRMTasksFiles.get(file));
    const entries = [{name: 'crm-backup.json', blob: json}];
    for (const file of files.values()) {
      let blob;
      try { blob = await read(file); }
      catch { throw Error('Не удалось сохранить вложение «' + (file.name || file.blobId) + '» в резервную копию. Копия не создана.'); }
      if (!blob || typeof blob.slice !== 'function' || typeof blob.arrayBuffer !== 'function' || blob.size !== file.size) {
        throw Error('Вложение «' + (file.name || file.blobId) + '» отсутствует или повреждено. Копия не создана.');
      }
      entries.push({name: 'attachments/' + file.blobId, blob});
    }
    entries.push({name: 'README.txt', blob: new Blob([
      'Резервная копия CRM «Скупка»\n\n',
      'crm-backup.json — данные CRM. attachments/ — файлы чатов задач и Мирки, фото товаров и вложения клиентов.\n',
      'Для каждого вложения с типом хранилища server или indexeddb файл находится по пути attachments/<blobId>. ',
      'Оригинальное имя, тип и размер записаны рядом с blobId в crm-backup.json.\n',
      'Старые вложения dataUrl содержатся прямо в JSON.\n\n',
      'Сохраните весь архив, чтобы данные и файлы были в одной резервной копии. ',
      'Автоматический импорт этой резервной копии в интерфейсе пока не предусмотрен.\n'
    ], {type: 'text/plain;charset=utf-8'})});
    return {blob: await zip(entries), filename: 'crm-backup.zip'};
  }
  return Object.freeze({create});
});
