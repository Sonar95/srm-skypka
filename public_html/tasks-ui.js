'use strict';

// Tabler card, form and chat markup, scoped to the CRM task workspace.
// The existing CRM owns persistence and employee identity; this file owns only UI.
const tasksUiState = {
  boards: {}, archive: {}, open: null, drafts: new Map(), scroll: new Map(),
  focus: null, cleanup: null, dismissMenu: null, drag: null, returnFocus: '', scrollToEnd: false,
};
const tasksVisibleColumnCards = 5;
const tasksColorNames = {neutral:'Без цвета',black:'Чёрный',green:'Зелёный',yellow:'Жёлтый',red:'Красный'};
const tasksEmojiNames = {'👍':'Нравится','❤️':'Поддерживаю','🎉':'Отлично','👀':'Смотрю','✅':'Готово','🤔':'Нужно подумать','😀':'Радость','😂':'Очень смешно','😊':'Улыбка','🙌':'Ура','👏':'Аплодисменты','🔥':'Огонь','💪':'Справимся','🙏':'Спасибо','🚀':'Поехали'};

function tasksContext() {
  return {employeeId:ui.employee,branchId:ui.branch,now:now(),id:uid};
}
function tasksContextKey(boardId, taskId) {
  return JSON.stringify([ui.employee,ui.branch,boardId,taskId]);
}
function tasksActive(record) {
  return Boolean(record && !record.archived && !record.disabled && record.active!==false);
}
function tasksEmployeeAccess(employee,branchId=ui.branch) {
  return tasksActive(employee) && (employee.role==='Администратор' || employee.permissions?.includes('all') || employeeHasBranch(employee,branchId));
}
function tasksIsAdmin() {
  const employee=(S.employees || []).find(item=>item.id===ui.employee);
  return tasksActive(employee) && (employee.role==='Администратор' || employee.permissions?.includes('all'));
}
function tasksCanDelete(permission){const employee=(S.employees||[]).find(row=>row.id===ui.employee);return tasksEmployeeAccess(employee)&&(tasksIsAdmin()||employee.permissions?.includes(permission))}
function tasksVisibleBoards() {
  const employee = (S.employees || []).find(item=>item.id===ui.employee);
  const branch = (S.branches || []).find(item=>item.id===ui.branch);
  if (!tasksActive(branch) || !tasksEmployeeAccess(employee)) return [];
  return (S.taskBoards || []).filter(board=>board.branch===ui.branch);
}
function tasksCurrentBoard() {
  const boards = tasksVisibleBoards();
  return boards.find(board=>board.id===tasksUiState.boards[ui.branch]) || boards[0] || null;
}
function tasksOpenRecord() {
  const opened = tasksUiState.open;
  if (!opened || opened.branch!==ui.branch || opened.employee!==ui.employee || ui.page!=='tasks') return null;
  const board = tasksVisibleBoards().find(item=>item.id===opened.board);
  const task = board?.tasks.find(item=>item.id===opened.task);
  return task ? {board,task} : null;
}
function tasksDraft(boardId, taskId) {
  const key = tasksContextKey(boardId,taskId);
  if (!tasksUiState.drafts.has(key)) tasksUiState.drafts.set(key,{text:'',files:[],loading:false,emoji:false});
  return tasksUiState.drafts.get(key);
}
function tasksInitials(name) {
  return String(name || '').trim().split(/\s+/).slice(0,2).map(part=>Array.from(part)[0] || '').join('').toLocaleUpperCase();
}
function tasksEmployeeName(id, fallback='') {
  return (S.employees || []).find(employee=>employee.id===id)?.name || fallback || 'Сотрудник';
}
function tasksDate(value, withTime=false) {
  if (!value) return '';
  const date = new Date(withTime ? value : value+'T12:00:00');
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString('ru-RU',withTime
    ? {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}
    : {day:'numeric',month:'short',year:date.getFullYear()!==new Date().getFullYear()?'numeric':undefined});
}
function tasksToday() {
  const date = new Date();
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function tasksFileSize(bytes) {
  return bytes>=1048576 ? (bytes/1048576).toLocaleString('ru-RU',{maximumFractionDigits:1})+' МБ' : Math.max(1,Math.ceil(bytes/1024))+' КБ';
}
function tasksSymbol(name) {
  const paths = {
    chat:'M8 10h8 M8 14h5 M5 4h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 3V6a2 2 0 0 1 1-2',
    clip:'M8 13l7-7a3 3 0 0 1 4 4l-9 9a5 5 0 0 1-7-7l9-9 M7 14l7-7',
    archive:'M3 4h18v4H3z M5 8v12h14V8 M10 12h4',
    smile:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M8 9h.01 M16 9h.01 M8 14c2 3 6 3 8 0',
    more:'M12 5h.01 M12 12h.01 M12 19h.01',
  };
  return paths[name] ? `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>` : ico(name);
}

function tasksMutate(method, args, options={}) {
  let before;
  try {
    if (!sessionAuthenticated) throw Error('Сначала войдите под своим аккаунтом.');
    if (options.context && (options.context.employeeId!==ui.employee || options.context.branchId!==ui.branch)) {
      throw Error('Аккаунт или филиал изменился. Откройте задачу заново.');
    }
    before = beginOrderWrite();
    const result = CRMTasksModel[method](S,tasksContext(),...args);
    finishOrderWrite(before);
    if (options.render!==false) render();
    return result;
  } catch (error) {
    if (before) cancelOrderWrite(before);
    toast(error?.message || 'Не удалось сохранить задачу.',true);
    return null;
  }
}

function tasksBeforeRender() {
  tasksUiState.dismissMenu?.();
  const current = tasksOpenRecord();
  const composer = document.querySelector('#tasksMessage');
  if (composer && current) tasksDraft(current.board.id,current.task.id).text = composer.value;
  const panel = document.querySelector('.tasks-messages');
  if (panel && current) tasksUiState.scroll.set(tasksContextKey(current.board.id,current.task.id),panel.scrollTop);
  const board = document.querySelector('.tasks-board');
  if (board) {
    const columns = new Map([...board.querySelectorAll('[data-task-scroll]')].map(list=>[list.dataset.taskDrop,list.scrollTop]));
    tasksUiState.scroll.set(board.dataset.tasksScrollKey,{left:board.scrollLeft,columns});
  }
  const focused = document.activeElement;
  if (focused?.dataset?.tasksFocus && focused.closest('.tasks-page')) {
    tasksUiState.focus = {key:focused.dataset.tasksFocus,context:current?tasksContextKey(current.board.id,current.task.id):'',
      start:focused.selectionStart,end:focused.selectionEnd};
  }
  tasksUiState.cleanup?.();
  tasksUiState.cleanup = null;
  if (ui.page!=='tasks') tasksUiState.open = null;
}

function tasksCard(board,task,archived=false) {
  const author = tasksEmployeeName(task.authorId,task.authorName);
  const completed = Boolean(task.completedAt), deadline = task.due;
  const dueClass = !completed && deadline && deadline<tasksToday() ? 'is-overdue' : !completed && deadline===tasksToday() ? 'is-today' : '';
  const files = (task.messages || []).reduce((total,message)=>total+(message.attachments?.length || 0),0);
  return `<article class="card tasks-card ${completed?'is-completed':''}" data-task-card="${esc(task.id)}" data-color="${esc(task.color || 'neutral')}" ${archived?'':'draggable="true"'}>
    <div class="tasks-card-head"><input class="form-check-input tasks-check" type="checkbox" data-task-complete="${esc(task.id)}" ${completed?'checked':''} ${archived?'disabled':''} aria-label="${esc((completed?'Вернуть в работу: ':'Выполнить: ')+task.title)}">
      <button type="button" class="tasks-card-title" data-task-open="${esc(task.id)}">${esc(task.title)}</button>
      <button type="button" class="tasks-menu-trigger" data-task-menu="${esc(task.id)}" aria-haspopup="dialog" aria-expanded="false" title="Действия задачи" aria-label="Действия задачи «${esc(task.title)}»">${tasksSymbol('more')}</button>
    </div>
    ${(deadline || task.assignee || completed)?`<div class="tasks-badges">${deadline?`<span class="badge tasks-badge ${dueClass}" title="Срок выполнения: ${esc(deadline)}">${ico('calendar')}${dueClass==='is-overdue'?'Просрочено · ':dueClass==='is-today'?'Сегодня · ':''}${esc(tasksDate(deadline))}</span>`:''}${task.assignee?`<span class="badge tasks-badge">${ico('user')}${esc(tasksEmployeeName(task.assignee))}</span>`:''}${completed?'<span class="badge tasks-badge">✓ Выполнено</span>':''}</div>`:''}
    <div class="tasks-card-footer"><span class="tasks-author" title="${esc('Добавил: '+author)}"><span class="avatar tasks-avatar">${esc(tasksInitials(author))}</span><span>${esc(author)}</span></span>
      <span class="tasks-card-counts">${files?`<span title="Вложения">${tasksSymbol('clip')}${files}</span>`:''}<button type="button" class="tasks-chat-count" data-task-open="${esc(task.id)}" aria-label="Открыть чат: ${esc(task.title)}">${tasksSymbol('chat')}${task.messages?.length || 0}</button></span></div>
  </article>`;
}

function tasksCardMenuMarkup(board,task) {
  const action=(key,icon,label)=>`<button type="button" class="tasks-menu-action" data-task-action="${key}">${tasksSymbol(icon)}${label}</button>`;
  const remove=tasksCanDelete('taskDelete')?action('remove','trash','Удалить задачу'):'';
  if(task.archivedAt)return action('restore','refresh','Вернуть на доску')+remove;
  const employees=(S.employees||[]).filter(employee=>tasksEmployeeAccess(employee));
  return `${action('complete','check',task.completedAt?'Вернуть в работу':'Отметить выполненной')}
    ${action('rename','edit','Переименовать')}
    <div class="tasks-menu-fields"><label>${ico('columns')}<span>Категория</span><select data-task-setting="column" aria-label="Категория">${board.columns.map(c=>`<option value="${esc(c.id)}" ${c.id===task.columnId?'selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label>${ico('calendar')}<span>Срок</span><input type="date" data-task-setting="due" aria-label="Срок выполнения" value="${esc(task.due||'')}"></label>
    <label>${ico('user')}<span>Исполнитель</span><select data-task-setting="assignee" aria-label="Исполнитель"><option value="">Не назначен</option>${employees.map(e=>`<option value="${esc(e.id)}" ${e.id===task.assignee?'selected':''}>${esc(e.name)}</option>`).join('')}</select></label></div>
    <fieldset class="tasks-menu-colors"><legend>Цвет задачи</legend>${CRMTasksModel.COLORS.map(color=>`<button type="button" class="tasks-menu-color" data-task-color="${color}" data-color="${color}" aria-label="${tasksColorNames[color]}" title="${tasksColorNames[color]}" aria-pressed="${task.color===color}"></button>`).join('')}</fieldset>
    ${task.completedAt?action('archive','archive','Поместить в архив'):''}${remove}`;
}

// Render outside the horizontally scrolling columns so neither the panel nor its shadow is clipped.
function tasksShowCardMenu(board,button,focusSelector='') {
  const isOpen=button.getAttribute('aria-expanded')==='true';
  tasksUiState.dismissMenu?.();
  if(isOpen)return;
  const task=board.tasks.find(t=>t.id===button.dataset.taskMenu);
  if(!task||!tasksVisibleBoards().some(b=>b.id===board.id))return;
  const context=tasksContext(),panel=document.createElement('section');
  panel.className='tasks-card-menu';
  panel.id='tasksCardMenu';panel.setAttribute('role','dialog');
  panel.setAttribute('aria-label','Действия задачи «'+task.title+'»');
  panel.innerHTML=tasksCardMenuMarkup(board,task);
  if(focusSelector)panel.dataset.refresh='';
  document.body.append(panel);
  button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls',panel.id);
  const viewport=window.visualViewport;
  const place=()=>{
    const rect=button.getBoundingClientRect(),left=viewport?.offsetLeft||0,top=viewport?.offsetTop||0;
    const width=viewport?.width||document.documentElement.clientWidth,height=viewport?.height||window.innerHeight;
    const bottom=top+height-8,right=left+width-8;
    panel.style.maxWidth=Math.max(1,width-16)+'px';panel.style.maxHeight=Math.max(1,height-16)+'px';
    const scroller=button.closest('.tasks-board')?.getBoundingClientRect();
    const list=button.closest('[data-task-scroll]')?.getBoundingClientRect();
    const outsideList=list&&(rect.bottom<=list.top||rect.top>=list.bottom);
    if(rect.bottom<top||rect.top>bottom||rect.right<left||rect.left>right||scroller&&(rect.right<scroller.left||rect.left>scroller.right)||outsideList){dismiss();return;}
    const menuHeight=panel.offsetHeight,below=rect.bottom+5;
    panel.style.left=Math.max(left+8,Math.min(rect.right-panel.offsetWidth,right-panel.offsetWidth))+'px';
    panel.style.top=Math.max(top+8,below+menuHeight<=bottom?below:Math.min(rect.top-menuHeight-5,bottom-menuHeight))+'px';
  };
  const outside=event=>{if(!panel.contains(event.target)&&!button.contains(event.target))dismiss();};
  const keydown=event=>{
    if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dismiss(true);}
  };
  function dismiss(restoreFocus=false) {
    tasksUiState.dismissMenu=null;panel.remove();
    button.setAttribute('aria-expanded','false');button.removeAttribute('aria-controls');
    document.removeEventListener('pointerdown',outside,true);
    document.removeEventListener('focusin',outside);
    document.removeEventListener('keydown',keydown);
    window.removeEventListener('scroll',place,true);window.removeEventListener('resize',place);
    viewport?.removeEventListener('resize',place);viewport?.removeEventListener('scroll',place);
    if(restoreFocus&&button.isConnected)button.focus({preventScroll:true});
  }
  tasksUiState.dismissMenu=dismiss;
  document.addEventListener('pointerdown',outside,true);
  document.addEventListener('focusin',outside);
  document.addEventListener('keydown',keydown);
  window.addEventListener('scroll',place,true);window.addEventListener('resize',place);
  viewport?.addEventListener('resize',place);viewport?.addEventListener('scroll',place);
  const refresh=(method,args,selector)=>{
    tasksMutate(method,[board.id,task.id,...args],{context,render:false});
    render();
    const current=tasksCurrentBoard();
    if(current?.id!==board.id||!tasksContextCurrent(context))return;
    const anchor=[...document.querySelectorAll('[data-task-menu]')].find(b=>b.dataset.taskMenu===task.id);
    if(anchor){
      if(selector)tasksShowCardMenu(current,anchor,selector);
      else anchor.focus({preventScroll:true});
    }
  };
  panel.querySelectorAll('[data-task-setting]').forEach(input=>input.onchange=()=>{
    const key=input.dataset.taskSetting;
    if(key==='column')refresh('moveTask',[input.value]);
    else refresh('updateTask',[{[key]:input.value}],'[data-task-setting="'+key+'"]');
  });
  panel.querySelectorAll('[data-task-color]').forEach(color=>color.onclick=()=>refresh('updateTask',[{color:color.dataset.taskColor}],'[data-task-color="'+color.dataset.taskColor+'"]'));
  panel.querySelectorAll('[data-task-action]').forEach(control=>control.onclick=()=>{
    const action=control.dataset.taskAction;
    dismiss(true);
    if(!tasksContextCurrent(context))return toast('Аккаунт или филиал изменился. Откройте задачу заново.',true);
    if(action==='complete')return refresh('setCompleted',[!task.completedAt]);
    if(action==='archive')return refresh('setArchived',[true]);
    if(action==='restore')return tasksRestoreTask(board,task.id);
    if(action==='rename')return tasksTaskEditor(board,task.columnId,task);
    if(action==='remove')return tasksDeleteTask(board,task.id);
  });
  place();
  (panel.querySelector(focusSelector||'button')||panel.querySelector('button'))?.focus({preventScroll:true});
}

const tasksMigrationAttempted = new WeakSet();
let tasksMigrationRunning = false;

async function tasksMigrateAttachments() {
  if (tasksMigrationRunning || globalThis.CRMServer?.mode !== 'mysql') return;
  const context = tasksContext();
  const candidates = tasksVisibleBoards().flatMap(board => board.tasks.flatMap(task =>
    (task.messages || []).flatMap(message => (message.attachments || [])
      .filter(file => file.storage !== 'server' && !tasksMigrationAttempted.has(file))
      .map(file => ({board, task, message, file})))));
  if (!candidates.length) return;
  tasksMigrationRunning = true;
  const staged = [];
  let snapshot, queued = false, acknowledged = false;
  try {
    for (const entry of candidates) {
      if (!tasksContextCurrent(context)) break;
      tasksMigrationAttempted.add(entry.file);
      try {
        const uploaded = await CRMTasksFiles.migrate(entry.file);
        if (uploaded) staged.push({...entry, uploaded});
      } catch (_) {
        // A missing IndexedDB file is recoverable only in the original browser.
        // Keep its existing reference so it can still be migrated there.
      }
    }
    if (!tasksContextCurrent(context)) return;
    const currentBoards = tasksVisibleBoards();
    const current = staged.filter(({board, task, message, file}) => currentBoards.includes(board)
      && board.tasks.includes(task) && task.messages.includes(message) && message.attachments.includes(file));
    if (!current.length) return;
    snapshot = beginOrderWrite();
    for (const {message, file, uploaded} of current) {
      message.attachments[message.attachments.indexOf(file)] = {id: file.id, ...uploaded};
    }
    finishOrderWrite(snapshot);
    queued = true;
    await CRMServer.whenSaved();
    acknowledged = true;
    if (ui.page === 'tasks' && tasksContextCurrent(context)) render();
  } catch (error) {
    if (snapshot && !queued) cancelOrderWrite(snapshot);
    toast(error?.message || 'Не удалось перенести вложения задач.', true);
  } finally {
    try { if (!queued || acknowledged) await tasksCleanupFiles(staged.map(entry => entry.uploaded)); }
    catch (_) { /* A saved reference is checked and protected by the server. */ }
    tasksMigrationRunning = false;
  }
}

function tasksColumn(board,column,tasks) {
  const scrollAttributes=tasks.length>tasksVisibleColumnCards
    ? ` data-task-scroll role="region" tabindex="0" aria-label="${esc('Задачи в категории «'+column.name+'»')}"` : '';
  return `<section class="card tasks-column" data-task-column="${esc(column.id)}">
    <header class="card-header tasks-column-head"><div class="tasks-column-title"><h3>${esc(column.name)}</h3><span class="tasks-column-count">${tasks.length}</span></div>
      <button type="button" class="iconbtn" data-tasks-rename-column="${esc(column.id)}" aria-label="${esc('Переименовать категорию '+column.name)}" title="Переименовать категорию">${ico('edit')}</button>
      ${tasksCanDelete('taskCategoryDelete')?`<button type="button" class="iconbtn tasks-delete-column" data-tasks-delete-column="${esc(column.id)}" aria-label="${esc('Удалить категорию '+column.name)}" title="Удалить категорию">${ico('trash')}</button>`:''}</header>
    <button type="button" class="tasks-add-task" data-tasks-new-task="${esc(column.id)}">${ico('plus')}Добавить задачу</button>
    <div class="card-body tasks-list" data-task-drop="${esc(column.id)}"${scrollAttributes}>
      ${tasks.map(task=>tasksCard(board,task)).join('')}
      <div class="tasks-column-empty" ${tasks.length?'hidden':''}>Здесь появятся задачи.<br>Их можно перетаскивать между категориями.</div>
    </div>
  </section>`;
}

function tasksPage() {
  void tasksMigrateAttachments();
  const boards = tasksVisibleBoards(), board = tasksCurrentBoard();
  if (board) tasksUiState.boards[ui.branch] = board.id;
  const archived = Boolean(tasksUiState.archive[board?.id]), active = (board?.tasks || []).filter(task=>!task.archivedAt);
  const done = active.filter(task=>task.completedAt).length, overdue = active.filter(task=>!task.completedAt && task.due && task.due<tasksToday()).length;
  const archivedTasks = (board?.tasks || []).filter(task=>task.archivedAt);
  const opened = tasksOpenRecord();
  return `<section class="tasks-page"><div data-tasks-background>
    <div class="tasks-head page-header"><div class="tasks-head-copy"><span class="tasks-eyebrow">КОМАНДНАЯ РАБОТА</span><h1 class="page-title">Задачи</h1><p class="subtitle">Всё, что нужно сделать. И обсудить.</p></div><div class="btn-list tasks-head-actions"><button class="btn primary" type="button" data-tasks-new-board>${ico('plus')}Рабочий стол</button></div></div>
    ${boards.length?`<nav class="tasks-workspaces" aria-label="Рабочие столы">${boards.map(item=>`<button type="button" class="tasks-workspace ${board?.id===item.id?'is-active':''}" data-tasks-board="${esc(item.id)}" aria-pressed="${board?.id===item.id}"><span>${esc(item.name)}</span><span class="tasks-workspace-count">${item.tasks.filter(task=>!task.archivedAt&&!task.completedAt).length}</span></button>`).join('')}</nav>`:''}
    ${board?`<div class="tasks-toolbar"><div class="tasks-board-meta"><h2>${esc(board.name)}</h2><button type="button" class="iconbtn" data-tasks-rename-board aria-label="Переименовать рабочий стол" title="Переименовать рабочий стол">${ico('edit')}</button>${tasksCanDelete('taskBoardDelete')?`<button type="button" class="iconbtn" data-tasks-delete-board aria-label="Удалить рабочий стол" title="Удалить рабочий стол">${ico('trash')}</button>`:''}<span class="tasks-stats">${active.length-done} в работе · ${done} выполнено${overdue?' · '+overdue+' просрочено':''}</span></div><div class="btn-list"><button type="button" class="btn ${archived?'primary':''}" data-tasks-archive-view aria-pressed="${archived}">${tasksSymbol(archived?'columns':'archive')}${archived?'На доску':'Архив'}${!archived&&archivedTasks.length?' · '+archivedTasks.length:''}</button>${archived?'':`<button type="button" class="btn" data-tasks-new-column>${ico('plus')}Категория</button>`}</div></div>
    ${archived?`<div class="tasks-archive-grid" aria-label="Архив задач">${archivedTasks.length?archivedTasks.map(task=>tasksCard(board,task,true)).join(''):'<div class="tasks-empty"><span class="tasks-empty-icon">'+tasksSymbol('archive')+'</span><h3>Архив пока пуст</h3><p>Завершите задачу и нажмите «В архив». Чат и файлы сохранятся.</p></div>'}</div>`:
    `<div class="tasks-board" data-board-id="${esc(board.id)}" data-tasks-scroll-key="${esc(tasksContextKey(board.id,''))}" aria-label="Категории задач">${board.columns.map(column=>tasksColumn(board,column,active.filter(task=>task.columnId===column.id))).join('')}<button type="button" class="tasks-add-column" data-tasks-new-column>${ico('plus')}Добавить категорию</button></div>`}`:
    `<div class="card tasks-empty tasks-first-board"><span class="tasks-empty-icon">${ico('columns')}</span><h2>Ваш первый рабочий стол</h2><p>Создайте пространство для команды: распределяйте задачи по категориям и обсуждайте детали в чате.</p><button type="button" class="btn primary" data-tasks-new-board>${ico('plus')}Создать рабочий стол</button></div>`}
    </div>${opened?tasksDrawer(opened.board,opened.task):''}<div class="tasks-live" role="status" aria-live="polite"></div></section>`;
}

function tasksMessageMarkup(board,task,message) {
  const author = tasksEmployeeName(message.authorId,message.authorName), mine = message.authorId===ui.employee;
  return `<article class="chat-bubble tasks-message ${mine?'chat-bubble-me is-own':''}" data-task-message="${esc(message.id)}"><div class="chat-bubble-title tasks-message-head"><strong class="chat-bubble-author">${esc(author)}</strong><time class="chat-bubble-date" datetime="${esc(message.createdAt)}">${esc(tasksDate(message.createdAt,true))}</time>${tasksIsAdmin()?`<button type="button" class="iconbtn tasks-delete-message" data-task-delete-message="${esc(message.id)}" aria-label="Удалить сообщение" title="Удалить сообщение">${ico('trash')}</button>`:''}</div>
    ${message.text?`<div class="chat-bubble-body tasks-message-body">${esc(message.text)}</div>`:''}
    ${message.attachments?.length?`<div class="tasks-message-files">${message.attachments.map(file=>`<button type="button" class="tasks-file-link" data-task-download="${esc(file.id)}" data-message-id="${esc(message.id)}">${tasksSymbol('clip')}<span><strong>${esc(file.name)}</strong><small>${tasksFileSize(file.size)} · Скачать</small></span>${ico('download')}</button>`).join('')}</div>`:''}

  </article>`;
}

function tasksDrawer(board,task) {
  const author = tasksEmployeeName(task.authorId,task.authorName), draft = tasksDraft(board.id,task.id);
  const archived = Boolean(task.archivedAt);
  return `<button type="button" class="tasks-drawer-backdrop" data-tasks-close aria-label="Закрыть чат задачи"></button><aside class="tasks-drawer" role="dialog" aria-modal="true" aria-labelledby="tasksDrawerTitle" tabindex="-1">
    <header class="tasks-drawer-head"><div class="tasks-drawer-title"><span class="tasks-eyebrow">${esc(board.name)} / ЧАТ ЗАДАЧИ</span><div class="tasks-drawer-title-row"><h2 id="tasksDrawerTitle">${esc(task.title)}</h2></div></div><button type="button" class="iconbtn" data-tasks-close data-tasks-focus="drawer-close" aria-label="Закрыть чат задачи">${ico('close')}</button></header>
    <div class="tasks-drawer-meta"><span class="tasks-author"><span class="avatar tasks-avatar">${esc(tasksInitials(author))}</span><span>Добавил ${esc(author)}</span></span><span>${esc(tasksDate(task.createdAt,true))}</span></div>
    ${archived?`<div class="tasks-archive-notice">${tasksSymbol('archive')}<span>Задача в архиве. Чат и вложения сохранены.</span></div>`:''}
    <div class="chat tasks-messages" role="log" aria-label="Чат задачи" aria-live="polite">${task.messages?.length?task.messages.map(message=>tasksMessageMarkup(board,task,message)).join(''):`<div class="tasks-chat-empty"><span>${tasksSymbol('chat')}</span><h3>Обсудите детали здесь</h3><p>Сообщения, файлы и смайлики — всё рядом с задачей.</p></div>`}</div>
    ${archived?'':`<form class="tasks-composer" id="tasksChatForm"><label class="tasks-composer-label" for="tasksMessage">Сообщение · ${esc(tasksEmployeeName(ui.employee))}</label><textarea class="form-control" id="tasksMessage" name="message" data-tasks-focus="message" rows="2" maxlength="10000" placeholder="Напишите сообщение…" ${draft.loading?'disabled':''}>${esc(draft.text)}</textarea><div class="tasks-attachments">${draft.files.map((file,index)=>`<span class="tasks-file-chip">${tasksSymbol('clip')}<span>${esc(file.name)}</span><button type="button" data-tasks-remove-file="${index}" aria-label="${esc('Убрать файл '+file.name)}" ${draft.loading?'disabled':''}>${ico('close')}</button></span>`).join('')}</div><div class="tasks-composer-tools"><div class="btn-list"><button type="button" class="iconbtn" data-tasks-attach title="Прикрепить файл" aria-label="Прикрепить файл" ${draft.loading?'disabled':''}>${tasksSymbol('clip')}</button><button type="button" class="iconbtn" data-tasks-emoji aria-label="Добавить смайлик" aria-expanded="${draft.emoji}" title="Добавить смайлик" ${draft.loading?'disabled':''}>${tasksSymbol('smile')}</button><input type="file" id="tasksFiles" multiple hidden></div><button type="submit" class="btn primary" ${draft.loading?'disabled':''}>${ico('send')}${draft.loading?'Отправка…':'Отправить'}</button></div><div class="tasks-emoji-picker" ${draft.emoji?'':'hidden'}>${CRMTasksModel.EMOJIS.map(emoji=>`<button type="button" data-tasks-insert-emoji="${esc(emoji)}" aria-label="${esc(tasksEmojiNames[emoji])}" title="${esc(tasksEmojiNames[emoji])}" ${draft.loading?'disabled':''}>${emoji}</button>`).join('')}</div><small class="form-hint tasks-file-hint">До 3 файлов, каждый до 100 МБ · Ctrl/⌘ + Enter — отправить</small></form>`}
  </aside>`;
}

function tasksBoardEditor(board=null) {
  const context=tasksContext();
  modal(board?'Название рабочего стола':'Новый рабочий стол',`<form id="tasksBoardForm" class="tasks-editor stack"><label class="form-label" for="tasksBoardName">Название<input class="form-control" id="tasksBoardName" name="name" required maxlength="80" value="${esc(board?.name || '')}" placeholder="Например, Сервисный центр"></label>${board?'':'<p class="form-hint">В новом столе будут три пустые категории. Их можно переименовать и добавить свои.</p>'}</form>`,`<button type="submit" form="tasksBoardForm" class="btn primary">${board?'Сохранить':'Создать рабочий стол'}</button>`,()=>{
    $('#tasksBoardForm').onsubmit=event=>{
      event.preventDefault(); if (!event.currentTarget.reportValidity()) return;
      const data={name:$('#tasksBoardName').value};
      const saved=tasksMutate(board?'renameBoard':'createBoard',board?[board.id,data]:[data],{context,render:false});
      if (!saved) return;
      tasksUiState.boards[ui.branch]=saved.id; tasksUiState.open=null; closeModal(); render();
    };
  });
}
function tasksColumnEditor(board,column=null) {
  const context=tasksContext();
  modal(column?'Название категории':'Новая категория',`<form id="tasksColumnForm" class="tasks-editor stack"><label class="form-label" for="tasksColumnName">Название<input class="form-control" id="tasksColumnName" name="name" required maxlength="80" value="${esc(column?.name || '')}" placeholder="Например, Срочные задачи"></label></form>`,`<button type="submit" form="tasksColumnForm" class="btn primary">${column?'Сохранить':'Добавить категорию'}</button>`,()=>{
    $('#tasksColumnForm').onsubmit=event=>{
      event.preventDefault(); if (!event.currentTarget.reportValidity()) return;
      const data={name:$('#tasksColumnName').value};
      if (!tasksMutate(column?'renameColumn':'createColumn',column?[board.id,column.id,data]:[board.id,data],{context,render:false})) return;
      closeModal(); render();
    };
  });
}
function tasksDeleteBoard(board) {
  if (!tasksCanDelete('taskBoardDelete')) return toast('Нет права удалять рабочие столы.',true);
  const context=tasksContext(), expectedUpdatedAt=board.updatedAt;
  const archived=board.tasks.filter(task=>task.archivedAt).length;
  const message=board.tasks.length
    ? `На доске задач — ${board.tasks.length-archived}, в архиве — ${archived}. Они будут удалены вместе с категориями, перепиской и вложениями.`
    : 'Рабочий стол пуст. Его категории также будут удалены.';
  confirmAction(`Удалить рабочий стол «${board.name}»?`,message,'Удалить рабочий стол',async()=>{
    const removed=tasksMutate('removeBoard',[board.id,expectedUpdatedAt],{context,render:false});
    if (!removed) return;
    delete tasksUiState.boards[context.branchId];
    delete tasksUiState.archive[board.id];
    if (tasksUiState.open?.board===board.id) tasksUiState.open=null;
    tasksUiState.focus=null;
    render();
    for (const map of [tasksUiState.drafts,tasksUiState.scroll]) {
      for (const key of map.keys()) {
        if (!key.startsWith('[')) continue;
        const [,branchId,boardId]=JSON.parse(key);
        if (branchId===context.branchId&&boardId===board.id) map.delete(key);
      }
    }
    tasksUiState.scroll.delete('board:'+context.branchId+':'+board.id);
    const next=document.querySelector('.tasks-workspace.is-active')||document.querySelector('[data-tasks-new-board]');
    next?.focus?.();
    toast('Рабочий стол удалён');
    const files=removed.tasks.flatMap(task=>(task.messages||[]).flatMap(message=>message.attachments||[]));
    try { await tasksCleanupFiles(files); }
    catch { toast('Рабочий стол удалён. Не удалось освободить место для вложений.',true); }
  });
}
function tasksDeleteColumn(board,columnId) {
  if(!tasksCanDelete('taskCategoryDelete'))return toast('Нет права удалять категории задач.',true);
  const context=tasksContext();
  const current=tasksVisibleBoards().find(item=>item.id===board.id);
  const column=current?.columns.find(item=>item.id===columnId);
  if (!column) return toast('Категория больше недоступна. Обновите рабочий стол.',true);
  const tasks=current.tasks.filter(task=>task.columnId===columnId);
  const active=tasks.filter(task=>!task.archivedAt),archived=tasks.length-active.length;
  const expectedTaskIds=active.map(task=>task.id);
  modal('Удалить категорию?',`<form id="tasksDeleteColumnForm" class="tasks-dialog stack"><p>Удалить категорию «${esc(column.name)}»?</p><p>${active.length
    ? `Будут безвозвратно удалены задачи на доске — ${active.length}, вместе с их перепиской и вложениями.`
    : 'В категории нет задач на доске.'}</p><p class="form-hint">${archived?`Задачи в архиве — ${archived} — сохранятся вместе с перепиской и файлами.`:'Задачи в архиве не затрагиваются.'}</p></form>`,
  `<button type="button" class="btn" id="tasksCancelDeleteColumn">Отмена</button><button type="submit" form="tasksDeleteColumnForm" class="btn danger">${active.length?'Удалить категорию и задачи':'Удалить категорию'}</button>`,()=>{
    $('#tasksCancelDeleteColumn').onclick=closeModal;
    $('#tasksDeleteColumnForm').onsubmit=async event=>{
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const result=tasksMutate('removeColumn',[board.id,columnId,{expectedTaskIds}],{context,render:false});
      if (!result) return;
      const removedIds=new Set(result.removedTasks.map(task=>task.id));
      for (const key of tasksUiState.drafts.keys()) {
        const parts=JSON.parse(key);
        if (parts[2]===board.id && removedIds.has(parts[3])) tasksUiState.drafts.delete(key);
      }
      if (tasksUiState.open?.board===board.id && removedIds.has(tasksUiState.open.task)) tasksUiState.open=null;
      tasksUiState.focus=null;
      closeModal();render();toast(result.removedTasks.length?'Категория и задачи удалены. Архив сохранён.':'Категория удалена. Архив сохранён.');
      const files=result.removedTasks.flatMap(task=>(task.messages || []).flatMap(message=>message.attachments || []));
      try { await tasksCleanupFiles(files); }
      catch (_) { toast('Категория удалена. Не удалось освободить место для удалённых вложений.',true); }
    };
  });
}
function tasksRestoreTask(board,taskId) {
  const context=tasksContext();
  const current=tasksVisibleBoards().find(item=>item.id===board.id);
  const task=current?.tasks.find(item=>item.id===taskId);
  if (!task?.archivedAt) return toast('Архивная задача больше недоступна. Обновите рабочий стол.',true);
  const restore=columnId=>{
    if (!tasksMutate('setArchived',[board.id,taskId,false,{columnId}],{context,render:false})) return;
    closeModal();tasksUiState.open=null;tasksUiState.focus=null;render();toast('Задача возвращена на доску');
  };
  if (current.columns.some(column=>column.id===task.columnId)) return restore(task.columnId);
  const hasColumns=current.columns.length>0;
  modal('Вернуть задачу на доску',`<form id="tasksRestoreForm" class="tasks-dialog stack"><p>Прежняя категория удалена. ${hasColumns?'Выберите, куда вернуть задачу «'+esc(task.title)+'».':'Добавьте категорию, чтобы вернуть задачу на доску.'}</p>${hasColumns?`<label class="form-label" for="tasksRestoreColumn">Категория<select class="form-select" id="tasksRestoreColumn" required><option value="">Выберите категорию</option>${current.columns.map(column=>`<option value="${esc(column.id)}">${esc(column.name)}</option>`).join('')}</select></label>`:''}<p class="form-hint">Переписка и файлы задачи сохранятся.</p></form>`,
    `<button type="button" class="btn" id="tasksCancelRestore">Отмена</button>${hasColumns?'<button type="submit" form="tasksRestoreForm" class="btn primary">Вернуть на доску</button>':'<button type="button" class="btn primary" id="tasksRestoreCreateColumn">Создать категорию</button>'}`,()=>{
      $('#tasksCancelRestore').onclick=closeModal;
      $('#tasksRestoreForm').onsubmit=event=>{
        event.preventDefault();
        if (!hasColumns || !event.currentTarget.reportValidity()) return;
        restore($('#tasksRestoreColumn').value);
      };
      if (!hasColumns) $('#tasksRestoreCreateColumn').onclick=()=>{
        if (!tasksContextCurrent(context)) return toast('Аккаунт или филиал изменился. Откройте задачу заново.',true);
        closeModal();tasksColumnEditor(current);
      };
    });
}
function tasksTaskEditor(board,columnId,task=null) {
  const context=tasksContext();
  const employees=(S.employees || []).filter(employee=>tasksEmployeeAccess(employee));
  modal(task?'Редактировать задачу':'Новая задача',`<form id="tasksTaskForm" class="tasks-editor stack"><label class="form-label" for="tasksTaskTitle">Задача<textarea class="form-control" id="tasksTaskTitle" name="title" required maxlength="300" rows="3" placeholder="Что нужно сделать?">${esc(task?.title || '')}</textarea></label><div class="tasks-form-grid"><label class="form-label" for="tasksTaskDue">Срок выполнения<input class="form-control" type="date" id="tasksTaskDue" name="due" value="${esc(task?.due || '')}"></label><label class="form-label" for="tasksTaskAssignee">Исполнитель<select class="form-select" id="tasksTaskAssignee" name="assignee"><option value="">Не назначен</option>${employees.map(employee=>`<option value="${esc(employee.id)}" ${employee.id===task?.assignee?'selected':''}>${esc(employee.name)}</option>`).join('')}</select></label></div><fieldset><legend class="form-label">Цвет карточки</legend><div class="tasks-color-options">${CRMTasksModel.COLORS.map(color=>`<label data-color="${color}"><input class="form-check-input" type="radio" name="color" value="${color}" ${(task?.color || 'neutral')===color?'checked':''}><span>${tasksColorNames[color]}</span></label>`).join('')}</div></fieldset><p class="form-hint">${task?'Добавил: '+esc(tasksEmployeeName(task.authorId,task.authorName)):'Автор: '+esc(tasksEmployeeName(ui.employee))}</p></form>`,`<button type="submit" form="tasksTaskForm" class="btn primary">${task?'Сохранить':'Добавить задачу'}</button>`,()=>{
    $('#tasksTaskTitle').focus();
    $('#tasksTaskForm').onsubmit=event=>{
      event.preventDefault(); if (!event.currentTarget.reportValidity()) return;
      const data={title:$('#tasksTaskTitle').value,due:$('#tasksTaskDue').value,assignee:$('#tasksTaskAssignee').value,color:$('#tasksTaskForm [name=color]:checked').value};
      const saved=tasksMutate(task?'updateTask':'createTask',task?[board.id,task.id,data]:[board.id,{...data,columnId}],{context,render:false});
      if (!saved) return;
      closeModal(); render();
    };
  });
}

function tasksOpenTask(board,taskId) {
  if (!board.tasks.some(task=>task.id===taskId)) return;
  tasksUiState.open={board:board.id,task:taskId,branch:ui.branch,employee:ui.employee};
  tasksUiState.returnFocus=taskId; tasksUiState.focus=null; tasksUiState.scrollToEnd=true;
  render();
  document.querySelector('.tasks-drawer [data-tasks-close]')?.focus();
}
function tasksCloseTask() {
  const returnTo=tasksUiState.returnFocus;
  tasksBeforeRender(); tasksUiState.open=null; tasksUiState.focus=null; render();
  [...document.querySelectorAll('[data-task-open]')].find(button=>button.dataset.taskOpen===returnTo)?.focus({preventScroll:true});
}
function tasksAttachFiles(board,task,files) {
  const draft=tasksDraft(board.id,task.id);
  if (draft.loading || !files.length) return;
  try {
    if (draft.files.length+files.length>CRMTasksModel.LIMITS.filesPerMessage) throw Error('Можно прикрепить до 3 файлов к сообщению.');
    // Validate the whole batch before changing the draft; keep binary Files out of CRM JSON.
    files.forEach(file=>CRMTasksModel.validateAttachmentInfo(file));
    draft.files.push(...files);
    render();
  } catch (error) { toast(error?.message || 'Не удалось прикрепить файлы.',true); }
}
function tasksContextCurrent(context) {
  return sessionAuthenticated && context.employeeId===ui.employee && context.branchId===ui.branch;
}
function tasksUnreferencedFiles(files) {
  // A write can have reached storage even if readback failed. Never remove a Blob
  // still referenced by that persisted snapshot or by a newer tab's snapshot.
  const persisted=typeof storageRead==='function'?storageRead():null;
  if (!persisted || !Array.isArray(persisted.employees) || !Array.isArray(persisted.branches)) return [];
  const referenced=new Set();
  for (const snapshot of [S,persisted]) {
    if (snapshot.taskBoards!==undefined && !Array.isArray(snapshot.taskBoards)) return [];
    for (const board of snapshot.taskBoards || []) {
      if (!Array.isArray(board.tasks)) return [];
      for (const task of board.tasks) {
        if (!Array.isArray(task.messages)) return [];
        for (const message of task.messages) {
          if (!Array.isArray(message.attachments)) return [];
          for (const file of message.attachments) if (['indexeddb','server'].includes(file.storage)) referenced.add(file.blobId);
        }
      }
    }
  }
  return files.filter(file=>['indexeddb','server'].includes(file.storage) && !referenced.has(file.blobId));
}

async function tasksCleanupFiles(files) {
  const unused=tasksUnreferencedFiles(files);
  if (unused.length) await CRMTasksFiles.removeBatch(unused);
}
async function tasksSendMessage(board,task,textarea) {
  const context=tasksContext(),key=tasksContextKey(board.id,task.id),draft=tasksDraft(board.id,task.id);
  if (draft.loading) return;
  draft.text=textarea.value;
  const body=draft.text,files=[...draft.files];
  if (!body.trim() && !files.length) return toast('Напишите сообщение или прикрепите файл.',true);
  draft.loading=true;
  render();
  let stored=[],saved=false;
  try {
    stored=files.length?await CRMTasksFiles.putBatch(files):[];
    if (!tasksContextCurrent(context) || tasksUiState.drafts.get(key)!==draft) throw Error('Аккаунт или филиал изменился. Сообщение осталось в черновике.');
    // The model rechecks current task/archive/access, and the CRM transaction detects stale state.
    const message=tasksMutate('addMessage',[board.id,task.id,{text:body,attachments:stored}],{context,render:false});
    if (!message) return;
    saved=true;
    draft.text='';draft.files=[];draft.emoji=false;
    const current=tasksOpenRecord();
    if (current?.board.id===board.id && current.task.id===task.id) {
      const composer=document.querySelector('#tasksMessage');
      if (composer) composer.value='';
      tasksUiState.scrollToEnd=true;
    }
  } catch (error) { toast(error?.message || 'Не удалось отправить сообщение. Черновик сохранён.',true); }
  finally {
    if (!saved && stored.length) {
      try { await tasksCleanupFiles(stored); }
      catch (_) { toast('Сообщение не отправлено. Не удалось освободить место для временных вложений.',true); }
    }
    draft.loading=false;
    if (tasksContextCurrent(context) && ui.page==='tasks') {
      render();
      const current=tasksOpenRecord();
      if (saved && current?.board.id===board.id && current.task.id===task.id) document.querySelector('#tasksMessage')?.focus();
    }
  }
}
async function tasksDownloadFile(board,task,messageId,fileId) {
  const context=tasksContext();
  const findFile=()=>tasksVisibleBoards().find(item=>item.id===board.id)?.tasks.find(item=>item.id===task.id)?.messages.find(message=>message.id===messageId)?.attachments.find(item=>item.id===fileId);
  const file=findFile();
  if (!file || !tasksContextCurrent(context)) return toast('Файл уже недоступен.',true);
  try {
    const blob=await CRMTasksFiles.get(file);
    const current=findFile();
    if (!tasksContextCurrent(context) || !current || current.blobId!==file.blobId || current.dataUrl!==file.dataUrl) throw Error('Сообщение или аккаунт изменились. Откройте файл заново.');
    // Always force a download; never open user HTML/SVG as an executable document.
    downloadBlob(blob.slice(0,blob.size,'application/octet-stream'),file.name.replace(/[\\/\u0000-\u001f]/g,'_'));
  } catch (error) { toast(error?.message || 'Не удалось скачать файл.',true); }
}
function tasksDeleteTask(board,taskId){
  if(!tasksCanDelete('taskDelete'))return toast('Нет права удалять задачи.',true);
  const context=tasksContext(),task=board.tasks.find(row=>row.id===taskId);if(!task)return;
  confirmAction('Удалить задачу?','Задача «'+task.title+'» будет удалена вместе с перепиской и вложениями.','Удалить',async()=>{
    const removed=tasksMutate('removeTask',[board.id,taskId],{context,render:false});if(!removed)return;
    tasksUiState.open=null;tasksUiState.drafts.delete(tasksContextKey(board.id,taskId));closeModal();render();
    try{await tasksCleanupFiles((removed.messages||[]).flatMap(message=>message.attachments||[]))}catch{toast('Задача удалена. Не удалось освободить место для вложений.',true)}
  });
}
function tasksDeleteMessage(board,task,messageId) {
  const context=tasksContext();
  const current=tasksVisibleBoards().find(item=>item.id===board.id)?.tasks.find(item=>item.id===task.id);
  const message=current?.messages.find(item=>item.id===messageId);
  if (!tasksIsAdmin() || !message) return toast('Удалять сообщения может только администратор.',true);
  const excerpt=message.text?.slice(0,300) || (message.attachments || []).map(file=>file.name).join(', ');
  modal('Удалить сообщение?',`<div class="tasks-dialog stack"><p>Сообщение сотрудника ${esc(tasksEmployeeName(message.authorId,message.authorName))} будет удалено из чата${message.attachments?.length?' вместе с вложениями':''}.</p><blockquote class="tasks-delete-preview">${esc(excerpt)}</blockquote></div>`,
    '<button type="button" class="btn" id="tasksCancelDelete">Отмена</button><button type="button" class="btn danger" id="tasksConfirmDelete">Удалить сообщение</button>',()=>{
      $('#tasksCancelDelete').onclick=closeModal;
      $('#tasksConfirmDelete').onclick=async()=>{
        const removed=tasksMutate('removeMessage',[board.id,task.id,messageId],{context,render:false});
        if (!removed) return;
        closeModal();render();
        try { await tasksCleanupFiles(removed.attachments || []); }
        catch (_) { toast('Сообщение удалено. Не удалось освободить место для его вложений.',true); }
      };
    });
}

function tasksBindColumnScroll(board) {
  const columns=[...board.querySelectorAll('[data-task-scroll]')].map(list=>({
    list,cards:[...list.children].slice(0,tasksVisibleColumnCards),
  }));
  const fit=()=>{
    for (const {list,cards} of columns) {
      const gap=parseFloat(getComputedStyle(list).rowGap)||0;
      const height=cards.reduce((total,card)=>total+card.getBoundingClientRect().height,0)+gap*(cards.length-1);
      const limit=Math.ceil(height)+'px';
      if (list.style.maxHeight!==limit) list.style.maxHeight=limit;
    }
  };
  fit();
  const position=tasksUiState.scroll.get(board.dataset.tasksScrollKey);
  if (position) {
    board.scrollLeft=position.left;
    for (const {list} of columns) list.scrollTop=position.columns.get(list.dataset.taskDrop)??0;
  }
  if (!columns.length) return;
  if (typeof ResizeObserver==='undefined') {
    window.addEventListener('resize',fit);
    return ()=>window.removeEventListener('resize',fit);
  }
  const observer=new ResizeObserver(fit);
  for (const {cards} of columns) for (const card of cards) observer.observe(card);
  return ()=>observer.disconnect();
}

function tasksBindDrag(root,board) {
  const cards=[...root.querySelectorAll('[data-task-card][draggable]')];
  let placeholder=null;
  const clear=()=>{
    placeholder?.remove(); placeholder=null;
    root.querySelectorAll('.is-drop-target,.is-dragging').forEach(element=>element.classList.remove('is-drop-target','is-dragging'));
    tasksUiState.drag=null;
  };
  cards.forEach(card=>{
    let fromControl=false;
    card.onpointerdown=event=>{fromControl=Boolean(event.target.closest('input,[data-task-menu]'))};
    card.ondragstart=event=>{
      if (fromControl||event.target.closest('input,[data-task-menu]')) {event.preventDefault();return;}
      tasksUiState.dismissMenu?.();
      tasksUiState.drag={task:card.dataset.taskCard,board:board.id,employee:ui.employee,branch:ui.branch};
      event.dataTransfer.effectAllowed='move'; event.dataTransfer.setData('text/plain',card.dataset.taskCard);
      card.classList.add('is-dragging');
    };
    card.ondragend=clear;
  });
  root.querySelectorAll('[data-task-drop]').forEach(list=>{
    list.ondragover=event=>{
      const drag=tasksUiState.drag;
      if (!drag || drag.board!==board.id || drag.branch!==ui.branch || drag.employee!==ui.employee) return;
      event.preventDefault(); event.dataTransfer.dropEffect='move';
      root.querySelectorAll('.is-drop-target').forEach(element=>element.classList.remove('is-drop-target'));
      list.closest('.tasks-column').classList.add('is-drop-target');
      if (list.hasAttribute('data-task-scroll')) {
        const bounds=list.getBoundingClientRect();
        if (event.clientY<Math.max(0,bounds.top)+42) list.scrollTop-=18;
        else if (event.clientY>Math.min(innerHeight,bounds.bottom)-42) list.scrollTop+=18;
      }
      const before=[...list.querySelectorAll('[data-task-card]')].find(card=>card.dataset.taskCard!==drag.task && event.clientY<card.getBoundingClientRect().top+card.getBoundingClientRect().height/2);
      if (!placeholder) {placeholder=document.createElement('div');placeholder.className='tasks-drop-placeholder';placeholder.setAttribute('aria-hidden','true');}
      placeholder.dataset.before=before?.dataset.taskCard || '';
      list.insertBefore(placeholder,before || list.querySelector('.tasks-column-empty'));
      const scroller=root.querySelector('.tasks-board'),rect=scroller.getBoundingClientRect();
      if (event.clientX>rect.right-55) scroller.scrollLeft+=18;
      if (event.clientX<rect.left+55) scroller.scrollLeft-=18;
    };
    list.ondrop=event=>{
      const drag=tasksUiState.drag;
      if (!drag || drag.board!==board.id || drag.branch!==ui.branch || drag.employee!==ui.employee) return;
      event.preventDefault();
      const beforeId=placeholder?.parentElement===list?placeholder.dataset.before:'';
      const positions=new Map([...root.querySelectorAll('[data-task-card]')].map(card=>[card.dataset.taskCard,card.getBoundingClientRect()]));
      clear();
      if (!tasksMutate('moveTask',[board.id,drag.task,list.dataset.taskDrop,beforeId])) return;
      if (!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        document.querySelectorAll('[data-task-card]').forEach(card=>{
          const from=positions.get(card.dataset.taskCard),to=card.getBoundingClientRect();
          if (from && card.animate) card.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px)`},{transform:'translate(0,0)'}],{duration:230,easing:'cubic-bezier(.2,.8,.2,1)'});
        });
      }
      const status=document.querySelector('.tasks-live'); if(status)status.textContent='Задача перемещена';
    };
  });
}

