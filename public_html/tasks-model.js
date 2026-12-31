'use strict';

// Shared task rules. Callers own persistence and rollback of the complete CRM state.
(function (root, factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  root.CRMTasksModel = model;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const COLORS = Object.freeze(['neutral', 'black', 'green', 'yellow', 'red']);
  const EMOJIS = Object.freeze(['👍', '❤️', '🎉', '👀', '✅', '🤔', '😀', '😂', '😊', '🙌', '👏', '🔥', '💪', '🙏', '🚀']);
  const LIMITS = Object.freeze({
    boardName: 80, columnName: 80, taskTitle: 300, messageText: 10000,
    fileBytes: 100 * 1024 * 1024, inlineFileBytes: 1024 * 1024, filesPerMessage: 3, totalFileBytes: 1536 * 1024
  });
  const FILE_TYPES = new Set([
    'application/octet-stream', 'application/pdf', 'text/plain', 'text/csv',
    'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/bmp',
    'application/zip', 'application/x-zip-compressed', 'application/x-7z-compressed',
    'application/vnd.rar', 'application/x-rar-compressed', 'application/msword',
    'application/vnd.ms-excel', 'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/vnd.oasis.opendocument.text', 'application/vnd.oasis.opendocument.spreadsheet'
  ]);
  const fail = message => { throw new Error(message); };
  const isAdmin = employee => employee.role === 'Администратор' || (employee.permissions || []).includes('all');
  const hasBranch = (employee, branchId) => employee.allBranches === true || (employee.branches || []).includes(branchId);
  const active = record => record && !record.archived && !record.disabled && record.active !== false;
  function text(value, label, max, optional = false) {
    if (typeof value !== 'string') fail('Укажите ' + label + '.');
    const result = value.trim();
    if ((!optional && !result) || result.length > max || /\u0000/.test(result)) {
      fail('Поле «' + label + '» ' + (!result ? 'не должно быть пустым.' : 'должно содержать не больше ' + max + ' символов.'));
    }
    return result;
  }
  function boards(state) {
    if (!state || typeof state !== 'object') fail('Данные CRM недоступны.');
    if (state.taskBoards !== undefined && !Array.isArray(state.taskBoards)) fail('Не удалось прочитать рабочие столы.');
    return state.taskBoards || [];
  }
  function context(state, ctx) {
    boards(state);
    const actor = (state.employees || []).find(employee => employee.id === ctx?.employeeId);
    const branch = (state.branches || []).find(item => item.id === ctx?.branchId);
    if (!active(actor)) fail('Войдите в активный аккаунт сотрудника.');
    if (!active(branch)) fail('Этот филиал больше недоступен.');
    if (!isAdmin(actor) && !hasBranch(actor, branch.id)) fail('У сотрудника нет доступа к этому филиалу.');
    if (typeof ctx.now !== 'string' || !Number.isFinite(Date.parse(ctx.now))) fail('Не удалось определить время действия.');
    if (typeof ctx.id !== 'function') fail('Не удалось создать идентификатор.');
    return { actor, branch, at: new Date(ctx.now).toISOString(), id: ctx.id };
  }
  function boardFor(state, ctx, boardId) {
    const access = context(state, ctx);
    const board = boards(state).find(item => item.id === boardId);
    if (!board || board.branch !== access.branch.id) fail('Рабочий стол недоступен в этом филиале. Обновите страницу.');
    if (!Array.isArray(board.columns) || !Array.isArray(board.tasks)) fail('Не удалось прочитать рабочий стол.');
    return { ...access, board };
  }
  function taskFor(state, ctx, boardId, taskId, allowArchived = false) {
    const access = boardFor(state, ctx, boardId);
    const task = access.board.tasks.find(item => item.id === taskId);
    if (!task) fail('Задача больше недоступна. Обновите страницу.');
    if (!allowArchived && task.archivedAt) fail('Сначала восстановите задачу из архива.');
    return { ...access, task };
  }
  function columnFor(board, id) {
    const column = board.columns.find(item => item.id === id);
    if (!column) fail('Категория больше недоступна. Выберите другую категорию.');
    return column;
  }
  function idFactory(state, create) {
    const used = new Set();
    for (const board of boards(state)) {
      used.add(board.id);
      for (const column of board.columns || []) used.add(column.id);
      for (const task of board.tasks || []) {
        used.add(task.id);
        used.add(task.columnId); // Archived tasks may retain a deleted category ID.
        for (const message of task.messages || []) {
          used.add(message.id);
          for (const file of message.attachments || []) used.add(file.id);
        }
      }
    }
    return () => {
      const id = create();
      if (typeof id !== 'string' || !/^[A-Za-z0-9_-]{1,128}$/.test(id) || used.has(id)) fail('Не удалось создать уникальный идентификатор. Повторите действие.');
      used.add(id);
      return id;
    };
  }
  function dueDate(value) {
    if (value === '' || value === undefined || value === null) return '';
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) fail('Укажите корректную дату выполнения.');
    const date = new Date(value + 'T12:00:00.000Z');
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value || value.slice(0, 4) === '0000') fail('Укажите корректную дату выполнения.');
    return value;
  }
  function taskFields(state, branchId, data, existing = null) {
    if (!data || typeof data !== 'object') fail('Заполните задачу.');
    const merged = existing ? { ...existing, ...data } : data;
    const title = text(merged.title, 'Название задачи', LIMITS.taskTitle);
    const due = dueDate(merged.due);
    const color = merged.color === undefined ? 'neutral' : merged.color;
    if (!COLORS.includes(color)) fail('Выберите доступный цвет задачи.');
    const assignee = merged.assignee === undefined || merged.assignee === null ? '' : merged.assignee;
    if (typeof assignee !== 'string') fail('Выберите сотрудника.');
    if (assignee) {
      const employee = (state.employees || []).find(item => item.id === assignee);
      if (!active(employee) || (!isAdmin(employee) && !hasBranch(employee, branchId))) fail('Выбранный сотрудник недоступен в этом филиале.');
    }
    return { title, due, color, assignee };
  }
  function uniqueName(items, name, ignoreId, label) {
    if (items.some(item => item.id !== ignoreId && item.name.trim().toLocaleLowerCase('ru') === name.toLocaleLowerCase('ru'))) {
      fail(label + ' с таким названием уже существует.');
    }
  }
  function createBoard(state, ctx, data) {
    const access = context(state, ctx);
    const name = text(data?.name, 'Название рабочего стола', LIMITS.boardName);
    uniqueName(boards(state).filter(item => item.branch === access.branch.id), name, '', 'Рабочий стол');
    const id = idFactory(state, access.id);
    const board = { id: id(), branch: access.branch.id, name, authorId: access.actor.id, authorName: access.actor.name,
      createdAt: access.at, updatedAt: access.at,
      columns: ['Рабочие задачи', 'В работе', 'Готово'].map(columnName => ({ id: id(), name: columnName })), tasks: [] };
    if (!state.taskBoards) state.taskBoards = [];
    state.taskBoards.push(board);
    return board;
  }
  function renameBoard(state, ctx, boardId, data) {
    const { board, branch, at } = boardFor(state, ctx, boardId);
    const name = text(data?.name, 'Название рабочего стола', LIMITS.boardName);
    uniqueName(boards(state).filter(item => item.branch === branch.id), name, board.id, 'Рабочий стол');
    board.name = name; board.updatedAt = at;
    return board;
  }
  function removeBoard(state, ctx, boardId, expectedUpdatedAt) {
    const { board, actor } = boardFor(state, ctx, boardId);
    if (!isAdmin(actor) && !actor.permissions?.includes('taskBoardDelete')) fail('Нет права удалять рабочие столы.');
    if (board.updatedAt !== expectedUpdatedAt) fail('Рабочий стол изменился. Откройте подтверждение заново.');
    state.taskBoards = state.taskBoards.filter(item => item !== board);
    return board;
  }
  function createColumn(state, ctx, boardId, data) {
    const { board, id: create, at } = boardFor(state, ctx, boardId);
    const name = text(data?.name, 'Название категории', LIMITS.columnName);
    uniqueName(board.columns, name, '', 'Категория');
    const column = { id: idFactory(state, create)(), name };
    board.columns.push(column); board.updatedAt = at;
    return column;
  }
  function renameColumn(state, ctx, boardId, columnId, data) {
    const { board, at } = boardFor(state, ctx, boardId);
    const column = columnFor(board, columnId);
    const name = text(data?.name, 'Название категории', LIMITS.columnName);
    uniqueName(board.columns, name, column.id, 'Категория');
    column.name = name; board.updatedAt = at;
    return column;
  }
  function removeColumn(state, ctx, boardId, columnId, data = {}) {
    const { board, actor, at } = boardFor(state, ctx, boardId);
    if (!isAdmin(actor) && !actor.permissions?.includes('taskCategoryDelete')) fail('Нет права удалять категории задач.');
    const column = columnFor(board, columnId);
    if (!data || typeof data !== 'object' || Array.isArray(data) || 'moveToColumnId' in data) {
      fail('Подтверждение удаления устарело. Откройте его заново.');
    }
    const removedTasks = board.tasks.filter(task => task.columnId === column.id && !task.archivedAt);
    if (data.expectedTaskIds !== undefined) {
      const expected = data.expectedTaskIds;
      if (!Array.isArray(expected) || expected.some(id => typeof id !== 'string')
        || new Set(expected).size !== expected.length || expected.length !== removedTasks.length
        || removedTasks.some(task => !expected.includes(task.id))) {
        fail('Список задач изменился. Откройте подтверждение заново.');
      }
    }
    const archivedCount = board.tasks.filter(task => task.columnId === column.id && task.archivedAt).length;
    // Archive records remain byte-for-byte intact. Their original column ID is
    // retained until a user explicitly chooses a destination when restoring.
    const tasks = board.tasks.filter(task => task.columnId !== column.id || task.archivedAt);
    const columns = board.columns.filter(item => item.id !== column.id);
    board.tasks = tasks; board.columns = columns; board.updatedAt = at;
    return { column, removedTasks, archivedCount };
  }
  function removeTask(state, ctx, boardId, taskId) {
    const {board,task,actor,at}=taskFor(state,ctx,boardId,taskId,true);
    if(!isAdmin(actor)&&!actor.permissions?.includes('taskDelete'))fail('Нет права удалять задачи.');
    board.tasks=board.tasks.filter(entry=>entry.id!==task.id);board.updatedAt=at;
    return task;
  }
  function createTask(state, ctx, boardId, data) {
    const { board, actor, branch, at, id: create } = boardFor(state, ctx, boardId);
    const column = columnFor(board, data?.columnId);
    const fields = taskFields(state, branch.id, data);
    const task = { id: idFactory(state, create)(), columnId: column.id, ...fields,
      authorId: actor.id, authorName: actor.name, createdAt: at, updatedAt: at,
      completedAt: '', completedBy: '', archivedAt: '', messages: [] };
    board.tasks.push(task); board.updatedAt = at;
    return task;
  }
  function updateTask(state, ctx, boardId, taskId, data) {
    const { board, task, branch, at } = taskFor(state, ctx, boardId, taskId);
    const fields = taskFields(state, branch.id, data, task);
    Object.assign(task, fields, { updatedAt: at }); board.updatedAt = at;
    return task;
  }
  function moveTask(state, ctx, boardId, taskId, columnId, beforeTaskId = '') {
    const { board, task, at } = taskFor(state, ctx, boardId, taskId);
    columnFor(board, columnId);
    if (beforeTaskId === taskId && task.columnId === columnId) return task;
    const before = beforeTaskId ? board.tasks.find(item => item.id === beforeTaskId && item.columnId === columnId && !item.archivedAt) : null;
    if (beforeTaskId && (!before || before === task)) fail('Место перемещения изменилось. Повторите действие.');
    const next = board.tasks.filter(item => item.id !== taskId);
    next.splice(before ? next.indexOf(before) : next.length, 0, task);
    task.columnId = columnId; task.updatedAt = at; board.tasks = next; board.updatedAt = at;
    return task;
  }
  function setCompleted(state, ctx, boardId, taskId, completed) {
    const { board, task, actor, at } = taskFor(state, ctx, boardId, taskId);
    if (typeof completed !== 'boolean') fail('Укажите состояние задачи.');
    if (Boolean(task.completedAt) === completed) return task;
    task.completedAt = completed ? at : '';
    task.completedBy = completed ? actor.id : '';
    task.completedByName = completed ? actor.name : '';
    task.updatedAt = at; board.updatedAt = at;
    return task;
  }
  function setArchived(state, ctx, boardId, taskId, archived, data = {}) {
    const { board, task, actor, at } = taskFor(state, ctx, boardId, taskId, true);
    if (typeof archived !== 'boolean') fail('Укажите состояние архива.');
    if (archived && !task.completedAt) fail('Отметьте задачу выполненной перед отправкой в архив.');
    if (Boolean(task.archivedAt) === archived) return task;
    let destination;
    if (!archived && !board.columns.some(column => column.id === task.columnId)) {
      if (!board.columns.length) fail('Исходная категория удалена. Сначала создайте новую категорию для восстановления задачи.');
      if (!data || typeof data !== 'object' || Array.isArray(data) || typeof data.columnId !== 'string' || !data.columnId) {
        fail('Исходная категория удалена. Выберите категорию для восстановления задачи.');
      }
      destination = columnFor(board, data.columnId);
    }
    if (destination) task.columnId = destination.id;
    task.archivedAt = archived ? at : '';
    task.archivedBy = archived ? actor.id : '';
    task.updatedAt = at; board.updatedAt = at;
    return task;
  }
  function validateAttachmentInfo(file) {
    if (!file || typeof file !== 'object') fail('Не удалось прочитать файл.');
    const name = text(file.name, 'Имя файла', 255);
    if (/[\\/\u0000-\u001f]/.test(name)) fail('В имени файла есть недопустимые символы.');
    const size = file.size;
    if (!Number.isSafeInteger(size) || size < 0 || size > LIMITS.fileBytes) fail('Размер каждого файла — не больше 100 МБ.');
    const type = typeof file.type === 'string' && file.type ? file.type.toLowerCase() : 'application/octet-stream';
    if (!FILE_TYPES.has(type)) fail('Этот формат файла не поддерживается. Прикрепите документ, изображение или архив.');
    return { name, type, size };
  }
  function validateAttachment(file) {
    const { name, type, size } = validateAttachmentInfo(file);
    if (file.storage !== undefined) {
      if (!['indexeddb', 'server'].includes(file.storage) || typeof file.blobId !== 'string' || !/^task-file-[A-Za-z0-9_-]{16,128}$/.test(file.blobId) || file.dataUrl !== undefined) {
        fail('Не удалось прочитать ссылку на вложение.');
      }
      const reference = { name, type, size, storage: file.storage, blobId: file.blobId };
      if (file.storage === 'server') {
        const url = '/api/v1/task-files/' + file.blobId;
        if (file.url !== url) fail('Не удалось прочитать ссылку на вложение.');
        reference.url = url;
      }
      return reference;
    }
    // Legacy embedded attachments remain readable without putting large files in localStorage.
    if (size > LIMITS.inlineFileBytes) fail('Встроенный файл больше 1 МБ. Прикрепите его заново.');
    const dataUrl = file.dataUrl;
    if (typeof dataUrl !== 'string' || dataUrl.length > Math.ceil(LIMITS.inlineFileBytes / 3) * 4 + 200) fail('Не удалось прочитать содержимое файла.');
    const match = /^data:([a-z0-9.+-]+\/[a-z0-9.+-]+);base64,([\s\S]*)$/i.exec(dataUrl);
    if (!match || match[1].toLowerCase() !== type) fail('Тип файла не совпадает с его содержимым.');
    const encoded = match[2];
    const padding = encoded.endsWith('==') ? 2 : encoded.endsWith('=') ? 1 : 0;
    if (encoded.length % 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(encoded) || encoded.length / 4 * 3 - padding !== size) fail('Файл повреждён или его размер не совпадает с содержимым.');
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    if ((padding === 2 && (alphabet.indexOf(encoded.at(-3)) & 15)) || (padding === 1 && (alphabet.indexOf(encoded.at(-2)) & 3))) fail('Файл содержит некорректные данные.');
    return { name, type, size, dataUrl: 'data:' + type + ';base64,' + encoded };
  }
  function attachmentBytes(state, inlineOnly = false) {
    let total = 0;
    for (const board of boards(state)) for (const task of board.tasks || []) for (const message of task.messages || []) for (const file of message.attachments || []) {
      if (!Number.isSafeInteger(file.size) || file.size < 0) fail('Не удалось проверить сохранённые вложения.');
      if (!inlineOnly || file.storage === undefined) total += file.size;
    }
    return total;
  }
  function addMessage(state, ctx, boardId, taskId, data) {
    const { board, task, actor, at, id: create } = taskFor(state, ctx, boardId, taskId);
    const body = text(data?.text ?? '', 'Сообщение', LIMITS.messageText, true);
    const files = data?.attachments === undefined ? [] : data.attachments;
    if (!Array.isArray(files) || files.length > LIMITS.filesPerMessage) fail('К сообщению можно прикрепить не больше 3 файлов.');
    const attachments = files.map(validateAttachment);
    if (!body && !attachments.length) fail('Напишите сообщение или прикрепите файл.');
    if (attachmentBytes(state, true) + attachments.reduce((sum, file) => sum + (file.storage === undefined ? file.size : 0), 0) > LIMITS.totalFileBytes) fail('Для вложений доступно 1,5 МБ на все рабочие столы. Лимит исчерпан.');
    const id = idFactory(state, create);
    const message = { id: id(), text: body, authorId: actor.id, authorName: actor.name, createdAt: at,
      attachments: attachments.map(file => ({ id: id(), ...file })), reactions: {} };
    if (!Array.isArray(task.messages)) fail('Не удалось прочитать чат задачи.');
    task.messages.push(message); task.updatedAt = at; board.updatedAt = at;
    return message;
  }
  function removeMessage(state, ctx, boardId, taskId, messageId) {
    const { board, task, actor, at } = taskFor(state, ctx, boardId, taskId, true);
    if (!isAdmin(actor)) fail('Удалять сообщения может только администратор.');
    if (!Array.isArray(task.messages)) fail('Не удалось прочитать чат задачи.');
    const index = task.messages.findIndex(message => message.id === messageId);
    if (index < 0) fail('Сообщение больше недоступно. Обновите чат.');
    const [message] = task.messages.splice(index, 1);
    task.updatedAt = at; board.updatedAt = at;
    return message;
  }
  function toggleReaction(state, ctx, boardId, taskId, messageId, emoji) {
    const { board, task, actor, at } = taskFor(state, ctx, boardId, taskId);
    const message = (task.messages || []).find(item => item.id === messageId);
    if (!message) fail('Сообщение больше недоступно. Обновите чат.');
    if (!EMOJIS.includes(emoji)) fail('Выберите доступную реакцию.');
    const reactions = { ...(message.reactions || {}) };
    const existing = Array.isArray(reactions[emoji]) ? reactions[emoji] : [];
    const next = existing.includes(actor.id) ? existing.filter(id => id !== actor.id) : [...new Set([...existing, actor.id])];
    if (next.length) reactions[emoji] = next; else delete reactions[emoji];
    message.reactions = reactions; task.updatedAt = at; board.updatedAt = at;
    return message;
  }
  return Object.freeze({ COLORS, EMOJIS, LIMITS, createBoard, renameBoard, removeBoard, createColumn, renameColumn, removeColumn,
    createTask, removeTask, updateTask, moveTask, setCompleted, setArchived, addMessage, removeMessage, toggleReaction,
    validateAttachmentInfo, validateAttachment, attachmentBytes });
});