function bindTasksPage() {
  tasksUiState.cleanup?.(); tasksUiState.cleanup=null;
  const root=document.querySelector('.tasks-page');
  if (!root || ui.page!=='tasks') return;
  const board=tasksCurrentBoard();
  root.querySelectorAll('[data-tasks-new-board]').forEach(button=>button.onclick=()=>tasksBoardEditor());
  root.querySelectorAll('[data-tasks-board]').forEach(button=>button.onclick=()=>{
    tasksBeforeRender();tasksUiState.boards[ui.branch]=button.dataset.tasksBoard;tasksUiState.open=null;tasksUiState.focus=null;render();
  });
  if (!board) return;
  root.querySelector('[data-tasks-rename-board]').onclick=()=>tasksBoardEditor(board);
  const deleteBoard=root.querySelector('[data-tasks-delete-board]');
  if (deleteBoard) deleteBoard.onclick=()=>tasksDeleteBoard(board);
  root.querySelectorAll('[data-tasks-new-column]').forEach(button=>button.onclick=()=>tasksColumnEditor(board));
  root.querySelectorAll('[data-tasks-rename-column]').forEach(button=>button.onclick=()=>tasksColumnEditor(board,board.columns.find(column=>column.id===button.dataset.tasksRenameColumn)));
  root.querySelectorAll('[data-task-menu]').forEach(button=>button.onclick=()=>tasksShowCardMenu(board,button));
  root.querySelectorAll('[data-tasks-delete-column]').forEach(button=>button.onclick=()=>tasksDeleteColumn(board,button.dataset.tasksDeleteColumn));
  root.querySelectorAll('[data-tasks-new-task]').forEach(button=>button.onclick=()=>tasksTaskEditor(board,button.dataset.tasksNewTask));
  root.querySelector('[data-tasks-archive-view]').onclick=()=>{tasksUiState.archive[board.id]=!tasksUiState.archive[board.id];tasksUiState.open=null;render();};
  root.querySelectorAll('[data-task-open]').forEach(button=>button.onclick=()=>tasksOpenTask(board,button.dataset.taskOpen));
  root.querySelectorAll('[data-task-card]').forEach(card=>card.onclick=event=>{
    if (event.defaultPrevented || event.target.closest('button,input,select,a') || tasksUiState.drag) return;
    tasksOpenTask(board,card.dataset.taskCard);
  });
  root.querySelectorAll('[data-task-complete]').forEach(input=>input.onchange=()=>{
    if (!tasksMutate('setCompleted',[board.id,input.dataset.taskComplete,input.checked])) input.checked=!input.checked;
  });
  const scroller=root.querySelector('.tasks-board');
  const cleanupColumns=scroller?tasksBindColumnScroll(scroller):null;
  tasksUiState.cleanup=cleanupColumns;
  tasksBindDrag(root,board);
  const current=tasksOpenRecord();
  if (!current) return;
  const task=current.task,drawer=root.querySelector('.tasks-drawer'),draft=tasksDraft(board.id,task.id),key=tasksContextKey(board.id,task.id);
  root.querySelectorAll('[data-tasks-close]').forEach(button=>button.onclick=tasksCloseTask);
  const messages=drawer.querySelector('.tasks-messages');
  messages.scrollTop=tasksUiState.scrollToEnd?messages.scrollHeight:tasksUiState.scroll.get(key) ?? messages.scrollHeight;
  tasksUiState.scrollToEnd=false;
  drawer.querySelectorAll('[data-task-download]').forEach(button=>button.onclick=()=>tasksDownloadFile(board,task,button.dataset.messageId,button.dataset.taskDownload));
  drawer.querySelectorAll('[data-task-delete-message]').forEach(button=>button.onclick=()=>tasksDeleteMessage(board,task,button.dataset.taskDeleteMessage));
  const background=[root.querySelector('[data-tasks-background]'),document.querySelector('.sidebar'),document.querySelector('.topbar')].filter(Boolean);
  background.forEach(element=>element.inert=true);
  const keyboard=event=>{
    if (document.querySelector('#overlay .overlay')) return;
    if (event.key==='Escape') {event.preventDefault();event.stopImmediatePropagation();tasksCloseTask();return;}
    if (event.key!=='Tab') return;
    const focusable=[...drawer.querySelectorAll('button:not([disabled]),input:not([disabled]):not([hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(element=>element.getClientRects().length);
    if (!focusable.length) {event.preventDefault();drawer.focus();return;}
    const first=focusable[0],last=focusable[focusable.length-1];
    if (event.shiftKey && (document.activeElement===first || !drawer.contains(document.activeElement))) {event.preventDefault();last.focus();}
    else if (!event.shiftKey && (document.activeElement===last || !drawer.contains(document.activeElement))) {event.preventDefault();first.focus();}
  };
  document.addEventListener('keydown',keyboard,true);
  tasksUiState.cleanup=()=>{
    cleanupColumns?.();
    document.removeEventListener('keydown',keyboard,true);
    background.forEach(element=>element.inert=false);
  };
  if (!task.archivedAt) {
    const textarea=drawer.querySelector('#tasksMessage'),form=drawer.querySelector('#tasksChatForm');
    textarea.oninput=()=>{draft.text=textarea.value;};
    textarea.onkeydown=event=>{if ((event.ctrlKey || event.metaKey) && event.key==='Enter') {event.preventDefault();form.requestSubmit();}};
    form.onsubmit=event=>{event.preventDefault();tasksSendMessage(board,task,textarea);};
    drawer.querySelector('[data-tasks-attach]').onclick=()=>drawer.querySelector('#tasksFiles').click();
    drawer.querySelector('#tasksFiles').onchange=event=>tasksAttachFiles(board,task,[...event.target.files]);
    drawer.querySelectorAll('[data-tasks-remove-file]').forEach(button=>button.onclick=()=>{if(draft.loading)return;draft.files.splice(Number(button.dataset.tasksRemoveFile),1);render();});
    drawer.querySelector('[data-tasks-emoji]').onclick=()=>{if(draft.loading)return;draft.emoji=!draft.emoji;render();};
    drawer.querySelectorAll('[data-tasks-insert-emoji]').forEach(button=>button.onclick=()=>{
      if (draft.loading) return;
      const position=textarea.selectionStart ?? textarea.value.length;
      textarea.setRangeText(button.dataset.tasksInsertEmoji,position,textarea.selectionEnd ?? position,'end');
      draft.text=textarea.value;textarea.focus();
    });
  }
  const focus=tasksUiState.focus;
  if (focus && focus.context===key) {
    const target=[...drawer.querySelectorAll('[data-tasks-focus]')].find(element=>element.dataset.tasksFocus===focus.key);
    target?.focus({preventScroll:true});
    if (typeof focus.start==='number' && target?.tagName==='TEXTAREA') target.setSelectionRange(focus.start,focus.end);
  } else if (!drawer.contains(document.activeElement) && !document.querySelector('#overlay .overlay')) drawer.querySelector('[data-tasks-close]')?.focus({preventScroll:true});
}
