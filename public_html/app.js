'use strict';
const crmPreview=globalThis.CRMPreview;
const crmStorage=globalThis.CRMServer?.storage||crmPreview?.storage||globalThis.localStorage;
const crmSessionStorage=crmPreview?.sessionStorage||globalThis.sessionStorage;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={play:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M10 8l6 4-6 4z',alignLeft:'M4 5h16 M4 10h10 M4 15h16 M4 20h10',alignCenter:'M4 5h16 M7 10h10 M4 15h16 M7 20h10',alignRight:'M4 5h16 M10 10h10 M4 15h16 M10 20h10',alignJustify:'M4 5h16 M4 10h16 M4 15h16 M4 20h16',orders:'M5 4h14v16H5z M9 8h6 M9 12h6 M9 16h4',box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7 4l10 5',wallet:'M4 5h15v15H4z M4 5V3h13 M15 11h6v5h-6z M17 13h1',chart:'M4 3v17h17 M8 15v-4 M13 15V7 M18 15V4',history:'M4 7a9 9 0 1 1-1 7 M3 3v5h5 M12 7v6l4 2',doc:'M6 2h9l4 4v16H6z M14 2v5h5 M9 11h7 M9 15h7 M9 19h4',settings:'M9 3h6l1 4 4 2v6l-4 2-1 4H9l-1-4-4-2V9l4-2z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',plus:'M12 4v16 M4 12h16',chevron:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',close:'M5 5l14 14 M19 5L5 19',filter:'M3 4h18l-7 8v7l-4 2v-9z',columns:'M3 4h18v16H3z M9 4v16 M15 4v16',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',branch:'M3 9l9-6 9 6 M5 9v12h14V9 M9 21v-7h6v7',user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-3a8 8 0 0 1 16 0v3',phone:'M7 2h10v20H7z M10 18h4',laptop:'M5 4h14v12H5z M2 20h20l-3-4H5z',watch:'M9 2h6l1 5 M9 22h6l1-5 M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M12 8v4l2 1',camera:'M3 6h5l2-3h4l2 3h5v15H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',check:'M5 12l4 4L20 5',arrow:'M4 12h16 M14 6l6 6-6 6',calendar:'M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2',edit:'M4 17v4h4L21 8l-4-4z M14 7l4 4',trash:'M3 6h18 M8 6V3h8v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',print:'M7 8V2h10v6 M6 17H3V8h18v9h-3 M7 14h10v8H7z',menu:'M3 6h18 M3 12h18 M3 18h18',send:'M3 3l19 9-19 9 4-9z M7 12h15',swap:'M3 7h17l-4-4 M21 17H4l4 4',logout:'M9 3H3v18h6 M8 12h13l-5-5 M21 12l-5 5',shield:'M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6z M8 12l3 3 5-6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 10v7 M12 6v1',tag:'M3 3h8l10 10-8 8L3 11z M7 7h.01',refresh:'M20 4v6h-6 M4 20v-6h6 M4 9a8 8 0 0 1 14-5l2 6 M4 14l2 6a8 8 0 0 0 14-5',image:'M3 3h18v18H3z M3 16l5-5 4 4 4-6 5 7 M7 7h.01'};
function ico(n){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]||icons.box}"/></svg>`}
const sidebarIcons={
  orders:{
    fill:'M16.5 7H18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-1.5h7a2.5 2.5 0 0 0 2.5-2.5Z M6 3.5h8a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 14V6A2.5 2.5 0 0 1 6 3.5Z',
    line:'M16.5 7H18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-1.5 M6 3.5h8a2.5 2.5 0 0 1 2.5 2.5v8a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 14V6A2.5 2.5 0 0 1 6 3.5Z M7 8h6 M7 11.5h5',
  },
  catalog:{
    fill:'M11 3a2 2 0 0 1 2 0l7 3.8a2 2 0 0 1 1 1.7v7a2 2 0 0 1-1 1.8l-7 3.8a2 2 0 0 1-2 0l-7-3.8a2 2 0 0 1-1-1.8v-7a2 2 0 0 1 1-1.7Z',
    line:'M11 3a2 2 0 0 1 2 0l7 3.8a2 2 0 0 1 1 1.7v7a2 2 0 0 1-1 1.8l-7 3.8a2 2 0 0 1-2 0l-7-3.8a2 2 0 0 1-1-1.8v-7a2 2 0 0 1 1-1.7Z M3.6 7.3 12 12l8.4-4.7 M12 12v9.2 M8.7 4.3l8.2 4.6v3.7l-1.8-.9-1.3.8V10.6',
  },
  tasks:{
    fill:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    line:'M21 11.5v.5a9 9 0 1 1-5.3-8.2 M8 11.7l3 3L21 5.3',
  },
  cash:{
    fill:'M6 4h11a2 2 0 0 1 2 2v2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z',
    line:'M3 7a3 3 0 0 1 3-3h11a2 2 0 0 1 2 2v2 M6 8h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a3 3 0 0 1-3-3V7 M3 7a1 1 0 0 0 1 1h2 M21 12h-4a2 2 0 0 0 0 4h4',
  },
  analytics:{
    fill:'M4 14h2a1 1 0 0 1 1 1v5H3v-5a1 1 0 0 1 1-1Z M11 10h2a1 1 0 0 1 1 1v9h-4v-9a1 1 0 0 1 1-1Z M18 5h2a1 1 0 0 1 1 1v14h-4V6a1 1 0 0 1 1-1Z',
    line:'M4 14h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z M11 10h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z M18 5h2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z',
  },
  journal:{
    fill:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
    line:'M3.3 9A9 9 0 1 1 4 17 M3 4.8V9h4.2 M12 7v5.5l3.5 2.3',
  },
  templates:{
    fill:'M7 3.5h6.5l5 5V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z',
    line:'M7 3.5h6.5l5 5V19a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5Z M13.5 3.5V7A1.5 1.5 0 0 0 15 8.5h3.5 M9 12h6 M9 15.5h6',
  },
  instructions:{
    fill:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Z',
    line:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  },
  settings:{
    fill:'M10 3h4l.5 2.5 1.5.9 2.4-.8 2 3.4-1.8 1.8v2.4l1.8 1.8-2 3.4-2.4-.8-1.5.9L14 21h-4l-.5-2.5-1.5-.9-2.4.8-2-3.4 1.8-1.8v-2.4L3.6 9l2-3.4 2.4.8 1.5-.9Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
    line:'M10 3h4l.5 2.5 1.5.9 2.4-.8 2 3.4-1.8 1.8v2.4l1.8 1.8-2 3.4-2.4-.8-1.5.9L14 21h-4l-.5-2.5-1.5-.9-2.4.8-2-3.4 1.8-1.8v-2.4L3.6 9l2-3.4 2.4.8 1.5-.9Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  },
};
const orderTypeIcons={
  buy:{
    fill:'M5 13h3l1.5 2h5l1.5-2h3a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2Z',
    line:'M5 13h3l1.5 2h5l1.5-2h3a2 2 0 0 1 2 2v3.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2Z M12 3.5V11 M8.8 7.8 12 11l3.2-3.2',
  },
  pledge:{
    fill:'M14 3.5h4.5L21 6v4.5a2 2 0 0 1-.6 1.4l-7.8 7.8a2 2 0 0 1-2.8 0l-5.5-5.5a2 2 0 0 1 0-2.8l8.2-7.3a2 2 0 0 1 1.5-.6Z',
    line:'M14 3.5h4.5L21 6v4.5a2 2 0 0 1-.6 1.4l-7.8 7.8a2 2 0 0 1-2.8 0l-5.5-5.5a2 2 0 0 1 0-2.8l8.2-7.3a2 2 0 0 1 1.5-.6Z M10 14.7l5.8-5.8 M12.1 9.7a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z M15.9 13.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z',
  },
  consign:{
    fill:'M6 8.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2Z',
    line:'M6 8.5h12a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8.5a2 2 0 0 1 2-2Z M8 8.5V7a4 4 0 0 1 8 0v1.5 M8.8 14.6l2.2 2.2 4.5-4.5',
  },
};
function softOutlineIcon({fill,line},className){
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${fill}" fill="currentColor" fill-opacity=".11" fill-rule="evenodd" stroke="none"/><path d="${line}"/></svg>`;
}
const workspaceServices=[
  {id:'phone',name:'Заявки',url:'https://crm-3.ru/'},
  {id:'invoices',name:'Счета',url:'https://ip.crm-3.ru/#invoice'},
  {id:'max',name:'MAX',url:'https://web.max.ru/'},
  {id:'avito',name:'Авито',url:'https://www.avito.ru/'},
  {id:'telegram',name:'Telegram',url:'https://web.telegram.org/'}
];
function configuredWorkspaceServices(){
  const links=S?.aiSettings?.externalLinks||{};
  return workspaceServices.map(service=>{
    const candidate=String(links[service.id]||'').trim();
    return {...service,url:/^https?:\/\//i.test(candidate)?candidate:service.url};
  });
}
function serviceIcon(id){
  const shapes={
    phone:'<path fill="currentColor" d="M5 4h3.5a1 1 0 0 1 .94.65l1.48 3.93a1 1 0 0 1-.34 1.15l-1.86 1.4a11.7 11.7 0 0 0 4.15 4.15l1.4-1.86a1 1 0 0 1 1.15-.34l3.93 1.48a1 1 0 0 1 .65.94V19a2 2 0 0 1-2 2C9.72 21 3 14.28 3 6a2 2 0 0 1 2-2Z"/>',
    invoices:'<path fill="currentColor" fill-rule="evenodd" d="M6 2h12a2 2 0 0 1 2 2v17a.7.7 0 0 1-1.12.56L16 19.4l-3.58 2.68a.7.7 0 0 1-.84 0L8 19.4l-2.88 2.16A.7.7 0 0 1 4 21V4a2 2 0 0 1 2-2Zm3.5 3.5v5H8v1.8h1.5v1.2H8v1.7h1.5V17h2v-1.8h3v-1.7h-3v-1.2h1.8a3.4 3.4 0 0 0 0-6.8Zm2 1.8h1.8a1.6 1.6 0 0 1 0 3.2h-1.8Z"/>',
    max:'<path fill="currentColor" fill-rule="evenodd" d="M12 2a10 10 0 0 0-9.4 13.4L2 22l6.6-.6A10 10 0 1 0 12 2Zm0 4a6 6 0 1 1-2.1 11.6l-2.6.4.4-2.6A6 6 0 0 1 12 6Z"/>',
    avito:'<circle fill="currentColor" cx="6" cy="17.5" r="4.5"/><circle fill="currentColor" cx="17" cy="8" r="6"/><circle fill="currentColor" cx="5" cy="7" r="3"/><circle fill="currentColor" cx="18" cy="19" r="3"/>',
    telegram:'<path fill="currentColor" d="m21.6 3.1-3.4 17c-.3 1.2-1 1.5-2 .9l-5.2-3.9-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.3 9.7-8.8c.4-.4-.1-.6-.6-.3L5 13.2l-5-1.6c-1.1-.3-1.1-1.1.2-1.6L19.8 2.5c.9-.3 1.7.2 1.8.6Z"/>'
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${shapes[id]}</svg>`;
}
function serviceLinks(){return `<nav class="workspace-services" aria-label="Внешние сервисы">${configuredWorkspaceServices().map(s=>`<a class="service-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" data-service="${s.id}" aria-label="${s.name}: открыть веб-версию в отдельном окне" title="${s.name} · открыть в отдельном окне"><span class="service-symbol">${serviceIcon(s.id)}</span><span class="service-label">${s.name}</span></a>`).join('')}</nav>`;}
function bindServiceLinks(){
  $$('[data-service]').forEach(link=>link.onclick=e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    // Open the destination directly: no blank staging window and no access to the CRM opener.
    try{window.open(link.href,'_blank','popup,width=1100,height=800,resizable=yes,scrollbars=yes,noopener,noreferrer');e.preventDefault();}catch{/* The native link remains usable if window.open is unavailable. */}
  });
}
function sidebarIsCollapsed(){try{return crmStorage.getItem('skupka-sidebar-collapsed')==='1'}catch{return false}}
function applySidebarState(collapsed=sidebarIsCollapsed()){
  const sidebar=$('#sidebar'),main=$('.main'),toggle=$('.sidebar-toggle');
  sidebar?.classList.toggle('collapsed',collapsed);
  main?.classList.toggle('sidebar-collapsed',collapsed);
  if(toggle){const label=collapsed?'Развернуть меню':'Свернуть меню';toggle.setAttribute('aria-label',label);toggle.title=label;toggle.setAttribute('aria-expanded',String(!collapsed))}
}
function toggleSidebar(){
  const sidebar=$('#sidebar');
  if(!sidebar)return;
  const mobile=window.matchMedia?.('(max-width:800px)').matches??window.innerWidth<=800;
  if(mobile){sidebar.classList.toggle('open');return}
  const next=!sidebar.classList.contains('collapsed');
  try{crmStorage.setItem('skupka-sidebar-collapsed',next?'1':'0')}catch{}
  applySidebarState(next);
}
const AI_EMOTION_ORDER=['happy','laugh','angry','bored','love','pray','panic','cry','surprise','thinking','sleep','speaking'];
const AI_EMOTIONS={
  happy:{label:'Радость',icon:'🎉',line:'Ура! Ещё одна удачная сделка!',image:'emotions/emotion-happy.png'},
  laugh:{label:'Смех',icon:'😄',line:'Ха-ха! Кажется, настроение в CRM отличное!',image:'emotions/emotion-laugh.png'},
  angry:{label:'Злость',icon:'😠',line:'Кажется, операция требует внимания.',image:'emotions/emotion-angry.png'},
  bored:{label:'Скука',icon:'😑',line:'Тишина... Может, проверим новые обращения?',image:'emotions/emotion-bored.png'},
  love:{label:'Влюблён',icon:'🥰',line:'Какая красивая сделка. Порядок в карточках радует!',image:'emotions/emotion-love.png'},
  pray:{label:'Батюшка',icon:'🙏',line:'Помолимся, чтобы техника попалась рабочая и цена была честной.',image:'emotions/emotion-pray.png'},
  panic:{label:'Паника',icon:'😱',line:'Ой-ой! Проверьте обязательные поля и сумму операции.',image:'emotions/emotion-panic.png'},
  cry:{label:'Плач',icon:'😭',line:'Мне жаль, сделка отменена. Мы всё равно найдём решение.',image:'emotions/emotion-cry.png'},
  surprise:{label:'Удивление',icon:'😮',line:'Ничего себе! Вот это неожиданная находка!',image:'emotions/emotion-surprise.png'},
  thinking:{label:'Думает',icon:'🤔',line:'Так-так, сверяю данные и считаю...',image:'emotions/emotion-thinking.png'},
  sleep:{label:'Сон',icon:'😴',line:'Я на минутку прикрою глаза. Если что, разбудите.',image:'emotions/emotion-sleep.png'},
  speaking:{label:'Говорит',icon:'💬',line:'Слушаю вас! Расскажите, что нужно проверить.',image:'emotions/emotion-speaking.png'}
};
const AI_MODEL_DEFAULTS=[
  {id:'mirka',internalName:'mirka',displayName:'Мирка',provider:'Demo API',modelId:'mirka-crm',baseUrl:'https://api.example.com/v1',enabled:true,isDefault:true,order:1,supportsText:true,supportsImages:true,extraParams:'{"temperature":0.4}',apiKeyConfigured:false,apiKeyMasked:'',secretRef:'AI_MIRKA_API_KEY'},
  {id:'mirka-plus',internalName:'mirka-plus',displayName:'Мирка Plus',provider:'Demo API',modelId:'mirka-plus-crm',baseUrl:'https://api.example.com/v1',enabled:true,isDefault:false,order:2,supportsText:true,supportsImages:true,extraParams:'{"temperature":0.3}',apiKeyConfigured:false,apiKeyMasked:'',secretRef:'AI_MIRKA_PLUS_API_KEY'},
  {id:'claude',internalName:'claude',displayName:'Claude',provider:'Anthropic',modelId:'claude-3-5-sonnet',baseUrl:'https://api.anthropic.com/v1',enabled:true,isDefault:false,order:3,supportsText:true,supportsImages:true,extraParams:'{}',apiKeyConfigured:false,apiKeyMasked:'',secretRef:'AI_CLAUDE_API_KEY'},
  {id:'gpt',internalName:'gpt',displayName:'GPT',provider:'OpenAI-compatible',modelId:'gpt-4.1-mini',baseUrl:'https://api.openai.com/v1',enabled:false,isDefault:false,order:4,supportsText:true,supportsImages:true,extraParams:'{}',apiKeyConfigured:false,apiKeyMasked:'',secretRef:'AI_GPT_API_KEY'}
];
const AI_EVENT_DEFAULTS=[
  {id:'orderOpened',name:'Открытие карточки заказа',emotion:'speaking',phrase:'Карточка заказа открыта. Проверяю детали.',duration:2600,priority:30,cooldown:30,manual:true},
  {id:'newLead',name:'Новая заявка',emotion:'surprise',phrase:'Появилась новая заявка. Давайте посмотрим!',duration:3200,priority:60,cooldown:30,manual:true},
  {id:'newOrder',name:'Новый заказ',emotion:'happy',phrase:'Новый заказ создан. Отличное начало!',duration:3200,priority:60,cooldown:20,manual:true},
  {id:'success',name:'Успешное действие пользователя',emotion:'laugh',phrase:'Отлично получилось!',duration:2600,priority:40,cooldown:10,manual:true},
  {id:'orderClosed',name:'Заказ полностью завершён',emotion:'pray',phrase:'Заказ завершён, поздравляю!',duration:4200,priority:100,cooldown:20,manual:true},
  {id:'canceled',name:'Сделка отменена',emotion:'cry',phrase:'Сделка отменена. Давайте сохраним историю и найдём решение.',duration:3600,priority:80,cooldown:20,manual:true},
  {id:'criticalError',name:'Критическая ошибка',emotion:'panic',phrase:'Нужна проверка: возникла критическая ошибка.',duration:4200,priority:100,cooldown:10,manual:true},
  {id:'suspicious',name:'Подозрительная операция',emotion:'angry',phrase:'Осторожно, операция выглядит подозрительно.',duration:3600,priority:90,cooldown:20,manual:true},
  {id:'idle',name:'Пользователь долго ничего не делает',emotion:'bored',phrase:'Тишина... Может, проверим новые заказы?',duration:3600,priority:20,cooldown:120,manual:false},
  {id:'inactive',name:'Длительное отсутствие активности',emotion:'sleep',phrase:'Я немного поспал. Возвращаемся к работе?',duration:4200,priority:20,cooldown:240,manual:false},
  {id:'returned',name:'Пользователь вернулся в CRM',emotion:'speaking',phrase:'С возвращением! Я готов продолжить.',duration:3200,priority:70,cooldown:60,manual:true},
  {id:'requiredError',name:'Ошибка в обязательном поле',emotion:'surprise',phrase:'Похоже, одно из обязательных полей ещё не заполнено.',duration:3200,priority:70,cooldown:15,manual:true},
  {id:'processing',name:'Расчёт стоимости или обработка данных',emotion:'thinking',phrase:'Считаю и сверяю данные...',duration:2400,priority:50,cooldown:5,manual:true},
  {id:'importantDeal',name:'Завершение важной сделки',emotion:'happy',phrase:'Важная сделка завершена. Отличная работа!',duration:3600,priority:90,cooldown:30,manual:true},
  {id:'congratulate',name:'Специальное поздравление или ручной запуск',emotion:'pray',phrase:'Дело сделано!',duration:4200,priority:95,cooldown:15,manual:true}
];
const AI_ACTIONS=[['order_opened','Открытие карточки заказа'],['order_created','Создание заказа'],['order_closed','Закрытие заказа'],['operation_completed','Проведение операции'],['operation_cancelled','Отмена или возврат операции'],['operation_error','Ошибка операции'],['required_error','Ошибка обязательного поля'],['new_lead','Новая заявка'],['return_to_crm','Возврат пользователя в CRM'],['idle','Пауза пользователя'],['inactive','Длительное отсутствие'],['processing','Обработка данных'],['manual','Только ручной запуск']];
const AI_EVENT_ACTION_DEFAULTS={orderOpened:'order_opened',newLead:'new_lead',newOrder:'order_created',success:'operation_completed',orderClosed:'order_closed',canceled:'operation_cancelled',criticalError:'operation_error',suspicious:'operation_error',idle:'idle',inactive:'inactive',returned:'return_to_crm',requiredError:'required_error',processing:'processing',importantDeal:'operation_completed',congratulate:'manual'};
function aiEventPhrases(event){
  const source=Array.isArray(event.phrases)?event.phrases:[];
  const rows=source.map(value=>{
    const text=typeof value==='string'?value:String(value?.text??'');
    const action=AI_ACTIONS.some(([id])=>id===value?.action)?value.action:'';
    return {text:text.trim(),action};
  }).filter(row=>row.text).slice(0,50);
  return rows.length?rows:[{text:String(event.phrase||'').trim(),action:''}];
}
function aiNormalizeEvents(){
  let changed=false;
  S.aiEvents=S.aiEvents||[];
  for(const preset of AI_EVENT_DEFAULTS)if(!S.aiEvents.some(event=>event.id===preset.id)){
    S.aiEvents.push(structuredClone(preset));changed=true;
  }
  for(const event of S.aiEvents){
    const action=event.action||AI_EVENT_ACTION_DEFAULTS[event.id]||'manual';
    if(event.action!==action){event.action=action;changed=true;}
    const phrases=aiEventPhrases(event);
    if(JSON.stringify(event.phrases)!==JSON.stringify(phrases)){event.phrases=phrases;changed=true;}
    if(event.phrase!==phrases[0].text){event.phrase=phrases[0].text;changed=true;}
  }
  return changed;
}

const numericValue=n=>{if(typeof n==='string')n=n.trim().replace(/\s/g,'').replace(',','.');const v=Number(n);return Number.isFinite(v)?v:0};
// Keep the exact text entered in money fields. Arithmetic converts it only when needed.
function parseOrderMoney(value){
  const raw=String(value??'').trim().replace(/\s+/g,'').replace(',','.');
  if(!/^\d+(?:\.\d{1,2})?$/.test(raw))return null;
  const [whole,fraction='']=raw.split('.');
  const cents=Number(whole)*100+Number(fraction.padEnd(2,'0'));
  return Number.isSafeInteger(cents)?cents/100:null;
}
const moneyInputValue=n=>{if(typeof n==='string')return n.trim().replace(/\s/g,'').replace(',','.');return Number.isFinite(Number(n))?String(n):''};
function moneyCents(n){let s=typeof n==='number'&&Number.isFinite(n)?n.toFixed(12):String(n??'').trim().replace(/\s/g,'').replace(',','.');if(!s||!Number.isFinite(Number(s)))return 0;let sign=s.startsWith('-')?-1:1;if(sign<0)s=s.slice(1);let [whole='',fraction='']=s.split('.');whole=whole.replace(/\D/g,'')||'0';fraction=fraction.replace(/\D/g,'');let cents=Number(whole)*100+Number((fraction+'00').slice(0,2));if(fraction[2]&&fraction[2]>='5')cents+=1;return sign*cents}
const roundMoney=n=>moneyCents(n)/100, money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(roundMoney(n))+' ₽', sum=a=>a.reduce((s,n)=>s+numericValue(n),0), sumMoney=a=>roundMoney(sum(a));
let uidSequence=0;
function uid(){
  try{
    if(globalThis.crypto?.randomUUID)return globalThis.crypto.randomUUID();
    if(globalThis.crypto?.getRandomValues){const bytes=new Uint8Array(16);globalThis.crypto.getRandomValues(bytes);bytes[6]=(bytes[6]&15)|64;bytes[8]=(bytes[8]&63)|128;const hex=[...bytes].map(b=>b.toString(16).padStart(2,'0')).join('');return hex.slice(0,8)+'-'+hex.slice(8,12)+'-'+hex.slice(12,16)+'-'+hex.slice(16,20)+'-'+hex.slice(20);}
  }catch{}
  uidSequence=(uidSequence+1)%0x100000;
  return Date.now().toString(36)+'-'+uidSequence.toString(36);
}
const localDateKey=value=>{if(typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value))return value;const d=value instanceof Date?value:new Date(value??Date.now());if(!Number.isFinite(d.getTime()))return String(value??'').slice(0,10);const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+day}, today=localDateKey(new Date()), todayLabel=new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(new Date(today+'T12:00')).replace(/^./,c=>c.toUpperCase()), tariffValue=t=>{const v=numericValue(t?.value);return Number.isFinite(v)?v:0}, now=()=>new Date().toISOString(), date=d=>new Date(d||now()).toLocaleDateString('ru-RU',{day:'numeric',month:'short'}), dt=d=>new Date(d).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}), types={buy:'Скупка',pledge:'Комиссия',consign:'Реализация'}, typeColor={buy:'blue',pledge:'amber',consign:'purple'};
const categories=['Ювелирные изделия','Телефоны','Для автомобиля','Компьютеры','Ноутбуки и нетбуки','Товары для компьютера','Планшеты и электронные книги','Аудиотехника','ТВ и видеотехника','Фототехника','Техника для дома','Техника для кухни','Инструмент','Антиквариат и коллекционирование','Спорт, туризм и отдых','Часы','Одежда, изделия из кожи и меха','Музыкальные инструменты','Нарды, шахматы, настольные игры','Для детей','Автотранспорт'];
const salaryTypes={base:'Оклад',shift:'За смену',hour:'Почасовая',sale:'Процент с продаж',profit:'Процент с прибыли',progressive:'Прогрессивный процент с прибыли',operation:'За операцию'};
const salaryComponentTypes=Object.fromEntries(Object.entries(salaryTypes).filter(([type])=>type!=='progressive'));
function salaryComponents(employee){
  const components=(Array.isArray(employee?.salary)?employee.salary:[]).filter(component=>component&&Object.hasOwn(salaryComponentTypes,component.type)).map(component=>({...component}));
  return components.length?components:[{type:'base',value:0}];
}
function salaryConditionList(employee){return normalizeSalaryHistory(employee)}
function validateSalaryScheme(rows,scale){
  const number=value=>String(value??'').trim()===''?NaN:Number(String(value).trim().replace(',','.'));
  const salary=rows.map(component=>({type:component.type,value:number(component.value)}));
  const tiers=scale.tiers.map(tier=>({threshold:number(tier.threshold),rate:number(tier.rate)}));
  if(salary.some(component=>!Object.hasOwn(salaryComponentTypes,component.type)||!Number.isFinite(component.value)||component.value<0||(['sale','profit'].includes(component.type)&&component.value>100))||!tiers.length||tiers.some(tier=>!Number.isFinite(tier.threshold)||tier.threshold<0||!Number.isFinite(tier.rate)||tier.rate<0||tier.rate>100)||!Object.hasOwn(progressiveBasisTypes,scale.basis))throw new Error('Проверьте значения ставок: суммы и пороги неотрицательные, проценты от 0 до 100');
  tiers.sort((a,b)=>a.threshold-b.threshold);
  if(tiers.some((tier,index)=>index&&tier.threshold===tiers[index-1].threshold))throw new Error('Пороговые значения не должны повторяться');
  if(tiers[0].threshold!==0)tiers.unshift({threshold:0,rate:tiers[0].rate});
  return {salary:salary.length?salary:[{type:'base',value:0}],progressiveScale:{...scale,enabled:Boolean(scale.enabled),tiers}};
}
const progressiveBasisTypes={orders:'Количество заказов',items:'Количество товаров',sales:'Сумма продаж',profit:'База процента с прибыли'};
function defaultProgressiveScale(){return {enabled:false,basis:'profit',period:'salary',mode:'period',tiers:[{threshold:0,rate:5},{threshold:200000,rate:7},{threshold:300000,rate:10},{threshold:400000,rate:12}]};}
function normalizeProgressiveScale(employee){
  const fallback=defaultProgressiveScale(),source=employee?.progressiveScale||{};
  const scale={...fallback,...source,tiers:Array.isArray(source.tiers)?source.tiers.map(t=>({threshold:Math.max(0,numericValue(t.threshold)),rate:Math.max(0,Math.min(100,numericValue(t.rate)))})):fallback.tiers};
  if(!scale.tiers.length)scale.tiers=fallback.tiers;
  scale.tiers.sort((a,b)=>a.threshold-b.threshold);
  if(scale.tiers[0].threshold!==0)scale.tiers.unshift({threshold:0,rate:scale.tiers[0].rate});
  return scale;
}
function normalizeSalaryHistory(employee){
  const conditions=Array.isArray(employee?.salaryConditions)&&employee.salaryConditions.length?employee.salaryConditions:null;
  if(!conditions&&employee?.salaryConditionsCleared)return [];
  const legacy=conditions?.length===1&&['','0000-01-01'].includes(String(conditions[0].effectiveFrom||'').trim());
  const source=legacy?conditions.map(condition=>({...condition,salary:salaryComponents(employee),progressiveScale:normalizeProgressiveScale(employee)})):conditions||((Array.isArray(employee?.salaryHistory)&&employee.salaryHistory.length)?employee.salaryHistory:[{effectiveFrom:employee?.startDate||'0000-01-01',salary:salaryComponents(employee),progressiveScale:normalizeProgressiveScale(employee),reason:'Начальная схема'}]);
  const history=source.map(condition=>({id:condition.id||'salary-'+employee?.id+'-'+(condition.effectiveFrom||employee?.startDate||'initial'),effectiveFrom:String(condition.effectiveFrom||employee?.startDate||'0000-01-01'),salary:salaryComponents({salary:condition.salary}),progressiveScale:normalizeProgressiveScale({progressiveScale:condition.progressiveScale||employee?.progressiveScale}),reason:String(condition.reason||''),createdAt:condition.createdAt||''})).sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom));
  const latest=history.at(-1),currentSalary=salaryComponents(employee),currentScale=normalizeProgressiveScale(employee),hasExplicitConditions=Array.isArray(employee?.salaryConditions)&&employee.salaryConditions.length>0;
  if(!hasExplicitConditions&&latest&&(JSON.stringify(latest.salary)!==JSON.stringify(currentSalary)||JSON.stringify(latest.progressiveScale)!==JSON.stringify(currentScale)))history[history.length-1]={...latest,salary:currentSalary,progressiveScale:currentScale};
  return history;
}
function ensureSalaryHistory(){
  let changed=false;
  for(const employee of S.employees||[]){
    if(employee.salaryConditionsCleared)continue;
    if((Array.isArray(employee.salaryConditions)&&employee.salaryConditions.length)||(Array.isArray(employee.salaryHistory)&&employee.salaryHistory.length))continue;
    employee.salaryConditions=normalizeSalaryHistory(employee);changed=true;
  }
  return changed;
}
function salaryConditionAt(employee,dateValue){
  const history=normalizeSalaryHistory(employee),key=String(dateValue||'9999-12-31');
  return history.reduce((current,condition)=>condition.effectiveFrom<=key?condition:current,null);
}
function salarySegments(employeeId,from,to){
  const employee=S.employees.find(e=>e.id===employeeId),start=employee?.startDate&&employee.startDate>from?employee.startDate:from;
  if(!employee||start>to)return [];
  const points=new Set([start]);
  normalizeSalaryHistory(employee).forEach(condition=>{if(condition.effectiveFrom>start&&condition.effectiveFrom<=to)points.add(condition.effectiveFrom)});
  const sorted=[...points].sort(),segments=[];
  for(let index=0;index<sorted.length;index++){
    const segmentFrom=sorted[index],next=sorted[index+1];
    let segmentTo=to;
    if(next){const boundary=new Date(next+'T12:00:00');boundary.setDate(boundary.getDate()-1);segmentTo=localDateKey(boundary)}
    const condition=salaryConditionAt(employee,segmentFrom);
    if(condition&&segmentFrom<=segmentTo)segments.push({from:segmentFrom,to:segmentTo,condition});
  }
  return segments;
}
function progressiveBasisLabel(basis){return progressiveBasisTypes[basis]||progressiveBasisTypes.orders}
function progressiveScaleRate(scale,metric){
  const tiers=normalizeProgressiveScale({progressiveScale:scale}).tiers,value=numericValue(metric);
  return tiers.reduce((rate,tier)=>tier.threshold<=value?tier.rate:rate,tiers[0]?.rate||0);
}
function itemResponsibleEmployee(o,item){return item?.employee||o?.employee||''}
function transactionItemQuantity(t,itemId){
  const mapped=t?.itemQuantities?.[itemId];
  if(mapped!==undefined)return Math.max(0,Math.floor(numericValue(mapped)));
  const line=(t?.itemLines||[]).find(item=>item.itemId===itemId);
  if(line?.quantity!==undefined)return Math.max(0,Math.floor(numericValue(line.quantity)));
  return Array.isArray(t?.itemIds)&&t.itemIds.includes(itemId)?1:0;
}
function transactionUnitsForLine(t,line){
  if(t?.refundAllocations&&line?.quantity!==undefined)return Math.max(1,Math.floor(numericValue(line.quantity)));
  const ids=Array.isArray(line?.itemIds)?line.itemIds:[];
  if(!ids.length)return Math.max(1,Math.floor(numericValue(line?.quantity||1)));
  const mapped=ids.map(id=>transactionItemQuantity(t,id)).filter(Boolean);
  return mapped.length?sum(mapped):Math.max(1,Math.floor(numericValue(line?.quantity||1)));
}
function transactionPayrollLines(t){
  // New transactions keep a snapshot. Legacy records prefer their recorded employee,
  // so changing the order's responsible employee cannot move an old sale.
  if(Array.isArray(t.payrollLines))return t.payrollLines.map(line=>({...line,itemIds:[...new Set(line.itemIds||[])],metricItemIds:[...new Set(line.metricItemIds||((line.itemIds||[]).length?line.itemIds:['legacy']))],quantity:transactionUnitsForLine(t,line),salesAmount:numericValue(line.salesAmount),profit:numericValue(line.profit)}));
  if(t.reversalOf){
    const original=S.tx.find(source=>source.id===t.reversalOf&&!source.reversalOf);
    if(original)return transactionPayrollLines(original).map(line=>({...line,salesAmount:-line.salesAmount,profit:-line.profit,sourceSale:original.id}));
  }
  const o=order(t.order),ids=Array.isArray(t.itemIds)?t.itemIds:t.item?[t.item]:[],items=(o?.items||[]).filter(i=>ids.includes(i.id));
  const owners=[...new Set(items.map(i=>itemResponsibleEmployee(o,i)).filter(Boolean))];
  const employee=t.employee||(owners.length===1?owners[0]:o?.employee)||'';
  const salesAmount=t.kind==='sell'?numericValue(t.saleTotal??t.amount):t.kind==='refund'&&numericValue(t.amount)<0&&t.direction!=='purchase_reversal'?numericValue(t.amount):0;
  return [{employee,itemIds:[...new Set(ids)],metricItemIds:ids.length?[...new Set(ids)]:['legacy'],quantity:ids.length?sum(ids.map(itemId=>transactionItemQuantity(t,itemId))):1,salesAmount,profit:numericValue(t.profit)}];
}
function isPayrollTx(t){
  if(!t||t.cancelled)return false;
  // A void is a dated correction: retain both original and inverse for payroll.
  // Their sum is zero within one period, while a later period carries the correction.
  if(t.reversedBy)return S.tx.some(r=>r.id===t.reversedBy&&r.reversalOf===t.id&&!r.cancelled);
  if(t.reversalOf)return S.tx.some(original=>original.id===t.reversalOf&&original.reversedBy===t.id&&!original.cancelled);
  return true;
}
function saleItemIds(o,tx){
  const recorded=[
    ...(tx.itemIds||[]),...(tx.itemLines||[]).map(line=>line.itemId),
    ...(tx.consignLines||[]).map(line=>line.itemId),tx.item
  ].filter(Boolean);
  if(recorded.length)return [...new Set(recorded)];
  const linked=o.items.filter(item=>item.saleTransactionId===tx.id).map(item=>item.id);
  if(linked.length)return linked;
  return o.items.length===1?[o.items[0].id]:[];
}
function splitSaleAmount(amount,weights){
  const cents=moneyCents(amount),weightTotal=sum(weights);
  let cumulativeWeight=0,allocated=0;
  return weights.map((weight,index)=>{
    cumulativeWeight+=weightTotal?weight:1;
    const next=index===weights.length-1?cents:Math.round(cents*cumulativeWeight/(weightTotal||weights.length));
    const part=(next-allocated)/100;
    allocated=next;
    return part;
  });
}
function originalSaleLots(o,tx){
  const ids=saleItemIds(o,tx);
  if(!ids.length)return [];
  const payroll=transactionPayrollLines(tx);
  const quantities=ids.map(id=>transactionItemQuantity(tx,id)||tx.consignLines?.find(line=>line.itemId===id)?.quantity||1);
  const weights=ids.map((id,index)=>Math.max(0,itemUnitPrice(o.items.find(item=>item.id===id)))*quantities[index]);
  const saleShares=splitSaleAmount(tx.saleTotal??tx.amount,weights);
  const profitShares=splitSaleAmount(tx.profit,weights);
  return ids.map((itemId,index)=>{
    const item=o.items.find(record=>record.id===itemId);
    const line=tx.itemLines?.find(record=>record.itemId===itemId);
    const consign=tx.consignLines?.find(record=>record.itemId===itemId);
    const owner=payroll.find(record=>record.itemIds.includes(itemId))||payroll[0];
    const profit=consign?(consign.storeFee??consign.ownerDue):(line?.profit??profitShares[index]);
    return {
      tx,itemId,quantity:quantities[index],sale:roundMoney(consign?.sale??line?.sale??saleShares[index]),
      ...(consign?.advanceApplied!=null?{advanceApplied:consign.advanceApplied,advanceFinal:Boolean(consign.advanceFinal)}:{}),
      profit:roundMoney(profit),employee:owner?.employee||itemResponsibleEmployee(o,item),
      metricItemIds:owner?.metricItemIds.includes('legacy')?['legacy']:[itemId],
      bundle:o.type!=='consign'&&ids.length>1
    };
  });
}
function isCustomerRefund(tx){
  return tx.kind==='refund'&&tx.direction!=='purchase_reversal'&&(tx.direction==='customer_refund'||numericValue(tx.amount)<0);
}
function takeSaleUnits(lot,quantity){
  const count=Math.min(quantity,lot.quantity);
  const sale=roundMoney(lot.sale*count/lot.quantity);
  const advanceApplied=lot.advanceApplied!=null?roundMoney(lot.advanceApplied*count/lot.quantity):null;
  const profit=lot.advanceFinal?roundMoney(sale-advanceApplied):roundMoney(lot.profit*count/lot.quantity);
  const used={...lot,quantity:count,sale,profit};
  if(advanceApplied!==null){used.advanceApplied=advanceApplied;lot.advanceApplied=roundMoney(lot.advanceApplied-advanceApplied);}
  lot.quantity-=count;
  lot.sale=roundMoney(lot.sale-sale);
  lot.profit=roundMoney(lot.profit-profit);
  return used;
}
function outstandingSaleLots(o){
  if(!o)return [];
  // The ledger is newest-first. Preserve its order when two operations share a timestamp.
  const transactions=S.tx.filter(tx=>tx.order===o.id&&isOperationalTx(tx))
    .reverse().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
  const lots=[];
  for(const tx of transactions){
    if(tx.kind==='sell'){lots.unshift(...originalSaleLots(o,tx));continue;}
    if(!isCustomerRefund(tx))continue;
    if(Array.isArray(tx.refundAllocations)){
      for(const allocation of tx.refundAllocations){
        const lot=lots.find(entry=>entry.tx.id===allocation.sourceSale&&entry.itemId===allocation.itemId&&entry.quantity>0);
        if(!lot)continue;
        lot.quantity=Math.max(0,lot.quantity-allocation.quantity);
        lot.sale=roundMoney(lot.sale-numericValue(allocation.sale));
        lot.profit=roundMoney(lot.profit-numericValue(allocation.profit));
        if(allocation.advanceApplied!=null)lot.advanceApplied=roundMoney(lot.advanceApplied-allocation.advanceApplied);
      }
      continue;
    }
    // Older refunds did not retain allocations. Match their original check first and
    // consume remaining units newest-first when no explicit reference was saved.
    const ids=tx.itemIds?.length?tx.itemIds:saleItemIds(o,tx);
    for(const id of ids){
      let quantity=transactionItemQuantity(tx,id)||1;
      const linked=transactionPayrollLines(tx).filter(line=>line.itemIds.includes(id)).map(line=>line.sourceSale).filter(Boolean);
      const preferred=new Set([...linked,...(tx.refundOf||[])]);
      const candidates=lots.filter(entry=>entry.itemId===id&&entry.quantity>0);
      candidates.sort((a,b)=>Number(preferred.has(b.tx.id))-Number(preferred.has(a.tx.id)));
      for(const lot of candidates){
        if(!quantity)break;
        quantity-=takeSaleUnits(lot,quantity).quantity;
      }
    }
  }
  return lots.filter(lot=>lot.quantity>0);
}
function allocateSaleRefund(o,items,quantities,lots=outstandingSaleLots(o),sourceSale=''){
  const allocations=[],requiredBundles=new Set();
  const available=lots.filter(lot=>!sourceSale||lot.tx.id===sourceSale).map(lot=>({...lot}));
  for(const item of items){
    let remaining=quantities[item.id]||0;
    for(const lot of available.filter(lot=>lot.itemId===item.id)){
      if(!remaining)break;
      if(!lot.quantity)continue;
      const used=takeSaleUnits(lot,remaining);
      allocations.push(used);
      remaining-=used.quantity;
      if(lot.bundle)requiredBundles.add(lot.tx.id);
    }
    if(remaining){
      if(sourceSale)return {allocations,error:'В выбранном чеке недостаточно невозвращённых единиц этого товара.'};
      if(lots.some(lot=>lot.itemId===item.id))return {allocations,error:'В журнале продаж нет выбранного количества товара.'};
      // Pre-ledger items retain their recorded factual price on the card.
      const quantity=itemSoldQuantity(item);
      if(!quantity||!Number.isFinite(Number(item.sale)))return {allocations,error:'Не найдена исходная продажа товара.'};
      allocations.push({
        itemId:item.id,quantity:remaining,sale:roundMoney(numericValue(item.sale)*remaining/quantity),
        profit:roundMoney(numericValue(item.saleMargin??(numericValue(item.sale)-itemTotalCost(item,quantity)))*remaining/quantity),
        employee:itemResponsibleEmployee(o,item),metricItemIds:[item.id]
      });
    }
  }
  const incomplete=available.some(lot=>requiredBundles.has(lot.tx.id)&&lot.quantity>0);
  return {allocations,error:incomplete?'Комплектную продажу можно вернуть только целиком.':''};
}
function receiptRefundPayments(sale,total){
  const parts=(sale.parts||[]).filter(p=>p.amount>0);
  if(!parts.length)return [];
  // Deduct prior single-receipt refunds before distributing a partial refund.
  const key=p=>p.method==='bank'?'bank:'+bankPartAccount(p,sale.branch):p.method;
  const balances=new Map();
  for(const part of parts){
    const id=key(part),prior=balances.get(id);
    balances.set(id,{...part,amount:sumMoney([prior?.amount||0,part.amount])});
  }
  for(const tx of S.tx){
    if(!isOperationalTx(tx)||!isCustomerRefund(tx)||tx.refundOf?.length!==1||tx.refundOf[0]!==sale.id)continue;
    for(const part of tx.parts||[]){
      const balance=balances.get(key(part));
      if(balance)balance.amount=Math.max(0,sumMoney([balance.amount,part.amount]));
    }
  }
  const remaining=Array.from(balances.values()).filter(p=>p.amount>0);
  const sources=remaining.length?remaining:parts;
  const amounts=splitSaleAmount(total,sources.map(p=>p.amount));
  return sources.map((p,i)=>({...p,amount:amounts[i]})).filter(p=>p.amount>0);
}
function saleRefundPayrollLines(allocations){
  return allocations.map(lot=>({
    employee:lot.employee,itemIds:[lot.itemId],metricItemIds:lot.metricItemIds,quantity:lot.quantity,
    salesAmount:-lot.sale,profit:-lot.profit,sourceSale:lot.tx?.id
  }));
}
function refreshItemSale(o,item,lots=outstandingSaleLots(o)){
  const own=lots.filter(lot=>lot.itemId===item.id);
  const last=own[0];
  if(last){
    item.saleTransactionId=last.tx.id;
    item.saleDate=last.tx.date;
    item.soldBy=last.tx.actorEmployee||last.tx.employee;
    if(own.every(lot=>!lot.bundle)){
      item.sale=sumMoney(own.map(lot=>lot.sale));
      item.saleMargin=sumMoney(own.map(lot=>lot.profit));
    }else{
      delete item.sale;
      delete item.saleMargin;
    }
  }else if(!itemSoldQuantity(item)){
    item.sale=0;
    delete item.saleMargin;
    delete item.saleTransactionId;
    delete item.saleDate;
    delete item.soldBy;
  }
}
function reopenAfterSaleReturn(o){
  if(o.status==='closed'){
    if(typeof reopenOrderBilling==='function')reopenOrderBilling(o);
    else{o.status='active';delete o.closedAt;}
  }else if(typeof resumeCommissionBilling==='function')resumeCommissionBilling(o);
}
function restoreSoldUnits(item,quantity){
  const sold=itemSoldQuantity(item),available=itemAvailableQuantity(item);
  const count=Math.min(sold,quantity);
  if(count<1)return false;
  item.availableQuantity=Math.min(itemQuantity(item),available+count);
  item.soldQuantity=sold-count;
  item.state='available';
  return true;
}
function employeeSalesData(employeeId,branchId,from='0000-01-01',to='9999-12-31'){
  const transactions=S.tx.filter(t=>t.branch===branchId&&isPayrollTx(t)&&localDateKey(t.date)>=from&&localDateKey(t.date)<=to);
  const sales=[],amounts=[],profits=[],netItems=new Map();
  for(const t of transactions){
    const lines=transactionPayrollLines(t).filter(line=>line.employee===employeeId);if(!lines.length)continue;
    if(t.kind==='sell'&&lines.some(line=>line.salesAmount>0))sales.push(t);
    for(const line of lines){
      amounts.push(line.salesAmount);profits.push(line.profit);
      if(!t.order||!['sell','refund','reversal'].includes(t.kind)||(!line.salesAmount&&!t.refundAllocations?.length&&!(t.kind==='reversal'&&line.sourceSale&&t.itemQuantities)&&t.kind!=='sell'))continue;
      const change=t.kind==='sell'||line.salesAmount>0?1:-1,ids=line.metricItemIds;
      for(const id of ids){const key=t.order+':'+id,entry=netItems.get(key)||{order:t.order,count:0};const quantity=t.refundAllocations&&ids.length===1?line.quantity:t.itemQuantities?.[id]??(ids.length===1?line.quantity:1);entry.count+=change*Math.max(1,Math.floor(numericValue(quantity||1)));netItems.set(key,entry);}
    }
  }
  const soldItems=[...netItems.values()].filter(item=>item.count>0),orderIds=[...new Set(soldItems.map(item=>item.order))];
  const orders=orderIds.map(id=>order(id)).filter(Boolean);
  return {sales,orders,ordersCount:orderIds.length,itemsCount:soldItems.reduce((total,item)=>total+item.count,0),salesAmount:sumMoney(amounts),profitBase:sumMoney(profits)};
}
function nextSalaryDate(value){
  const dateValue=new Date(String(value||'')+'T12:00:00');
  if(!Number.isFinite(dateValue.getTime()))return today;
  dateValue.setDate(dateValue.getDate()+1);
  return localDateKey(dateValue);
}
function employeeSalaryPeriod(employeeId,branchId,to=today){
  const paidRuns=(S.salaryRuns||[]).filter(run=>run.employee===employeeId&&run.branch===branchId&&salaryPart(run.part)!=='fixed'&&run.to&&(run.status==='paid'||numericValue(run.total)>0&&numericValue(run.paid)>=numericValue(run.total))).sort((a,b)=>String(a.to).localeCompare(String(b.to)));
  const employee=emp(employeeId),latest=paidRuns.at(-1),defaultFrom=String(to).slice(0,8)+'01',employmentStart=employee?.startDate||'';
  const from=latest?nextSalaryDate(latest.to):defaultFrom;
  return {from:employmentStart&&employmentStart>from?employmentStart:from,to};
}
function progressiveCommission(employee,data){
  const scale=normalizeProgressiveScale(employee);if(!scale.enabled)return {scale,metric:0,rate:0,base:Math.max(0,numericValue(data.profitBase)),amount:0};
  const metric=scale.basis==='items'?data.itemsCount:scale.basis==='sales'?data.salesAmount:scale.basis==='profit'?data.profitBase:data.ordersCount;
  const rate=progressiveScaleRate(scale,metric),base=Math.max(0,numericValue(data.profitBase));
  return {scale,metric,rate,base,amount:roundMoney(base*rate/100)};
}
const purchasePaymentLabel='Выплата за товар';
const defaultSources=['Вывеска','2Gis / Яндекс Карты','Сарафанное радио','Свой сайт','Реклама на асфальте','Реклама в лифте','Расклейка объявлений','Раздача листовок','Реклама на транспорте','Группа Вконтакте','resold'];
function ensureSources(){
  let changed=false;
  if(!Array.isArray(S.sources)){S.sources=defaultSources.map(name=>({id:uid(),name,archived:false}));return true;}
  const normalized=S.sources.map(source=>typeof source==='string'?{id:uid(),name:source,archived:false}:{...source,id:source.id||uid(),name:String(source.name||'').trim(),archived:Boolean(source.archived)}).filter(source=>source.name);
  if(JSON.stringify(normalized)!==JSON.stringify(S.sources)){S.sources=normalized;changed=true;}
  return changed;
}
function clientSourceOptions(selected=''){
  return [['','Не выбрано'],...(S.sources||[]).filter(source=>!source.archived||source.name===selected).map(source=>[source.name,source.name])];
}

const WEEK_DAYS=['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'];
function defaultWeekSchedule(){return WEEK_DAYS.map((name,i)=>({day:i+1,name,enabled:i<5,start:'10:00',end:'18:00'}))}
function normalizeWeekSchedule(schedule){
  const fallback=defaultWeekSchedule();
  if(Array.isArray(schedule?.days)){
    return fallback.map((base,i)=>{const item=schedule.days.find(d=>Number(d.day)===i+1)||{};return {...base,...item,day:i+1,name:base.name,enabled:item.enabled!==false,start:item.start||base.start,end:item.end||base.end}});
  }
  const text=String(schedule?.text||'');
  const match=text.match(/(\d{1,2}:\d{2})\s*[–-]\s*(\d{1,2}:\d{2})/);
  const start=match?.[1]||'10:00',end=match?.[2]||'18:00';
  return fallback.map((day,i)=>({...day,start,end,enabled:i<5}));
}
function ensureSchedules(){
  let changed=false,byEmployee=new Map();
  for(const schedule of Array.isArray(S.schedules)?S.schedules:[]){
    if(!schedule?.employee||byEmployee.has(schedule.employee))continue;
    const days=normalizeWeekSchedule(schedule);
    const next={...schedule,days,updatedAt:schedule.updatedAt||now()};delete next.text;
    byEmployee.set(schedule.employee,next);
    if(JSON.stringify(schedule.days||null)!==JSON.stringify(days)||schedule.text)changed=true;
  }
  for(const employee of S.employees||[]){
    if(!byEmployee.has(employee.id)){byEmployee.set(employee.id,{id:uid(),employee:employee.id,branch:(employee.branches||[])[0]||S.branches?.[0]?.id||'b0',days:defaultWeekSchedule(),updatedAt:now()});changed=true;}
  }
  S.schedules=[...byEmployee.values()];
  return changed;
}
function scheduleFor(employeeId){return S.schedules.find(s=>s.employee===employeeId)||{employee:employeeId,days:defaultWeekSchedule()}}
function scheduleHistory(schedule){
  const history=Array.isArray(schedule.history)?schedule.history.filter(row=>row&&/^\d{4}-\d{2}-\d{2}$/.test(row.effectiveFrom)&&Array.isArray(row.days)):[];
  return history.length?history.slice().sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom)):[{effectiveFrom:'0001-01-01',days:normalizeWeekSchedule(schedule)}];
}
function weeklyScheduleAt(employeeId,dateKey){
  const schedule=scheduleFor(employeeId),history=scheduleHistory(schedule);
  const entry=history.filter(row=>row.effectiveFrom<=dateKey).at(-1);
  return normalizeWeekSchedule(entry||{days:[]});
}
function validScheduleDate(value){return /^\d{4}-\d{2}-\d{2}$/.test(value)&&value>'0000-12-31'&&Number.isFinite(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value}
function scheduleTimeHours(start,end){
  if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(start||'')||!/^([01]\d|2[0-3]):[0-5]\d$/.test(end||'')||end<=start)return 0;
  return ((Number(end.slice(0,2))*60+Number(end.slice(3)))-(Number(start.slice(0,2))*60+Number(start.slice(3))))/60;
}
function scheduleDay(employeeId,dateKey,branchId){
  const schedule=scheduleFor(employeeId),weekday=new Date(dateKey+'T12:00:00').getDay()||7;
  const base=weeklyScheduleAt(employeeId,dateKey).find(day=>day.day===weekday);
  const scheduleBranch=schedule.branch||emp(employeeId)?.branches?.[0]||branchId;
  const regularHours=(!branchId||scheduleBranch===branchId)&&base?.enabled?scheduleTimeHours(base.start,base.end):0;
  const exception=(S.scheduleExceptions||[]).find(row=>row.employee===employeeId&&row.date===dateKey&&row.branch===scheduleBranch);
  let start=base?.start||'10:00',end=base?.end||'18:00',workHours=regularHours,paidHours=regularHours,paidShifts=regularHours>0?1:0;
  if((!branchId||scheduleBranch===branchId)&&exception){
    if(exception.type==='off'){workHours=0;paidHours=exception.paid?regularHours:0;paidShifts=exception.paid&&regularHours>0?1:0;}
    else{start=exception.start;end=exception.end;workHours=scheduleTimeHours(start,end);paidHours=workHours;paidShifts=workHours>0?1:0;}
  }
  return {date:dateKey,branch:scheduleBranch,regularHours,workHours,paidHours,paidShifts,start,end,exception};
}
function schedulePeriod(employeeId,from,to,branchId){
  const result={regularHours:0,workHours:0,paidHours:0,paidShifts:0,paidDaysOff:0,unpaidDaysOff:0};
  if(!validScheduleDate(from)||!validScheduleDate(to)||from>to)return result;
  const cursor=new Date(from+'T12:00:00'),end=new Date(to+'T12:00:00');
  while(cursor<=end){const day=scheduleDay(employeeId,localDateKey(cursor),branchId);for(const key of ['regularHours','workHours','paidHours','paidShifts'])result[key]+=day[key];if(day.regularHours&&day.exception?.type==='off')result[day.exception.paid?'paidDaysOff':'unpaidDaysOff']++;cursor.setDate(cursor.getDate()+1);}
  for(const key of ['regularHours','workHours','paidHours'])result[key]=Math.round(result[key]*10000)/10000;
  return result;
}
function saveWeeklySchedule(employeeId,effectiveFrom,days){
  if(!isadmin())throw Error('График изменяет администратор');
  if(!validScheduleDate(effectiveFrom))throw Error('Укажите корректную дату начала графика');
  if(!S.employees.some(e=>e.id===employeeId&&!e.archived))throw Error('Сотрудник недоступен');
  if(!Array.isArray(days)||days.length!==7||days.some((day,i)=>day.day!==i+1||day.enabled&&!scheduleTimeHours(day.start,day.end)))throw Error('Проверьте время всех рабочих дней');
  let schedule=S.schedules.find(row=>row.employee===employeeId);
  const history=scheduleHistory(schedule||{days:defaultWeekSchedule()}).filter(row=>row.effectiveFrom!==effectiveFrom);
  history.push({effectiveFrom,days:structuredClone(days)});history.sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom));
  if(!schedule){schedule={id:uid(),employee:employeeId,branch:emp(employeeId).branches?.[0]||ui.branch};S.schedules.push(schedule)}
  Object.assign(schedule,{history,days:structuredClone(history.filter(row=>row.effectiveFrom<=today).at(-1)?.days||history[0].days),updatedAt:now()});
  log('Сохранён график '+emp(employeeId).name+' с '+date(effectiveFrom));persist();return schedule;
}
function saveScheduleException(data){
  if(!isadmin())throw Error('График изменяет администратор');
  const employee=S.employees.find(e=>e.id===data.employee&&!e.archived),schedule=scheduleFor(data.employee);
  if(!employee||!validScheduleDate(data.date)||!['off','changed','extra'].includes(data.type))throw Error('Проверьте сотрудника, дату и тип изменения');
  if(employee.startDate&&data.date<employee.startDate)throw Error('Дата раньше начала работы сотрудника');
  const branchId=schedule.branch||employee.branches?.[0]||ui.branch;
  const base=scheduleDay(data.employee,data.date,branchId);
  if(data.type==='off'&&base.regularHours===0)throw Error('Этот день уже выходной по графику');
  if(data.type==='changed'&&base.regularHours===0)throw Error('Для выходного дня выберите дополнительную смену');
  if(data.type==='extra'&&base.regularHours>0)throw Error('Для рабочего дня выберите изменение смены');
  if(data.type!=='off'&&!scheduleTimeHours(data.start,data.end))throw Error('Время окончания должно быть позже начала');
  S.scheduleExceptions||=[];
  const previous=S.scheduleExceptions.find(row=>row.employee===data.employee&&row.branch===branchId&&row.date===data.date);
  const entry={id:previous?.id||uid(),employee:data.employee,branch:branchId,date:data.date,type:data.type,paid:data.type==='off'&&data.paid===true,start:data.type==='off'?'':data.start,end:data.type==='off'?'':data.end,comment:String(data.comment||'').trim().slice(0,500),updatedAt:now(),updatedBy:ui.employee};
  if(previous)S.scheduleExceptions[S.scheduleExceptions.indexOf(previous)]=entry;else S.scheduleExceptions.push(entry);
  log('Изменение графика '+employee.name+' на '+date(data.date));persist();return entry;
}
function removeScheduleException(id){
  if(!isadmin())return toast('График изменяет администратор');
  const entry=(S.scheduleExceptions||[]).find(row=>row.id===id);if(!entry)return;
  confirmAction('Отменить изменение графика?','На эту дату снова будет действовать недельный график. Утверждённые расчётные листы не изменятся автоматически.','Отменить изменение',()=>{if(!isadmin()||!S.scheduleExceptions.includes(entry))return;S.scheduleExceptions=S.scheduleExceptions.filter(row=>row.id!==id);log('Отменено изменение графика '+emp(entry.employee).name+' на '+date(entry.date));persist();closeModal();render()});
}
function employeeWorkingNow(employeeId,at=new Date(),branchId){
  const employee=emp(employeeId);if(employee.startDate&&localDateKey(at)<employee.startDate)return false;
  const entry=scheduleDay(employeeId,localDateKey(at),branchId);if(!entry.workHours)return false;
  const time=String(at.getHours()).padStart(2,'0')+':'+String(at.getMinutes()).padStart(2,'0');
  return time>=entry.start&&time<entry.end;
}
function workingEmployeesForBranch(branchId,at=new Date()){return (S.employees||[]).filter(employee=>employeeHasBranch(employee,branchId)&&employeeWorkingNow(employee.id,at,employee.allBranches===true?branchId:undefined))}
function branchEmployeeOptions(branchId,selected=''){return (S.employees||[]).filter(employee=>employeeHasBranch(employee,branchId)||employee.id===selected).map(employee=>[employee.id,employee.name])}
function workingStaffMarkup(){const employees=workingEmployeesForBranch(ui.branch),names=employees.map(employee=>employee.name.split(/\s+/)[0]);return `<div class="shift-summary" title="${esc(names.join(', ')||'Сегодня сотрудников в смене нет')}"><span class="shift-summary-label">В смене</span><strong>${employees.length}</strong><small>${esc(names.join(', ')||'Никого нет')}</small></div>`}
function employeeCellMarkup(employeeId){
  const employee=emp(employeeId);
  const initials=(employee.name||'').split(/\s+/).filter(Boolean).map(n=>n[0]).slice(0,2).join('');
  return `<span class="employee-cell"><span class="avatar" style="width:26px;height:26px;font-size:9px">${esc(initials)}</span><span>${esc((employee.name||'').split(' ')[0])}</span></span>`;
}
function schedulePreviewMarkup(schedule){
  const days=normalizeWeekSchedule(schedule),cell=day=>`<div class="schedule-day ${day.enabled?'':'is-off'} ${((new Date().getDay()===0?7:new Date().getDay())===day.day)?'is-today':''}"><strong>${day.name.slice(0,2)}</strong><span>${day.enabled?esc(day.start)+'–'+esc(day.end):'Выходной'}</span></div>`;
  return `<div class="schedule-week-preview"><div class="schedule-week-row">${days.slice(0,5).map(cell).join('')}</div><div class="schedule-week-row schedule-weekend">${days.slice(5).map(cell).join('')}</div></div>`;
}
const STORAGE_KEY='skupka-demo-v1',STORAGE_SCHEMA=2,storageWriterId=uid();
let stateRevision=0,stateConflict=false,stateUpdatedAt='';
let S;try{S=JSON.parse(crmStorage.getItem(STORAGE_KEY));stateRevision=Math.max(0,Number(S?._meta?.revision)||0);stateUpdatedAt=String(S?._meta?.updatedAt||'')}catch{}
if(!S||S.version!==1){
  const target=$('#app');
  if(target)target.innerHTML='<main class="card" style="max-width:640px;margin:32px auto;padding:24px"><h1>Данные CRM не загружены</h1><p>Сохранение отсутствует или не читается. Исходная запись не изменена. Демонстрационные данные не загружались.</p><p>Откройте макет в браузере, где находятся ваши данные.</p></main>';
  throw Error('CRM storage unavailable; automatic initialization disabled');
}
let auditMigrated=false;for(const entry of S.journal||[]){if(/^192\.0\.2\./.test(String(entry.ip||''))){delete entry.ip;entry.source=entry.source||'legacy-demo';auditMigrated=true}if(!entry.sessionId){entry.sessionId='legacy';auditMigrated=true}if(entry.reason===undefined){entry.reason='';auditMigrated=true}}
if(migrateOrderHistory(S)||auditMigrated)persist();
if(!Array.isArray(S.savedOrderFilters))S.savedOrderFilters=[];if(!Array.isArray(S.deletedOrders))S.deletedOrders=[];if(!Array.isArray(S.schedules))S.schedules=[];if(!Array.isArray(S.shifts))S.shifts=[];if(!Array.isArray(S.salaryRuns))S.salaryRuns=[];for(const employee of S.employees||[])if(!employee.progressiveScale)employee.progressiveScale=defaultProgressiveScale();if(ensureSalaryHistory())persist();if(!Array.isArray(S.transfers))S.transfers=[];if(!Array.isArray(S.accounts))S.accounts=[];if(ensureSources())persist();if(!Array.isArray(S.aiModels))S.aiModels=structuredClone(AI_MODEL_DEFAULTS);if(!Array.isArray(S.aiEvents))S.aiEvents=structuredClone(AI_EVENT_DEFAULTS);if(aiNormalizeEvents())persist();if(!Array.isArray(S.aiMessages))S.aiMessages=[];S.aiMessages=S.aiMessages.filter(m=>{const text=String(m.text||'');return !/^Привет! Я Мирка, ваш ИИ-помощник по CRM\./.test(text)&&!['Знаешь, почему ноутбук не пошёл на работу? Потому что у него села батарейка! 😄','Привет! Я готов помогать с заказами, товарами и расчётами CRM.','Всегда пожалуйста!','Я понял запрос. Сейчас это демо'+'нстрационный ответ, а структура API уже подготовлена для подключения реальной модели.'].includes(text)});if(!S.aiSelectedModels)S.aiSelectedModels={};if(!S.aiSettings)S.aiSettings={assistantName:'Мирка',enabled:true,hidden:false};if(!S.aiSettings.externalLinks)S.aiSettings.externalLinks={};if(S.aiSettings.externalLinks.max===undefined)S.aiSettings.externalLinks.max='https://web.max.ru/';if(S.aiSettings.externalLinks.avito===undefined)S.aiSettings.externalLinks.avito='https://www.avito.ru/';if(S.aiSettings.externalLinks.telegram===undefined)S.aiSettings.externalLinks.telegram='https://web.telegram.org/';if(S.aiSettings.hidden===undefined)S.aiSettings.hidden=false;delete S.aiSettings.quiet;for(const model of S.aiModels){if(model.apiKey&&model.apiKeyConfigured===undefined)model.apiKeyConfigured=true;if(model.apiKeyConfigured===undefined)model.apiKeyConfigured=false;if(model.apiKeyMasked===undefined)model.apiKeyMasked='';if(model.secretRef===undefined)model.secretRef=''}let aiKeysMigrated=false;for(const model of S.aiModels){if(aiUsesOpenAi(model)){delete model.apiKey;try{crmSessionStorage.removeItem('skupka-ai-key-'+model.id)}catch{}continue;}try{const key=crmSessionStorage.getItem('skupka-ai-key-'+model.id)||'';if(key&&!model.apiKey){model.apiKey=key;model.apiKeyConfigured=true;model.apiKeyMasked='••••••••'+key.slice(-4);aiKeysMigrated=true}}catch{}}if(aiKeysMigrated)persist();if(!S.aiModels.some(m=>m.isDefault&&m.enabled)){const first=S.aiModels.find(m=>m.enabled);if(first)first.isDefault=true;}if(!S.schedules.length&&Array.isArray(S.shifts)&&S.shifts.length){const grouped={};for(const shift of S.shifts){(grouped[shift.employee]??=[]).push(shift)}for(const [employee,items] of Object.entries(grouped)){const times=[...new Set(items.map(v=>v.start&&v.end?v.start+'–'+v.end:'время не указано'))];S.schedules.push({id:uid(),employee,text:'Ранее заданные смены: '+times.join(', '),updatedAt:now()})}}if(S.schedules.length>1){const merged={};for(const schedule of S.schedules){const current=merged[schedule.employee];if(!current)merged[schedule.employee]={...schedule};else if(schedule.text&&schedule.text!==current.text)current.text+='; '+schedule.text}S.schedules=Object.values(merged)}const demoPasswordHashes={admin:'240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',alexey:'5e5a2f7bb16b8419ed7683e3e3482567c4a4f3395da6ba89d21fd757e1a0a470',daria:'a2078a52460df04ca4a6028a771af076364a30f2e47e384dee84dfc475191871'};let employeeAuthMigrated=false;for(const employee of S.employees||[]){if(!globalThis.CRMServer&&!employee.passwordHash&&demoPasswordHashes[employee.login]){employee.passwordHash=demoPasswordHashes[employee.login];employeeAuthMigrated=true}if(employee.password!==undefined){delete employee.password;employeeAuthMigrated=true}}if(employeeAuthMigrated)persist();for(const tariff of S.tariffs||[])if(!Number.isFinite(Number(tariff.value)))tariff.value=0;
// A refund after a sale is a cash outflow. Convert old positive sale refunds once.
let refundSignMigrated=false;
for(const t of S.tx||[]){
  if(t.kind==='refund'&&!t.refundSignFixed){
    if(Number(t.amount)>0&&t.direction!=='purchase_reversal'){
      t.amount=-Math.abs(Number(t.amount));
      if(Array.isArray(t.parts))t.parts=t.parts.map(p=>({...p,amount:-Math.abs(Number(p.amount)||0)}));
    }
    t.refundSignFixed=true;
    refundSignMigrated=true;
  }
}
for(const orderRecord of S.orders||[])if(orderRecord.type==='consign')for(const item of orderRecord.items||[])item.cost=0;
function orderNumberRecords(){return [...new Map([...(S.orders||[]),...(S.deletedOrders||[])].map(o=>[o.id,o])).values()]}
function compactActiveOrderNumbers(){
  if(globalThis.CRMServer)return false;
  const active=(S.orders||[]).filter(o=>!o.deletedAt).slice().sort((a,b)=>(Number(a.no)||Infinity)-(Number(b.no)||Infinity)||String(a.created||'').localeCompare(String(b.created||''))||String(a.id).localeCompare(String(b.id)));
  let changed=false;const used=new Set();
  active.forEach((o,index)=>{const no=index+1;used.add(no);if(o.no!==no){if(o.numberBeforeCompaction===undefined)o.numberBeforeCompaction=o.no;o.no=no;changed=true;}});
  let next=active.length+1;
  for(const o of (S.deletedOrders||[]).slice().sort((a,b)=>(Number(a.no)||Infinity)-(Number(b.no)||Infinity)||String(a.created||'').localeCompare(String(b.created||''))||String(a.id).localeCompare(String(b.id)))){
    const no=Number(o.no);
    if(!Number.isSafeInteger(no)||used.has(no)){while(used.has(next))next++;if(o.numberBeforeCompaction===undefined)o.numberBeforeCompaction=o.no;o.no=next++;changed=true;}
    used.add(o.no);
  }
  S.orderNumberSequence=active.length;
  return changed;
}
function ensureOrderNumbering(){
  if(globalThis.CRMServer)return false;
  const records=orderNumberRecords();let changed=false;
  if(S.orderNumberingVersion!==1){
    // Upgrade the old demonstration numbering once; internal IDs and ledger links stay intact.
    const byNumber=records.slice().sort((a,b)=>(Number(a.no)||Infinity)-(Number(b.no)||Infinity)||String(a.created||'').localeCompare(String(b.created||''))||String(a.id).localeCompare(String(b.id)));
    const numbers=new Map(byNumber.map((o,i)=>[o.id,i+1]));
    for(const o of [...(S.orders||[]),...(S.deletedOrders||[])]){
      const no=numbers.get(o.id);
      if(o.no!==no){if(o.legacyNo===undefined)o.legacyNo=o.no;o.no=no;}
    }
    S.orderNumberSequence=records.length;S.orderNumberingVersion=1;changed=true;
  }
  // Repair only the confirmed old cleanup that retained its numbering counter.
  // New cleanups mark the reset themselves; never rerun the destructive cleanup.
  const clear=S._maintenance?.lastClear,completedAt=Date.parse(S._maintenance?.completedRequests?.['orders-cash-2026-11-11']);
  if(clear&&clear.numberingResetVersion!==1&&Number.isFinite(completedAt)&&completedAt>=Date.parse(clear.createdAt)&&typeof clear.backupKey==='string'&&clear.backupKey.startsWith('skupka-orders-cash-backup-')){
    let backup;try{backup=JSON.parse(crmStorage.getItem(clear.backupKey))}catch{}
    const clearedAt=Date.parse(clear.createdAt);
    if(backup?.format==='skupka-orders-cash-v1'&&backup.createdAt===clear.createdAt&&Number.isFinite(clearedAt)&&['orders','deletedOrders','tx','transfers'].every(key=>Array.isArray(backup.records?.[key]))&&[...backup.records.orders,...backup.records.deletedOrders].every(o=>o&&typeof o.id==='string')){
      const previous=[...backup.records.orders,...backup.records.deletedOrders],oldIds=new Set(previous.map(o=>o.id));
      const oldHighest=Math.max(0,...previous.map(o=>Number.isSafeInteger(Number(o.no))?Number(o.no):0));
      if(records.every(o=>!oldIds.has(o.id)&&Date.parse(o.created)>=clearedAt&&Number.isSafeInteger(Number(o.no))&&Number(o.no)>oldHighest)){
        const ordered=records.slice().sort((a,b)=>Number(a.no)-Number(b.no)||String(a.created).localeCompare(String(b.created))||String(a.id).localeCompare(String(b.id)));
        const numbers=new Map(ordered.map((o,i)=>[o.id,i+1]));
        for(const o of [...(S.orders||[]),...(S.deletedOrders||[])]){
          const no=numbers.get(o.id);
          if(o.no!==no){if(o.numberBeforeClearReset===undefined)o.numberBeforeClearReset=o.no;o.no=no;}
        }
        S.orderNumberSequence=records.length;clear.numberingResetVersion=1;changed=true;
      }
    }
  }
  if(compactActiveOrderNumbers())changed=true;
  const activeHighest=Math.max(0,...(S.orders||[]).filter(o=>!o.deletedAt).map(o=>Number.isSafeInteger(Number(o.no))?Number(o.no):0));
  if(S.orderNumberSequence!==activeHighest){S.orderNumberSequence=activeHighest;changed=true;}
  return changed;
}
function nextOrderNumber(){
  if(globalThis.CRMServer){
    const visible=S.orders.reduce((highest,record)=>Math.max(highest,Number(record.no)||0),0);
    return Math.max(Number(S.orderNumberSequence)||0,visible)+1;
  }
  const records=(S.orders||[]).filter(o=>!o.deletedAt);if(!records.length){S.orderNumberSequence=0;return 1}const highest=Math.max(0,...records.map(o=>Number.isSafeInteger(Number(o.no))?Number(o.no):0));if(!Number.isSafeInteger(S.orderNumberSequence)||S.orderNumberSequence<highest)S.orderNumberSequence=highest;return S.orderNumberSequence+1}
function reserveOrderNumber(){const no=nextOrderNumber();S.orderNumberSequence=no;return no}
const orderListColumns=new Map([
  ['no','Заказ'],['item','Товар'],['client','Клиент'],['type','Операция'],['amount','Сумма'],
  ['tags','Пометки'],['employee','Сотрудник'],['date','Дата']
]);
const orderColumnKeys=[...orderListColumns.keys()];
function orderTableLayoutStorage(){
  return crmPreview&&!globalThis.CRMServer?crmPreview.storage:globalThis.localStorage;
}
function readOrderTableLayout(employee){
  let saved={},widths={};
  try{
    saved=JSON.parse(orderTableLayoutStorage().getItem('skupka-order-columns-'+employee)||'{}')||{};
    widths=saved.widths||JSON.parse(crmStorage.getItem('skupka-column-widths')||'{}')||{};
  }catch{}
  const knownOrder=Array.isArray(saved.order)?saved.order.filter(key=>orderListColumns.has(key)):[];
  const hidden=Array.isArray(saved.hidden)?orderColumnKeys.filter(key=>saved.hidden.includes(key)):[];
  const savedWidths=Object.fromEntries(orderColumnKeys.map(key=>[key,Number(widths[key])]).filter(([,width])=>Number.isFinite(width)&&width>0));
  return {
    columnOrder:[...new Set([...knownOrder,...orderColumnKeys])],
    hidden:hidden.length<orderColumnKeys.length?hidden:[],
    columnWidths:savedWidths
  };
}
function saveOrderTableLayout(){
  try{
    orderTableLayoutStorage().setItem('skupka-order-columns-'+ui.employee,JSON.stringify({order:ui.columnOrder,hidden:ui.hidden,widths:ui.columnWidths}));
  }catch{toast('Не удалось запомнить настройки таблицы в этом браузере.');}
}
function readColumnSession(){
  try{
    const saved=JSON.parse(crmSessionStorage.getItem('skupka-column-session-v1')||'{}'),filters={};
    for(const key of orderColumnKeys)if(typeof saved.filters?.[key]==='string'&&saved.filters[key])filters[key]=saved.filters[key];
    const sort=saved.sort&&[...orderColumnKeys,'status'].includes(saved.sort.key)&&['asc','desc'].includes(saved.sort.dir)?{key:saved.sort.key,dir:saved.sort.dir}:{};
    return {filters,sort};
  }catch{return {filters:{},sort:{}}}
}
const columnSession=readColumnSession();
let ui={page:'orders',type:'',branch:'b0',employee:'admin',tag:'',query:'',orderFilterMenu:null,filter:{},activeFilterId:'',cashFilters:false,cashBankAccounts:{},cashFilter:{},cashFilterDraft:{},cashOverview:{period:'week',range:null,draft:null},setting:'branches',template:0,periodFrom:'',periodTo:'',cashPageNum:1,journalPageNum:1,salaryPageNum:1,...readOrderTableLayout('admin'),pageNum:1,columnFilters:columnSession.filters,columnFilterDraft:{},columnMenu:'',columnSort:columnSession.sort}, draft=null, selected=null, formDirty=false, op=null, printDoc=null;
let sessionAuthenticated=Boolean(crmPreview)||typeof document==='undefined'||typeof document.createElement!=='function';
globalThis.window.__skupkaAiRuntime={emotion:'happy',chatOpen:false,hidden:Boolean(S.aiSettings?.hidden),lastActivity:Date.now(),nextIdleAt:Date.now()+60000,lastHiddenAt:0,importantUntil:0,eventTimer:null,idleTimer:null,bound:false};
function stateRevisionFrom(value){return Math.max(0,Number(value?._meta?.revision)||0)}
function storageRead(){try{const raw=crmStorage.getItem(STORAGE_KEY);return raw?JSON.parse(raw):null}catch{return null}}
function storageSnapshot(){
  const copy=structuredClone(S);
  delete copy._meta;
  for(const model of copy.aiModels||[])if(aiUsesOpenAi(model))delete model.apiKey;
  return copy;
}
function persist({force=false,orderId}={}){
  try{
    const current=storageRead(),externalRevision=stateRevisionFrom(current);
    if(!force&&externalRevision!==stateRevision){
      stateConflict=true;
      toast('Данные изменились в другой вкладке. Обновите страницу перед сохранением.',true);
      return false;
    }
    const revision=Math.max(stateRevision,externalRevision)+1,updatedAt=now();
    const snapshot=storageSnapshot();
    snapshot._meta={revision,updatedAt,writerId:storageWriterId,schema:STORAGE_SCHEMA};
    crmStorage.setItem(STORAGE_KEY,JSON.stringify(snapshot),{orderId});
    const stored=storageRead();
    if(stateRevisionFrom(stored)!==revision||stored?._meta?.writerId!==storageWriterId){
      // Node test fixtures can intentionally provide a nonpersistent storage double.
      if(typeof document.createElement!=='function')return true;
      toast('Браузер не подтвердил сохранение данных. Обновите страницу и повторите действие.',true);
      return false;
    }
    stateRevision=revision;stateUpdatedAt=updatedAt;stateConflict=false;
    return true;
  }catch{toast('Хранилище браузера заполнено. Удалите лишние фотографии или экспортируйте данные.',true);return false}
}
let orderWritePending=false;
function beginOrderWrite(){
  if(!storageWriteAllowed())throw financialFormError('expenseStateChanged','Данные изменились в другой вкладке. Обновите страницу перед сохранением.');
  const before=structuredClone(S);
  orderWritePending=true;
  return before;
}
function cancelOrderWrite(before){
  if(!orderWritePending)return;
  S=before;
  orderWritePending=false;
}
function finishOrderWrite(before,orderId){
  orderWritePending=false;
  if(persist({orderId})===false){
    S=before;
    throw financialFormError('expenseBrowserStorage','Не удалось сохранить данные в браузере. Освободите место или обновите страницу и повторите действие.');
  }
}
function storageWriteAllowed(){
  const current=storageRead(),externalRevision=stateRevisionFrom(current);
  if(externalRevision!==stateRevision){stateConflict=true;toast('Данные изменились в другой вкладке. Обновите страницу перед сохранением.',true);return false}
  return true;
}
function syncExternalState(raw){
  if(crmPreview)return false;
  const incoming=raw?.newValue?(()=>{try{return JSON.parse(raw.newValue)}catch{return null}})():raw;
  const revision=stateRevisionFrom(incoming);
  if(!incoming||incoming.version!==1)return false;
  if(!incoming._meta){stateConflict=true;toast('Данные изменились в другой вкладке. Обновите страницу перед сохранением.',true);return false}
  if(revision<=stateRevision)return false;
  if(formDirty){stateConflict=true;toast('Другая вкладка изменила данные. Закройте несохранённую форму или обновите страницу.',true);return false}
  S=incoming;migrateOrderHistory(S);stateRevision=revision;stateUpdatedAt=String(incoming._meta?.updatedAt||'');stateConflict=false;render();return true;
}
if(!globalThis.CRMServer&&!crmPreview&&typeof window!=='undefined'&&window.addEventListener)window.addEventListener('storage',event=>{if(event.key===STORAGE_KEY)syncExternalState(event)});
const commissionRepaymentLabel='Погашение по комиссии';
const schedulesMigrated=ensureSchedules(),orderNumbersMigrated=ensureOrderNumbering(),bankAccountsMigrated=ensureBankAccountReferences(),consignmentMigrated=upgradeConsignmentSales(),commissionLabelsMigrated=renameCommissionRepayments();if(schedulesMigrated||orderNumbersMigrated||bankAccountsMigrated||consignmentMigrated||commissionLabelsMigrated)persist();
function renameCommissionRepayments(){
  const pledgeOrders=new Set(orderNumberRecords().filter(o=>o.type==='pledge').map(o=>o.id));
  let changed=false;
  for(const tx of S.tx){
    if(tx.kind==='returnOwner'&&tx.label==='Выдача клиенту'&&tx.amount>0&&(pledgeOrders.has(tx.order)||tx.principal>0)){
      tx.label=commissionRepaymentLabel;
      changed=true;
    }
  }
  return changed;
}
function renamePurchasePayments(){
  let changed=false;
  for(const tx of S.tx){
    if(tx.kind==='purchase'&&tx.amount<0&&tx.label==='Выплата за скупку'){
      tx.label=purchasePaymentLabel;
      changed=true;
    }
  }
  return changed;
}
if(renamePurchasePayments())persist();
function aiRuntimeEnsure(){const w=(typeof globalThis!=='undefined'&&globalThis.window)||globalThis;return w.__skupkaAiRuntime||(w.__skupkaAiRuntime={emotion:'happy',chatOpen:false,hidden:false,lastActivity:Date.now(),nextIdleAt:Date.now()+60000,lastHiddenAt:0,importantUntil:0,eventTimer:null,idleTimer:null,bound:false,apiKeys:{}})}
function aiEvent(id){return (S.aiEvents||[]).find(e=>e.id===id)||AI_EVENT_DEFAULTS.find(e=>e.id===id)}
function aiModel(id){return (S.aiModels||[]).find(m=>m.id===id)}
function aiSelectedModelId(){let id='';try{id=crmSessionStorage.getItem('skupka-ai-model-'+ui.employee)||''}catch{}id=id||S.aiSelectedModels?.[ui.employee];const enabled=(S.aiModels||[]).filter(m=>m.enabled).sort((a,b)=>(a.order||0)-(b.order||0));return enabled.some(m=>m.id===id)?id:(enabled.find(m=>m.isDefault)||enabled[0])?.id||''}
function aiSetSelectedModel(id){try{crmSessionStorage.setItem('skupka-ai-model-'+ui.employee,id)}catch{};S.aiSelectedModels={...(S.aiSelectedModels||{}),[ui.employee]:id};persist()}
function aiTouch(){globalThis.window.__skupkaAiRuntime.lastActivity=Date.now();globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000;if(globalThis.window.__skupkaAiRuntime.emotion==='sleep'&&!globalThis.window.__skupkaAiRuntime.chatOpen)aiSetMood('happy',false)}
function aiShouldMuteRandom(){return globalThis.window.__skupkaAiRuntime.chatOpen||Date.now()<globalThis.window.__skupkaAiRuntime.importantUntil||Boolean($('#overlay .overlay'))||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)}
function aiSetMood(name,announce=false){const runtime=aiRuntimeEnsure(),mood=AI_EMOTIONS[name]||AI_EMOTIONS.happy;runtime.emotion=name;if(!S.aiSettings?.enabled)return;const root=$('#aiDock');if(root){root.dataset.emotion=name;const image=$('#aiMascotImage'),chatImage=$('#aiChatMascotImage');if(image){image.src=mood.image;image.alt='Мирка: '+mood.label}if(chatImage){chatImage.src=mood.image;chatImage.alt='Мирка: '+mood.label}if($('#aiEmotionLabel'))$('#aiEmotionLabel').textContent=mood.label;aiRenderChatStatus();if($('#aiSpeechText')&&announce)aiSay(mood.line)}if(root&&announce){root.classList.remove('ai-bounce','ai-shake','ai-think','ai-pray','ai-cry','ai-sleep','ai-talk');root.classList.add('ai-'+name);clearTimeout(globalThis.window.__skupkaAiRuntime.emotionTimer);globalThis.window.__skupkaAiRuntime.emotionTimer=setTimeout(()=>{root.classList.remove('ai-bounce','ai-shake','ai-think','ai-pray','ai-cry','ai-sleep','ai-talk')},Math.max(900,aiEventForMood(name)?.duration||1800))}}
function aiEventForMood(name){return (S.aiEvents||[]).find(e=>e.emotion===name)}
function aiSay(text,duration=5000){if(!text||globalThis.window.__skupkaAiRuntime.chatOpen)return;const el=$('#aiSpeech');if(!el)return;$('#aiSpeechText').textContent=text;el.classList.add('show');clearTimeout(globalThis.window.__skupkaAiRuntime.speechTimer);globalThis.window.__skupkaAiRuntime.speechTimer=setTimeout(()=>el.classList.remove('show'),duration)}
function aiPhraseRoute(event,actionId){
  const rows=aiEventPhrases(event).filter(row=>row.text);
  const action=actionId||'manual',defaultAction=event.action||AI_EVENT_ACTION_DEFAULTS[event.id]||'manual';
  const explicit=rows.filter(row=>row.action===action);
  const inherited=rows.filter(row=>!row.action&&defaultAction===action);
  let selected=explicit.length?explicit:inherited;
  if(!actionId&&!selected.length)selected=rows;
  return {explicit:explicit.length>0,phrases:[...new Set(selected.map(row=>row.text))]};
}
function aiTriggerEvent(eventId,detail='',actionId='',route=null){
  const event=aiEvent(eventId),runtime=aiRuntimeEnsure();
  if(!S.aiSettings?.enabled||!event||(!actionId&&event.manual===false))return false;
  if(runtime.chatOpen&&actionId!=='processing')return false;
  const {explicit,phrases}=route||aiPhraseRoute(event,actionId);
  if(!phrases.length)return false;
  const nowMs=Date.now();
  runtime.lastEventAt=runtime.lastEventAt||{};
  const previous=runtime.lastEventAt[eventId];
  if(previous!==undefined&&nowMs-previous<(Number(event.cooldown)||0)*1000)return false;
  runtime.lastEventAt[eventId]=nowMs;
  runtime.lastActivity=nowMs;
  if(event.priority>=70)runtime.importantUntil=nowMs+(Number(event.duration)||3000);
  aiSetMood(event.emotion,false);
  if(runtime.chatOpen){aiRenderAssistantState();return true;}
  const last=runtime.lastPhrase?.[eventId];
  let phrase=phrases[Math.floor(Math.random()*phrases.length)];
  if(phrases.length>1&&phrase===last)phrase=phrases[(phrases.indexOf(phrase)+1)%phrases.length];
  runtime.lastPhrase={...runtime.lastPhrase,[eventId]:phrase};
  if(!actionId||explicit||event.priority>=60||!aiShouldMuteRandom())aiSay(phrase+(detail?' · '+detail:''),Number(event.duration)||3200);
  return true;
}
function aiNotify(eventId,detail=''){return aiTriggerEvent(eventId,detail)}
function aiNotifyAction(actionId,detail=''){
  if(!actionId||actionId==='manual')return;
  const candidates=(S.aiEvents||[]).map(event=>({event,route:aiPhraseRoute(event,actionId)}))
    .filter(candidate=>candidate.route.phrases.length)
    .sort((a,b)=>Number(b.route.explicit)-Number(a.route.explicit)||b.event.priority-a.event.priority);
  for(const {event,route} of candidates)if(aiTriggerEvent(event.id,detail,actionId,route))break;
}

function aiInlineMarkup(raw){const tokens=[],stash=html=>{const key=`\u0000${tokens.length}\u0000`;tokens.push(html);return key};let value=String(raw??'');value=value.replace(/`([^`\n]+)`/g,(_,code)=>stash(`<code>${esc(code)}</code>`));value=value.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/gi,(_,label,url)=>stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`));value=value.replace(/https?:\/\/[^\s<]+/gi,part=>{let url=part,tail='';while(/[.,!?;:)]$/.test(url)){tail=url.slice(-1)+tail;url=url.slice(0,-1)}return stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>`)+esc(tail)});let html=esc(value);html=html.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_\n]+)__/g,'<strong>$1</strong>').replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,'<em>$1</em>').replace(/(?<!_)_([^_\n]+)_(?!_)/g,'<em>$1</em>').replace(/\*/g,'');return html.replace(/\u0000(\d+)\u0000/g,(_,index)=>tokens[Number(index)]||'')}
function aiMessageMarkup(raw){const lines=String(raw??'').replace(/\r\n?/g,'\n').split('\n'),blocks=[],paragraph=[],listItems=[];let listType=null,quoteLines=[],codeLines=null;const flushParagraph=()=>{if(paragraph.length){blocks.push(`<p class="md-p">${paragraph.map(aiInlineMarkup).join('<br>')}</p>`);paragraph.length=0}};const flushList=()=>{if(listType){blocks.push(`<${listType}>${listItems.map(item=>`<li>${item}</li>`).join('')}</${listType}>`);listType=null;listItems.length=0}};const flushQuote=()=>{if(quoteLines.length){blocks.push(`<blockquote>${quoteLines.map(aiInlineMarkup).join('<br>')}</blockquote>`);quoteLines.length=0}};const flushFlow=()=>{flushParagraph();flushList();flushQuote()};for(const line of lines){if(codeLines!==null){if(/^```/.test(line.trim())){blocks.push(`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);codeLines=null}else codeLines.push(line);continue}if(/^```(?:[a-z0-9_-]+)?\s*$/i.test(line.trim())){flushFlow();codeLines=[];continue}if(!line.trim()){flushFlow();continue}let match=line.match(/^(#{1,3})\s+(.+)$/);if(match){flushFlow();const level=Math.min(5,match[1].length+2);blocks.push(`<h${level}>${aiInlineMarkup(match[2])}</h${level}>`);continue}if(/^[-*_]{3,}\s*$/.test(line.trim())){flushFlow();blocks.push('<hr>');continue}match=line.match(/^\s*([-*•])\s+(.+)$/);if(match){flushParagraph();flushQuote();if(listType!=='ul'){flushList();listType='ul'}listItems.push(aiInlineMarkup(match[2]));continue}match=line.match(/^\s*\d+[.)]\s+(.+)$/);if(match){flushParagraph();flushQuote();if(listType!=='ol'){flushList();listType='ol'}listItems.push(aiInlineMarkup(match[1]));continue}match=line.match(/^\s*>\s?(.*)$/);if(match){flushParagraph();flushList();quoteLines.push(match[1]);continue}flushList();flushQuote();paragraph.push(line)}if(codeLines!==null)blocks.push(`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);flushFlow();return blocks.join('')||aiInlineMarkup(raw)}
function aiRenderMessages(){const box=$('#aiMessages');if(!box)return;const messages=(S.aiMessages||[]).slice(-100);box.innerHTML='<div class="ai-chat-day">ИСТОРИЯ ДИАЛОГА</div>'+messages.map((m,index)=>{const sourcePrompt=m.role==='bot'?[...messages.slice(0,index)].reverse().find(item=>item.role==='user')?.text||'':'';return `<div class="ai-msg ${m.role==='user'?'user':'bot'}">${aiMessageMarkup(m.text)}${aiUploadedFilesMarkup(m)}${aiMessageFilesMarkup(m,sourcePrompt)}<small>${dt(m.time||now())}</small></div>`}).join('');box.scrollTop=box.scrollHeight}
function aiAppendMessage(role,text,meta={}){
  const previous=S.aiMessages||[];
  S.aiMessages=[...previous,{id:uid(),role,text,time:now(),...meta}].slice(-100);
  if(!persist()){S.aiMessages=previous;return false;}
  if(previous.length>=100)void cleanupCardFiles(previous.slice(0,previous.length-99).flatMap(message=>message.files||[]));
  aiRenderMessages();
  return true;
}
function aiClearChat(){
  const previous=S.aiMessages||[];
  if(!previous.length){toast('Чат уже пуст');return;}
  confirmAction('Очистить чат','Все сообщения этого чата будут удалены.','Очистить',()=>{
    if(aiRuntimeEnsure().processing)return;
    const messages=S.aiMessages||[];
    S.aiMessages=[];
    if(!persist()){S.aiMessages=messages;return;}
    aiRenderMessages();
    void cleanupCardFiles(messages.flatMap(message=>message.files||[]));
    toast('Чат очищен');
  });
}
const AI_FILE_ACCEPT='.jpg,.jpeg,.png,.webp,.pdf,.docx,.xlsx,.csv,.txt';
const AI_FILE_SIZE_LIMIT=50_000_000;
const AI_FILE_COUNT_LIMIT=5;
const AI_FILE_HELP='До 5 файлов, всего до 50 МБ. JPG, PNG, WebP, PDF, DOCX, XLSX, CSV, TXT.';
const AI_PAPERCLIP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13.5l6.6-6.6a2 2 0 0 1 2.8 2.8l-8 8a3.5 3.5 0 0 1-5-5l9-9a5 5 0 0 1 7 7l-9.2 9.2"/></svg>';
function aiAcceptsFiles(model){
  return globalThis.CRMServer?.mode==='mysql'&&globalThis.CRMServer.isAdmin&&aiUsesOpenAi(model)&&String(model?.modelId||'').trim()==='gpt-6.1-sol';
}
function aiRenderPendingFiles(){
  const runtime=aiRuntimeEnsure();
  const list=$('#aiPendingFiles');
  if(!list)return;
  const files=runtime.pendingFiles||[];
  list.hidden=!files.length;
  list.innerHTML=files.map((file,index)=>`<button class="ai-file-chip ai-pending-file" type="button" data-ai-remove-file="${index}" aria-label="Убрать файл ${esc(file.name)}" title="${esc(file.name)}" ${runtime.processing?'disabled':''}>${AI_PAPERCLIP}<span>${esc(file.name)}</span>${ico('close')}</button>`).join('');
}
function aiChooseFiles(input){
  const selected=Array.from(input.files||[]);
  input.value='';
  const runtime=aiRuntimeEnsure();
  if(!selected.length||runtime.processing)return;
  const pending=[...(runtime.pendingFiles||[])];
  const errors=new Set();
  for(const file of selected){
    const extension='.'+file.name.split('.').pop().toLowerCase();
    if(!file.name.includes('.')||!AI_FILE_ACCEPT.split(',').includes(extension)){
      errors.add('Поддерживаются JPG, PNG, WebP, PDF, DOCX, XLSX, CSV и TXT.');
    }else if(!file.size){
      errors.add('Пустой файл нельзя прикрепить.');
    }else if(pending.length>=AI_FILE_COUNT_LIMIT||pending.reduce((size,item)=>size+item.size,file.size)>AI_FILE_SIZE_LIMIT){
      errors.add('К сообщению можно приложить до 5 файлов общим размером до 50 МБ.');
    }else if(!pending.some(item=>item.name===file.name&&item.size===file.size&&item.lastModified===file.lastModified)){
      pending.push(file);
    }
  }
  runtime.pendingFiles=pending;
  aiRenderPendingFiles();
  $('#aiFileFeedback').textContent=[...errors].join(' ');
}
function aiUploadedFilesMarkup(message){
  const files=(message.files||[]).map(cardAttachmentReference).filter(Boolean);
  return files.length?`<div class="ai-message-files">${files.map(file=>`<a class="ai-file-chip" href="${esc(file.url)}" target="_blank" rel="noopener" title="${esc(file.name)}">${AI_PAPERCLIP}<span>${esc(file.name)}</span></a>`).join('')}</div>`:'';
}
function aiDocumentText(raw){return String(raw??'').replace(/\r\n?/g,'\n').replace(/```[^\n]*\n?([\s\S]*?)```/g,'$1').replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/gi,'$1 ($2)').replace(/^#{1,6}[ \t]+/gm,'').replace(/^[ \t]*[-*•][ \t]+/gm,'• ').replace(/^[ \t]*\d+[.)][ \t]+/gm,'').replace(/`([^`]+)`/g,'$1').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1').replace(/\*/g,'')}
function aiWordDocxBlob(raw){const paragraphs=aiDocumentText(raw).split('\n').map(line=>`<w:p><w:r><w:t xml:space="preserve">${esc(line||' ')}</w:t></w:r></w:p>`).join(''),files={'[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`};return new Blob([zipFiles(files)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function aiRequestedFileType(value){const text=String(value??'').toLowerCase(),intent=/(созд|напиш|состав|сформир|подготов|сдела|сгенер|пришл|отправ|сохран|оформ|выгруз|прикреп|скача|нужен|нужно)/i.test(text);if(!intent)return '';const wordIndex=text.search(/word|ворд|docx?|документ(?:а|ом|е)?/i),txtIndex=text.search(/txt|тхт|текстов(?:ый|ом)?\s+файл/i);if(wordIndex<0&&txtIndex<0)return '';if(wordIndex>=0&&txtIndex>=0)return wordIndex<txtIndex?'docx':'txt';return wordIndex>=0?'docx':'txt'}
function aiMessageFilesMarkup(message,sourcePrompt=''){let type=message.attachment?.type||aiRequestedFileType(sourcePrompt);if(message.role!=='bot'||!message.id||!['docx','txt'].includes(type)||/^\s*(ошибка api|введите api-ключ|выберите включённую модель)/i.test(String(message.text||'')))return '';const label=type==='txt'?'TXT':'Word';return `<div class="ai-message-files" role="group" aria-label="Файл ответа"><button type="button" class="ai-file-chip" data-ai-file="${type}" data-ai-message="${esc(message.id)}" title="Скачать ответ в формате ${label}">${ico('doc')} ${label}-файл</button></div>`}
function aiDownloadMessageFile(id,type){const message=(S.aiMessages||[]).find(m=>m.id===id&&m.role==='bot');if(!message)return;const date=String(message.time||now()).slice(0,10),base='ответ-мирки-'+date;try{if(type==='txt'){downloadBlob(new Blob(['\ufeff'+aiDocumentText(message.text)],{type:'text/plain;charset=utf-8'}),base+'.txt');toast('TXT-файл подготовлен')}else{downloadBlob(aiWordDocxBlob(message.text),base+'.docx');toast('Word-файл подготовлен')}}catch(error){toast('Не удалось подготовить файл: '+(error?.message||'ошибка'))}}
function aiRuntimeKey(modelId){if(aiUsesOpenAi(aiModel(modelId)))return '';const runtime=aiRuntimeEnsure();if(runtime.apiKeys?.[modelId])return runtime.apiKeys[modelId];const saved=typeof S!=='undefined'?aiModel(modelId):null;if(saved?.apiKey)return saved.apiKey;try{return crmSessionStorage.getItem('skupka-ai-key-'+modelId)||''}catch{return ''}}
function aiSetRuntimeKey(modelId,key){const runtime=aiRuntimeEnsure();runtime.apiKeys=runtime.apiKeys||{};if(key){runtime.apiKeys[modelId]=key;try{crmSessionStorage.setItem('skupka-ai-key-'+modelId,key)}catch{}}else{delete runtime.apiKeys[modelId];try{crmSessionStorage.removeItem('skupka-ai-key-'+modelId)}catch{}}}
function aiApiBase(model){return String(model?.baseUrl||'').trim().replace(/\/+$/,'')}
function aiUsesOpenAi(model){
  if(String(model?.provider||'').trim().toLowerCase()==='openai')return true;
  try{return new URL(aiApiBase(model)).hostname==='api.openai.com'}catch{return false}
}
function aiServerRequest(body){
  if(!globalThis.CRMServer?.openAiRequest)throw Error('Подключение OpenAI доступно в рабочей CRM.');
  return globalThis.CRMServer.openAiRequest(body);
}
function aiIsAnthropic(model){return /anthropic|claude/i.test(String(model?.provider||'')+' '+String(model?.modelId||''))}
function aiExtraParams(model){try{const value=JSON.parse(String(model?.extraParams||'{}'));return value&&typeof value==='object'&&!Array.isArray(value)?value:{} }catch{return {}}}
function aiApiError(response){if(response.status===401||response.status===403)return new Error('API-ключ некорректен (HTTP '+response.status+')');return new Error('API вернул ошибку HTTP '+response.status)}
function aiReadableError(error,serverSide=false){if(serverSide&&(error?.name==='AbortError'||error instanceof TypeError))return 'Сервер CRM не ответил вовремя. Повторите запрос.';if(error instanceof TypeError||/Failed to fetch|NetworkError/i.test(String(error?.message||'')))return 'Не удалось подключиться к API. Проверьте Base URL и разрешение запросов из браузера (CORS).';return error?.message||'Не удалось выполнить запрос к API.'}
async function aiApiRequest(model,key,payload={}){
  if(aiUsesOpenAi(model)){
    if(payload.check){
      await aiServerRequest({action:'check',id:model.id,model:{baseUrl:model.baseUrl,modelId:model.modelId},...(key?{key}:{})});
      return true;
    }
    const result=await aiServerRequest({
      action:'chat',id:model.id,messages:payload.messages||[],
      ...(payload.attachmentMessageId?{attachmentMessageId:payload.attachmentMessageId}:{}),
    });
    return result.text;
  }
  if(globalThis.CRMPreview)throw new Error('Подключение ИИ доступно в рабочей CRM. Сейчас открыт просмотр макета.');const base=aiApiBase(model);if(!key)throw new Error('Введите API-ключ в настройках модели');if(!/^https?:\/\//i.test(base))throw new Error('Укажите корректный API Base URL');const anthropic=aiIsAnthropic(model),headers={'Content-Type':'application/json'};let url,body;if(anthropic){url=base+'/messages';headers['x-api-key']=key;headers['anthropic-version']='2023-06-01';body={...aiExtraParams(model),model:model.modelId,max_tokens:1024,messages:payload.messages||[{role:'user',content:'Проверка подключения'}]};}else{url=base+(payload.check?'/models':'/chat/completions');headers.Authorization='Bearer '+key;if(payload.check){const response=await fetch(url,{headers});if(!response.ok)throw aiApiError(response);return true}body={...aiExtraParams(model),model:model.modelId,messages:payload.messages||[]};}
  if(!payload.check && globalThis.CRMServer?.isAdmin){
    const {prompt}=await aiServerRequest({action:'readPrompt'});
    if(anthropic)body.system=prompt;
    else body.messages=[{role:'system',content:prompt},...body.messages];
  }
  const response=await fetch(url,{method:'POST',headers,body:JSON.stringify(body)});if(!response.ok)throw aiApiError(response);if(payload.check)return true;const data=await response.json();const text=anthropic?data?.content?.map(x=>x?.text||'').join('').trim():data?.choices?.[0]?.message?.content;if(!text)throw new Error('API не вернул текст ответа');return text}
async function aiCheckConnection(model,key){return aiApiRequest(model,key,{check:true,messages:[{role:'user',content:'Проверка подключения'}]})}
async function aiRequestResponse(model,key){
  const history=(S.aiMessages||[]).filter(message=>message.role==='user'||message.role==='bot').slice(-100);
  const attached=aiAcceptsFiles(model)?[...history].reverse().find(message=>message.role==='user'&&message.files?.length):null;
  if(attached)await CRMServer.whenSaved();
  const messages=history.map(message=>({
    role:message.role==='bot'?'assistant':'user',
    content:String(message.text||''),
    ...(message===attached?{id:message.id}:{}),
  }));
  return aiApiRequest(model,key,{messages,attachmentMessageId:attached?.id});
}

function aiOpenChat(){
  const chat=$('#aiChat');if(!chat)return;const runtime=aiRuntimeEnsure();
  if(!runtime.chatOpen)runtime.chatPreviousEmotion=runtime.emotion||'happy';
  runtime.chatOpen=true;chat.classList.add('open');chat.setAttribute('aria-hidden','false');$('#aiMascotBtn')?.setAttribute('aria-expanded','true');$('#aiDock')?.classList.add('chat-open');$('#aiSpeech')?.classList.remove('show');
  if(runtime.processing)aiSetMood('thinking',false);else if(runtime.replying)aiSetMood('speaking',false);
  aiRenderAssistantState();setTimeout(()=>$('#aiChatInput')?.focus(),120);
}
function aiCloseChat(){const chat=$('#aiChat');if(!chat)return;const restore=globalThis.window.__skupkaAiRuntime.chatPreviousEmotion||globalThis.window.__skupkaAiRuntime.emotion||'happy';globalThis.window.__skupkaAiRuntime.chatOpen=false;chat.classList.remove('open');chat.setAttribute('aria-hidden','true');$('#aiMascotBtn')?.setAttribute('aria-expanded','false');$('#aiDock')?.classList.remove('chat-open');globalThis.window.__skupkaAiRuntime.chatPreviousEmotion=null;aiSetMood(restore,false);aiRenderAssistantState()}
const AI_THINKING_PHRASES=[
  'Шуршу извилинами',
  'Будю калькулятор',
  'Зову здравый смысл',
  'Мысли, на смену!',
  'Взвешиваю версии',
  'Ловлю мысль за хвост',
  'Наливаю логике кофе',
  'Собираю мысли в заказ',
  'Спрашиваю внутреннюю сову',
  'Заношу мысли в журнал',
];
function aiRenderChatStatus(){
  const runtime=aiRuntimeEnsure();
  const idleLabel=runtime.replying?'Говорит':'На связи';
  const label=runtime.processing?AI_THINKING_PHRASES[runtime.thinkingPhraseIndex??0]:idleLabel;
  const announcement=runtime.processing?'Мирка готовит ответ':idleLabel;
  const visual=$('#aiChatState'),live=$('#aiChatAnnouncement');
  if(visual&&visual.textContent!==label)visual.textContent=label;
  if(live&&live.textContent!==announcement)live.textContent=announcement;
}
function aiRenderAssistantState(){
  const root=$('#aiDock');if(!root)return;const runtime=aiRuntimeEnsure(),busy=Boolean(runtime.processing||runtime.replying);
  root.dataset.emotion=runtime.emotion;const mood=AI_EMOTIONS[runtime.emotion]||AI_EMOTIONS.happy;
  if($('#aiEmotionLabel'))$('#aiEmotionLabel').textContent=mood.label;
  aiRenderChatStatus();
  const select=$('#aiModelSelect');if(select){select.value=aiSelectedModelId();select.disabled=busy;}
  const send=$('#aiChatForm button[type=submit]');if(send)send.disabled=busy;
  const attach=$('#aiAttachFiles'),supported=aiAcceptsFiles(aiModel(aiSelectedModelId()));
  if(attach){
    attach.disabled=busy||!supported;
    attach.title=supported?AI_FILE_HELP:(globalThis.CRMServer?.isAdmin===false
      ?'Вложения в чате доступны администратору.'
      :'Вложения доступны в рабочей CRM с моделью GPT-6.1 Sol.');
  }
  const input=$('#aiChatInput');if(input)input.disabled=busy;
  const clear=$('#aiClearChat');if(clear)clear.disabled=busy;
  aiRenderPendingFiles();
  aiRenderMessages();
}
async function aiSendMessage(raw){
  const value=String(raw||'').trim(),runtime=aiRuntimeEnsure();
  const pending=runtime.pendingFiles||[];
  if((!value&&!pending.length)||runtime.processing||runtime.replying)return;
  const model=aiModel(aiSelectedModelId()),key=model?aiRuntimeKey(model.id):'';
  const feedback=$('#aiFileFeedback'), input=$('#aiChatInput');
  if(!model){
    feedback.textContent=globalThis.CRMServer?.isAdmin===false
      ?'Нет доступных моделей Мирки. Обратитесь к администратору.'
      :'Включите модель в настройках ИИ-помощника.';
    return;
  }
  if(pending.length&&!aiAcceptsFiles(model)){
    feedback.textContent='Выберите модель GPT-6.1 Sol для отправки файлов.';
    return;
  }
  feedback.textContent='';
  if(!key&&!aiUsesOpenAi(model)){
    if(aiAppendMessage('user',value)){
      input.value='';
      aiAppendMessage('bot','Введите API-ключ в настройках выбранной модели и проверьте подключение.');
    }
    return;
  }

  runtime.processing=true;
  const advance=()=>{
    runtime.thinkingPhraseIndex=((runtime.thinkingPhraseIndex??-1)+1)%AI_THINKING_PHRASES.length;
    aiRenderChatStatus();
  };
  advance();
  const thinkingTimer=setInterval(advance,3000);
  const files=[];
  let appended=false;
  try{
    aiNotifyAction('processing');
    aiRenderAssistantState();
    for(const file of pending)files.push(await uploadCardEntry({file:{blob:file,name:file.name}}));
    appended=aiAppendMessage('user',value||'Посмотри, что в приложенных файлах.',files.length?{files}:{});
    if(!appended)throw new Error('Не удалось сохранить сообщение. Повторите отправку.');
    runtime.pendingFiles=[];
    input.value='';
    aiRenderPendingFiles();
    const response=await aiRequestResponse(model,key);
    runtime.processing=false;
    runtime.replying=true;
    aiSetMood('speaking',false);
    const attachmentType=aiRequestedFileType(value);
    aiAppendMessage('bot',response,attachmentType?{attachment:{type:attachmentType}}:{});
    const restore=runtime.chatPreviousEmotion||'happy';
    aiSetMood(restore==='speaking'?'happy':restore,false);
  }catch(error){
    runtime.processing=false;
    runtime.replying=false;
    aiSetMood('happy',false);
    if(appended){
      aiAppendMessage('bot','Ошибка API: '+aiReadableError(error,aiUsesOpenAi(model)));
    }else{
      void cleanupCardFiles(files);
      feedback.textContent=error?.message||'Не удалось прикрепить файлы. Повторите отправку.';
    }
  }finally{
    clearInterval(thinkingTimer);
    runtime.processing=false;
    runtime.replying=false;
    aiRenderAssistantState();
  }
}

function aiStartIdleTimer(){if(globalThis.window.__skupkaAiRuntime.idleTimer)return;globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000;globalThis.window.__skupkaAiRuntime.idleTimer=setInterval(()=>{if(document.hidden||!S.aiSettings?.enabled)return;const idle=Date.now()-globalThis.window.__skupkaAiRuntime.lastActivity;if(idle>=180000&&!globalThis.window.__skupkaAiRuntime.chatOpen&&globalThis.window.__skupkaAiRuntime.emotion!=='sleep'&&!aiShouldMuteRandom()){aiNotifyAction('inactive');globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+240000;return}if(Date.now()>=globalThis.window.__skupkaAiRuntime.nextIdleAt&&idle>=40000&&!aiShouldMuteRandom()){aiNotifyAction('idle');globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000}},5000)}
function aiRenderAssistantVisibility(){const root=$('#aiDock');if(!root)return;const hidden=Boolean(globalThis.window.__skupkaAiRuntime.hidden);root.classList.toggle('ai-hidden',hidden);const button=$('#aiHideBtn');if(button){button.innerHTML=hidden?ico('refresh'):ico('close');button.setAttribute('aria-label',hidden?'Показать Мирку':'Скрыть Мирку');button.title=hidden?'Показать Мирку':'Скрыть Мирку'}const chat=$('#aiChat');if(hidden&&chat){chat.classList.remove('open');chat.setAttribute('aria-hidden','true')}if(hidden)$('#aiSpeech')?.classList.remove('show')}
function aiToggleHidden(){const runtime=aiRuntimeEnsure();runtime.hidden=!runtime.hidden;S.aiSettings.hidden=runtime.hidden;if(runtime.hidden&&runtime.chatOpen)aiCloseChat();persist();aiRenderAssistantVisibility();toast(runtime.hidden?'Мирка скрыта':'Мирка снова отображается')}
function aiBindAssistant(){if(globalThis.window.__skupkaAiRuntime.bound)return;globalThis.window.__skupkaAiRuntime.bound=true;$('#aiMascotBtn')?.addEventListener('click',()=>globalThis.window.__skupkaAiRuntime.chatOpen?aiCloseChat():aiOpenChat());$('#aiChatClose')?.addEventListener('click',aiCloseChat);$('#aiClearChat')?.addEventListener('click',aiClearChat);
  $('#aiAttachFiles')?.addEventListener('click',()=>$('#aiFileInput')?.click());
  $('#aiFileInput')?.addEventListener('change',event=>aiChooseFiles(event.currentTarget));
  $('#aiPendingFiles')?.addEventListener('click',event=>{
    const button=event.target.closest('[data-ai-remove-file]');
    if(!button||aiRuntimeEnsure().processing)return;
    aiRuntimeEnsure().pendingFiles.splice(Number(button.dataset.aiRemoveFile),1);
    $('#aiFileFeedback').textContent='';
    aiRenderPendingFiles();
    $('#aiAttachFiles')?.focus();
  });
  $('#aiMessages')?.addEventListener('click',e=>{const button=e.target.closest('[data-ai-file]');if(button)aiDownloadMessageFile(button.dataset.aiMessage,button.dataset.aiFile)});$('#aiSpeechClose')?.addEventListener('click',()=>$('#aiSpeech')?.classList.remove('show'));$('#aiHideBtn')?.addEventListener('click',aiToggleHidden);$('#aiChatForm')?.addEventListener('submit',e=>{e.preventDefault();aiSendMessage($('#aiChatInput')?.value||'')});$('#aiChatInput')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();aiSendMessage(e.target.value)}});$('#aiModelSelect')?.addEventListener('change',e=>{aiSetSelectedModel(e.target.value);aiRenderAssistantState();toast('Модель для этой сессии: '+(aiModel(e.target.value)?.displayName||e.target.value))});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#aiDock'))aiTouch()},{passive:true});document.addEventListener('keydown',e=>{if(!e.target.closest('#aiDock'))aiTouch()},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){globalThis.window.__skupkaAiRuntime.lastHiddenAt=Date.now();$('#aiSpeech')?.classList.remove('show')}else if(globalThis.window.__skupkaAiRuntime.lastHiddenAt&&Date.now()-globalThis.window.__skupkaAiRuntime.lastHiddenAt>60000)aiNotifyAction('return_to_crm')});aiStartIdleTimer();}
function renderAiDock(){if(!S.aiSettings?.enabled)return;let root=$('#aiDock');if(!root){root=document.createElement('div');root.id='aiDock';root.className='ai-dock';root.innerHTML=`<button class="ai-hide-btn" id="aiHideBtn" type="button" aria-label="Скрыть Мирку" title="Скрыть Мирку">${ico('close')}</button><div class="ai-speech" id="aiSpeech" role="status" aria-live="polite"><button class="ai-speech-close" id="aiSpeechClose" aria-label="Закрыть реплику">×</button><small>Мирка говорит</small><span id="aiSpeechText"></span></div><button class="ai-mascot-btn" id="aiMascotBtn" aria-label="Открыть чат с ИИ-помощником" aria-expanded="false"><img id="aiMascotImage" src="mascot.png" alt="Мирка, ИИ-помощник" draggable="false"></button><div class="ai-mascot-label"><span class="ai-online-dot"></span><strong>Мирка</strong></div><aside class="ai-chat" id="aiChat" role="dialog" aria-modal="false" aria-label="Чат с ИИ-помощником" aria-hidden="true"><header class="ai-chat-header"><div class="ai-chat-title"><div class="ai-chat-photo"><img id="aiChatMascotImage" src="mascot.png" alt="Мирка"></div><div><strong>Мирка · ИИ-помощник</strong><small><span class="ai-chat-status-dot"></span> <span id="aiChatState" aria-hidden="true">На связи</span><span id="aiChatAnnouncement" class="ai-chat-announcement" role="status">На связи</span></small></div></div><select id="aiModelSelect" aria-label="Модель" title="Выбрать модель"></select><button class="iconbtn" id="aiChatClose" type="button" aria-label="Закрыть чат">${ico('close')}</button></header><div class="ai-chat-messages" id="aiMessages" aria-live="polite"></div><form class="ai-chat-compose" id="aiChatForm"><div class="ai-compose-card">
  <div id="aiPendingFiles" class="ai-pending-files" aria-label="Прикреплённые файлы" hidden></div>
  <textarea id="aiChatInput" rows="2" autocomplete="off" placeholder="Введите сообщение..." aria-label="Введите сообщение"></textarea>
  <div id="aiFileFeedback" class="ai-file-feedback" role="status"></div>
  <div class="ai-compose-toolbar">
    <button type="button" class="btn ai-attach-btn" id="aiAttachFiles" aria-label="Прикрепить файлы">${AI_PAPERCLIP}<span class="ai-attach-label">Прикрепить</span></button>
    <input id="aiFileInput" type="file" accept="${AI_FILE_ACCEPT}" multiple hidden>
    <button type="button" class="btn ai-chat-clear" id="aiClearChat">Очистить чат</button>
    <button class="btn primary" type="submit">${ico('send')} Отправить</button>
  </div>
</div></form></aside></div>`;document.body.appendChild(root);aiBindAssistant()}const enabled=(S.aiModels||[]).filter(m=>m.enabled).sort((a,b)=>(a.order||0)-(b.order||0));const select=$('#aiModelSelect');if(select){const chosen=aiSelectedModelId();select.innerHTML=enabled.map(m=>`<option value="${esc(m.id)}">${esc(m.displayName)}</option>`).join('');select.value=chosen}aiRenderAssistantState();aiRenderAssistantVisibility();}
function aiExternalLinksCard(){
  const links=S.aiSettings?.externalLinks||{};
  return `<section class="card ai-external-links-card"><div class="settings-toolbar"><div><h2>Внешние сервисы</h2><small>Ссылки отображаются в боковом меню CRM.</small></div></div><form id="aiExternalLinksForm" class="stack"><div class="formgrid">${field('MAX','externalMax',links.max||'https://web.max.ru/','url',true)}${field('Авито','externalAvito',links.avito||'https://www.avito.ru/','url',true)}${field('Telegram','externalTelegram',links.telegram||'https://web.telegram.org/','url',true)}</div><button class="btn primary" type="submit" id="saveAiExternalLinks">Сохранить ссылки</button></form></section>`;
}
function aiModelRowMarkup(model){
  const keyStatus=model.apiKeyConfigured?esc(model.apiKeyMasked||'Ключ настроен'):'Ключ не задан';
  return `<div class="ai-model-row">
    <div class="ai-model-icon" aria-hidden="true">${esc(model.displayName.slice(0,1))}</div>
    <div class="ai-model-body">
      <div class="ai-model-info">
        <div class="ai-model-title"><strong>${esc(model.displayName)}</strong>${model.isDefault?'<span class="tag blue">По умолчанию</span>':''}</div>
        <small class="ai-model-meta"><span>${esc(model.provider)}</span><span>${esc(model.modelId)}</span><span>${keyStatus}</span></small>
      </div>
      <div class="ai-model-controls">
        <span class="tag ${model.enabled?'green':'gray'}">${model.enabled?'Включена':'Выключена'}</span>
        <div class="actions">
          <button type="button" class="iconbtn" data-ai-edit="${esc(model.id)}" title="Редактировать">${ico('edit')}</button>
          <button type="button" class="iconbtn" data-ai-default="${esc(model.id)}" title="Сделать моделью по умолчанию">${ico('check')}</button>
          <button type="button" class="iconbtn" data-ai-toggle="${esc(model.id)}" title="${model.enabled?'Отключить':'Включить'}">${ico(model.enabled?'box':'refresh')}</button>
          <button type="button" class="iconbtn danger" data-ai-delete="${esc(model.id)}" title="Удалить">${ico('trash')}</button>
        </div>
      </div>
    </div>
  </div>`;
}
function aiModelPage(){const models=[...(S.aiModels||[])].sort((a,b)=>(a.order||0)-(b.order||0));return head('ИИ-помощник','Модели, системный промпт и реакции Мирки',`<button class="btn primary" data-ai-add-model>${ico('plus')} Добавить модель</button>`)+`<div class="ai-settings-grid"><section class="card ai-models-card"><div class="settings-toolbar"><h2>Модели API</h2><span class="tag gray">${models.filter(m=>m.enabled).length} включено</span></div>${models.map(aiModelRowMarkup).join('')}</section><section class="card"><div class="settings-toolbar"><h2>События и эмоции</h2><span class="tag purple">${AI_EMOTION_ORDER.length} состояний</span></div><div class="ai-emotion-grid">${AI_EMOTION_ORDER.map(k=>`<button type="button" class="ai-emotion-test" data-ai-emotion="${k}"><img src="${AI_EMOTIONS[k].image}" alt=""><span>${AI_EMOTIONS[k].label}</span></button>`).join('')}</div><div class="ai-events-list">${(S.aiEvents||[]).map(e=>`<div class="ai-event-row"><div class="grow"><strong>${esc(e.name)}</strong><small>${esc(AI_EMOTIONS[e.emotion]?.label||e.emotion)} · ${esc(aiEventActionLabel(e))} · ${e.phrases?.length||1} фраз · пауза ${e.cooldown} с</small></div>${e.manual===false?'':`<button class="btn small" data-ai-event="${esc(e.id)}">Запустить</button>`}<button class="iconbtn" data-ai-edit-event="${esc(e.id)}" title="Настроить событие">${ico('edit')}</button></div>`).join('')}</div></section>${aiExternalLinksCard()}</div>`}
function aiModelModal(id){
  const existing=id?aiModel(id):null;
  if(id&&!existing)return;
  const current=structuredClone(existing||{
    ...AI_MODEL_DEFAULTS[0],id:uid(),internalName:'new-model',displayName:'Новая модель',isDefault:false,
    order:(S.aiModels?.length||0)+1,apiKeyConfigured:false,apiKeyMasked:'',
  });
  const keyStatus=current.apiKeyConfigured
    ? (aiUsesOpenAi(current)?'Ключ OpenAI сохранён на сервере CRM.':'Ключ сохранён в CRM: '+(current.apiKeyMasked||'настроен'))
    : 'Ключ не настроен. Введите API-ключ для проверки подключения.';
  modal(id?'Редактировать модель':'Добавить модель',`<form id="aiModelForm" class="stack">
    <div class="formgrid">
      ${field('Внутреннее имя','internalName',current.internalName,'text',true)}
      ${field('Отображаемое имя','displayName',current.displayName,'text',true)}
      ${field('Провайдер','provider',current.provider)}
      ${field('Идентификатор модели','modelId',current.modelId,'text',true)}
      ${field('API Base URL','baseUrl',current.baseUrl,'url')}
      ${field('Порядок отображения','order',current.order,'number',true,'min="0"')}
      ${field('API Key','apiKey','','password',false,'autocomplete="new-password" placeholder="Введите API-ключ"')}
    </div>
    <div class="inline-checks"><label class="checkbox"><input type="checkbox" name="enabled" ${current.enabled?'checked':''}> Включена</label><label class="checkbox"><input type="checkbox" name="isDefault" ${current.isDefault?'checked':''}> Модель по умолчанию</label></div>
    <label><span class="ai-field-label-row"><span class="field-label">Дополнительные параметры API</span><button type="button" class="help-tip" data-ai-help aria-expanded="false" aria-label="Что такое дополнительные параметры API?" title="Показать пояснение">?</button><span class="help-tip-text" role="tooltip" aria-hidden="true">Дополнительные параметры API в формате JSON. Можно оставить поле пустым.</span></span><textarea name="extraParams" rows="4" placeholder='{"temperature":0.4}'>${esc(current.extraParams||'')}</textarea></label>
    <div class="notice" id="aiConnectionStatus" aria-live="polite">${esc(keyStatus)}</div>
  </form>`,`<button class="btn" type="button" id="aiCheckConnection">Проверить подключение</button><button class="btn primary" type="button" id="aiSaveModel">Сохранить модель</button>`,()=>{
    const form=$('#aiModelForm'),check=$('#aiCheckConnection'),save=$('#aiSaveModel'),status=$('#aiConnectionStatus');
    const setStatus=(text,tone='')=>{status.className=tone?'notice '+tone:'notice';status.textContent=text;};
    const setBusy=busy=>{check.disabled=save.disabled=busy;};
    const readModel=()=>{
      const values=Object.fromEntries(new FormData(form));
      return {...(aiModel(current.id)||current),
        internalName:values.internalName.trim(),displayName:values.displayName.trim(),provider:values.provider.trim(),
        modelId:values.modelId.trim(),baseUrl:values.baseUrl.trim(),order:Math.max(0,Number(values.order)||0),
        enabled:values.enabled==='on',isDefault:values.isDefault==='on',extraParams:values.extraParams.trim(),
      };
    };
    form.querySelector('[data-ai-help]').onclick=event=>{
      const button=event.currentTarget,row=button.closest('.ai-field-label-row'),tip=row.querySelector('.help-tip-text');
      const open=row.dataset.helpOpen==='true';
      row.dataset.helpOpen=String(!open);
      button.setAttribute('aria-expanded',String(!open));
      tip.setAttribute('aria-hidden',String(open));
    };
    check.onclick=async()=>{
      const model=readModel(),serverSide=aiUsesOpenAi(model);
      const key=form.elements.apiKey.value.trim()||(!serverSide?aiRuntimeKey(model.id):'');
      if(!key&&!serverSide){setStatus('Введите API-ключ и повторите проверку.','error');return}
      setBusy(true);
      setStatus('Проверяю подключение…');
      try{
        await aiCheckConnection(model,key);
        if(!serverSide)aiSetRuntimeKey(model.id,key);
        setStatus(serverSide?'Сервер CRM подключился к OpenAI.':'Подключение корректно. API-ключ принят.','positive');
      }catch(error){setStatus(aiReadableError(error,serverSide),'error')}
      finally{setBusy(false)}
    };
    save.onclick=async()=>{
      if(!form.reportValidity())return;
      const model=readModel(),serverSide=aiUsesOpenAi(model),key=form.elements.apiKey.value.trim();
      if(!model.internalName||!model.displayName||!model.modelId){setStatus('Заполните обязательные поля.','error');return}
      if(serverSide&&aiApiBase(model).toLowerCase()!=='https://api.openai.com/v1'){
        setStatus('Укажите API Base URL https://api.openai.com/v1.','error');return;
      }
      if(serverSide&&key&&!globalThis.CRMServer?.openAiRequest){
        setStatus('Сохранение ключа OpenAI доступно в рабочей CRM.','error');return;
      }
      setBusy(true);
      let configSaved=false;
      try{
        if(serverSide){
          delete model.apiKey;
          model.apiKeyMasked='';
        }else if(key){
          aiSetRuntimeKey(model.id,key);
          model.apiKey=key;
          model.apiKeyConfigured=true;
          model.apiKeyMasked='••••••••'+key.slice(-4);
          model.secretRef=model.secretRef||('AI_'+model.internalName.toUpperCase().replace(/[^A-Z0-9]+/g,'_')+'_API_KEY');
        }
        const previous=S.aiModels;
        const models=previous.map(entry=>entry.id===model.id?model:model.isDefault?{...entry,isDefault:false}:entry);
        if(!models.includes(model))models.push(model);
        if(!models.some(entry=>entry.enabled))model.enabled=true;
        if(!models.some(entry=>entry.isDefault&&entry.enabled)){
          const first=models.findIndex(entry=>entry.enabled);
          models[first]={...models[first],isDefault:true};
        }
        S.aiModels=models;
        if(!persist()){
          S.aiModels=previous;
          setStatus('Настройки модели пока не сохранены.','error');
          return;
        }
        log('Сохранена модель '+model.displayName);
        if(serverSide&&key){
          setStatus('Сохраняю ключ на сервере CRM…');
          await globalThis.CRMServer.whenSaved();
          configSaved=true;
          await aiServerRequest({action:'saveKey',id:model.id,key});
          const stored=aiModel(model.id);
          if(stored)stored.apiKeyConfigured=true;
          form.elements.apiKey.value='';
          toast('Ключ OpenAI сохранён на сервере CRM.');
        }
        if(form.isConnected){closeModal();render();}
      }catch(error){
        setStatus((configSaved?'Модель сохранена. ':'')+aiReadableError(error,serverSide),'error');
      }finally{setBusy(false)}
    };
  });
}
function aiEventActionLabel(event){
  const actions=new Set(aiEventPhrases(event).map(row=>row.action||event.action||AI_EVENT_ACTION_DEFAULTS[event.id]||'manual'));
  return AI_ACTIONS.filter(([action])=>actions.has(action)).map(([,label])=>label).join(', ');
}
function aiEventModal(id){
  if(!requirePermission('settings'))return;
  const original=aiEvent(id);
  if(!original)return;
  const actorId=ui.employee,baseline=JSON.stringify(original),current=structuredClone(original);
  current.phrases=aiEventPhrases(current);
  current.action=current.action||AI_EVENT_ACTION_DEFAULTS[id]||'manual';
  const actions=[['','Как у события'],...AI_ACTIONS];
  const phraseRows=()=>current.phrases.map((row,i)=>`<div class="ai-phrase-row"><div class="ai-phrase-fields">
    <label><span class="field-label">Фраза ${i+1}</span><textarea class="ai-phrase-input" data-ai-phrase="${i}" rows="2" required>${esc(row.text)}</textarea></label>
    <label><span class="field-label">Действие для фразы</span><select data-ai-phrase-action="${i}" aria-label="Действие для фразы ${i+1}">${opt(actions,row.action)}</select></label>
    </div>${current.phrases.length>1?`<button type="button" class="iconbtn danger" data-ai-remove-phrase="${i}" title="Удалить фразу" aria-label="Удалить фразу ${i+1}">${ico('trash')}</button>`:''}</div>`).join('');
  const settings=`<div class="formgrid">${field('Название события','name',current.name,'text',true)}${selectField('Действие по умолчанию','action',AI_ACTIONS,current.action,true)}${selectField('Состояние персонажа','emotion',AI_EMOTION_ORDER.map(k=>[k,AI_EMOTIONS[k].label]),current.emotion,true)}${field('Длительность показа, мс','duration',current.duration,'number',true,'min="500"')}${field('Приоритет','priority',current.priority,'number',true,'min="0"')}${field('Пауза между срабатываниями, с','cooldown',current.cooldown,'number',true,'min="0"')}</div>`;
  const manual=`<div><div class="flex"><label class="checkbox"><input type="checkbox" name="manual" ${current.manual!==false?'checked':''}> Разрешить ручной запуск</label><button class="help-tip" type="button" id="aiManualHelp" aria-label="О ручном запуске" aria-expanded="false" aria-controls="aiManualHint">?</button></div><p class="muted" id="aiManualHint" hidden>Кнопка «Запустить» в списке событий показывает реплику Мирки без выполнения действия в CRM. Между запусками действует указанная пауза.</p></div>`;
  const phraseHeader=`<div class="flex between"><div><h3>Фразы события</h3><small class="muted">До 50 фраз. Мирка выбирает одну из фраз для сработавшего действия.</small></div><button type="button" class="btn small" id="addAiPhrase">+ Добавить фразу</button></div>`;
  modal('Настройка события',`<form id="aiEventForm" class="stack">${settings}${phraseHeader}<div id="aiPhraseRows" class="ai-phrase-rows">${phraseRows()}</div>${manual}</form>`,`<button class="btn primary" id="aiSaveEvent">Сохранить событие</button>`,()=>{
    const rows=$('#aiPhraseRows');
    const readRows=()=>$$('[data-ai-phrase]').map((input,i)=>({text:input.value,action:$('[data-ai-phrase-action="'+i+'"]').value}));
    const draw=(focusIndex)=>{
      rows.innerHTML=phraseRows();
      rows.querySelector('[data-ai-phrase="'+focusIndex+'"]')?.focus();
    };
    rows.onclick=event=>{
      const button=event.target.closest('[data-ai-remove-phrase]');
      if(!button)return;
      const index=Number(button.dataset.aiRemovePhrase);
      current.phrases=readRows();
      current.phrases.splice(index,1);
      draw(Math.min(index,current.phrases.length-1));
    };
    $('#addAiPhrase').onclick=()=>{
      if(current.phrases.length>=50)return toast('Можно добавить максимум 50 фраз');
      current.phrases=readRows();current.phrases.push({text:'',action:''});draw(current.phrases.length-1);
    };
    $('#aiManualHelp').onclick=event=>{
      const hint=$('#aiManualHint');
      hint.hidden=!hint.hidden;
      event.currentTarget.setAttribute('aria-expanded',String(!hint.hidden));
    };
    $('#aiSaveEvent').onclick=()=>{
      if(!requirePermission('settings'))return;
      const index=S.aiEvents.findIndex(event=>event.id===id);
      if(actorId!==ui.employee||JSON.stringify(S.aiEvents[index])!==baseline)return toast('Событие изменилось. Откройте его настройки заново.');
      if(!$('#aiEventForm').reportValidity())return;
      const phrases=readRows().map(row=>({...row,text:row.text.trim()}));
      if(!phrases.length||phrases.some(row=>!row.text))return toast('Введите текст каждой фразы.');
      const d=Object.fromEntries(new FormData($('#aiEventForm')));
      const saved={...current,name:String(d.name).trim(),action:d.action,emotion:d.emotion,phrase:phrases[0].text,phrases,
        duration:Math.max(500,Number(d.duration)||1000),priority:Math.max(0,Number(d.priority)||0),
        cooldown:Math.max(0,Number(d.cooldown)||0),manual:d.manual==='on'};
      let previous;
      try{
        previous=beginOrderWrite();
        S.aiEvents[index]=saved;
        log('Изменено событие '+saved.name);
        finishOrderWrite(previous);
        closeModal();render();
      }catch(error){if(previous)cancelOrderWrite(previous);toast(error.message);}
    };
  });
}

const emp=id=>S.employees.find(e=>e.id===id)||S.employees[0], client=id=>S.clients.find(c=>c.id===id)||{}, branch=id=>S.branches.find(b=>b.id===id)||{}, order=id=>S.orders.find(o=>o.id===id)||(S.deletedOrders||[]).find(o=>o.id===id);
const PERMISSION_GROUPS=[
  ['Доступ к разделам',[['analytics','Аналитика'],['journal','Журнал'],['templates','Просмотр и печать документов']]],
  ['Операции с заказами и деньгами',[['sell','Продажа товаров'],['payout','Выплаты клиентам и авансы'],['collect','Приём платежей, выдача клиенту и продление комиссии и реализации'],['cashIncome','Дополнительный доход'],['cashExpense','Проведение расходов'],['return','Возврат товара и денег'],['reverse','Сторнирование финансовых операций'],['writeoff','Списание товаров'],['transfer','Перемещения товаров и денег'],['reopen','Возвращать завершённые заказы в работу']]],
  ['Шаблоны документов',[['templateEdit','Создание и редактирование шаблонов'],['templateDelete','Удаление шаблонов']]],
  ['Удаление',[['orderDelete','Удаление заказов'],['itemDelete','Удаление товаров из заказа'],['taskDelete','Удаление задач с перепиской'],['taskCategoryDelete','Удаление категорий со всеми задачами на доске'],['taskBoardDelete','Удаление рабочих столов со всеми задачами']]]
];
function activeBranch(record){return Boolean(record&&!record.archived&&!record.disabled&&record.active!==false)}
function employeeHasBranch(employee,branchId){
  return Boolean(employee&&!employee.archived&&!employee.disabled&&employee.active!==false
    &&(employee.allBranches===true||employee.branches?.includes(branchId))
    &&S.branches.some(branch=>branch.id===branchId&&activeBranch(branch)));
}
function can(permission){
  const employee=S.employees.find(e=>e.id===ui.employee);
  if(!employee||employee.archived||employee.disabled||employee.active===false)return false;
  const admin=employee.role==='Администратор'||employee.permissions?.includes('all');
  if(admin)return true;
  if(['all','settings'].includes(permission))return false;
  if(!employeeHasBranch(employee,ui.branch))return false;
  if(['orders','tasks','cash','instructions'].includes(permission))return true;
  if(permission==='templates')return ['templates','templateEdit','templateDelete'].some(p=>employee.permissions?.includes(p));
  return Boolean(employee.permissions?.includes(permission));
}
const isadmin=()=>can('all');
function migrateEmployeePermissions(){
  let changed=false;
  for(const employee of S.employees||[]){
    if(employee.permissionsVersion===2)continue;
    const old=employee.permissions||[],permissions=new Set(old.filter(p=>p!=='orders'));
    // Preserve previously assigned money actions; never grant new deletion or reversal privileges.
    if(!old.includes('all')){
      if(old.includes('cash'))['sell','payout','collect','cashIncome','cashExpense'].forEach(p=>permissions.add(p));
      if(old.includes('orders'))permissions.add('writeoff');
    }
    employee.permissions=[...permissions];employee.permissionsVersion=2;changed=true;
  }
  return changed;
}
if(migrateEmployeePermissions())persist();
function employeePermissionsMarkup(employee,isNew=false){
  const selected=new Set(isNew?['analytics']:(employee.permissions||[]));
  return '<div class="notice">В назначенных филиалах каждый сотрудник видит заказы, клиентов и кассу, может вносить и выводить деньги.</div><div class="permission-actions" role="group" aria-label="Выбор прав"><button type="button" class="btn small" data-permissions="all">Выбрать всё</button><button type="button" class="btn small" data-permissions="none">Снять всё</button></div>'+PERMISSION_GROUPS.map(([title,rights])=>`<fieldset class="permission-group"><legend>${title}</legend><div class="permission-grid">${rights.map(([p,label])=>`<label class="checkbox"><input type="checkbox" name="perm" value="${p}" ${selected.has(p)?'checked':''}>${label}</label>`).join('')}</div></fieldset>`).join('');
}
const permissionMessages={cash:'Нет права просматривать кассу',sell:'Нет права продавать товары',payout:'Нет права на выплаты клиентам',collect:'Нет права принимать платежи и выдавать товар клиенту',cashIncome:'Нет права проводить дополнительный доход',cashExpense:'Нет права проводить расход',reverse:'Нет права сторнировать операции',writeoff:'Нет права списывать товары',analytics:'Нет права на аналитику',journal:'Нет права просматривать журнал',templates:'Нет права работать с документами',templateEdit:'Нет права редактировать шаблоны',templateDelete:'Нет права удалять шаблоны',orderDelete:'Нет права удалять заказы',itemDelete:'Нет права удалять товары',taskDelete:'Нет права удалять задачи',taskCategoryDelete:'Нет права удалять категории задач',taskBoardDelete:'Нет права удалять рабочие столы',settings:'Настройки изменяет администратор',reopen:'Нет права возвращать завершённые заказы в работу',return:'Нет права на возвраты',transfer:'Нет права на перемещения'};
function requirePermission(permission,message=permissionMessages[permission]||'Недостаточно прав'){if(can(permission))return true;toast(message);return false}
const AUTHORIZATION_RULES={viewOrder:'orders',editOrderNotes:'orders',createOrder:'orders',sell:'sell',payout:'payout',ownerPay:'payout',consignRecovery:'collect',income:'cashIncome',cost:'cashExpense',refund:'return',returnOwner:'collect',extend:'collect',writeoff:'writeoff',cancelTransaction:'reverse',deleteOrder:'orderDelete',deleteItem:'itemDelete',transfer:'transfer',editSettings:'settings',export:'analytics',viewJournal:'journal'};
const MUTATING_ACTIONS=new Set(['editOrderNotes','createOrder','sell','payout','ownerPay','consignRecovery','income','cost','refund','returnOwner','extend','writeoff','cancelTransaction','deleteOrder','deleteItem','reopen','transfer','editSettings']);
function authorize(action,scope={}){
  if(MUTATING_ACTIONS.has(action)&&!storageWriteAllowed())return false;
  const permission=AUTHORIZATION_RULES[action]||action;
  if(permission&&!requirePermission(permission))return false;
  const target=scope.orderId?order(scope.orderId):null,branchId=scope.branchId||target?.branch||scope.branch;
  if(!isadmin()&&branchId&&!employeeHasBranch(emp(ui.employee),branchId)){toast('Нет доступа к этому филиалу');return false}
  if(target&&!isadmin()&&target.branch!==ui.branch&&!target.items?.some(item=>item.branch===ui.branch)){toast('Заказ относится к другому филиалу');return false}
  if(scope.employeeId&&scope.employeeId!==ui.employee&&!isadmin()&&scope.employeeId!==target?.employee){toast('Недостаточно прав для сотрудника');return false}
  return true;
}
function apiEmployeeDTO(employee){const copy=structuredClone(employee||{});delete copy.password;delete copy.passwordHash;delete copy.permissions;delete copy.apiKey;delete copy.secret;return copy}
function apiOrderDTO(record){if(!record)return null;const copy=structuredClone(record);delete copy.clientData;delete copy.pendingComment;return {id:copy.id,no:copy.no,type:copy.type,client:copy.client,employee:copy.employee,branch:copy.branch,status:copy.status,created:copy.created,start:copy.start,end:copy.end,tariff:copy.tariff,tags:copy.tags||[],items:copy.items||[],comments:copy.comments||[],docs:copy.docs||[],custom:copy.custom||{},deletedAt:copy.deletedAt||null}}
function apiTransactionDTO(transaction){if(!transaction)return null;return {id:transaction.id,date:transaction.date,branch:transaction.branch,order:transaction.order||null,kind:transaction.kind,label:transaction.label,amount:transaction.amount,parts:transaction.parts||[],employee:transaction.employee||null,reversalOf:transaction.reversalOf||null,reversedBy:transaction.reversedBy||null}}
function apiStateDTO(){return {version:1,revision:stateRevision,updatedAt:stateUpdatedAt,branches:structuredClone(S.branches||[]),clients:structuredClone(S.clients||[]),employees:(S.employees||[]).map(apiEmployeeDTO),orders:(S.orders||[]).map(apiOrderDTO),deletedOrders:(S.deletedOrders||[]).map(apiOrderDTO),transactions:(S.tx||[]).map(apiTransactionDTO)}}
async function apiRequest(path,options={}){if(globalThis.CRMServer)return globalThis.CRMServer.request(path, options);if(globalThis.CRMPreview)throw new Error('Серверные данные недоступны в просмотре макета.');if(typeof fetch!=='function')throw Error('API недоступен в статическом режиме');const method=String(options.method||'GET').toUpperCase(),headers={'Accept':'application/json',...(options.body?{'Content-Type':'application/json'}:{}),...(options.headers||{})},response=await fetch(path,{...options,method,headers,credentials:'same-origin',body:options.body&&typeof options.body!=='string'?JSON.stringify(options.body):options.body});if(!response.ok)throw Error('API '+response.status);return response.status===204?null:response.json()}
function pagePermission(page){return page==='catalog'?'orders':page}
const auditSessionId=uid();
function backupSnapshot(){const copy=storageSnapshot();for(const employee of copy.employees||[]){delete employee.password;delete employee.passwordHash;delete employee.permissions}return copy}
let backupExportPending=false;
async function exportBackup(){
  if(backupExportPending)return;
  const actorId=ui.employee,branchId=ui.branch;
  const allowed=()=>sessionAuthenticated&&ui.employee===actorId&&ui.branch===branchId&&(S.employees||[]).some(employee=>employee.id===actorId&&!employee.archived&&!employee.disabled&&employee.active!==false&&(employee.role==='Администратор'||employee.permissions?.includes('all')));
  if(!allowed())return toast('Резервную копию может скачать только администратор.');
  const button=$('#backup'),label=button?.textContent;
  backupExportPending=true;
  if(button){button.disabled=true;button.textContent='Подготовка копии…'}
  try{
    const result=await CRMTasksBackup.create(backupSnapshot());
    if(!allowed())throw Error('Аккаунт или филиал изменился. Создайте резервную копию заново.');
    downloadBlob(result.blob,result.filename);
  }catch(error){toast(error?.message||'Не удалось создать резервную копию.');}
  finally{backupExportPending=false;if(button?.isConnected){button.disabled=false;button.textContent=label;}}
}
function rememberOrderOperation(o,entry,action){
  const history=o.operationHistory||=[];
  const id=entry.id||=uid();
  if(!history.some(event=>event.id===id))history.push({id,time:entry.time,actor:entry.actor,action});
}
function addItemWarningEvent(o,item,text,time,actor){
  (o.operationHistory||=[]).push({
    id:uid(),kind:'itemWarning',itemId:item.id,time,actor,
    action:'Предупреждение · '+item.name+'\n'+text
  });
}
function migrateOrderHistory(state){
  const orders=new Map([...(state.deletedOrders||[]),...(state.orders||[])].map(o=>[o.id,o]));
  const lifecycle=/^(?:Заказ завершён$|Возврат в работу: |Срок комиссии .+ изменён на |Продление комиссии(?:$|: )|Срок реализации продлён с |Установлен срок реализации до |Удалена карточка товара: |Удалена карточка #|Восстановлена карточка #|Решение по обязательствам: |Изменён способ расчёта: |Товар перемещён в |Перемещение получено(?:$| ·)|Товар возвращён в продажу после сторно: )/;
  let changed=false;
  for(const o of orders.values()){
    const recorded=new Set((o.operationHistory||[]).filter(e=>e.kind==='itemWarning').map(e=>e.itemId));
    for(const item of o.items||[]){
      const warning=String(item.comment||'').trim();
      if(!warning||recorded.has(item.id))continue;
      // Earlier cards stored the current warning without its author or timestamp.
      addItemWarningEvent(o,item,warning,'','');
      changed=true;
    }
  }
  const journal=state.journal||[];
  for(let index=journal.length-1;index>=0;index--){
    const entry=journal[index],o=orders.get(entry.order);
    if(!o||!entry.time||!entry.action||entry.orderHistoryChecked)continue;
    if(!o.createdByName&&entry.actor&&entry.action==='Заказ создан, выплата проведена'){
      o.createdByName=entry.actor;
      changed=true;
    }
    let action=entry.action;
    if(action.startsWith('Редактирование заказа: ')){
      const [before,after]=action.slice('Редактирование заказа: '.length).split(' → ');
      if(!after||after===before)continue;
      action='Изменён состав заказа: '+before+' → '+after;
    }else if(action.startsWith('Списание: ')||action.startsWith('Товары выданы клиенту: ')){
      // Older inventory operations could be recorded only in the journal.
      const kinds=action.startsWith('Списание: ')?['writeoff']:['returnOwner','consignAdvanceReturn'];
      const receipt=journal[index+1];
      const recorded=(state.tx||[]).some(t=>{
        if(t.order!==o.id||!kinds.includes(t.kind))return false;
        // The legacy handler logged the ledger receipt immediately before the inventory note.
        if(!receipt)return Date.parse(t.date)===Date.parse(entry.time);
        if(receipt.order!==o.id)return false;
        const labels=t.kind==='returnOwner'?[t.label,'Выдача клиенту','Погашение по комиссии']:[t.label];
        return labels.some(label=>receipt.action===label+': '+money(t.amount));
      });
      if(recorded){entry.orderHistoryChecked=true;changed=true;continue;}
    }else if(!lifecycle.test(action))continue;
    rememberOrderOperation(o,entry,action);
    entry.orderHistoryChecked=true;
    changed=true;
  }
  return changed;
}
function journalEntry(action,id=null,meta={}){
  const actor=emp(ui.employee)||{};
  const entry={id:uid(),time:now(),actor:actor.name||'Система',login:actor.login||'',sessionId:auditSessionId,source:'browser-demo',hostname:typeof location!=='undefined'?String(location.hostname||'local'):'local',reason:meta.reason||'',branch:meta.branch||ui.branch,action,order:id};
  return entry;
}
function log(action,id=null,meta={}){
  const entry=journalEntry(action,id,meta);
  if(Object.hasOwn(meta,'orderEvent'))entry.orderHistoryChecked=true;
  const o=meta.orderEvent&&order(id);
  if(o)rememberOrderOperation(o,entry,meta.orderEvent===true?action:meta.orderEvent);
  S.journal.unshift(entry);
  if(S.journal.length>2500)S.journal.length=2500;
  if(!orderWritePending)return persist();
}
function toast(t){$('#toast').innerHTML=`<div class="toast">${esc(t)}</div>`;clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').innerHTML='',4200)}
function tag(t){const c=S.tags.find(x=>x.name===t)?.color||'#637086';return `<span class="tag" style="background:${esc(c)}12;color:${esc(c)}"><i class="dot"></i>${esc(t)}</span>`}
function statusPickerMarkup(tags=[]){return `<div class="status-picker" id="orderStatusPicker"><button type="button" class="status-picker-trigger" id="orderStatusTrigger" aria-haspopup="listbox" aria-expanded="false"><span id="orderStatusValue">${tags.length?tags.map(tag).join(''):'<span class="status-placeholder">Выбрать статус</span>'}</span>${ico('down')}</button><div class="status-picker-menu hidden" id="orderStatusMenu" role="listbox">${S.tags.filter(t=>!t.archived).map(t=>`<label class="status-option"><input type="checkbox" data-order-tag value="${esc(t.name)}" ${tags.includes(t.name)?'checked':''}><span>${tag(t.name)}</span></label>`).join('')||'<small class="muted">Статусы добавляются в настройках</small>'}</div></div>`}
function orderNotesMarkup(o){
  const tags=o.tags||[],color=/^#[0-9a-f]{6}$/i.test(o.color||'')?o.color:'#ffffff';
  if(o.status!=='active')return `<section class="section order-notes-readonly"><h3>Информационные пометки заказа</h3><div class="flex wrap">${tags.length?tags.map(tag).join(''):'<span class="muted">Без пометок</span>'}</div><div class="order-color-summary"><span>Цвет строки</span><span class="order-color-swatch" style="background-color:${color}" aria-label="Цвет строки ${color}" role="img"></span></div></section>`;
  return `<div class="section"><label>Информационные пометки заказа${statusPickerMarkup(tags)}</label><div class="flex wrap" style="margin-top:10px"><label class="checkbox">Цвет строки <input type="color" id="orderColor" value="${color}"></label><button class="btn small" id="saveOrderTags">Сохранить пометки</button></div></div>`;
}
function saveOrderNotes(id,tags,color){
  if(!authorize('editOrderNotes',{orderId:id}))return false;
  const o=S.orders.find(record=>record.id===id);
  if(!o||o.status!=='active'){toast('Пометки и цвет можно изменить только в активном заказе');return false;}
  if(!Array.isArray(tags)||!/^#[0-9a-f]{6}$/i.test(color||''))return false;
  const previous=(o.tags||[]).join(', ');
  o.tags=[...new Set(tags.filter(name=>S.tags.some(t=>t.name===name)))];o.color=color;
  log('Пометки: '+previous+' → '+o.tags.join(', '),id);
  return true;
}
const opt=(values,value)=>values.map(v=>{const [id,title]=Array.isArray(v)?v:[v,v];return `<option value="${esc(id)}" ${String(value)===String(id)?'selected':''}>${esc(title)}</option>`}).join('');
// Hide only initial zeros. Form reads still distinguish an allowed zero from a missing required amount.
function numberInputValue(value){return value===0||value==='0'?'':value}
function numberInputAttrs(value){
  const display=numberInputValue(value);
  return `placeholder="0" value="${esc(display)}"${display!==value?' data-zero-default':''}`;
}
function readNumberInput(input){
  if(input.value===''&&input.hasAttribute('data-zero-default')&&!input.validity.badInput)return '0';
  return input.value;
}
function formWithDefaults(form){
  const data=new FormData(form);
  for(const input of form.querySelectorAll('input[data-zero-default][name]')){
    if(data.get(input.name)==='')data.set(input.name,readNumberInput(input));
  }
  return data;
}
function field(label,key,value='',type='text',required=false,extra='',preserveZero=false){
  const numeric=type==='number',inputType=numeric?'text':type;
  const attrs=numeric&&!preserveZero?numberInputAttrs(value):`value="${esc(value)}"${numeric?' placeholder="0"':''}`;
  const inputExtra=numeric?` inputmode="${extra.includes('step="1"')?'numeric':'decimal'}" autocomplete="off"`:'';
  const mustFill=required&&!(numeric&&!preserveZero&&numberInputValue(value)!==value&&extra.includes('min="0"'));
  return `<label><span class="field-label">${label}${mustFill?' <span class="required" aria-hidden="true">*</span>':''}</span><input name="${key}" type="${inputType}" ${attrs} ${mustFill?'required':''} ${extra}${inputExtra}></label>`
}
function selectField(label,key,values,value,required=false){return `<label${['Ответственный сотрудник','Ответственный за товар'].includes(label)?' class="responsible-field"':''}><span class="field-label">${label}${required?' <span class="required" aria-hidden="true">*</span>':''}</span><select name="${key}" ${required?'required':''}>${opt(values,value)}</select></label>`}
const activeItems=o=>(o.items||[]).filter(i=>itemAvailableQuantity(i)>0&&i.state==='available'), outstanding=o=>sum(o.items.map(i=>Math.max(0,itemTotalCost(i)-(i.repaid||0)))), costs=i=>sum(S.tx.filter(t=>isOperationalTx(t)&&t.kind==='cost'&&t.item===i.id).map(t=>-t.amount));
function bankPartAccount(part,branchId){
  if(part.method!=='bank')return '';
  if(part.account)return part.account;
  const accounts=S.accounts.filter(a=>a.branch===branchId&&!a.archived);return accounts.length===1?accounts[0].id:'';
}
function activeBankPart(part,branchId){
  if(part.method!=='bank')return true;
  if(!part.account)return true;
  return S.accounts.some(account=>account.id===part.account&&account.branch===branchId&&!account.archived);
}
function branchBankAccounts(branchId){return S.accounts.filter(a=>a.branch===branchId&&!a.archived).sort((a,b)=>Number(a.name!=='Основной счёт')-Number(b.name!=='Основной счёт')||String(a.name).localeCompare(String(b.name),'ru'));}
function ensureBankAccountReferences(){
  let changed=false;
  const mainAccounts=S.accounts.filter(a=>a.branch==='b0'&&a.name==='Основной счёт');
  for(const tx of S.tx||[])for(const part of tx.parts||[])if(part.method==='bank'){
    // Only bank movements can belong to a settlement account; card balances belong to the cash desk.
    const openingDeposit=part.method==='bank'&&tx.branch==='b0'&&tx.kind==='fund'&&tx.date==='2026-10-20T09:00:00'
      &&tx.label==='Пополнение кассы'&&tx.amount===1000000&&part.amount===100000;
    const named=openingDeposit&&mainAccounts.length===1?mainAccounts[0]:null;
    const id=part.account||named?.id||bankPartAccount(part,tx.branch),account=S.accounts.find(a=>a.id===id);
    if(id&&!part.account){part.account=id;changed=true;}
    if(account&&!part.accountName){part.accountName=account.name;changed=true;}
  }
  return changed;
}
function isOperationalTx(t){return Boolean(t&&!t.cancelled&&!t.reversedBy&&!t.reversalOf)}
function balance(b=ui.branch,m,accountId=null,excludeTxId=null){
  return sumMoney(S.tx.filter(t=>!t.cancelled&&t.branch===b&&t.id!==excludeTxId).flatMap(t=>(t.parts||[]).filter(p=>activeBankPart(p,b)&&(!m||p.method===m)&&(!accountId||bankPartAccount(p,b)===accountId))).map(p=>p.amount));
}
function commissionPeriodStart(o){return o.commissionBillingStart||o.start}
function commissionAccrued(o,at,onDay){
  if(o.commissionBillingPaused)return 0;
  const start=Date.parse(commissionPeriodStart(o));
  const end=o.closedAt?Math.min(at,Date.parse(o.closedAt)):at;
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<start)return 0;
  const day=86400000,days=Math.max(1,Math.ceil((end-start)/day)),changes=o.tariffChanges||[];
  const initial=changes[0]?.old??o.tariff;
  let total=0;
  for(let d=0;d<days;d++){
    const boundary=start+d*day;
    let rate=initial;
    for(const change of changes)if(Date.parse(change.time)<=boundary)rate=change.value;
    const previous=total;
    total+=numericValue(rate);
    if(onDay)onDay(boundary,boundary+day,moneyCents(total)-moneyCents(previous));
  }
  return roundMoney(total);
}
function commissionBreakdown(o,at=Date.now()){
  const payments=S.tx.filter(t=>t.order===o.id&&t.kind==='charges'&&t.commissionPayment&&isOperationalTx(t)&&Date.parse(t.date)<=at);
  const accrued=commissionAccrued(o,at);
  const totalDue=Math.max(0,roundMoney(numericValue(o.previousCommissionAccrued)+accrued-numericValue(o.feePaid)-sum(payments.map(t=>t.amount))));
  // Payments are recorded against the order. Show them against the oldest charges first.
  const currentDue=Math.min(accrued,totalDue);
  return {previousDue:roundMoney(totalDue-currentDue),accrued,paidThisPeriod:roundMoney(accrued-currentDue),totalDue};
}
function fee(o,at=Date.now()){return commissionBreakdown(o,at).totalDue}
function resumeCommissionBilling(o,at=Date.now()){
  if(o.type!=='pledge'||!o.commissionBillingPaused||!activeItems(o).length)return;
  o.commissionBillingStart=new Date(at).toISOString();
  delete o.commissionBillingPaused;
  delete o.commissionPausedAt;
}
function needsIntakeTerms(previous){
  return previous?.type==='pledge'&&previous.status==='active'&&!activeItems(previous).length&&
    !previous.items.some(item=>['inspection','transit'].includes(item.state));
}
function intakeTermsFields(terms={}){
  const current=new Date(),end=new Date(current);
  end.setDate(end.getDate()+14);
  const start=terms.cycleStart??localDateTimeValue(current);
  const options=[['','Произвольно'],...S.tariffs.filter(t=>!t.archived).map(t=>[t.value,t.name])];
  return '<section class="section"><h3>Условия нового приёма</h3><div class="formgrid">'+
    field('Дата и время приёма','cycleStart',start,'datetime-local',true,'max="'+localDateTimeValue(current)+'"')+
    field('Окончание комиссии','cycleEnd',terms.cycleEnd??localDateTimeValue(end),'datetime-local',true)+
    selectField('Готовый тариф','cyclePreset',options,terms.cyclePreset??'')+
    field('Стоимость хранения, ₽ / сутки','cycleTariff',terms.cycleTariff??'','number',true,'min="0" step="0.01"')+'</div></section>';
}
function bindIntakeTariff(){
  const preset=$('[name=cyclePreset]'),input=$('[name=cycleTariff]');
  if(!preset||!input)return;
  const sync=()=>{input.readOnly=!!preset.value;if(preset.value)input.value=numberInputValue(preset.value);};
  preset.onchange=sync;sync();
}
function readIntakeTerms(data){
  return {cycleStart:data.cycleStart,cycleEnd:data.cycleEnd,cyclePreset:data.cyclePreset,cycleTariff:data.cyclePreset||data.cycleTariff};
}
function newCommissionPeriod(previous,terms,at=Date.now()){
  if(!terms)throw Error('Задайте условия нового приёма на комиссию.');
  let start=Date.parse(terms.cycleStart);
  const end=Date.parse(terms.cycleEnd),closed=Date.parse(previous.commissionPausedAt);
  if(!Number.isFinite(start)||start>at)throw Error('Укажите дату приёма не позднее текущего времени.');
  // The form displays minutes. Preserve the actual intake instant inside the current minute.
  if(Math.floor(start/60000)===Math.floor(at/60000))start=at;
  if(Number.isFinite(closed)&&start<closed)throw Error('Новый приём не может предшествовать закрытию предыдущей комиссии.');
  if(!Number.isFinite(end)||end<=start)throw Error('Окончание комиссии должно быть позже даты нового приёма.');
  const tariff=parseOrderMoney(terms.cycleTariff);
  if(tariff===null)throw Error('Укажите стоимость хранения для нового приёма с точностью до копеек.');
  return {start:new Date(start).toISOString(),end:new Date(end).toISOString(),tariff};
}
function reopenOrderBilling(o,at=Date.now()){
  if(o.status!=='closed')return;
  if(o.type==='pledge'&&o.closedAt){
    o.previousCommissionAccrued=sumMoney([o.previousCommissionAccrued,commissionAccrued(o,at)]);
    o.tariffChanges=[];
    o.commissionBillingPaused=true;
    o.commissionPausedAt=o.closedAt;
  }
  o.status='active';
  delete o.closedAt;
  resumeCommissionBilling(o,at);
}
function amount(o){return sumMoney(o.items.map(i=>itemTotalCost(i)))}
function orderAcceptanceSummary(o){
  const items=o.items||[],costs=items.map(itemUnitCost);
  return {quantity:sum(items.map(itemQuantity)),min:costs.length?Math.min(...costs):0,max:costs.length?Math.max(...costs):0};
}
function orderListAmountValue(o){return o.type==='buy'?orderAcceptanceSummary(o).min:amount(o)}
function orderListAmountMarkup(o){
  const i=o.items[0]||{};
  if(o.type==='buy'){
    const {quantity,min,max}=orderAcceptanceSummary(o);
    if(!quantity)return '<small>Нет товаров</small>';
    const price=min===max?money(min):money(min)+' – '+money(max);
    const hasBatch=o.items.some(itemIsBatch);
    return `<strong class="num">${price}</strong><small>стоимость приёма${hasBatch?' за 1 шт.':''}</small>${hasBatch?`<small>Принято: ${quantity} шт.</small>`:''}`;
  }
  return `<strong class="num">${money(amount(o))}</strong><small>${o.type==='pledge'?esc(o.tariff)+' ₽ / день':'на витрине '+money(itemUnitPrice(i))+(itemIsBatch(i)?' / шт.':'')}</small>`;
}
function badgeType(t){return `<span class="tag ${typeColor[t]}">${types[t]}</span>`}function deviceIcon(i){return i?.category?.includes('Ноутбуки')?'laptop':i?.category==='Часы'?'watch':i?.category==='Телефоны'?'phone':i?.category==='Фототехника'?'camera':'box'}
function saveColumnSession(){try{crmSessionStorage.setItem('skupka-column-session-v1',JSON.stringify({filters:ui.columnFilters,sort:ui.columnSort}))}catch{}}
function orderColumnIsActive(key){return Boolean(ui.columnFilters?.[key]||ui.columnSort?.key===key||(key==='no'&&ui.columnSort?.key==='status'))}
function orderColumnFilterValue(o,k){let i=o.items?.[0]||{};switch(k){case'no':return String(o.no);case'item':return String(i.name||'');case'client':return String(client(o.client).name||'');case'type':return String(o.type||'');case'amount':return String(orderListAmountValue(o));case'tags':return String(o.tags?.[0]||'');case'employee':return String(o.employee||'');case'date':return o.created?localDateKey(o.created):'';default:return''}}
function orderColumnSortValue(o,k){if(k==='status')return o.status==='active'?0:o.status==='closed'?1:2;const v=orderColumnFilterValue(o,k);if(k==='no'||k==='amount')return Number(v)||0;if(k==='date')return new Date(v+'T00:00:00').getTime()||0;return v.toLocaleLowerCase? v.toLocaleLowerCase('ru-RU'):String(v).toLowerCase()}
function orderColumnLabelValue(o,k){const v=orderColumnFilterValue(o,k);if(k==='no')return '#'+v;if(k==='type')return types[v]||v;if(k==='employee')return emp(v).name||v;if(k==='date')return v?new Date(v+'T12:00:00').toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'}):'Без даты';if(k==='amount')return money(v);return v||'Не указано'}
function orderColumnOptions(k){const rows=S.orders.filter(o=>(o.branch===ui.branch||o.items.some(i=>i.branch===ui.branch))&&(!ui.type||o.type===ui.type));const seen=new Set();return rows.map(o=>{const value=orderColumnFilterValue(o,k);if(seen.has(value))return null;seen.add(value);return [value,orderColumnLabelValue(o,k)]}).filter(Boolean).sort((a,b)=>a[1].localeCompare(b[1],'ru'))}
function orderColumnMenu(k,label){
  const sort=ui.columnSort?.key===k?ui.columnSort.dir:'';
  const statusSort=ui.columnSort?.key==='status'?ui.columnSort.dir:'';
  const statusActions=k==='no'?'<div class="column-menu-caption">Состояние</div><div class="column-status-actions"><button type="button" class="column-sort-btn '+(statusSort==='asc'?'active':'')+'" data-col-sort="status" data-dir="asc">В работе</button><button type="button" class="column-sort-btn '+(statusSort==='desc'?'active':'')+'" data-col-sort="status" data-dir="desc">Завершён</button></div>':'';
  return '<div class="column-filter-menu" data-column-menu="'+esc(k)+'" role="dialog" aria-label="Фильтр колонки '+esc(label)+'"><div class="column-menu-title">'+esc(label)+'</div><div class="column-menu-caption">Сортировка</div><div class="column-sort-actions"><button type="button" class="column-sort-btn '+(sort==='asc'?'active':'')+'" data-col-sort="'+esc(k)+'" data-dir="asc">↑ Возрастанию</button><button type="button" class="column-sort-btn '+(sort==='desc'?'active':'')+'" data-col-sort="'+esc(k)+'" data-dir="desc">↓ Убыванию</button></div>'+statusActions+(orderColumnIsActive(k)?'<button type="button" class="btn small column-reset" data-col-filter-reset="'+esc(k)+'">Сбросить</button>':'')+'</div>';
}
function orderItemsMatchFilter(o,filter){
  if(!filter.storage&&!filter.category)return true;
  return o.items.some(item=>
    (!filter.category||item.category===filter.category)&&
    (!filter.storage||(item.storage===filter.storage&&(item.branch||o.branch)===ui.branch))
  );
}
function matchesClientQuery(c,query){
  if(String(c.name||'').toLowerCase().includes(query))return true;
  if(!c.phone||c.noPhone||!/^\+?[\d\s().-]+$/.test(query))return false;
  const digits=phoneDigits(query);
  return Boolean(digits)&&(phoneDigits(c.phone).includes(digits)||phoneCanonical(c.phone).includes(phoneCanonical(query)));
}
function matchesOrderQuery(order,query){
  if(!query)return true;
  const exact=query.match(/^[#№]\s*(\d+)$/);
  if(exact)return Number(order.no)===Number(exact[1]);
  return String(order.no).includes(query)||matchesClientQuery(client(order.client),query)||
    order.items.some(item=>[item.name,item.serial].some(value=>String(value||'').toLowerCase().includes(query)));
}
function clientSuggestions(query){
  const q=query.trim().toLowerCase();
  if(!q||/^[№#]/.test(q))return '';
  const matches=S.clients.filter(c=>matchesClientQuery(c,q)&&clientAccessible(c.id)).slice(0,6);
  if(!matches.length)return '';
  return `<div class="client-suggestions"><span>Клиенты</span>${matches.map(c=>`<button type="button" class="btn small" data-client="${esc(c.id)}">${esc(c.name||'Без имени')}${c.phone&&!c.noPhone?`<small>${esc(c.phone)}</small>`:''}</button>`).join('')}</div>`;
}
function searchInput(value='',allowShortHint=false){
  const hint=allowShortHint?'<span class="orders-search-short-hint" aria-hidden="true">Поиск</span>':'';
  return `<div class="search unified-search">${ico('search')}<input type="search" id="orderSearch" autocomplete="off" value="${esc(value)}" placeholder="Заказ, товар, клиент или телефон" aria-label="Поиск по заказу, товару, имени или телефону клиента">${hint}</div>`;
}
function focusOrderSearch(){
  if(!can('orders')||$('#overlay .overlay'))return;
  if($('#orderSearch')){$('#orderSearch').focus();return}
  modal('Поиск заказов и клиентов',searchInput()+'<div id="quickResults" aria-live="polite"></div>','',()=>{
    const input=$('#orderSearch');
    input.oninput=()=>{
      const q=input.value.trim().toLowerCase(),results=$('#quickResults');
      if(!q){results.innerHTML='';return}
      const orders=S.orders.filter(o=>(o.branch===ui.branch||o.items.some(i=>i.branch===ui.branch))&&matchesOrderQuery(o,q)).slice(0,8);
      results.innerHTML=clientSuggestions(q)+orders.map(o=>`<button type="button" class="quick-order" data-found-order="${esc(o.id)}"><strong>#${esc(o.no)}</strong> ${esc(o.items.map(i=>i.name).join(', '))}<small>${esc(client(o.client).name)}</small></button>`).join('');
      if(!results.children.length)results.textContent='Ничего не найдено';
      bindClients();
      $$('[data-found-order]').forEach(button=>button.onclick=()=>openOrder(button.dataset.foundOrder,true));
    };
  });
}
function dataOrders(filter=ui.filter,query=ui.query){const at=Date.now(),search=String(query||'').trim().toLowerCase();let rows=S.orders.filter(o=>(o.branch===ui.branch||o.items.some(i=>i.branch===ui.branch))&&(!ui.type||o.type===ui.type)&&(!filter.tag||o.tags.includes(filter.tag))&&(!filter.employee||o.employee===filter.employee||o.items.some(i=>(i.employee||o.employee)===filter.employee))&&(!filter.type||o.type===filter.type)&&(!filter.source||client(o.client).source===filter.source)&&orderItemsMatchFilter(o,filter)&&(!filter.state||orderState(o,at)===filter.state)&&(!filter.from||localDateKey(o.created)>=filter.from)&&(!filter.to||localDateKey(o.created)<=filter.to)&&matchesOrderQuery(o,search));for(const [key,value] of Object.entries(ui.columnFilters||{}))if(value)rows=rows.filter(o=>orderColumnFilterValue(o,key)===String(value));const sort=ui.columnSort?.key;if(sort){const direction=ui.columnSort.dir==='asc'?1:-1;rows.sort((a,b)=>{const av=orderColumnSortValue(a,sort),bv=orderColumnSortValue(b,sort);return av<bv?-direction:av>bv?direction:0})}return rows}
function navigationCounter(page){
  if(page==='orders')return `<span class="counter">${S.orders.filter(o=>o.branch===ui.branch&&o.status==='active').length}</span>`;
  if(page!=='tasks'||typeof tasksVisibleBoards!=='function')return '';
  const active=tasksVisibleBoards().reduce((sum,board)=>sum+(board.tasks||[]).filter(task=>!task.archivedAt).length,0);
  return `<span class="counter" data-active-task-count aria-label="Активных задач ${active}">${active}</span>`;
}
function render(){
  if(typeof tasksBeforeRender==='function')tasksBeforeRender();
  if(!sessionAuthenticated)return renderLogin();
  const oldScroll=$('#ordersScroll');
  const position=oldScroll&&[oldScroll.dataset.orderView,oldScroll.scrollTop,oldScroll.scrollLeft];
  const ordersWorkspace=ui.page==='orders'||ui.page==='catalog';
  $$('body > [data-column-menu]').forEach(menu=>menu.remove());
  const nav=[['orders','Заказы'],['catalog','Каталог'],['tasks','Задачи'],['cash','Касса'],['analytics','Аналитика'],['journal','Журнал'],['templates','Шаблоны документов'],['instructions','Инструкции'],['settings','Настройки']];$('#app').innerHTML=`<aside class="sidebar" id="sidebar"><div class="brand"><span class="brandmark brand-mirka"><img src="emotions/emotion-pray.png" alt="Мирка-батюшка" width="48" height="52"></span><span class="brand-name">скупка</span><button type="button" class="sidebar-toggle" data-action="menu" aria-label="Свернуть меню" title="Свернуть меню">${ico('menu')}</button></div><nav class="nav">${nav.filter(([p])=>can(p==='catalog'?'orders':p)).map(([p,t])=>`<button class="navbutton ${ui.page===p?'active':''}" data-nav="${p}"${p==='catalog'?` aria-expanded="${ui.page==='catalog'&&!ui.catalogCollapsed}"`:''}>${softOutlineIcon(sidebarIcons[p],'nav-icon')}<span class="nav-label">${t}</span>${navigationCounter(p)}</button>${p==='catalog'&&ui.page==='catalog'?`<div class="subnav"${ui.catalogCollapsed?' hidden':''}>${Object.entries(types).map(([k,v])=>`<button data-type="${k}" class="${ui.type===k?'active':''}">${v}</button>`).join('')}</div>`:''}`).join('')}</nav><div class="sidefoot">${serviceLinks()}<div class="account glass-account"><div class="avatar blue">${esc(emp(ui.employee).name.slice(0,1))}</div><div class="grow account-copy"><strong>${esc(emp(ui.employee).name)}</strong><small>${esc(emp(ui.employee).role)}</small></div><button class="account-action" title="Сменить аккаунт" aria-label="Сменить аккаунт" data-action="switchUser">${ico('logout')}</button></div></div></aside><div class="main${ordersWorkspace?' orders-workspace':''}"><header class="topbar"><button class="iconbtn mobilemenu" data-action="menu" aria-label="Меню">${ico('menu')}</button>${workingStaffMarkup()}${employeeEarningsMarkup()}<span class="muted date-top" style="font-size:12px">${currentDayLabel()}</span>${!['orders','catalog'].includes(ui.page)&&can('orders')?`<button class="iconbtn quick-search" type="button" aria-label="Поиск заказов и клиентов" title="Поиск заказов и клиентов (Ctrl/⌘ K)">${ico('search')}</button>`:''}<div class="branchbox">${ico('branch')}<span class="branch-picker" data-selected="${esc(branch(ui.branch).name||'Филиал')}"><select id="branchSelect" aria-label="Филиал">${opt(S.branches.filter(b=>activeBranch(b)&&(isadmin()||employeeHasBranch(emp(ui.employee),b.id))).map(b=>[b.id,b.name]),ui.branch)}</select></span></div></header><main class="content" id="content">${page()}</main></div>`;
  applySidebarState();
  bindMain();
  const current=$('#ordersScroll');
  if(current&&position?.[0]===current.dataset.orderView){
    current.scrollTop=position[1];current.scrollLeft=position[2];
    placeOrderColumnMenus();
  }
  renderAiDock();
}
function canRefreshCrmView(force){
  if(!sessionAuthenticated||formDirty||orderWritePending||cardFileCommitPending||ui.orderFilterMenu||$('#overlay .overlay'))return false;
  const focused=document.activeElement;
  return force||!focused?.closest('input,textarea,select,[contenteditable=true]');
}
function refreshCrmView(snapshot){
  S=snapshot;
  if(!Array.isArray(S.schedules))S.schedules=[];
  if(!Array.isArray(S.scheduleExceptions))S.scheduleExceptions=[];
  if(!Array.isArray(S.savedOrderFilters))S.savedOrderFilters=[];
  const user=S.employees.find(row=>row.id===ui.employee);
  if(!user)return;
  if(!activeBranch(S.branches.find(row=>row.id===ui.branch))||!isadmin()&&!employeeHasBranch(user,ui.branch)){
    ui.branch=S.branches.find(row=>activeBranch(row)&&(isadmin()||employeeHasBranch(user,row.id)))?.id||'';
    ui.page='orders';ui.type='';ui.pageNum=1;ui.query='';ui.filter={};ui.orderFilterMenu=null;ui.activeFilterId='';
    ui.cashFilter={};ui.cashFilterDraft={};ui.cashBankAccounts={};ui.cashPageNum=1;
    ui.reportBranch='';ui.reportEmployee='';ui.columnMenu='';
  }
  const runtime=aiRuntimeEnsure();
  runtime.hidden=Boolean(S.aiSettings?.hidden);
  if(S.aiSettings?.enabled===false&&$('#aiDock')){$('#aiDock').remove();runtime.bound=false;runtime.chatOpen=false;}
  render();
}
function reconcileRejectedSave(snapshot){
  // Keep references used by open forms when their records were unaffected.
  for(const key of ['orders','clients']){
    if(!Array.isArray(snapshot[key]))continue;
    const current=new Map((S[key]||[]).map(row=>[row.id,row]));
    snapshot[key]=snapshot[key].map(row=>CRMWorkspaceChanges.equal(row,current.get(row.id))?current.get(row.id):row);
  }
  refreshCrmView(snapshot);
}
function page(){if(!can(pagePermission(ui.page))){ui.page='orders';ui.type='';}switch(ui.page){case'tasks':return tasksPage();case'cash':return cashPage();case'analytics':return analyticsPage();case'journal':return journalPage();case'templates':return templatesPage();case'instructions':return rulesPage();case'settings':return settingsPage();default:return ordersPage()}}
function head(title,sub,actions=''){return `<div class="pagehead"><div><h1>${title}</h1><p class="subtitle">${sub}</p></div><div class="flex gap6 wrap">${actions}</div></div>`}
function hasActiveOrderFilter(){
  return Boolean(ui.activeFilterId||ui.query.trim()||Object.values(ui.filter).some(Boolean)||Object.values(ui.columnFilters).some(Boolean));
}
const orderFilterStates=[['active','В работе'],['overdue','Просроченные'],['closed','Завершённые']];
function consignTermDays(o,item){return item?.consignTermDays??o.consignTermDays??''}
function consignDateAfter(received,days){
  if(!received||!Number.isInteger(days)||days<1||days>36500)return '';
  const end=new Date(localDateKey(received)+'T12:00:00');
  if(!Number.isFinite(+end))return '';
  end.setDate(end.getDate()+days);
  return localDateKey(end);
}
function consignItemDeadline(o,item){
  return o.type==='consign'?consignDateAfter(item.consignReceivedAt||o.created,Number(consignTermDays(o,item))):'';
}
function consignDeadline(o){
  if(o.type!=='consign'||o.status==='closed')return '';
  return activeItems(o).map(item=>consignItemDeadline(o,item)).filter(Boolean).sort()[0]||'';
}
function consignDeadlineNotices(o){
  if(o.type!=='consign'||o.status!=='active')return '';
  const today=localDateKey(new Date());
  return activeItems(o).map(item=>{
    const end=consignItemDeadline(o,item);
    if(!end)return '';
    const overdue=end<today;
    return `<div class="notice consign-deadline${overdue?' amber':''}"><strong>${esc(item.name)}</strong> · ${overdue?'Срок реализации истёк':'Реализация до'} ${templateDate(end)}</div>`;
  }).join('');
}
function orderState(o,at=Date.now()){
  if(o.status!=='active')return o.status;
  if(o.type==='pledge'&&Date.parse(o.end)<at&&activeItems(o).length)return 'overdue';
  if(o.type==='consign'){
    const end=consignDeadline(o);
    if(end&&end<localDateKey(at))return 'overdue';
  }
  return o.status;
}
function orderFilterOptions(records,used){
  const options=new Map();
  records.forEach(record=>{
    if(record.name&&(!record.archived||!options.has(record.name)))options.set(record.name,record.archived?record.name+' (архив)':record.name);
  });
  for(const name of used)if(name&&!options.has(name))options.set(name,name);
  return [...options];
}
const orderFilterFields=[
  ['type','Операция'],['tag','Статус заказа'],['employee','Сотрудник'],['state','Состояние'],
  ['category','Категория товара'],['storage','Место хранения'],['source','Источник клиента'],
  ['from','С даты','date'],['to','По дату','date'],['query','Поисковая фраза','search']
];
const orderFilterLimit=5;
function orderFilterSelectOptions(){
  const places=new Set(),clients=new Set();
  for(const o of S.orders){
    const items=o.items.filter(item=>(item.branch||o.branch)===ui.branch);
    if(o.branch===ui.branch||items.length)clients.add(o.client);
    items.forEach(item=>{if(item.storage)places.add(item.storage);});
  }
  return {
    type:Object.entries(types),
    tag:S.tags.filter(tag=>!tag.archived).map(tag=>[tag.name,tag.name]),
    employee:S.employees.map(employee=>[employee.id,employee.name]),
    state:orderFilterStates,
    category:S.categories.map(category=>[category.name,category.archived?'Архивная категория · '+category.name:category.name]),
    storage:orderFilterOptions(S.storage.filter(place=>place.branch===ui.branch),places),
    source:orderFilterOptions(S.sources,S.clients.filter(client=>clients.has(client.id)).map(client=>client.source))
  };
}
function orderFilterConditions(filter={},query=''){
  const values={...filter,query};
  const rows=orderFilterFields.filter(([key])=>values[key]).map(([key])=>({key,value:String(values[key])}));
  return rows.length?rows:[{key:'',value:''}];
}
function orderFilterValues(rows){
  return Object.fromEntries(rows.filter(row=>row.key&&row.value.trim()).map(row=>[row.key,row.value]));
}
function orderFilterShortcutKey(){return 'skupka-hide-order-filter-shortcuts-'+ui.employee;}
function orderFilterShortcutsHidden(){
  try{return crmSessionStorage.getItem(orderFilterShortcutKey())==='1';}catch{return false;}
}
function orderFilterRowsMarkup(rows,editing){
  const fields=editing?orderFilterFields:orderFilterFields.filter(([key])=>key!=='query');
  const values=orderFilterSelectOptions(),used=new Set(rows.map(row=>row.key).filter(Boolean));
  return `<div class="order-filter-rows">${rows.map(({key,value},index)=>{
    const field=fields.find(([fieldKey])=>fieldKey===key),number=index+1;
    const available=fields.filter(([fieldKey])=>fieldKey===key||!used.has(fieldKey));
    const valueLabel=esc(field?.[1]||'Значение');
    const attrs=`aria-label="${valueLabel}" data-filter-value="${index}"`;
    let valueInput=`<input ${attrs} placeholder="Значение" disabled>`;
    if(field?.[2]){
      const placeholder=field[2]==='search'?' placeholder="Заказ, товар, клиент или телефон"':'';
      valueInput=`<input type="${field[2]}" ${attrs} value="${esc(value)}"${placeholder}>`;
    }else if(field){
      const options=values[key]||[],previous=value&&!options.some(([option])=>String(option)===value)?[[value,value]]:[];
      valueInput=`<select ${attrs}>${opt([['','Выберите значение'],...options,...previous],value)}</select>`;
    }
    return `<div class="order-filter-row">
      <select aria-label="Условие ${number}" data-filter-kind="${index}">${opt([['','Выберите условие'],...available],key)}</select>
      ${valueInput}
      <button type="button" class="order-filter-remove" data-filter-remove="${index}" aria-label="Убрать условие ${number}" title="Убрать условие"${!key&&rows.length===1?' disabled':''}>−</button>
    </div>`;
  }).join('')}</div><div class="order-filter-row-actions">
    <button type="button" class="link" data-filter-command="add-condition"${used.size===fields.length?' disabled':''}>${ico('plus')} Добавить условие</button>
    ${editing?'':'<button type="button" class="link" data-filter-command="clear-quick">Очистить</button>'}
  </div>`;
}
function savedOrderFiltersMarkup(){
  if(!S.savedOrderFilters.length)return '<p class="order-filter-empty">Сохранённых фильтров пока нет.</p>';
  return `<ul class="order-filter-saved-list">${S.savedOrderFilters.map(filter=>{
    const active=filter.id===ui.activeFilterId;
    return `<li>
      <button type="button" class="order-filter-saved-choice" aria-pressed="${active}" data-filter-apply="${esc(filter.id)}">
        <span>${esc(filter.name)}</span><span class="count">${dataOrders(filter.filter,filter.query).length}</span>
      </button>
      <button type="button" class="link" data-filter-edit="${esc(filter.id)}" aria-label="Изменить фильтр ${esc(filter.name)}">Изменить</button>
    </li>`;
  }).join('')}</ul>`;
}
function orderFilterPanelMarkup(menu){
  const saved=menu.view==='saved',limit=S.savedOrderFilters.length>=orderFilterLimit;
  const error=`<div id="filterError" class="formerror" role="alert">${esc(menu.error||'')}</div>`;
  if(menu.view==='editor'){
    const {id,name,rows,showOnPanel}=menu.editor;
    return `<h2 class="order-filter-title">${id?'Изменить фильтр':'Новый фильтр'}</h2>
      <form id="orderFilterEditor" class="order-filter-body">
        <div class="order-filter-editor-head">${field('Название фильтра','savedFilterName',name,'text',false,'maxlength="40" placeholder="Например: В работе" aria-describedby="filterError"')}
          <label class="checkbox order-filter-visibility"><input type="checkbox" name="showOnPanel"${showOnPanel?' checked':''}>Показывать над таблицей</label>
        </div>
        ${orderFilterRowsMarkup(rows,true)}${error}
      </form>
      <div class="order-filter-footer">
        ${id?'<button type="button" class="link order-filter-delete" data-filter-command="delete-saved">Удалить фильтр</button>':''}
        <div class="order-filter-footer-buttons">
          <button type="button" class="btn" data-filter-command="cancel-editor">Отмена</button>
          <button type="submit" class="btn primary" form="orderFilterEditor">Сохранить</button>
        </div>
      </div>`;
  }
  return `<div class="order-filter-modes" role="group" aria-label="Режим фильтров">
      <button type="button" aria-pressed="${!saved}" data-filter-command="quick">Быстрый фильтр</button>
      <button type="button" aria-pressed="${saved}" data-filter-command="saved">Сохранённые</button>
    </div>
    <div class="order-filter-body">${saved?savedOrderFiltersMarkup():orderFilterRowsMarkup(menu.quick,false)}${error}</div>
    <div class="order-filter-footer">
      ${saved?`<label class="checkbox order-filter-visibility"><input type="checkbox" data-filter-hide-shortcuts${orderFilterShortcutsHidden()?' checked':''}>Скрыть вкладки над таблицей</label>`:''}
      <div class="order-filter-footer-buttons">
        <button type="button" class="btn" data-filter-command="close">Закрыть</button>
        <button type="button" class="btn primary" data-filter-command="${saved?'add-saved':'save-quick'}"${limit?' disabled':''}>${saved?'Добавить фильтр':'Сохранить фильтр'}</button>
      </div>
    </div>
    ${limit?`<p class="order-filter-limit">Сохранено ${orderFilterLimit} из ${orderFilterLimit}. Удалите один фильтр, чтобы добавить новый.</p>`:''}`;
}
function orderFilterTabs(){
  const pinned=orderFilterShortcutsHidden()?[]:S.savedOrderFilters.filter(filter=>filter.showOnPanel!==false);
  const tabs=pinned.map(filter=>{
    const selected=ui.activeFilterId===filter.id;
    return `<div class="saved-filter-tab ${selected?'active':''}">
      <button type="button" data-order-filter="${esc(filter.id)}" aria-pressed="${selected}" title="${esc(filter.name)}">${esc(filter.name)} <span class="count">${dataOrders(filter.filter,filter.query).length}</span></button>
    </div>`;
  }).join('');
  const reset=hasActiveOrderFilter()?'<button type="button" class="link order-filter-reset" data-action="clearFilters" aria-label="Сбросить фильтры и поиск">Сбросить</button>':'';
  if(!tabs&&!reset)return '';
  return `<div class="order-filter-choices">
    ${tabs?`<div class="tabs order-filter-tabs" aria-label="Сохранённые фильтры">${tabs}</div>`:''}
    ${reset}
  </div>`;
}
function resetOrderFilters(){
  ui.columnFilters={};ui.columnFilterDraft={};ui.columnMenu='';
  saveColumnSession();
  selectOrderFilter('');
}
function toggleOrderFilters(){
  if(ui.orderFilterMenu)return closeOrderFilterPanel(true);
  if(ui.columnMenu){ui.columnMenu='';ui.columnFilterDraft={};clearColumnMenuDom();}
  const view=ui.activeFilterId?'saved':'quick';
  ui.orderFilterMenu={view,quick:orderFilterConditions(ui.filter),editor:null,error:''};
  renderOrderFilterPanel(`[data-filter-command="${view}"]`);
}
function orderFilterNameError(name,editingId=''){
  if(!name)return 'Введите название фильтра.';
  if(name.length>40)return 'Название фильтра должно быть не длиннее 40 символов.';
  const comparable=name.toLocaleLowerCase();
  if(S.savedOrderFilters.some(filter=>filter.id!==editingId&&String(filter.name??'').toLocaleLowerCase()===comparable)){
    return 'Фильтр с таким названием уже существует.';
  }
  return '';
}
function updateSavedOrderFilters(filters,action){
  const previousFilters=S.savedOrderFilters,previousJournal=S.journal.slice();
  S.savedOrderFilters=filters;
  if(log(action)!==false)return true;
  S.savedOrderFilters=previousFilters;
  S.journal=previousJournal;
  return false;
}
function orderFilterDateError({from,to}){
  return from&&to&&from>to?'Дата начала должна быть не позже даты окончания.':'';
}
function setOrderFilterError(message=''){
  if(ui.orderFilterMenu)ui.orderFilterMenu.error=message;
  const error=$('#filterError');
  if(error&&error.textContent!==message){error.textContent=message;positionOrderFilterPanel();}
}
function applyQuickOrderFilter(){
  const filter=orderFilterValues(ui.orderFilterMenu.quick),error=orderFilterDateError(filter);
  setOrderFilterError(error);
  if(error)return;
  if(!orderFilterFields.some(([key])=>(ui.filter[key]||'')!==(filter[key]||'')))return;
  ui.filter=filter;ui.activeFilterId='';ui.pageNum=1;
  refreshOrderResults();
}
function editSavedOrderFilter(id='',fromQuick=false){
  const menu=ui.orderFilterMenu,record=S.savedOrderFilters.find(filter=>filter.id===id);
  if(id&&!record)return;
  menu.editor={
    id,name:record?.name||'',showOnPanel:record?.showOnPanel!==false,from:fromQuick?'quick':'saved',
    rows:fromQuick?orderFilterConditions(orderFilterValues(menu.quick),ui.query):orderFilterConditions(record?.filter,record?.query)
  };
  menu.view='editor';menu.error='';
  renderOrderFilterPanel('[name=savedFilterName]',false);
}
function saveOrderFilterEditor(form){
  const menu=ui.orderFilterMenu,draft=menu.editor,name=form.elements.savedFilterName.value.trim();
  const existing=S.savedOrderFilters.find(filter=>filter.id===draft.id);
  if(draft.id&&!existing)return setOrderFilterError('Этот фильтр уже удалён.');
  if(!existing&&S.savedOrderFilters.length>=orderFilterLimit)return setOrderFilterError('Достигнут лимит сохранённых фильтров.');
  const nameError=orderFilterNameError(name,draft.id);
  if(nameError){form.elements.savedFilterName.focus();return setOrderFilterError(nameError);}
  const {query='',...filter}=orderFilterValues([...form.querySelectorAll('[data-filter-kind]')].map((input,index)=>({
    key:input.value,value:form.querySelector(`[data-filter-value="${index}"]`).value
  })));
  const dateError=orderFilterDateError(filter);
  if(dateError)return setOrderFilterError(dateError);
  const saved={...existing,id:existing?.id||uid(),name,filter,query:query.trim(),showOnPanel:form.elements.showOnPanel.checked};
  const filters=existing?S.savedOrderFilters.map(record=>record.id===saved.id?saved:record):[...S.savedOrderFilters,saved];
  if(!updateSavedOrderFilters(filters,`${existing?'Изменён':'Сохранён'} фильтр заказов «${name}»`))return;
  if(!existing||ui.activeFilterId===saved.id){
    selectOrderFilter(saved.id);
    focusSavedOrderFilter(saved.id);
  }else{
    menu.view='saved';menu.editor=null;menu.error='';
    refreshOrderResults();renderOrderFilterPanel('[data-filter-command=saved]',false);
  }
  toast(existing?'Изменения фильтра сохранены':'Фильтр сохранён');
}
function selectOrderFilter(id){
  const f=S.savedOrderFilters.find(f=>f.id===id);
  ui.filter=f?{...f.filter}:{};ui.query=f?.query||'';ui.activeFilterId=f?.id||'';
  ui.orderFilterMenu=null;ui.pageNum=1;render();
}
function focusSavedOrderFilter(id){
  const shortcut=$$('[data-order-filter]').find(button=>button.dataset.orderFilter===id);
  (shortcut||$('[data-action=filters]'))?.focus();
}
function toggleSavedOrderFilter(id){
  const scrollLeft=$('.order-filter-tabs')?.scrollLeft||0;
  if(ui.activeFilterId===id)resetOrderFilters();
  else selectOrderFilter(id);
  const tabs=$('.order-filter-tabs');
  if(tabs)tabs.scrollLeft=scrollLeft;
  focusSavedOrderFilter(id);
}
function deleteOrderFilter(id){
  const f=S.savedOrderFilters.find(f=>f.id===id);if(!f)return;
  confirmAction('Удалить фильтр',`Удалить фильтр «${f.name}»?`,'Удалить',()=>{
    if(!updateSavedOrderFilters(S.savedOrderFilters.filter(filter=>filter.id!==id),'Удалён фильтр заказов «'+f.name+'»'))return;
    if(ui.activeFilterId===id)resetOrderFilters();
    else{
      const menu=ui.orderFilterMenu;
      if(menu){menu.view='saved';menu.editor=null;menu.error='';}
      refreshOrderResults();renderOrderFilterPanel('[data-filter-command=saved]',false);
    }
    toast('Фильтр удалён');
  });
}
function positionOrderFilterPanel(){
  const panel=$('#orderFilterPanel'),trigger=$('[data-action=filters]');
  if(!panel||panel.hidden||!trigger)return;
  const rect=trigger.getBoundingClientRect(),margin=12,gap=8;
  const below=innerHeight-rect.bottom-gap-margin,above=rect.top-gap-margin;
  const opensBelow=below>=280||below>=above;
  panel.style.maxHeight=Math.max(0,opensBelow?below:above)+'px';
  const width=panel.getBoundingClientRect().width;
  panel.style.left=Math.max(margin,Math.min(rect.right-width,innerWidth-width-margin))+'px';
  panel.style.top=(opensBelow?rect.bottom+gap:rect.top-gap-panel.offsetHeight)+'px';
}
function renderOrderFilterPanel(focus='',keepScroll=true){
  const panel=$('#orderFilterPanel'),menu=ui.orderFilterMenu;
  if(!panel)return;
  $('[data-action=filters]').setAttribute('aria-expanded',String(Boolean(menu)));
  panel.hidden=!menu;
  if(!menu){panel.replaceChildren();return;}
  const form=panel.querySelector('#orderFilterEditor');
  if(form&&menu.editor){
    menu.editor.name=form.elements.savedFilterName.value;
    menu.editor.showOnPanel=form.elements.showOnPanel.checked;
  }
  const scrollTop=keepScroll?panel.querySelector('.order-filter-body')?.scrollTop||0:0;
  panel.innerHTML=orderFilterPanelMarkup(menu);
  positionOrderFilterPanel();
  panel.querySelector('.order-filter-body').scrollTop=scrollTop;
  if(focus)panel.querySelector(focus)?.focus();
}
function closeOrderFilterPanel(returnFocus=false){
  ui.orderFilterMenu=null;
  renderOrderFilterPanel();
  if(returnFocus)$('[data-action=filters]')?.focus();
}
function orderFilterPanelRows(menu){return menu.editor?.rows||menu.quick;}
function changeOrderFilterPanelInput(input){
  const menu=ui.orderFilterMenu;
  if(!menu)return;
  const rows=orderFilterPanelRows(menu);
  if(input.matches('[data-filter-hide-shortcuts]')){
    try{crmSessionStorage.setItem(orderFilterShortcutKey(),input.checked?'1':'0');}
    catch{input.checked=orderFilterShortcutsHidden();toast('Не удалось сохранить отображение вкладок.');return;}
    refreshOrderResults();
    return;
  }
  if(input.name==='savedFilterName'||input.name==='showOnPanel'){
    if(input.name==='savedFilterName')menu.editor.name=input.value;
    else menu.editor.showOnPanel=input.checked;
    setOrderFilterError();
    return;
  }
  if(input.matches('[data-filter-kind]')){
    const index=Number(input.dataset.filterKind);
    rows[index]={key:input.value,value:''};
    if(menu.view==='quick')applyQuickOrderFilter();else setOrderFilterError();
    renderOrderFilterPanel(`[data-filter-kind="${index}"]`);
    return;
  }
  if(input.matches('[data-filter-value]')){
    rows[Number(input.dataset.filterValue)].value=input.value;
    if(menu.view==='quick')applyQuickOrderFilter();else setOrderFilterError();
  }
}
function orderFilterPanelCommand(command){
  const menu=ui.orderFilterMenu;
  switch(command){
    case 'quick':
    case 'saved':
      menu.view=command;menu.editor=null;menu.error='';
      if(command==='quick')menu.error=orderFilterDateError(orderFilterValues(menu.quick));
      return renderOrderFilterPanel(`[data-filter-command="${command}"]`,false);
    case 'add-condition':{
      const rows=orderFilterPanelRows(menu);
      let index=rows.findIndex(row=>!row.key);
      if(index<0){index=rows.length;rows.push({key:'',value:''});}
      return renderOrderFilterPanel(`[data-filter-kind="${index}"]`);
    }
    case 'clear-quick':
      menu.quick=orderFilterConditions();applyQuickOrderFilter();
      return renderOrderFilterPanel('[data-filter-kind="0"]',false);
    case 'save-quick':return editSavedOrderFilter('',true);
    case 'add-saved':return editSavedOrderFilter();
    case 'cancel-editor':return orderFilterPanelCommand(menu.editor.from);
    case 'delete-saved':return deleteOrderFilter(menu.editor.id);
    case 'close':return closeOrderFilterPanel(true);
  }
}
function bindOrderFilterPanel(){
  const panel=$('#orderFilterPanel');
  if(!panel)return;
  panel.onclick=event=>{
    const button=event.target.closest('button');
    if(!button||!ui.orderFilterMenu)return;
    if(button.hasAttribute('data-filter-apply'))return toggleSavedOrderFilter(button.dataset.filterApply);
    if(button.hasAttribute('data-filter-edit'))return editSavedOrderFilter(button.dataset.filterEdit);
    if(button.hasAttribute('data-filter-remove')){
      const menu=ui.orderFilterMenu,rows=orderFilterPanelRows(menu),index=Number(button.dataset.filterRemove);
      rows.splice(index,1);
      if(!rows.length)rows.push({key:'',value:''});
      if(menu.view==='quick')applyQuickOrderFilter();else setOrderFilterError();
      return renderOrderFilterPanel(`[data-filter-kind="${Math.min(index,rows.length-1)}"]`);
    }
    orderFilterPanelCommand(button.dataset.filterCommand);
  };
  panel.onchange=event=>changeOrderFilterPanelInput(event.target);
  panel.oninput=event=>{
    const input=event.target;
    if(input.matches('[name=savedFilterName],input[type=search][data-filter-value]'))changeOrderFilterPanelInput(input);
  };
  panel.onsubmit=event=>{event.preventDefault();saveOrderFilterEditor(event.target);};
  $('.orders-controls')?.addEventListener('scroll',positionOrderFilterPanel,{passive:true});
  renderOrderFilterPanel();
}

function orderTableSettings(){
  closeOrderFilterPanel();
  if(ui.columnMenu){ui.columnMenu='';ui.columnFilterDraft={};clearColumnMenuDom();}
  const rows=ui.columnOrder.map(key=>{
    const label=orderListColumns.get(key);
    return `<li class="order-column-choice" data-column-choice="${key}">
      <span class="order-column-grip" data-column-grip draggable="true" aria-hidden="true" title="Перетащить колонку">⠿</span>
      <label class="checkbox"><input type="checkbox" name="visible" value="${key}"${ui.hidden.includes(key)?'':' checked'}> ${label}</label>
      <div class="order-column-moves">
        <button type="button" class="iconbtn" data-column-move="-1" title="Переместить выше" aria-label="Переместить выше: ${label}">${ico('down')}</button>
        <button type="button" class="iconbtn" data-column-move="1" title="Переместить ниже" aria-label="Переместить ниже: ${label}">${ico('down')}</button>
      </div>
    </li>`;
  }).join('');
  modal('Настройка таблицы',`<form id="orderColumnsForm">
    <ul class="order-column-choices" aria-label="Порядок и видимость колонок">${rows}</ul>
    <div id="orderColumnsError" class="formerror" role="alert"></div>
  </form>`,`<button type="button" class="btn" id="cancelOrderColumns">Отмена</button>
    <button type="submit" class="btn primary" form="orderColumnsForm">Сохранить</button>`,bindOrderColumnSettings,'order-column-settings-modal','order-column-settings');
}
function bindOrderColumnSettings(){
  const form=$('#orderColumnsForm'),list=form.querySelector('.order-column-choices'),error=$('#orderColumnsError');
  const updateMoveButtons=()=>{
    for(const row of list.children){
      row.querySelector('[data-column-move="-1"]').disabled=!row.previousElementSibling;
      row.querySelector('[data-column-move="1"]').disabled=!row.nextElementSibling;
    }
  };
  list.onclick=event=>{
    const button=event.target.closest('[data-column-move]');
    if(!button)return;
    const row=button.closest('[data-column-choice]'),up=button.dataset.columnMove==='-1';
    const neighbor=up?row.previousElementSibling:row.nextElementSibling;
    if(!neighbor)return;
    list.insertBefore(up?row:neighbor,up?neighbor:row);
    updateMoveButtons();
    (button.disabled?row.querySelector(`[data-column-move="${up?'1':'-1'}"]`):button).focus();
  };

  let dragged=null;
  const clearDropGuide=()=>list.querySelector('.drop-before,.drop-after')?.classList.remove('drop-before','drop-after');
  const finishDrag=()=>{dragged?.classList.remove('is-dragging');dragged=null;clearDropGuide();};
  list.ondragstart=event=>{
    const grip=event.target.closest('[data-column-grip]');
    if(!grip)return;
    dragged=grip.closest('[data-column-choice]');
    dragged.classList.add('is-dragging');
    if(event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',dragged.dataset.columnChoice);}
  };
  const dropAfter=(row,y)=>{const bounds=row.getBoundingClientRect();return y>=bounds.top+bounds.height/2;};
  list.ondragover=event=>{
    if(!dragged)return;
    clearDropGuide();
    const row=event.target.closest('[data-column-choice]');
    if(!row||row===dragged)return;
    event.preventDefault();
    if(event.dataTransfer)event.dataTransfer.dropEffect='move';
    row.classList.add(dropAfter(row,event.clientY)?'drop-after':'drop-before');
  };
  list.ondrop=event=>{
    if(!dragged)return;
    event.preventDefault();
    const row=event.target.closest('[data-column-choice]');
    if(row&&row!==dragged)list.insertBefore(dragged,dropAfter(row,event.clientY)?row.nextElementSibling:row);
    updateMoveButtons();
    finishDrag();
  };
  list.ondragend=finishDrag;
  form.onchange=()=>{error.textContent='';};
  form.onsubmit=event=>{
    event.preventDefault();
    const choices=[...list.querySelectorAll('input[name=visible]')];
    if(!choices.some(choice=>choice.checked)){
      error.textContent='Оставьте видимой хотя бы одну колонку.';
      choices[0].focus();
      return;
    }
    ui.columnOrder=choices.map(choice=>choice.value);
    ui.hidden=choices.filter(choice=>!choice.checked).map(choice=>choice.value);
    saveOrderTableLayout();
    closeModal();render();$('[data-order-columns]')?.focus({preventScroll:true});
  };
  $('#cancelOrderColumns').onclick=closeModal;
  updateMoveButtons();
  list.querySelector('input').focus({preventScroll:true});
}

function bindColumnResizers(){
  window.__skupkaColumnResizeObserver?.disconnect();
  const table=$('.resizable-table'),scroller=$('.resizable-table-scroll');
  if(!table||!scroller)return;
  const columns=[...table.querySelectorAll('col[data-col]:not([data-col="actions"])')];
  const applyWidths=widths=>{
    columns.forEach((col,index)=>{col.style.width=widths[index]+'px';});
    table.style.width=(sum(widths)+48)+'px';
  };
  const fit=()=>{
    const available=Math.max(scroller.clientWidth,columns.length*110+48)-48;
    const fallback=available/Math.max(1,columns.length);
    applyWidths(columns.map(col=>{
      const saved=Number(ui.columnWidths?.[col.dataset.col]);
      return Number.isFinite(saved)&&saved>0?Math.max(90,saved):fallback;
    }));
  };
  fit();
  if(typeof ResizeObserver!=='undefined'){
    window.__skupkaColumnResizeObserver=new ResizeObserver(()=>{
      if(!columns.some(col=>Number(ui.columnWidths?.[col.dataset.col])>0))fit();
    });
    window.__skupkaColumnResizeObserver.observe(scroller);
  }
  $$('[data-col-resizer]').forEach(handle=>{
    handle.onpointerdown=e=>{
      if(e.button!==0)return;
      e.preventDefault();e.stopPropagation();
      const index=columns.findIndex(col=>col.dataset.col===handle.dataset.colResizer),startX=e.clientX;
      const widths=columns.map(col=>table.querySelector(`th[data-col-key="${col.dataset.col}"]`).getBoundingClientRect().width);
      const move=ev=>{
        const next=[...widths];next[index]=Math.max(90,Math.round(widths[index]+ev.clientX-startX));
        ui.columnWidths={...ui.columnWidths,...Object.fromEntries(columns.map((col,i)=>[col.dataset.col,next[i]]))};
        applyWidths(next);
      };
      const up=()=>{
        document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
        saveOrderTableLayout();
      };
      document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);
      document.addEventListener('pointercancel',up);
    };
  });
}
function clearColumnMenuDom(){$$('[data-column-menu]').forEach(menu=>menu.remove())}
function bindColumnMenus(){
  $$('[data-col-menu]').forEach(button=>button.onclick=e=>{
    e.preventDefault();e.stopPropagation();
    const key=button.dataset.colMenu;
    ui.columnMenu=ui.columnMenu===key?'':key;
    ui.columnFilterDraft={...(ui.columnFilters||{})};
    clearColumnMenuDom();
    render();
  });
  $$('[data-col-filter-select]').forEach(select=>select.onchange=()=>{
    ui.columnFilterDraft={...(ui.columnFilterDraft||{}),[select.dataset.colFilterSelect]:select.value};
  });
  $$('[data-col-filter-apply]').forEach(button=>button.onclick=e=>{
    e.preventDefault();e.stopPropagation();
    const key=button.dataset.colFilterApply;
    const value=ui.columnFilterDraft?.[key]||'';
    ui.columnFilters={...(ui.columnFilters||{})};
    if(value)ui.columnFilters[key]=value;else delete ui.columnFilters[key];
    ui.columnMenu='';ui.columnFilterDraft={};ui.pageNum=1;saveColumnSession();clearColumnMenuDom();render();
  });
  $$('[data-col-filter-reset]').forEach(button=>button.onclick=e=>{
    e.preventDefault();e.stopPropagation();
    const key=button.dataset.colFilterReset;
    ui.columnFilters={...(ui.columnFilters||{})};delete ui.columnFilters[key];
    if(ui.columnSort?.key===key||(key==='no'&&ui.columnSort?.key==='status'))ui.columnSort={};
    ui.columnMenu='';ui.columnFilterDraft={};ui.pageNum=1;saveColumnSession();clearColumnMenuDom();render();
  });
  $$('[data-col-sort]').forEach(button=>button.onclick=e=>{
    e.preventDefault();e.stopPropagation();
    ui.columnSort={key:button.dataset.colSort,dir:button.dataset.dir};
    ui.columnMenu='';ui.columnFilterDraft={};ui.pageNum=1;saveColumnSession();clearColumnMenuDom();render();
  });
  placeOrderColumnMenus();
  $('#ordersScroll')?.addEventListener('scroll',placeOrderColumnMenus,{passive:true});
  if(!window.__skupkaColumnMenuOutside){
    document.addEventListener('click',e=>{
      if(ui.columnMenu&&!e.target.closest('.column-filter-wrap')&&!e.target.closest('[data-column-menu]')){ui.columnMenu='';ui.columnFilterDraft={};clearColumnMenuDom();render()}
    });
    window.__skupkaColumnMenuOutside=true;
  }
}
function placeOrderColumnMenus(){
  if(!ui.columnMenu)return;
  $$('[data-column-menu]').forEach(menu=>{
    const key=menu.dataset.columnMenu,trigger=$(`[data-col-menu="${key}"]`);
    if(!trigger)return;
    document.body.appendChild(menu);
    const rect=trigger.getBoundingClientRect(),gap=8;
    const width=menu.getBoundingClientRect().width||248,height=menu.getBoundingClientRect().height||260;
    const left=Math.max(12,Math.min(window.innerWidth-width-12,rect.right-width));
    const top=rect.bottom+gap+height<=window.innerHeight?rect.bottom+gap:Math.max(12,rect.top-gap-height);
    menu.style.left=left+'px';menu.style.top=top+'px';
  });
}
function remainingPrincipal(item,quantity=itemAvailableQuantity(item),o=null){
  if(item.pledgeBatchTotal!=null){
    const available=itemAvailableQuantity(item);
    const principal=roundMoney(item.pledgeStockPrincipal??itemTotalCost(item,available));
    return available?roundMoney(principal*Math.min(available,Math.max(0,quantity))/available):0;
  }
  const total=itemQuantity(item);
  const returned=Math.min(total,Math.max(0,Math.floor(numericValue(item.returnedQuantity))));
  const purchaseReturned=Math.min(returned,Math.max(0,Math.floor(numericValue(item.purchaseReturnedQuantity))));
  const selected=Math.max(0,Math.min(itemAvailableQuantity(item),Math.floor(numericValue(quantity))));
  const basis=o&&itemFundingBasis(o,item);
  const principalPerUnit=basis?basis.total/basis.quantity:itemUnitCost(item);
  const repaymentOnOtherUnits=Math.max(0,roundMoney(numericValue(item.repaid)-principalPerUnit*(returned-purchaseReturned)));
  return Math.max(0,roundMoney((principalPerUnit-repaymentOnOtherUnits/Math.max(1,total-returned))*selected));
}
function operationItemCards(kind,items,orderType,refundValue,groupedRefundIds=new Set(),o=null,multipleSalePrices=new Set(),receiptQuantities=null){
  const pledge=orderType==='pledge';
  const customerReturn=kind==='refund'&&items.some(item=>itemSoldQuantity(item)>0);
  const value=i=>kind==='sell'?(pledge?remainingPrincipal(i,1,o):itemUnitPrice(i)):kind==='refund'?(refundValue?refundValue(i):i.state==='sold'?itemUnitPrice(i):itemUnitCost(i)):pledge?remainingPrincipal(i,1,o):itemUnitCost(i)-(i.repaid||0);
  return '<div class="sale-item-grid operation-item-grid" aria-label="Товары операции">'+(items.map(i=>{
    const batch=itemIsBatch(i),bundle=kind==='refund'&&(groupedRefundIds.has(i.id)||orderType!=='consign'&&i.state==='sold'&&!i.sale);
    const maxQty=receiptQuantities?.get(i.id)??(kind==='refund'&&itemSoldQuantity(i)>0?itemSoldQuantity(i):itemAvailableQuantity(i)),defaultQty=Math.max(1,Math.min(maxQty,itemSoldQuantity(i)>0&&kind==='refund'?itemSoldQuantity(i):1));
    const hint=(kind==='sell'?(pledge?'Сумма выплаты':'Рекомендованная цена'):kind==='refund'?'Сумма возврата':'Стоимость')+(batch?' за 1 шт.':'');
    return `<label class="sale-item-card"><input type="checkbox" name="op_item" value="${i.id}"${!customerReturn||itemSoldQuantity(i)>0?' checked':''}><span class="sale-item-name">${esc(i.name)}</span><span class="sale-item-price">${bundle?'Продано общей суммой':multipleSalePrices.has(i.id)?'По исходным чекам':money(value(i))}</span><small>${bundle?'Сумма указана в операции':multipleSalePrices.has(i.id)?'Сначала по последней продаже':hint}</small>${batch?`<small class="sale-item-quantity-summary">${esc(itemQuantityLabel(i))}</small>`:''}${!batch||maxQty<1?'':`<div class="sale-item-quantity">Количество, шт.<input type="number" name="op_qty" placeholder="0" data-item-qty="${i.id}" value="${defaultQty}" min="1" max="${Math.max(1,maxQty)}" step="1" aria-label="Количество товара ${esc(i.name)}"></div>`}${kind==='sell'?`<small>Ответственный: ${esc(S.employees.find(e=>e.id===itemResponsibleEmployee(o,i))?.name||'Не назначен')}</small>`:''}${kind==='sell'&&orderType==='consign'?`<small class="sale-item-commission">Комиссия магазина<strong>${esc(consignTerms(i.commission,i.commissionType==='percent'))}${i.commissionType==='percent'||!batch?'':' за единицу'}</strong></small>`:''}</label>`;
  }).join('')||'<div class="notice">Нет доступных товаров для этой операции.</div>')+'</div>';
}

const orderListStates={
  draft:['Черновик','Черновик'],
  active:['В работе','В работе'],
  overdue:['Просроченные','Просрочен'],
  closed:['Завершённые','Завершён']
};
function orderListState(record,at){
  const state=orderState(record,at);
  return Object.hasOwn(orderListStates,state)?state:'active';
}
function orderListCounts(rows,at=Date.now()){
  const counts={draft:0,active:0,overdue:0,closed:0};
  for(const row of rows)counts[orderListState(row,at)]++;
  return counts;
}
function orderListSummary(){
  const orders=S.orders.filter(record=>record.branch===ui.branch);
  const counts=orderListCounts(orders);
  const metrics=[
    ['orders','Активные заказы',counts.active+counts.overdue],
    ['overdue','Просроченные заказы',counts.overdue],
    ['balance','Средний чек',money(analyticsSalesStats(rangeTx()).avg)]
  ];
  return `<div class="summary-strip orders-summary">${metrics.map(([icon,label,value])=>`<div class="summary-item"><span class="summary-icon summary-icon-${icon}" aria-hidden="true"></span><div${icon==='balance'?' title="По подтверждённым продажам с учётом фильтров в «Аналитике»"':''}><small>${label}</small><strong${icon==='balance'?' class="num"':''}>${value}</strong></div></div>`).join('')}</div>`;
}
function ordersPage(){
  const title=ui.page==='catalog'?types[ui.type]||'Каталог':'Заказы';
  const actions=`<button class="btn" data-action="documents">${ico('doc')} Документы</button>
    <button class="btn" data-action="export">${ico('download')} Экспорт</button>
    <div class="menuanchor"><button class="btn primary" data-action="createMenu">${ico('plus')} Создать заказ ${ico('down')}</button>
      <div id="createMenu" class="dropdown hidden">${Object.entries(types).map(([k,v])=>`<button data-create="${k}">${softOutlineIcon(orderTypeIcons[k],'order-create-icon')}${v}</button>`).join('')}</div>
    </div>`;
  return `<div class="orders-controls">${head(title,'Все сделки филиала в одном месте',actions)}
    <div class="orders-toolbar-layout">
      <div class="toolbar orders-toolbar">
        ${searchInput(ui.query,true)}
        ${orderListSummary()}
        <div class="orders-toolbar-actions">
          <button type="button" class="btn" data-action="filters" aria-controls="orderFilterPanel" aria-expanded="${Boolean(ui.orderFilterMenu)}">${ico('filter')} Фильтры <i class="dot" data-order-filter-indicator aria-hidden="true"${hasActiveOrderFilter()?'':' hidden'}></i></button>
          ${isadmin()?'<button class="btn" data-action="deletedOrders">Удалённые</button>':''}
        </div>
      </div>
    </div>
    <section id="orderFilterPanel" class="order-filter-panel" aria-label="Фильтры заказов" hidden></section>
    </div>
    <div id="orderResults">${orderResults()}</div>`;
}
function orderTableRow(record,columns,at){
  const customer=client(record.client),item=record.items[0]||{name:'Нет товаров',category:''};
  const state=orderListState(record,at);
  const data={
    no:`<div class="order-cell"><button type="button" class="order-number order-view-link" aria-label="Открыть заказ № ${esc(record.no)}">#${esc(record.no)}</button><span class="order-status is-${state}">${orderListStates[state][1]}</span></div>`,
    item:`<div class="order-product"><strong>${esc(item.name||'Новый товар')}</strong><small>${esc(item.category)}${record.items.length>1?' · ещё '+(record.items.length-1):''}${itemIsBatch(item)?' · '+esc(itemQuantityLabel(item)):''}</small></div>`,
    client:`<button class="link" data-client="${esc(customer.id)}">${esc(customer.name||'Не выбран')}</button><small>${esc(customer.phone)}</small>`,
    type:badgeType(record.type),amount:orderListAmountMarkup(record),
    tags:`<div class="badge-list">${record.tags.map(tag).join('')}</div>`,employee:employeeCellMarkup(record.employee),
    date:`${date(record.created)}<small>${new Date(record.created).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</small>`
  };
  return `<tr class="clickable" data-order="${esc(record.id)}" ${record.color?'style="background:'+esc(record.color)+'12"':''}>
    ${columns.map(key=>`<td data-cell-col="${key}" class="${key==='amount'?'right':''}">${data[key]}</td>`).join('')}
    <td style="color:#9da9ba">${ico('chevron')}</td></tr>`;
}
function orderTableFooter(rows,at){
  const counts=orderListCounts(rows,at);
  const statuses=orderFilterStates.map(([state,label])=>
    `<span class="order-list-status-total is-${state}"><i class="dot" aria-hidden="true"></i>${label} <strong>${counts[state]}</strong></span>`).join('');
  return `<footer class="tablefoot orders-table-footer"><span>Всего заказов <strong>${rows.length}</strong></span><div class="order-list-statuses" aria-label="Количество по статусам">${statuses}</div></footer>`;
}
function orderResults(){
  const at=Date.now(),rows=dataOrders(),columns=ui.columnOrder.filter(key=>!ui.hidden.includes(key));
  const view=JSON.stringify([ui.employee,ui.page,ui.type,ui.branch,ui.query,ui.filter,ui.columnFilters,ui.columnSort]);
  const header=columns.map(key=>{
    const label=orderListColumns.get(key);
    return `<th scope="col" data-col-key="${key}" ${key==='amount'?'class="right"':''}><div class="column-head"><span title="${esc(label)}">${label}</span><span class="column-filter-wrap"><button type="button" class="column-filter-trigger ${orderColumnIsActive(key)?'active':''}" data-col-menu="${key}" aria-label="Фильтр и сортировка: ${label}" title="Фильтр и сортировка">${ico('filter')}</button>${ui.columnMenu===key?orderColumnMenu(key,label):''}</span></div><span class="column-resizer" data-col-resizer="${key}" aria-hidden="true"></span></th>`;
  }).join('');
  const filters=clientSuggestions(ui.query)+orderFilterTabs();
  return `${filters?`<div class="order-list-heading">${filters}</div>`:''}
    <div class="tablebox resizable-tablebox orders-table-card">
      <button type="button" class="order-table-settings-button" data-order-columns title="Настройка таблицы" aria-label="Настройка таблицы" aria-haspopup="dialog">${softOutlineIcon(sidebarIcons.settings,'order-table-gear')}</button>
      <div id="ordersScroll" class="resizable-table-scroll orders-table-scroll" data-order-view="${esc(view)}" role="region" aria-label="Список заказов" tabindex="0">
        <table class="resizable-table"><colgroup>${columns.map(key=>`<col data-col="${key}">`).join('')}<col data-col="actions" style="width:48px"></colgroup>
          <thead class="orders-table-head"><tr>${header}<th aria-hidden="true"></th></tr></thead>
          <tbody>${rows.map(record=>orderTableRow(record,columns,at)).join('')||`<tr><td colspan="${columns.length+1}"><div class="empty"><h3>Заказов пока нет</h3>Измените фильтры или создайте первый заказ.</div></td></tr>`}</tbody>
        </table>
      </div>
      ${orderTableFooter(rows,at)}
    </div>`;
}
function bindOrderSearch(){
  const quick=$('.quick-search'),input=$('#orderSearch');
  if(quick)quick.onclick=focusOrderSearch;
  if(input&&$('#orderResults'))input.oninput=()=>{
    ui.query=input.value;ui.activeFilterId='';ui.pageNum=1;
    refreshOrderResults();
  };
}
function refreshOrderResults(){
  const results=$('#orderResults');
  if(!results)return;
  results.innerHTML=orderResults();
  $('[data-order-filter-indicator]').hidden=!hasActiveOrderFilter();
  bindOrderResults();
  positionOrderFilterPanel();
}
function bindOrderResults(){
  $$('[data-order]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-client]'))return;openOrder(b.dataset.order,true)});
  bindClients();
  $$('[data-order-filter]').forEach(button=>button.onclick=()=>toggleSavedOrderFilter(button.dataset.orderFilter));
  const reset=$('#orderResults [data-action="clearFilters"]');
  if(reset)reset.onclick=resetOrderFilters;
  const columns=$('#orderResults [data-order-columns]');
  if(columns)columns.onclick=orderTableSettings;
  bindColumnResizers();bindColumnMenus();
}
function bindMain(){bindServiceLinks(); $$('[data-nav]').forEach(b=>b.onclick=()=>{requestDiscard(()=>{
    const catalog=b.dataset.nav==='catalog',mobile=matchMedia('(max-width:800px)').matches;
    const expandSidebar=catalog&&!mobile&&sidebarIsCollapsed();
    if(expandSidebar)toggleSidebar();
    if(catalog&&ui.page==='catalog'){
      ui.catalogCollapsed=!expandSidebar&&!ui.catalogCollapsed;
      $('.subnav').hidden=ui.catalogCollapsed;
      b.setAttribute('aria-expanded',String(!ui.catalogCollapsed));
      return;
    }
    ui.catalogCollapsed=false;
    closeModal();ui.rulesQuery='';ui.page=b.dataset.nav;ui.type=ui.page==='catalog'?'buy':'';ui.tag='';ui.query='';ui.orderFilterMenu=null;ui.activeFilterId='';ui.pageNum=1;log('Переход в раздел «'+b.textContent.trim()+'»');render();if(catalog&&mobile)$('#sidebar').classList.add('open')})});$$('[data-type]').forEach(b=>b.onclick=()=>{ui.type=b.dataset.type;ui.orderFilterMenu=null;render()});$('#branchSelect').onchange=e=>{const value=e.target.value;e.target.value=ui.branch;if(!isadmin()&&!employeeHasBranch(emp(ui.employee),value))return toast('У вас нет доступа к этому филиалу');requestDiscard(()=>{closeModal();ui.branch=value;ui.orderFilterMenu=null;ui.pageNum=1;ui.journalPageNum=1;log('Переключение филиала');render()})};
  bindOrderSearch();$$('[data-create]').forEach(b=>b.onclick=()=>newOrder(b.dataset.create));bindOrderResults();bindOrderFilterPanel();
  $$('[data-action]').forEach(b=>b.onclick=()=>action(b.dataset.action));bindPage();if(typeof bindTasksPage==='function')bindTasksPage();
}
function bindClients(){$$('[data-client]').forEach(b=>b.onclick=e=>{e.stopPropagation();openClient(b.dataset.client)})}
function action(a){if(a==='transferLog'){if(!requirePermission('transfer'))return;return transferLogModal()}if(a==='clearJournal'){if(!isadmin())return toast('Очищать журнал может только администратор');return clearJournal()}if(a==='deletedOrders')return deletedOrdersModal();if(a==='menu')return toggleSidebar();if(a==='createMenu')return $('#createMenu').classList.toggle('hidden');if(a==='filters')return toggleOrderFilters();if(a==='clearFilters')return resetOrderFilters();if(a==='cashFilters'){ui.cashFilters=!ui.cashFilters;if(ui.cashFilters)ui.cashFilterDraft={...ui.cashFilter};return render()}if(a==='clearCashFilters'){delete ui.cashBankAccounts[ui.branch];ui.cashFilter={};ui.cashFilterDraft={};ui.cashQuickFilter='all';ui.cashPageNum=1;ui.cashFilters=false;return render()}if(a==='resetAnalyticsFilters'){ui.periodFrom='';ui.periodTo='';ui.reportBranch=ui.branch;ui.reportEmployee='';return render()}if(a==='applyCashFilters'){ui.cashFilter={...(ui.cashFilterDraft||{})};ui.cashPageNum=1;ui.cashFilters=false;return render()}if(a==='documents')return blankDocumentsModal();if(a==='export'){if(!requirePermission('analytics'))return;return exportReport()}if(a==='switchUser')return switchUser();if(a==='cashIn'||a==='cashOut')return cashOperation(a==='cashIn'?1:-1);if(a==='transfer'){if(!requirePermission('transfer'))return;return transferModal()}if(a==='newSetting'){if(!isadmin())return toast('Настройки изменяет администратор');return ui.setting==='aiModels'?aiModelModal():settingEditor()}if(a==='newTemplate'){if(!requirePermission('templateEdit'))return;return addTemplate()}if(a==='salary'){if(!isadmin())return toast('Зарплату рассчитывает администратор');return salaryModal()}if(a==='schedule'){if(!isadmin())return toast('График изменяет администратор');return scheduleModal();}}
// Keep actual dialog nodes so Back preserves entered values, event handlers and scroll.
let modalTrail = [], currentModal = null;
function beginModal(key) {
  const root = $('#overlay');
  if (currentModal && currentModal.key !== key && root.firstChild) {
    const ancestor = modalTrail.findIndex(v => v.key === key);
    if (ancestor >= 0) modalTrail.splice(ancestor);
    else {
      currentModal.nodes = [...root.childNodes];
      currentModal.scroll = [...root.querySelectorAll('.modalbody,.detail-main,.history')].map(el => [el, el.scrollTop]);
      currentModal.focus = document.activeElement;
      modalTrail.push(currentModal);
    }
  }
  currentModal = {key};
  formDirty = false;
}
function backButton(foot='') {
  if(!modalTrail.length||/id="(?:backCreation|backToOrder|cancelTemplateSource)"/.test(foot))return '';
  return `<button class="btn small modal-back" type="button" id="backModal" aria-label="Вернуться назад"><span aria-hidden="true">←</span> Назад</button>`;
}
function finishModal() {
  currentModal.context = {draft, selected, op, formDirty, printDoc};
  const back=$('#backModal');
  if(back)back.onclick=backModal;
  if(!modalTrail.length)$('#overlay #backToOrder, #overlay #backCreation')?.remove();
}
function stopCamera() {
  if (window.camStream) { window.camStream.getTracks().forEach(t => t.stop()); window.camStream = null; }
}
function backModal() { requestDiscard(performBackModal); }
function performBackModal() {
  stopCamera();
  const previous = modalTrail.pop();
  if (!previous) return closeModal();
  currentModal = previous;
  ({draft, selected, op, formDirty, printDoc} = previous.context);
  $('#overlay').replaceChildren(...previous.nodes);
  previous.scroll.forEach(([el, top]) => el.scrollTop = top);
  if (previous.focus?.isConnected) previous.focus.focus({preventScroll:true});
}
function modal(title,body,foot='',bind=()=>{},size='',key=title) {
  const previousFocus=document.activeElement;
  const previousName=currentModal?.key===key?previousFocus?.name:null;
  const previousCaret=previousName&&typeof previousFocus.selectionStart==='number'?[previousFocus.selectionStart,previousFocus.selectionEnd]:null;
  beginModal(key);
  $('#overlay').innerHTML=`<div class="overlay"><section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="modal ${size}"><div class="modalhead">${backButton(foot)}<h2>${title}</h2><button class="iconbtn" type="button" id="closeModal" aria-label="Закрыть">${ico('close')}</button></div><div class="modalbody">${body}</div>${foot?`<div class="modalfoot">${foot}</div>`:''}</section></div>`;
  $('#closeModal').onclick=()=>requestDiscard(closeModal);
  bind(); finishModal();
  if(document.activeElement===document.body||document.activeElement===previousFocus||!document.activeElement){
    const candidate=previousName?$$('#overlay [name]').find(field=>field.name===previousName):null;
    const target=candidate||(!previousName?$('#overlay input:not([type=checkbox]):not([type=hidden])'):null);
    target?.focus?.({preventScroll:true});
    if(candidate&&previousCaret)candidate.setSelectionRange?.(...previousCaret);
  }
}
function closeModal() {
  const restoreTableSettings=currentModal?.key==='order-column-settings';
  stopCamera(); $('#overlay').innerHTML=''; modalTrail=[]; currentModal=null;
  formDirty=false; draft=null; selected=null; op=null;
  if(restoreTableSettings)$('[data-order-columns]')?.focus({preventScroll:true});
}
const clientSections = [
  ['Основные данные', [['name','Фамилия, имя и отчество'],['phone','Контактный телефон'],['type','Тип клиента'],['source','Откуда о нас узнали'],['birthday','Дата рождения','date']]],
  ['Паспорт и адреса', [['passport','Серия и номер паспорта'],['issued','Кем выдан'],['issuedDate','Дата выдачи','date'],['code','Код подразделения'],['address','Адрес регистрации'],['living','Адрес проживания']]],
  ['Дополнительная информация', [['info','Дополнительная информация'],['warning','Предупреждение']]],
  ['Реквизиты организации', [['company','Название организации'],['inn','ИНН'],['kpp','КПП'],['ogrn','ОГРН'],['legal','Юридический адрес'],['post','Почтовый адрес'],['representative','Представитель и должность'],['authority','Основание полномочий'],['account','Расчётный счёт'],['bank','Банк / БИК / корреспондентский счёт']]]
];
function clientWarningMarkup(c,readOnly=false){
  const editable=!readOnly&&can('orders'),warning=String(c.warning||'');
  if(!warning&&!editable)return '<span class="muted">Не указано</span>';
  const view=warning?'<div class="notice client-warning-glass"><div class="flex between"><strong>Предупреждение</strong>'+(editable?'<button type="button" class="iconbtn" data-warning-edit aria-label="Редактировать предупреждение" title="Редактировать предупреждение">'+ico('edit')+'</button>':'')+'</div><p class="client-warning-text">'+esc(warning)+'</p></div>':'<button type="button" class="link" data-warning-edit>Добавить предупреждение</button>';
  return '<div class="client-warning-block" data-client-warning="'+esc(c.id)+'"><div data-warning-view>'+view+'</div>'+(editable?'<div class="client-warning-editor hidden" data-warning-editor><label>Предупреждение клиента<textarea data-warning-input>'+esc(warning)+'</textarea></label><div class="flex wrap"><button type="button" class="btn small primary" data-warning-save>Сохранить предупреждение</button><button type="button" class="btn small" data-warning-cancel>Отмена</button></div></div>':'')+'</div>';
}
function bindClientWarnings(){
  $$('[data-client-warning]').forEach(block=>{
    const view=block.querySelector('[data-warning-view]'),editor=block.querySelector('[data-warning-editor]'),input=block.querySelector('[data-warning-input]');
    const toggle=editing=>{view.classList.toggle('hidden',editing);editor?.classList.toggle('hidden',!editing);if(editing)input?.focus()};
    const edit=block.querySelector('[data-warning-edit]'),cancel=block.querySelector('[data-warning-cancel]'),save=block.querySelector('[data-warning-save]');
    if(edit)edit.onclick=()=>toggle(true);
    if(cancel)cancel.onclick=()=>{input.value=client(block.dataset.clientWarning).warning||'';toggle(false)};
    if(save)save.onclick=()=>{
      if(!can('orders'))return toast('Нет права редактировать предупреждение');
      const c=S.clients.find(c=>c.id===block.dataset.clientWarning);if(!c)return;
      c.warning=input.value.trim();
      if(draft?.client===c.id&&draft.clientData)draft.clientData.warning=c.warning;
      const field=$('[name=c_warning]');if(field)field.value=c.warning;
      log('Изменено предупреждение клиента '+c.name,selected);
      block.outerHTML=clientWarningMarkup(c);bindClientWarnings();toast('Предупреждение сохранено');
    };
  });
}
function detailFields(rows, data) {
  return `<dl class="record-fields">${rows.map(([key,label,type])=>{const value=data[key];if(key==='warning'&&data.id)return `<div class="full"><dt>${esc(label)}</dt><dd>${clientWarningMarkup(data)}</dd></div>`;return `<div><dt>${esc(label)}</dt><dd>${value===undefined||value===null||value===''?'<span class="muted">Не указано</span>':esc(type==='date'&&/^\d{4}-\d{2}-\d{2}$/.test(value)?value.split('-').reverse().join('.'):value)}</dd></div>`}).join('')}</dl>`;
}
function savedCustomFields(scope, data={}) {
  const rows=Object.entries(data).map(([key,value])=>{const f=S.fields.find(f=>f.id===key&&f.scope===scope);return [key,(f?.name||'Дополнительное поле')+(f?.archived?' (архив)':'')]}).filter(([key])=>data[key]!==''&&data[key]!=null);
  return rows.length?`<section class="section"><h3>Дополнительные поля</h3>${detailFields(rows,data)}</section>`:'';
}
function clientDetails(c) {
  return clientSections.filter(([title,rows],n)=>(n!==1||c.type!=='Юридическое лицо')&&(n!==3||c.type==='Юридическое лицо')&&(n!==3||rows.some(([key])=>c[key]))).map(([title,rows])=>`<section class="section"><h3>${title}</h3>${detailFields(rows,c)}</section>`).join('')+savedCustomFields('client',c.custom);
}
function downloadAttachment(link){
  const data=link?.href||'',name=link?.dataset?.name||'Файл';if(!data)return;
  let url=data;
  try{
    if(/^data:/i.test(data)){
      const comma=data.indexOf(',');if(comma<0)throw Error('Некорректный файл');
      const meta=data.slice(5,comma),body=data.slice(comma+1),mime=meta.split(';')[0]||'application/octet-stream';
      const binary=/;base64/i.test(meta)?atob(body):decodeURIComponent(body),bytes=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
      url=URL.createObjectURL(new Blob([bytes],{type:mime}));
    }
    const a=document.createElement('a');a.href=url;a.download=name;a.style.display='none';document.body.appendChild(a);a.click();a.remove();
    if(url.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(url),1200);
  }catch{const a=document.createElement('a');a.href=data;a.download=name;a.target='_blank';a.rel='noopener noreferrer';a.click()}
}
function shortFileName(name,max=28){const value=String(name||'Файл');if(value.length<=max)return value;const dot=value.lastIndexOf('.');const ext=dot>0?value.slice(dot):'';const stem=value.slice(0,dot>0?dot:value.length);const keep=Math.max(8,max-ext.length-1);return stem.slice(0,keep)+'…'+ext}
function attachmentName(entry,group,index){
  return entry?.name||(group==='photos'?'Фотография '+(index+1):'Файл');
}
function cardAttachmentReference(entry){
  return globalThis.CRMTasksFiles?.cardReference(entry) || null;
}
function cardAttachmentUrl(entry){
  return cardAttachmentReference(entry)?.url || (typeof entry==='string'?entry:entry?.data) || '';
}
function cardAttachmentIsImage(entry){
  const reference=cardAttachmentReference(entry);
  return reference?reference.type.startsWith('image/'):/^data:image\//i.test(cardAttachmentUrl(entry));
}
function attachments(files=[],photos=[],editable=false) {
  const tiles=[];
  for(const [group,entries] of [['photos',photos],['files',files]]){
    for(const [index,entry] of (entries||[]).entries()){
      const reference=cardAttachmentReference(entry),data=cardAttachmentUrl(entry);
      const name=attachmentName(entry,group,index),safeName=esc(name);
      const isImage=group==='photos'||cardAttachmentIsImage(entry);
      const valid=reference||/^data:(image\/(png|jpeg|jpg|webp|gif);|application\/|text\/plain;)/i.test(data);
      const label=isImage?'Удалить фотографию':'Удалить файл';
      const remove=editable?`<button class="iconbtn attachment-remove" type="button" data-attachment-group="${group}" data-attachment-index="${index}" aria-label="${label} · ${safeName}" title="${label}">${ico('trash')}</button>`:'';
      const fileName=`<span class="attachment-name" title="${safeName}">${esc(shortFileName(name))}</span>`;
      if(!valid){tiles.push(`<div class="attachment">${fileName}${remove}</div>`);continue;}
      const url=esc(data);
      const download=reference?`href="${url}?download=1" download="${safeName}"`
        :`href="${url}" data-name="${safeName}" download="${safeName}" onclick="downloadAttachment(this);return false"`;
      if(isImage){
        tiles.push(`<div class="attachment photo-attachment"><a class="attachment-preview" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Открыть ${safeName} для просмотра"><img src="${url}" alt="${safeName}"></a><div class="attachment-meta">${fileName}<div class="attachment-actions"><a class="btn small" href="${url}" target="_blank" rel="noopener noreferrer">Открыть для просмотра</a><a class="btn small attachment-download" ${download}>Скачать файл</a></div></div>${remove}</div>`);
      }else{
        tiles.push(`<div class="attachment"><a class="attachment-download attachment-file" ${download}>${ico('doc')}${fileName}${ico('download')}</a>${remove}</div>`);
      }
    }
  }
  return `<section class="section"><h3>Фотографии и файлы</h3><div class="attachment-list">${tiles.join('')||'<small>Файлы не добавлены</small>'}</div></section>`;
}
function clientAccessible(id){return isadmin()||[...S.orders,...(S.deletedOrders||[])].some(o=>o.client===id&&employeeHasBranch(emp(ui.employee),o.branch))}
function sameAttachment(a,b){
  if(a===b)return true;
  const left=cardAttachmentReference(a),right=cardAttachmentReference(b);
  if(left||right)return Boolean(left&&right&&left.blobId===right.blobId&&left.name===right.name);
  return Boolean(a&&b&&typeof a==='object'&&typeof b==='object'&&a.name===b.name&&a.data===b.data);
}
function removeClientAttachment(id,group,index,expected,actorId){
  if(ui.employee!==actorId||!can('orders')||!clientAccessible(id))throw Error('Нет доступа к карточке клиента.');
  const c=S.clients.find(record=>record.id===id);
  if(!['files','photos'].includes(group)||!Number.isInteger(index)||!expected||!sameAttachment(c?.[group]?.[index],expected)){
    throw Error('Список вложений изменился. Откройте карточку клиента заново.');
  }
  const before=beginOrderWrite();
  try{
    c[group].splice(index,1);
    log('Удалено вложение клиента '+c.name+' · '+attachmentName(expected,group,index));
    finishOrderWrite(before);
  }catch(error){cancelOrderWrite(before);throw error;}
  // A form underneath the client dialog can contain its own copy of these files.
  const drafts=new Set([draft,...modalTrail.map(entry=>entry.context?.draft)]);
  for(const open of drafts){
    if(open?.client!==id||!open.clientData||open.clientData===c)continue;
    const entries=open.clientData[group];
    if(!Array.isArray(entries))continue;
    const at=sameAttachment(entries[index],expected)?index:entries.findIndex(entry=>sameAttachment(entry,expected));
    if(at>=0)entries.splice(at,1);
  }
  void cleanupCardFiles([expected]);
}
function clientOrderList(orders,requested=1){
  const size=10,pages=Math.max(1,Math.ceil(orders.length/size)),page=Math.max(1,Math.min(pages,requested)),start=(page-1)*size;
  const rows=orders.slice(start,start+size).map(o=>{
    const names=o.items.map(i=>i.name).join(', ');
    return `<button type="button" class="setting-row client-order-row" data-corder="${esc(o.id)}"><span class="order-number">#${esc(o.no)}</span><span class="grow"><span class="client-order-items" title="${esc(names)}">${esc(names)}</span><small>${esc(branch(o.branch).name)} · ${types[o.type]}</small></span><strong>${money(amount(o))}</strong><span class="order-status client-order-status ${o.status==='closed'?'is-closed':'is-active'}">${o.status==='closed'?'Закрыт':o.status==='draft'?'Черновик':'Открыт'}</span>${ico('chevron')}</button>`;
  });
  const pager=pages>1?`<nav class="client-orders-pages" aria-label="Страницы заказов клиента"><button class="btn small" type="button" data-client-page="${page-1}" ${page===1?'disabled':''} aria-label="Предыдущая страница заказов">Назад</button><span aria-live="polite">Страница ${page} из ${pages}</span><button class="btn small" type="button" data-client-page="${page+1}" ${page===pages?'disabled':''} aria-label="Следующая страница заказов">Далее</button></nav>`:'';
  return `<h3 tabindex="-1">Все заказы клиента <span class="muted">${orders.length}</span></h3>${rows.join('')||'<p class="muted">Заказов пока нет</p>'}${pager}`;
}
function openClient(id) {
  if(!can('orders')||!clientAccessible(id))return toast('Нет доступа к клиенту этого филиала');
  const c=S.clients.find(record=>record.id===id);if(!c)return;
  const actorId=ui.employee;
  const visibleOrders=()=>S.orders.filter(o=>o.client===id&&!o.deletedAt&&(isadmin()||employeeHasBranch(emp(ui.employee),o.branch)))
    .sort((a,b)=>(Date.parse(b.created)||0)-(Date.parse(a.created)||0)||numericValue(b.no)-numericValue(a.no));
  modal('Карточка клиента',`<div class="client-hero-card"><span class="order-form-section-icon order-form-section-icon-client" aria-hidden="true"></span><div><h2>${esc(c.name)}</h2><p class="muted">${esc(c.phone)} · ${esc(c.type)}</p></div></div>${clientDetails(c)}<div id="clientAttachments">${attachments(c.files,c.photos,true)}</div><section id="clientOrderList">${clientOrderList(visibleOrders())}</section>`,`<button class="btn primary" id="newForClient">${ico('plus')} Новый заказ</button>`,()=>{
    bindClientWarnings();$('#newForClient').onclick=()=>newOrder('buy',id);
    const list=$('#clientOrderList'),files=$('#clientAttachments');
    let shown={files:[...(c.files||[])],photos:[...(c.photos||[])]};
    list.onclick=event=>{
      const number=event.target.closest('[data-corder]'),pageButton=event.target.closest('[data-client-page]');
      if(!can('orders')||!clientAccessible(id)||ui.employee!==actorId)return;
      if(number)return openOrder(number.dataset.corder);
      if(!pageButton||pageButton.disabled)return;
      list.innerHTML=clientOrderList(visibleOrders(),Number(pageButton.dataset.clientPage));
      const heading=list.querySelector('h3');heading.focus({preventScroll:true});heading.scrollIntoView({block:'nearest'});
    };
    files.onclick=event=>{
      const button=event.target.closest('[data-attachment-group]');if(!button)return;
      const group=button.dataset.attachmentGroup,index=Number(button.dataset.attachmentIndex),expected=shown[group]?.[index];
      if(!expected)return;
      confirmAction(button.title+'?',attachmentName(expected,group,index),'Удалить',()=>{
        try{
          removeClientAttachment(id,group,index,expected,actorId);
          const current=client(id);
          shown={files:[...(current.files||[])],photos:[...(current.photos||[])]};
          files.innerHTML=attachments(current.files,current.photos,true);
          toast('Вложение удалено');
        }catch(error){toast(error.message,true);}
      });
    };
  },'medium','client:'+id);
}
 function openItem(oid,iid) {
  const o=order(oid),i=o?.items.find(i=>i.id===iid);if(!i)return;
  const settlement=o.type==='consign'?consignSettlement(o):null;
  const saleLine=settlement?.lines.get(iid),advance=settlement?.advances.get(iid)||0;
  const saleGroup=consignSaleGroups(o,settlement).find(g=>g.id===saleLine?.saleId),bundle=saleGroup?.bundle;
  const states={available:'В наличии',sold:'Продан',returned:'Выдан клиенту',refunded:'Возвращён клиенту',written:'Списан',transit:'В пути',inspection:'Требует проверки'};
  const rows=[['category','Категория'],['serial','Серийный номер'],['stateText','Состояние'],...(itemIsBatch(i)?[['quantityText','Количество']]:[]),['storage','Место хранения'],['branchText','Филиал'],['employeeText','Ответственный за товар']];
  if(o.type!=='consign')rows.push(['costText',(o.type==='pledge'?'Сумма выплаты клиенту':'Сумма скупки')+(itemIsBatch(i)?(i.pledgeBatchTotal!=null?' за всю партию':' за 1 шт.'):'')]);
  if(o.type!=='pledge')rows.push(['priceText','Цена на витрине'+(itemIsBatch(i)?' за 1 шт.':'')]);
  if(o.type==='consign')rows.push(['commissionText','Комиссия магазина'],['consignDeadlineText','Срок реализации']);
  if(advance>0)rows.push(['advanceText','Аванс клиенту']);
  if(saleLine&&!bundle)rows.push(['ownerDueText','Доля клиента'],['storeShareText','Доля магазина']);
  if(i.sale||i.state==='sold')rows.push(['saleText','Сумма продажи']);
  rows.push(['expenses','Расходы на товар'],['description','Описание и комплектация'],['specs','Характеристики'],['comment','Предупреждение']);
  modal('Карточка товара',`<header class="item-detail-heading"><span class="order-form-section-icon order-form-section-icon-goods" aria-hidden="true"></span><div><h2>${esc(i.name)}</h2><small>Заказ #${o.no} · ${types[o.type]}</small></div></header>${detailFields(rows,{...i,consignDeadlineText:templateDate(consignItemDeadline(o,i)),stateText:states[i.state]||i.state,quantityText:itemQuantityLabel(i),branchText:branch(i.branch||o.branch).name,employeeText:emp(i.employee||o.employee).name,costText:money(i.pledgeBatchTotal??itemUnitCost(i)),priceText:money(itemUnitPrice(i)),commissionText:saleLine?.finalQuantity?(saleLine.finalQuantity===saleLine.quantity?'Окончательный расчёт по авансу':'По условиям отдельных продаж'):consignTerms(saleLine?.rate??i.commission,saleLine?.percent??(i.commissionType==='percent')),ownerDueText:saleLine?money(saleLine.ownerDue):'',advanceText:money(advance),storeShareText:saleLine?money(saleLine.storeFee):'',saleText:bundle?'В составе общей продажи':saleLine?money(saleLine.sale):i.sale?money(i.sale):'Общая сумма операции',expenses:money(costs(i))})}${bundle?consignSaleGroupMarkup(o,saleGroup):''}${savedCustomFields(o.type,i.custom)}${attachments([],i.photos)}`,`${o.status!=='closed'&&!lockedOrderItem(o,iid)&&can('itemDelete')?'<button class="btn danger" id="deleteItemCard">Удалить карточку товара</button>':''}${o.status!=='closed'&&!lockedOrderItem(o,iid)&&can('orders')?`<button class="btn primary" id="editItem">${ico('edit')} Редактировать товар</button>`:''}`,()=>{
    if($('#deleteItemCard'))$('#deleteItemCard').onclick=()=>deleteItem(oid,iid);
    if($('#editItem'))$('#editItem').onclick=()=>{if(order(oid)!==o||o.status==='closed'||lockedOrderItem(o,iid))return;selected=oid;draft=structuredClone(o);draft.clientData=structuredClone(client(o.client));renderOrderForm();const block=$$('[data-item]').find(el=>el.dataset.item===iid);block?.scrollIntoView({block:'start'});block?.querySelector('input')?.focus({preventScroll:true})};
  },'medium','item:'+oid+':'+iid);
}

function markFormDirty(){formDirty=true;if(currentModal?.context)currentModal.context.formDirty=true;}
// Browser confirm() may be suppressed in an embedded Site. Keep confirmation inside the app.
function confirmAction(title,message,label,accept){
  if($('#actionConfirm'))return;
  const parent=$('#overlay > .overlay'),focus=document.activeElement;
  if(parent)parent.inert=true;
  const layer=document.createElement('div');layer.id='actionConfirm';layer.className='overlay action-confirm';
  layer.innerHTML=`<section class="modal" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle" aria-describedby="confirmMessage"><div class="modalhead"><h2 id="confirmTitle">${esc(title)}</h2><button type="button" class="iconbtn" id="cancelConfirmX" aria-label="Закрыть подтверждение">${ico('close')}</button></div><div class="modalbody"><p id="confirmMessage">${esc(message)}</p></div><div class="modalfoot"><button type="button" class="btn" id="cancelConfirm">Остаться</button><button type="button" class="btn danger" id="acceptConfirm">${esc(label)}</button></div></section>`;
  $('#overlay').append(layer);
  const cancel=()=>{layer.remove();if(parent)parent.inert=false;if(focus?.isConnected)focus.focus()};
  $('#cancelConfirm').onclick=cancel;$('#cancelConfirmX').onclick=cancel;
  $('#acceptConfirm').onclick=()=>{cancel();accept()};
  $('#cancelConfirm').focus();
}
function requestDiscard(action){
  if($('#settingForm[aria-busy="true"]'))return;
  if(!formDirty)return action();
  confirmAction('Несохранённые изменения','Изменения в карточке ещё не сохранены. Вы можете остаться и продолжить редактирование.','Выйти без сохранения',()=>{formDirty=false;action()});
}
async function passwordHash(value){const subtle=globalThis.crypto?.subtle||globalThis.window?.crypto?.subtle;if(!subtle||typeof TextEncoder!=='function')return '';const bytes=await subtle.digest('SHA-256',new TextEncoder().encode(String(value||'')));return [...new Uint8Array(bytes)].map(byte=>byte.toString(16).padStart(2,'0')).join('')}
async function authenticateEmployee(login,password){const normalized=String(login||'').trim().toLocaleLowerCase('ru-RU'),user=(S.employees||[]).find(employee=>!employee.archived&&String(employee.login||'').trim().toLocaleLowerCase('ru-RU')===normalized),hash=await passwordHash(password);return user&&hash&&user.passwordHash===hash?user:null}
function loginPage(){return `<div class="auth-shell"><section class="card auth-card" aria-labelledby="authTitle"><h1 id="authTitle">Вход в CRM</h1><p class="auth-subtitle">Введите логин и пароль сотрудника</p><form id="authForm" class="stack"><div class="formgrid">${field('Логин','authLogin','','text',true,'autocomplete="username" autocapitalize="none"')}${field('Пароль','authPassword','','password',true,'autocomplete="current-password"')}</div><div class="formerror" id="authError" role="alert"></div><button class="btn primary auth-submit" type="submit">${ico('logout')} Войти</button></form><small class="auth-note">Логины и права задаются администратором в разделе «Сотрудники и права».</small></section></div>`}
function enterEmployeeSession(user){
  let sameEmployee=sessionAuthenticated&&ui.employee===user.id;
  try{
    if(!sessionAuthenticated)sameEmployee=crmSessionStorage.getItem('skupka-active-employee')===user.id;
    crmSessionStorage.setItem('skupka-active-employee',user.id);
  }catch{}
  sessionAuthenticated=true;
  const assigned=(user.branches||[]).find(id=>employeeHasBranch(user,id))||S.branches.find(b=>employeeHasBranch(user,b.id))?.id;
  Object.assign(ui,readOrderTableLayout(user.id),{employee:user.id,branch:assigned||'',page:'orders',type:'',tag:'',query:'',orderFilterMenu:null,filter:{},activeFilterId:'',pageNum:1,
    columnMenu:'',columnFilterDraft:{},periodFrom:'',periodTo:'',reportBranch:'',reportEmployee:'',analyticsPageNum:1,
    cashFilter:{},cashFilterDraft:{},cashFilters:false,cashPageNum:1,cashQuickFilter:'all',cashBankAccounts:{},cashOverview:{period:'week',range:null,draft:null},cashOperationPreset:null,cashTransferPreset:null});
  if(!ui.branch&&isadmin())ui.branch=S.branches.find(b=>!b.archived)?.id||'';
  if(!sameEmployee){ui.columnFilters={};ui.columnSort={};saveColumnSession();}
  log('Вход в аккаунт сотрудника');
}
function renderLogin(){const root=$('#app');if(!root)return;root.innerHTML=loginPage();const form=$('#authForm');if(!form)return;form.onsubmit=async event=>{event.preventDefault();const user=await authenticateEmployee($('[name=authLogin]').value,$('[name=authPassword]').value);if(!user){$('#authError').textContent='Неверный логин или пароль';return}enterEmployeeSession(user);render()};$('[name=authLogin]')?.focus()}
async function switchUser(){
  const backend=globalThis.CRMServer;
  let saved=true;
  try{await backend?.whenSaved();}catch{saved=false;}
  if((!saved||backend?.hasUnsaved?.())&&!window.confirm('Выйти из CRM без несохранённых изменений?'))return;
  const form=document.createElement('form');
  form.method='post';
  form.action='/logout';
  const token=document.createElement('input');
  token.type='hidden';
  token.name='csrf';
  token.value=document.documentElement.dataset.logoutToken;
  form.append(token);
  document.body.append(form);
  form.submit();
}
function phoneDigits(value){return String(value||'').replace(/\D/g,'')}
function phoneCanonical(value){let q=phoneDigits(value);if(q.length===11&&(q[0]==='7'||q[0]==='8'))q=q.slice(1);return q}
function validOrderPhone(value){
  const digits=phoneDigits(value);
  return /^\+?[\d\s().-]+$/.test(String(value??'').trim())&&digits.length>=10&&digits.length<=15;
}
function findClientsByPhone(value){
  const raw=String(value??'').trim(),digits=phoneDigits(raw);
  if(validOrderPhone(raw))return S.clients.filter(c=>!c.noPhone&&phoneCanonical(c.phone)===phoneCanonical(raw));
  if(digits.length<4||digits.length>9||!/^\+?[\d\s().-]+$/.test(raw))return [];
  return S.clients.filter(c=>!c.noPhone&&phoneDigits(c.phone).endsWith(digits));
}
function clientPhoneField(c){
  return `<div class="phone-field"><div class="phone-label-row"><label class="field-label" for="clientPhone">Телефон клиента <span id="clientPhoneRequired" class="required${c.noPhone?' hidden':''}" aria-hidden="true" ${c.noPhone?'hidden':''}>*</span></label><label class="phone-optional"><input type="checkbox" name="c_noPhone" ${c.noPhone?'checked':''}> Нет телефона</label></div><input id="clientPhone" name="c_phone" type="tel" value="${esc(c.noPhone?'':c.phone||'')}" ${c.noPhone?'disabled':'required'} placeholder="+7 (___) ___-__-__"></div>`;
}
function bindClientPhoneOptional(){
  const phone=$('#orderForm [name=c_phone]'),checkbox=$('#orderForm [name=c_noPhone]');
  const sync=()=>{
    phone.required=!checkbox.checked;
    phone.disabled=checkbox.checked;
    if(checkbox.checked){phone.value='';draft.clientData.phone='';const box=$('#clientMatch');if(box)box.outerHTML=clientMatchMarkup([]);}
    $('#clientPhoneRequired').hidden=checkbox.checked;
    $('#clientPhoneRequired').classList.toggle('hidden',checkbox.checked);
    draft.clientData.noPhone=checkbox.checked;
  };
  checkbox.onchange=()=>{readDraft();if(checkbox.checked&&!selected&&draft.client){draft.client='';draft.clientData={...blankOrderClient(),noPhone:true};sync();markFormDirty();return renderOrderForm();}sync();markFormDirty();};
  sync();
}
function clientMatchMarkup(matches,choose=false){const list=Array.isArray(matches)?matches.filter(Boolean):matches?[matches]:[];if(!list.length)return '<div id="clientMatch" class="hidden"></div>';if(list.length===1&&!choose){const c=list[0];return '<div id="clientMatch" class="client-match full"><strong>Клиент найден в базе</strong><small>'+esc(c.name)+' · '+esc(c.phone)+'</small></div>'}return '<div id="clientMatch" class="client-match full"><strong>'+(list.length===1?'Найден клиент по окончанию номера':'Найдено несколько клиентов')+'</strong><small>Выберите нужную карточку</small><div class="client-match-options">'+list.map(c=>'<button type="button" class="client-match-option" data-client-match="'+esc(c.id)+'"><strong>'+esc(c.name)+'</strong><span>'+esc(c.phone)+'</span></button>').join('')+'</div></div>'}
function parseQuantityInput(value){
  const raw=String(value??'').trim();
  if(!/^\d+$/.test(raw))return null;
  const parsed=Number(raw);
  return Number.isSafeInteger(parsed)?parsed:null;
}
function itemQuantityFormValue(item){return item?.quantityInput!==undefined?String(item.quantityInput):String(itemQuantity(item))}
function validateItemQuantities(items){for(const item of items||[]){const raw=item?.quantityInput;if(raw===undefined)continue;const quantity=parseQuantityInput(raw);if(quantity===null||quantity<1||quantity>1000000)return 'Количество товара должно быть целым числом от 1 до 1 000 000.';}return ''}
function applyItemQuantityInputs(items){for(const item of items||[]){if(item.quantityInput===undefined)continue;const quantity=parseQuantityInput(item.quantityInput);if(quantity!==null&&quantity>=1&&quantity<=1000000)item.quantity=quantity;delete item.quantityInput;}}
function itemQuantityHistory(orderRecord,itemId){
  if(!orderRecord||!itemId)return false;
  const recorded=S.tx.some(tx=>tx.order===orderRecord.id&&isOperationalTx(tx)&&
    ['sell','refund','writeoff','returnOwner','consignAdvanceReturn'].includes(tx.kind)&&
    ((tx.itemIds||[]).includes(itemId)||(tx.itemQuantities&&Object.hasOwn(tx.itemQuantities,itemId))));
  return recorded||(S.transfers||[]).some(t=>t.kind==='items'&&['pending','received'].includes(t.status)&&
    (t.order===orderRecord.id&&(t.items||[]).includes(itemId)||t.targetOrder===orderRecord.id&&(t.targetItems||[]).includes(itemId)));
}
function itemProcessedQuantity(item,orderRecord){
  if(!item)return 0;
  const total=itemQuantity(item);
  const recorded=itemQuantityHistory(orderRecord,item.id);
  // The old UI could mark an unprocessed item sold after reducing its quantity.
  if(!recorded&&item.state==='sold'&&!item.saleDate&&!numericValue(item.sale))return 0;
  const counters=sum([item.soldQuantity,item.returnedQuantity,item.writtenQuantity].map(value=>Math.max(0,Math.floor(numericValue(value)))));
  const available=itemAvailableQuantity(item);
  return Math.min(total,Math.max(counters,total-available));
}
function reconcileItemQuantityChanges(items,previousOrder){
  for(const item of items||[]){
    if(item.quantityInput===undefined)continue;
    const requested=parseQuantityInput(item.quantityInput),old=previousOrder?.items?.find(value=>value.id===item.id);
    if(!old){item.quantity=requested;item.availableQuantity=requested;item.soldQuantity=0;item.returnedQuantity=0;item.writtenQuantity=0;item.state='available';delete item.quantityInput;continue;}
    const processed=itemProcessedQuantity(old,previousOrder);
    if(requested<processed)return `Количество «${item.name||'товара'}» нельзя уменьшить ниже уже обработанного количества: ${processed} шт.`;
    const history=processed>0,sold=history?Math.max(0,Math.floor(numericValue(old.soldQuantity))):0,returned=history?Math.max(0,Math.floor(numericValue(old.returnedQuantity))):0,written=history?Math.max(0,Math.floor(numericValue(old.writtenQuantity))):0;
    item.quantity=requested;item.availableQuantity=Math.max(0,requested-processed);item.soldQuantity=Math.min(requested,sold);item.returnedQuantity=Math.min(requested,returned);item.writtenQuantity=Math.min(requested,written);
    if(old.state==='transit'||old.state==='inspection')item.state=old.state;
    else item.state=item.availableQuantity>0?'available':item.soldQuantity>0?'sold':item.returnedQuantity>0?'returned':item.writtenQuantity>0?'written':old.state;
    delete item.quantityInput;
  }
  return '';
}
function itemQuantity(item){return Math.max(1,Math.floor(numericValue(item?.quantity||1)))}
function itemAvailableQuantity(item){const quantity=itemQuantity(item);if(item?.state==='sold')return 0;const value=item?.availableQuantity==null?quantity:numericValue(item.availableQuantity);return Math.max(0,Math.min(quantity,Math.floor(value)))}
function itemSoldQuantity(item){const quantity=itemQuantity(item);if(item?.state==='sold'&&numericValue(item.soldQuantity)===0)return quantity;if(item?.soldQuantity!==undefined)return Math.max(0,Math.min(quantity,Math.floor(numericValue(item.soldQuantity))));return Math.max(0,quantity-itemAvailableQuantity(item))}
function itemUnitCost(item){
  if(item?.pledgeBatchTotal!=null)return numericValue(item.pledgeBatchTotal)/itemQuantity(item);
  const quantity=itemQuantity(item),stored=numericValue(item?.unitCost),legacy=numericValue(item?.cost);
  // Before quantity support, cost was the canonical value. Keep direct edits
  // to a legacy one-unit item observable until the form persists unitCost.
  return quantity===1&&legacy!==stored?legacy:stored;
}
function itemUnitPrice(item){
  const quantity=itemQuantity(item),stored=numericValue(item?.unitPrice),legacy=numericValue(item?.price);
  return quantity===1&&legacy!==stored?legacy:stored;
}
function itemTotalCost(item,quantity=itemQuantity(item)){
  if(item?.pledgeBatchTotal!=null&&quantity===itemQuantity(item))return roundMoney(item.pledgeBatchTotal);
  return roundMoney(itemUnitCost(item)*quantity);
}
function setPledgePayoutInput(item,mode,value){
  if(mode==='total'){
    item.pledgeBatchTotal=moneyInputValue(value);
    item.cost=item.unitCost=roundMoney(itemUnitCost(item));
  }else{
    delete item.pledgeBatchTotal;
    item.cost=item.unitCost=moneyInputValue(value);
  }
  item.pledgeCostMode=mode;
}
function itemTotalPrice(item,quantity=itemQuantity(item)){return roundMoney(itemUnitPrice(item)*quantity)}
function itemIsBatch(item){return item?.batchMode===true||item?.batchMode==='true'||itemQuantity(item)>1}
function batchModeFromForm(item,value,quantity){
  const checked=value==='true';
  const existing=itemIsBatch(item);
  if(checked===existing&&(!checked||quantity>1||itemQuantity(item)===1))return item.batchMode;
  return checked?'true':'';
}
function itemQuantityLabel(item){
  const total=itemQuantity(item),available=itemAvailableQuantity(item),processed=Math.max(0,total-available);
  if(item?.state==='sold')return `Продано: ${itemSoldQuantity(item)} из ${total} шт.`;
  if(item?.state==='refunded')return `Возвращено клиенту: ${processed} из ${total} шт.`;
  if(item?.returnedQuantity>0)return `Выдано клиенту: ${Math.min(total,Math.floor(numericValue(item.returnedQuantity)))} из ${total} шт.`;
  if(item?.state==='returned')return `Выдано клиенту: ${processed} из ${total} шт.`;
  if(item?.writtenQuantity>0)return `Списано: ${Math.min(total,Math.floor(numericValue(item.writtenQuantity)))} из ${total} шт.`;
  if(item?.state==='written')return `Списано: ${processed} из ${total} шт.`;
  if(item?.state==='transit')return `В пути: ${total} шт.`;
  if(item?.state==='inspection')return `На проверке: ${available} из ${total} шт.`;
  return available===total?`В наличии: ${total} шт.`:`В наличии: ${available} из ${total} шт.`;
}
function normalizeItemQuantity(item){
  if(!item||typeof item!=='object')return false;
  let changed=false;const quantity=itemQuantity(item),available=itemAvailableQuantity(item);
  if(item.quantity!==quantity){item.quantity=quantity;changed=true;}
  if(item.availableQuantity!==available){item.availableQuantity=available;changed=true;}
  if(item.soldQuantity===undefined){item.soldQuantity=item.state==='sold'?quantity:Math.max(0,quantity-available);changed=true;}
  if(item.soldQuantity>quantity){item.soldQuantity=quantity;changed=true;}
  // `blankItem()` is also used as a spread base by legacy callers and forms.
  // When a caller replaces cost/price on that base, the zero unit fields must
  // follow the replacement instead of wiping the entered values.
  if(item.unitCost===undefined||item.unitCost===null||(item.unitCost===0&&numericValue(item.cost)>0&&quantity===1)){
    const value=numericValue(moneyInputValue(item.cost));if(item.unitCost!==value){item.unitCost=value;changed=true;}
  }
  if(item.unitPrice===undefined||item.unitPrice===null||(item.unitPrice===0&&numericValue(item.price)>0&&quantity===1)){
    const value=numericValue(moneyInputValue(item.price));if(item.unitPrice!==value){item.unitPrice=value;changed=true;}
  }
  if(typeof item.unitCost!=='number'){const value=numericValue(item.unitCost);if(item.unitCost!==value){item.unitCost=value;changed=true;}}
  if(typeof item.unitPrice!=='number'){const value=numericValue(item.unitPrice);if(item.unitPrice!==value){item.unitPrice=value;changed=true;}}
  if(item.cost!==item.unitCost){item.cost=item.unitCost;changed=true;}
  if(item.price!==item.unitPrice){item.price=item.unitPrice;changed=true;}
  if(available>0&&item.state==='sold'){item.state='available';changed=true;}
  if(available===0&&item.state==='available'&&item.quantity>1){item.state='sold';changed=true;}
  return changed;
}
function itemBatchFields(o,item,prefix,costTitle){
  const batch=item.batchMode===true||item.batchMode==='true'||itemQuantityFormValue(item)!=='1';
  const label=text=>`<span data-unit-price-label="${esc(text)}">${esc(text)}${batch?' за 1 шт.':''}, ₽</span>`;
  const pledge=o.type==='pledge';
  const savedBatch=batch&&order(o.id)?.items.some(saved=>saved.id===item.id&&itemIsBatch(saved));
  const perUnit=item.pledgeCostMode==='unit'||(!item.pledgeCostMode&&savedBatch);
  const costLabel=pledge?`<span data-pledge-cost-label="${esc(costTitle)}">${esc(costTitle)}${batch?(perUnit?' за 1 шт.':' за всю партию'):''}, ₽</span>`:label(costTitle);
  let prices=o.type!=='consign'?field(costLabel,prefix+'cost',pledge?(item.pledgeBatchTotal??item.cost):item.cost,'number',true,(pledge?'min="0.01"':'min="0"')+' step="0.01"'):'';
  if(pledge)prices+=`<div class="full" data-pledge-basis ${batch?'':'hidden'}><label class="checkbox"><input type="checkbox" data-pledge-unit ${perUnit?'checked':''}> Указывать выплату за штуку</label><small data-pledge-payout-summary aria-live="polite"></small></div><input type="hidden" name="${prefix}pledgeCostMode" value="${perUnit?'unit':'total'}">`;
  if(o.type!=='pledge')prices+=field(label('Цена на витрине'),prefix+'price',item.price,'number',true,'min="0" step="0.01"');
  if(o.type==='consign')prices+=consignIntakeFields(o,item,prefix);
  return `<div class="full item-batch-fields" data-batch-fields><label class="checkbox"><input type="checkbox" data-batch-toggle ${batch?'checked':''} aria-controls="${prefix}batch-quantity"> Партия товара</label><input type="hidden" name="${prefix}batchMode" value="${batch?'true':''}"><div class="formgrid"><div id="${prefix}batch-quantity" data-batch-quantity ${batch?'':'hidden'}>${field('Количество, шт.',prefix+'quantity',itemQuantityFormValue(item),'number',true,'min="1" max="1000000" step="1" class="quantity-input"')}</div>${prices}</div><small class="formerror" data-batch-error role="alert"></small></div>`;
}
function bindItemBatchFields(){
  $$('[data-batch-fields]').forEach(group=>{
    const toggle=group.querySelector('[data-batch-toggle]'),quantityBox=group.querySelector('[data-batch-quantity]'),quantity=quantityBox.querySelector('input'),mode=group.querySelector('input[type="hidden"]'),error=group.querySelector('[data-batch-error]');
    const basis=group.querySelector('[data-pledge-basis]');
    function syncPledgeBasis(){
      if(!basis)return;
      basis.hidden=!toggle.checked;
      const perUnit=basis.querySelector('[data-pledge-unit]').checked;
      const input=group.querySelector('[name$="_cost"]'),title=group.querySelector('[data-pledge-cost-label]');
      group.querySelector('[name$="pledgeCostMode"]').value=perUnit?'unit':'total';
      title.textContent=title.dataset.pledgeCostLabel+(toggle.checked?(perUnit?' за 1 шт.':' за всю партию'):'')+', ₽';
      const count=parseQuantityInput(quantity.value),amount=parseOrderMoney(input.value);
      basis.querySelector('[data-pledge-payout-summary]').textContent=perUnit&&amount!==null&&count>0?'Выплата за всю партию — '+money(amount*count):'';
    }
    if(basis){
      basis.querySelector('[data-pledge-unit]').onchange=syncPledgeBasis;
      quantity.addEventListener('input',syncPledgeBasis);
      group.querySelector('[name$="_cost"]').addEventListener('input',syncPledgeBasis);
      syncPledgeBasis();
    }
    toggle.onchange=()=>{
      error.textContent='';
      if(!toggle.checked&&parseQuantityInput(quantity.value)!==1){
        toggle.checked=true;
        error.textContent='Для одного товара укажите количество 1. Количество и цены не изменены.';
        quantity.focus();return;
      }
      quantityBox.hidden=!toggle.checked;
      mode.value=toggle.checked?'true':'';
      syncPledgeBasis();
      group.querySelectorAll('[data-unit-price-label]').forEach(node=>{node.textContent=node.dataset.unitPriceLabel+(toggle.checked?' за 1 шт.':'')+', ₽';});
    };
  });
}

function blankItem(){return {id:uid(),name:'',category:S.categories.find(category=>!category.archived)?.name||'',cost:0,price:0,unitCost:0,unitPrice:0,quantity:1,availableQuantity:1,soldQuantity:0,returnedQuantity:0,writtenQuantity:0,serial:'',description:'',specs:'',comment:'',photos:[],branch:ui.branch,storage:S.storage.find(s=>s.branch===ui.branch)?.name||'',state:'available',commission:15,commissionType:'percent',repaid:0,custom:{}}}
let quantityMigrated=false;for(const orderRecord of [...(S.orders||[]),...(S.deletedOrders||[])])for(const item of orderRecord.items||[])if(normalizeItemQuantity(item))quantityMigrated=true;if(quantityMigrated)persist();
function canEnterConsignAdvance(o,item,previous=order(o.id)){
  const saved=previous?.items.find(i=>i.id===item.id);
  return !saved||previous.status==='draft'||saved.advancePending===true;
}
// Older unposted drafts kept the advance per unit. Posted advances live in the cash ledger.
function consignIntakeAdvance(item){
  if(item.advanceTotal!==undefined)return item.advanceTotal;
  const raw=item.advance;
  if(raw===undefined||raw===null||raw==='')return '';
  const perUnit=parseOrderMoney(raw);
  return perUnit===null?raw:roundMoney(perUnit*itemQuantity(item));
}
function consignIntakeFields(o,item,prefix){
  const commission=selectField('Комиссия магазина',prefix+'commissionType',[['percent','Процент от продажи'],['fixed','Фиксированная сумма, ₽']],item.commissionType)
    +field('Размер комиссии магазина',prefix+'commission',item.commission,'number',true,'min="0"');
  const advance=canEnterConsignAdvance(o,item)
    ?field('Общая сумма аванса, ₽',prefix+'advance',consignIntakeAdvance(item),'number',false,'min="0" step="0.01"')
    :'';
  const saved=order(o.id);
  const term=field('Срок реализации, дней',prefix+'consignTermDays',consignTermDays(o,item),'number',false,
    'min="1" max="36500" step="1"'+(saved?.status==='active'&&saved.items.some(i=>i.id===item.id)&&!can('collect')?' readonly':''));
  return commission+advance+term;
}
function validateConsignIntake(o){
  if(o.type!=='consign')return '';
  for(const item of o.items){
    if(item.state!=='available')continue;
    const term=String(consignTermDays(o,item)).trim();
    if(term&&(parseQuantityInput(term)===null||Number(term)<1||Number(term)>36500))return 'Укажите срок реализации от 1 до 36500 целых дней или оставьте поле пустым.';
    const rate=parseOrderMoney(item.commission);
    if(rate===null||item.commissionType==='percent'&&rate>100){
      return 'Укажите комиссию магазина от 0 до 100% или неотрицательную фиксированную сумму.';
    }
    if(!canEnterConsignAdvance(o,item))continue;
    const raw=String(consignIntakeAdvance(item)).trim();
    if(raw&&parseOrderMoney(raw)===null){
      return 'Укажите неотрицательный аванс с точностью до копеек.';
    }
  }
  return '';
}
function consignFundedItemIds(o){
  return new Set(S.tx.filter(t=>t.order===o.id&&isOperationalTx(t)&&t.kind==='consignAdvance')
    .flatMap(t=>(t.advanceLines||[]).map(line=>line.itemId)));
}
function creationAdvanceLines(o,previous=order(o.id)){
  if(o.type!=='consign')return [];
  const paid=consignFundedItemIds(o);
  return o.items.filter(item=>item.state==='available'&&canEnterConsignAdvance(o,item,previous)&&!paid.has(item.id))
    .map(item=>({itemId:item.id,amount:parseOrderMoney(consignIntakeAdvance(item))}))
    .filter(line=>line.amount>0);
}
function blankOrderClient(phone=''){return {name:'',phone,noPhone:false,type:'Физическое лицо',source:'',photos:[],files:[],custom:{}}}
function newOrder(type,cid){if(!authorize('createOrder',{branchId:ui.branch}))return;selected=null;const received=new Date(),end=new Date(received);end.setDate(end.getDate()+14);const firstTariff=tariffValue(S.tariffs.find(t=>!t.archived))||150;draft={id:uid(),no:nextOrderNumber(),type,client:cid||'',clientData:cid?structuredClone(client(cid)):blankOrderClient(),employee:'',branch:ui.branch,created:received.toISOString(),start:received.toISOString(),end:end.toISOString(),tariff:firstTariff,status:'active',tags:[],items:[blankItem()],comments:[],docs:[],custom:{}};renderOrderForm()}
function customFields(scope,data={},prefix='x_'){return S.fields.filter(f=>f.scope===scope&&!f.archived).map(f=>f.type==='section'?`<h3 class="customsection">${esc(f.name)}</h3>`:f.type==='select'?selectField(esc(f.name),prefix+f.id,[['','Не выбрано'],...(f.options||'').split(',')],data[f.id],f.required):field(esc(f.name),prefix+f.id,data[f.id]??'',f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text',f.required,'',true)).join('')}
function itemEmployeeOptions(o,item,inherit=false){
  const selected=item.employee||'',branchId=item.branch||o.branch;
  const employees=S.employees.filter(e=>e.id===selected||!e.archived&&(e.role==='Администратор'||employeeHasBranch(e,branchId)));
  return [...(inherit?[['','Как в заказе']]:[]),...employees.map(e=>[e.id,e.name+(e.archived?' · архив':'')])];
}
function validateItemEmployees(o,previous=null){
  for(const item of o.items||[]){
    const old=previous?.items.find(i=>i.id===item.id),assigned=Object.hasOwn(item,'employee')?(item.employee||o.employee):(old?.employee||previous?.employee||o.employee);
    if(!assigned&&o.status==='draft')continue;
    const employee=S.employees.find(e=>e.id===assigned);
    if(!employee)return 'Выберите ответственного сотрудника для каждого товара';
    if(old&&(old.employee||previous.employee)===assigned)continue;
    if(employee.archived||employee.role!=='Администратор'&&!employeeHasBranch(employee,item.branch||o.branch))return 'Ответственный за товар должен иметь доступ к его филиалу';
  }
  return '';
}
function itemOnlyModal(oid,iid=''){
  const o=order(oid);if(!o)return;
  if(o.deletedAt||o.status==='closed')return toast('Сначала верните заказ в работу.');
  const existing=iid?o.items.find(item=>item.id===iid):null;
  if(iid&&!existing)return;
  if(existing&&lockedOrderItem(o,iid))return toast('Обработанный товар доступен только для просмотра.');
  const isNew=!existing;
  const itemPaymentDraft={};
  let working=structuredClone(existing||blankItem());
  if(isNew&&o.type==='consign')working.consignTermDays='';
  working.branch=working.branch||o.branch;
  const current=emp(ui.employee);
  working.employee=working.employee||(isNew&&!current.archived&&(current.role==='Администратор'||employeeHasBranch(current,working.branch))?ui.employee:o.employee);
  const title=isNew?'Добавить товар в заказ #'+o.no:'Редактировать товар';
  const body=()=>`<form id="itemOnlyForm" class="stack"><div class="notice">Здесь настраивается только товар. Данные клиента и заказа остаются без изменений.</div><div class="formgrid">${field('Наименование товара','i_name',working.name,'text',true)}${selectField('Категория','i_category',S.categories.filter(x=>!x.archived||x.name===working.category).map(x=>[x.name,x.archived?'Архивная категория · '+x.name:x.name]),working.category)}${field('Серийный номер','i_serial',working.serial)}${selectField('Ответственный за товар','i_employee',itemEmployeeOptions(o,working),working.employee,true)}${itemBatchFields(o,working,'i_',o.type==='pledge'?'Сумма выплаты клиенту':'Сумма скупки')}${(S.storage.some(store=>store.branch===o.branch)||working.storage)?selectField('Место хранения','i_storage',S.storage.filter(store=>store.branch===o.branch&&(!store.archived||store.name===working.storage)).map(store=>[store.name,store.archived?'Архивное место · '+store.name:store.name]),working.storage):''}${field('Описание и комплектация','i_description',working.description)}${o.type!=='pledge'?field('Характеристики','i_specs',working.specs):''}${field('Предупреждение','i_comment',working.comment)}${customFields(o.type,working.custom,'io_')}<div class="full"><label class="file-upload-field">Фотографии товара<input id="itemOnlyPhotos" type="file" accept="image/*" multiple></label>${editablePhotoGallery(working,0)}${orderPhotoLimitNote}</div></div>${isNew&&needsIntakeTerms(o)?intakeTermsFields():''}<div id="itemOnlyError" class="formerror" role="alert"></div></form>`;
  modal(title,body(),`<button class="btn primary" id="saveItemOnly">${ico('check')} ${isNew?'Добавить товар':'Сохранить товар'}</button>`,()=>{
    bindItemBatchFields();bindIntakeTariff();
    const itemForm=$('#itemOnlyForm');
    const allItems=()=>isNew?[...o.items,working]:o.items.map(item=>item.id===iid?working:item);
    bindEditablePhotoRemoval(itemForm,()=>working);
    $('#itemOnlyPhotos').onchange=async event=>{
      const input=event.target,anchor=input.closest('label');
      const files=[...input.files].filter(file=>file.type.startsWith('image/'));
      if(!files.length)return;
      const bytes=sum(files.map(file=>file.size));
      try{
        checkAdditionalOrderPhotos(allItems(),bytes);
        const images=await readCardInputFiles(files,anchor);
        if(!itemForm.isConnected)return;
        checkAdditionalOrderPhotos(allItems(),bytes);
        working.photos.push(...images);
        markFormDirty();
        updateEditablePhotos(itemForm,working,0);
      }catch(error){showOrderPhotoError(anchor,error);}
      finally{input.value='';}
    };
    watchOrderFields(itemForm,isNew?o.items.length+1:o.items.indexOf(existing)+1);
    $('#saveItemOnly').onclick=async()=>{
      const wasBlocked=globalThis.CRMServer?.saveBlocked?.();
      if(cardFileReads){reportFormFailure(itemForm,o,'files');toast('Подождите, пока будут прочитаны файлы.',true);return;}
      if(order(oid)!==o||o.deletedAt||o.status==='closed'||existing&&lockedOrderItem(o,iid)){
        return showOrderFailure(itemForm,o,'Заказ изменился. Откройте карточку заново.');
      }
      try{
      const form=$('#itemOnlyForm');if(!form.reportValidity())return reportInvalidField(form,o);const data=Object.fromEntries(formWithDefaults(form)),quantity=parseQuantityInput(data.i_quantity===undefined?working.quantity:data.i_quantity);if(quantity===null||quantity<1||quantity>1000000){return showOrderFailure(itemForm,o,'Количество товара должно быть целым числом от 1 до 1 000 000.');}const cost=o.type==='consign'?0:moneyInputValue(data.i_cost),price=o.type==='pledge'?0:moneyInputValue(data.i_price);working={...working,batchMode:batchModeFromForm(working,data.i_batchMode,quantity),name:String(data.i_name||'').trim(),category:String(data.i_category||''),serial:String(data.i_serial||'').trim(),employee:String(data.i_employee||working.employee||o.employee),cost,price,unitCost:cost,unitPrice:price,commissionType:String(data.i_commissionType||working.commissionType||'percent'),commission:moneyInputValue(data.i_commission),quantity,storage:String(data.i_storage||''),description:String(data.i_description||''),specs:String(data.i_specs||''),comment:String(data.i_comment||'')};delete working.quantityInput;working.custom=working.custom||{};for(const [key,value] of Object.entries(data))if(key.startsWith('io_'))working.custom[key.slice(3)]=value;
      if(o.type==='pledge'&&data.i_pledgeCostMode)setPledgePayoutInput(working,data.i_batchMode==='true'?data.i_pledgeCostMode:'single',data.i_cost);
      if(Object.hasOwn(data,'i_advance')){working.advanceTotal=data.i_advance;delete working.advance;}
      if(o.type==='consign'&&Object.hasOwn(data,'i_consignTermDays'))working.consignTermDays=data.i_consignTermDays;
      const candidate={...o,items:[working]};
      const error=validateOrderItemFields(candidate)||validateItemEmployees(candidate,o)||validateConsignIntake(candidate);
      if(isNew)working.availableQuantity=quantity;
      if(error){return showOrderFailure(itemForm,o,error);}
      if(!fitsOrderPhotoLimit(allItems(),o.items))throw Error(ORDER_PHOTO_LIMIT_MESSAGE);
      if(isNew){
        working.branch=o.branch;
        const next=structuredClone(o);
        working.purchasePending=['buy','pledge'].includes(o.type);
        const method='cash';
        delete working.paymentMethod;
        next.items.push(working);
        if(needsIntakeTerms(o)){
          next.newCommissionTerms=readIntakeTerms(data);
          newCommissionPeriod(o,next.newCommissionTerms);
        }
        if(o.status!=='draft'&&working.purchasePending&&itemTotalCost(working)>0){
          if(!can('payout')){return showOrderFailure(itemForm,o,'Для выплаты нужно право на выплаты клиентам.');}
          return additionalItemPaymentModal(next,[working],method);
        }
        if(o.status!=='draft'&&creationAdvanceLines(next).length){
          if(!can('payout')){return showOrderFailure(itemForm,o,'Для выплаты аванса нужно право на выплаты клиентам.');}
          return creationPaymentModal(next,itemPaymentDraft);
        }
        return await commitOrder(next,o.status==='draft');
      }
      const next=structuredClone(o);
      working.quantityInput=String(quantity);
      next.items[next.items.findIndex(item=>item.id===iid)]=working;
      const changeError=reconcileItemQuantityChanges(next.items,o)||validateExistingItemEdits(next,o);
      if(changeError){return showOrderFailure(itemForm,o,changeError);}
      const funded=addedOrderFundingItems(next,o);
      if(funded.length){
        if(!can('payout')){return showOrderFailure(itemForm,o,'Для выплаты нужно право на выплаты клиентам.');}
        return additionalItemPaymentModal(next,funded);
      }
      if(o.status!=='draft'&&creationAdvanceLines(next,o).length){
        if(!can('payout')){return showOrderFailure(itemForm,o,'Для выплаты аванса нужно право на выплаты клиентам.');}
        return creationPaymentModal(next,itemPaymentDraft);
      }
      await commitOrder(next,o.status==='draft');
      }catch(error){$('#itemOnlyError').textContent=error.message;reportCommitError(itemForm,o,error,wasBlocked);}
    };
  },'medium','item-only:'+oid+':'+(iid||'new'));
}

function bindClientMatchChoices(){$$('[data-client-match]').forEach(b=>b.onclick=()=>{const match=client(b.dataset.clientMatch);if(!match?.id)return;readDraft();draft.client=match.id;draft.clientData=structuredClone(match);markFormDirty();renderOrderForm()})}
function clientIdentityFields(c){
  const notes=`${field('Дополнительная информация','c_info',c.info)}${field('Предупреждение','c_warning',c.warning)}`;
  if(c.type==='Юридическое лицо')return `${field('Название организации','c_company',c.company)}${field('ИНН','c_inn',c.inn)}${field('КПП','c_kpp',c.kpp)}${field('ОГРН','c_ogrn',c.ogrn)}${field('Юридический адрес','c_legal',c.legal)}${field('Почтовый адрес','c_post',c.post)}${field('Представитель и должность','c_representative',c.representative)}${field('Основание полномочий','c_authority',c.authority)}${field('Расчётный счёт','c_account',c.account)}${field('Банк / БИК / корреспондентский счёт','c_bank',c.bank)}${notes}`;
  return `${field('Серия и номер паспорта','c_passport',c.passport)}${field('Кем выдан','c_issued',c.issued)}${field('Дата выдачи','c_issuedDate',c.issuedDate,'date')}${field('Код подразделения','c_code',c.code)}${field('Адрес регистрации','c_address',c.address)}${field('Адрес проживания','c_living',c.living)}${notes}`;
}
function clearIncompatibleClientFields(c){
  const keys=c.type==='Юридическое лицо'?['passport','issued','issuedDate','code','address','living']:['company','inn','kpp','ogrn','legal','post','representative','authority','account','bank'];
  keys.forEach(key=>{c[key]=''});
}
function bindBirthDateFields(){
  $$('[data-birth-date]').forEach(input=>{
    const normalize=()=>{
      const value=String(input.value||''),match=value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      if(!match){if(/^\d{5,}/.test(value))input.value=value.slice(0,10);return;}
      const year=Number(match[1]);
      if(year<1||year>9999||value>today)input.value='';
    };
    input.min='0001-01-01';input.max=today;if(input.addEventListener){input.addEventListener('input',normalize);input.addEventListener('change',normalize);}normalize();
  });
}
function renderOrderForm(){const o=draft,c=o.clientData,wasDirty=formDirty,saved=order(o.id);if(saved?.status==='closed')return openOrder(o.id);modal(`${selected?'Редактировать':'Новый заказ'} · ${types[o.type]}`,`${saved?'<div class="notice amber" data-photo-retry role="status" hidden></div>':''}<form id="orderForm"><div class="creation-layout"><div><div class="section"><div class="section-title"><span class="order-form-section-icon order-form-section-icon-client" aria-hidden="true"></span><h3>Клиент</h3></div><div class="formgrid">${clientPhoneField(c)}${field('Фамилия, имя и отчество','c_name',c.name,'text',true)}${clientMatchMarkup(c.noPhone?[]:o.client?[client(o.client)]:findClientsByPhone(c.phone),!o.client&&!validOrderPhone(c.phone))}${selectField('Тип клиента','c_type',['Физическое лицо','Юридическое лицо'],c.type)}${field('Дата рождения','c_birthday',c.birthday,'date',false,'min=\"0001-01-01\" max=\"'+today+'\" data-birth-date=\"true\"')}${selectField('Откуда о нас узнали','c_source',clientSourceOptions(c.source),c.source)}<div class="full"><details><summary style="cursor:pointer;color:var(--blue);font-size:12px">Паспорт, адрес и дополнительные данные</summary><div class="formgrid" style="margin-top:15px">${clientIdentityFields(c)}<label class="full file-upload-field">Фото клиента и файлы<input id="clientFiles" type="file" multiple accept="image/*,.pdf,.docx"><small>${(c.files||[]).map(f=>esc(f.name)).join(', ')}</small></label></div></details></div>${customFields('client',c.custom,'cx_')}</div></div><div class="section"><div class="section-title"><span class="order-form-section-icon order-form-section-icon-goods" aria-hidden="true"></span><h3>${o.type==='pledge'?'Товары на комиссии':'Товары'}</h3><span class="grow"></span><button type="button" class="btn small" id="addItem">${ico('plus')} Добавить товар</button></div>${o.items.map((i,n)=>lockedOrderItem(saved,i.id)?finishedItemMarkup(i,n):`<div class="item-block" data-item="${i.id}"><div class="item-top"><h3>Товар ${n+1}</h3>${n&&(!order(o.id)?.items.some(saved=>saved.id===i.id)||can('itemDelete'))?`<button type="button" data-remove-item="${n}" class="iconbtn" aria-label="Удалить товар">${ico('trash')}</button>`:''}</div><div class="formgrid">${field('Наименование товара','i'+n+'_name',i.name,'text',true)}${selectField('Категория','i'+n+'_category',S.categories.filter(x=>!x.archived||x.name===i.category).map(x=>[x.name,x.archived?'Архивный раздел · '+x.name:x.name]),i.category)}${field('Серийный номер','i'+n+'_serial',i.serial)}${selectField('Ответственный за товар','i'+n+'_employee',itemEmployeeOptions(o,i,true),i.employee||'')}${itemBatchFields(o,i,'i'+n+'_',o.type==='pledge'?'Сумма выплаты клиенту':'Сумма скупки')}${(S.storage.some(s=>s.branch===ui.branch)||i.storage)?selectField('Место хранения','i'+n+'_storage',S.storage.filter(s=>s.branch===ui.branch&&(!s.archived||s.name===i.storage)).map(s=>[s.name,s.archived?'Архивное место · '+s.name:s.name]),i.storage):''}${field('Описание и комплектация','i'+n+'_description',i.description)}${o.type!=='pledge'?field('Характеристики','i'+n+'_specs',i.specs):''}${field('Предупреждение','i'+n+'_comment',i.comment)}${customFields(o.type,i.custom,'ix'+n+'_')}<div class="full"><label class="upload-zone" data-drop="${n}">${ico('image')} Добавить фотографии или перетащить сюда<input class="file-input" data-photos="${n}" type="file" accept="image/*" multiple></label>${editablePhotoGallery(i,n)}<button class="link" type="button" data-camera="${n}" style="margin-top:8px;font-size:11px">${ico('camera')} Сделать фото с камеры</button>${orderPhotoLimitNote}</div></div></div>`).join('')}</div>${needsIntakeTerms(saved)?(o.items.some(item=>!saved.items.some(old=>old.id===item.id))?intakeTermsFields(o.newCommissionTerms):''):o.type==='pledge'?`<div class="section"><div class="section-title">${ico('clock')}<h3>Условия комиссии</h3></div><div class="notice">Один тариф на весь заказ. Неполные сутки округляются вверх. Период 24 часа используется для расчёта.</div><div class="formgrid">${field('Начало комиссии','start',orderDateInput(o.start),'datetime-local',true)}${field('Окончание комиссии','end',orderDateInput(o.end),'datetime-local',true)}${selectField('Готовый тариф','tariffPreset',[['','Произвольно'],...S.tariffs.filter(t=>!t.archived||t.value===o.tariff).map(t=>[t.value,t.archived?'Архивный тариф · '+t.name:t.name])],o.tariff)}${field('Тариф на заказ, ₽ / сутки','tariff',o.tariff,'number',true,'min="0"')}</div></div>`:''}<div class="section"><div class="section-title">${ico('user')}<h3>Оформление заказа</h3></div><div class="formgrid">${selectField('Ответственный сотрудник','employee',[['','Выберите сотрудника'],...S.employees.filter(e=>employeeHasBranch(e,ui.branch)||e.id===o.employee).map(e=>[e.id,e.archived?'Архивный сотрудник · '+e.name:e.name])],o.employee,true)}${customFields('order',o.custom)}</div></div>${selected&&o.type!=='consign'?'<div class="notice">Сохранение изменений карточки не проводит повторную выплату. Уже выданные деньги отражены в финансовых операциях заказа.</div>':''}<div id="formError" class="formerror"></div></div><aside class="creation-comments"><h3>Комментарии к заказу</h3><p class="muted" style="margin:12px 0">Информация для коллег о клиенте и приёме товара.</p><label>Комментарий<textarea name="comment" placeholder="Что важно знать по этому заказу">${esc(o.pendingComment||'')}</textarea></label><small style="display:block;margin-top:10px">Сохранится вместе с заказом, с автором и временем.</small></aside></div></form>`,`<span class="muted">№ ${o.no} · ${esc(branch(ui.branch).name)}</span>${selected&&isadmin()?'<button type="button" class="btn danger" id="deleteEditingOrder">Удалить карточку</button>':''}<button class="btn primary" id="saveOrder">${ico('check')} ${creationFundingRequired(o)?'Далее: выплата':selected?'Сохранить изменения':'Создать заказ'}</button>`,()=>{formDirty=wasDirty;if(saved){mountPhotoRetry(o.id);renderOrderPhotoProgress(o.id);}watchOrderFields($('#orderForm'));$('#orderForm').oninput=markFormDirty;$('#orderForm').onchange=markFormDirty;$('#orderForm').onsubmit=e=>e.preventDefault();bindClientPhoneOptional();bindClientMatchChoices();bindBirthDateFields();bindItemBatchFields();bindIntakeTariff();const clientType=$('#orderForm [name=c_type]');if(clientType)clientType.onchange=()=>{readDraft();clearIncompatibleClientFields(draft.clientData);markFormDirty();renderOrderForm()};if($('#deleteEditingOrder'))$('#deleteEditingOrder').onclick=()=>deleteOrder(o.id);$('#addItem').onclick=()=>{readDraft();markFormDirty();draft.items.push(draft.type==='consign'?{...blankItem(),consignTermDays:''}:blankItem());renderOrderForm()};$$('[data-remove-item]').forEach(b=>b.onclick=()=>{readDraft();markFormDirty();draft.items.splice(+b.dataset.removeItem,1);renderOrderForm()});$('#orderForm [name=c_phone]').oninput=e=>{if($('#orderForm [name=c_noPhone]').checked){e.target.value='';draft.clientData.phone='';return;}readDraft();markFormDirty();const matches=findClientsByPhone(e.target.value);if(matches.length===1&&!selected&&validOrderPhone(e.target.value)){const match=matches[0];if(draft.client!==match.id){draft.client=match.id;draft.clientData={...structuredClone(match),noPhone:false};renderOrderForm();return}}else if(draft.client&&!selected){draft.client='';draft.clientData=blankOrderClient(e.target.value);renderOrderForm();$('#clientPhone')?.focus();return;}const box=$('#clientMatch');if(box){box.outerHTML=clientMatchMarkup(matches,!validOrderPhone(e.target.value));bindClientMatchChoices()}};$('#clientFiles').onchange=addClientFiles;const preset=$('#orderForm [name=tariffPreset]'),tariffInput=$('#orderForm [name=tariff]'),syncTariff=()=>{const custom=!preset||preset.value==='';if(tariffInput){tariffInput.readOnly=!custom;tariffInput.classList.toggle('readonly',!custom);tariffInput.title=custom?'Введите произвольную сумму':'Сумма готового тарифа'}};if(preset){preset.onchange=e=>{const value=tariffValue({value:e.target.value});if(!e.target.value){markFormDirty();syncTariff();return}if(Number.isFinite(value)&&value>=0){tariffInput.value=numberInputValue(value);draft.tariff=value;markFormDirty();syncTariff()}};syncTariff()};$('#saveOrder').onclick=()=>saveOrder(false);$$('[data-photos]').forEach(el=>el.onchange=async()=>addPhotos(+el.dataset.photos,el.files));$$('[data-drop]').forEach(el=>{el.ondragover=e=>{e.preventDefault();el.style.background='#eaf1ff'};el.ondragleave=()=>el.style.background='';el.ondrop=e=>{e.preventDefault();addPhotos(+el.dataset.drop,e.dataTransfer.files)}});bindEditablePhotoRemoval($('#orderForm'),index=>draft?.items[index]);$$('[data-camera]').forEach(b=>b.onclick=()=>{readDraft();camera(+b.dataset.camera)})},'wide','edit-order:'+o.id)}
function readDraft(){const previousQuantities=(draft.items||[]).map(item=>({quantity:itemQuantity(item),available:itemAvailableQuantity(item)}));let d=formWithDefaults($('#orderForm'));if(d.get('cycleStart')!==null&&d.get('cycleStart')!==undefined)draft.newCommissionTerms=readIntakeTerms(Object.fromEntries(d));for(let[k,v]of d){if(['cycleStart','cycleEnd','cycleTariff','cyclePreset'].includes(k))continue;if(k.startsWith('cx_'))draft.clientData.custom[k.slice(3)]=v;else if(k.startsWith('c_'))draft.clientData[k.slice(2)]=v;else if(/^ix\d+_/.test(k)){let m=k.match(/^ix(\d+)_(.+)$/);draft.items[+m[1]].custom[m[2]]=v}else if(/^i\d+_/.test(k)){let m=k.match(/^i(\d+)_(.+)$/),item=draft.items[+m[1]],key=m[2];if(key==='cost'||key==='price'){const unitKey=key==='cost'?'unitCost':'unitPrice';item[key]=moneyInputValue(v);item[unitKey]=item[key]}else if(key==='batchMode')item.batchMode=batchModeFromForm(item,v,parseQuantityInput(d.get('i'+m[1]+'_quantity'))??itemQuantity(item));else if(key==='commission')item.commission=moneyInputValue(v);else if(key==='advance'){item.advanceTotal=v;delete item.advance;}else if(key==='quantity'){item.quantityInput=String(v);const parsed=parseQuantityInput(v);if(parsed!==null&&parsed>=1&&parsed<=1000000)item.quantity=parsed;}else item[key]=v}else if(k.startsWith('x_'))draft.custom[k.slice(2)]=v;else if(k!=='comment'&&k!=='tariffPreset'){if(k==='tariff')draft.tariff=moneyInputValue(d.get('tariffPreset')||v);else if(k==='start'||k==='end'){if(v!==orderDateInput(draft[k]))draft[k]=v&&Number.isFinite(Date.parse(v))?new Date(v).toISOString():v}else draft[k]=v}}if(draft.type==='pledge')draft.items.forEach((item,index)=>{
  const mode=d.get('i'+index+'_pledgeCostMode');
  if(mode)setPledgePayoutInput(item,d.get('i'+index+'_batchMode')==='true'?mode:'single',d.get('i'+index+'_cost'));
});
if(draft.items)draft.items.forEach((item,index)=>{const previous=previousQuantities[index],sold=previous?previous.quantity-previous.available:0;if(previous&&itemQuantity(item)!==previous.quantity)item.availableQuantity=Math.max(0,itemQuantity(item)-sold);});if(draft.type==='consign')draft.items.forEach(item=>{if(!lockedOrderItem(order(draft.id),item.id)){item.cost=0;item.unitCost=0;}});draft.clientData.noPhone=d.get('c_noPhone')==='on';if(draft.clientData.noPhone)draft.clientData.phone='';draft.pendingComment=d.get('comment')}
let cardFileReads=0;
let cardFileCommitPending=false;
function createPhotoProgressNode(){
  const node=document.createElement('div');
  node.className='photo-upload-progress';
  node.hidden=true;
  node.innerHTML='<progress max="100" aria-label="Ход загрузки фото"></progress><span class="photo-upload-label" role="status"></span><span class="photo-upload-percent" aria-hidden="true"></span>';
  return node;
}
function paintPhotoProgress(node,state){
  if(!node)return;
  node.hidden=!state;
  if(!state)return;
  node.dataset.state=state.tone;
  const bar=node.querySelector('progress'),label=node.querySelector('.photo-upload-label');
  if(Number.isFinite(state.value))bar.value=state.value;
  else bar.removeAttribute('value');
  if(label.textContent!==state.label)label.textContent=state.label;
  node.querySelector('.photo-upload-percent').textContent=state.percent&&Number.isFinite(state.value)?state.value+'%':'';
}
function pickerPhotoProgress(anchor){
  if(!anchor)return null;
  if(anchor.nextElementSibling?.matches('[data-picker-photo-progress]'))return anchor.nextElementSibling;
  const node=createPhotoProgressNode();
  node.dataset.pickerPhotoProgress='';
  anchor.after(node);
  return node;
}
function photoReady(anchor){
  paintPhotoProgress(pickerPhotoProgress(anchor),{label:'Фото добавлено',tone:'done',value:100});
}

const orderPhotoProgress=new Map();
function renderOrderPhotoProgress(id){
  const footer=$('#overlay .modalfoot'),detail=$('#overlay .detail-main'),host=footer||detail;
  if(!host)return;
  let node=host.querySelector(':scope > [data-order-photo-progress]');
  const state=orderPhotoProgress.get(id);
  if(!node&&state){
    node=createPhotoProgressNode();
    node.dataset.orderPhotoProgress='';
    const actions=detail?.querySelector('.detail-actions');
    if(!footer&&actions)actions.after(node);
    else host.prepend(node);
  }
  paintPhotoProgress(node,state);
}
function beginOrderPhotoProgress(id,total){
  if(!total)return null;
  const context=currentModal;
  const visible=()=>currentModal&&(currentModal===context||currentModal.key==='order:'+id||currentModal.key==='edit-order:'+id);
  let completed=0;
  function set(label,tone,value,percent=false){
    const state={label,tone,value,percent};
    orderPhotoProgress.set(id,state);
    if(visible())renderOrderPhotoProgress(id);
    if(tone!=='active')setTimeout(()=>{
      if(orderPhotoProgress.get(id)!==state)return;
      orderPhotoProgress.delete(id);
      if(visible())renderOrderPhotoProgress(id);
    },15000);
  }
  const percent=fraction=>Math.min(99,Math.floor((completed+fraction)*100/total));
  const working=(loaded=0,size=1)=>{
    const value=percent(size>0?Math.min(1,loaded/size):0);
    set('Загрузка фото…','active',value||null,true);
  };
  working();
  return {
    onProgress:working,
    uploaded(){completed++;working();},
    confirming(label){set(label,'active',percent(0));},
    finish(saved){
      if(saved===total)set('Загрузка фото завершена','done',100);
      else set('Загружено '+saved+' из '+total+' фото','warning',Math.round(saved*100/total));
    },
    fail(){set('Фото пока не прикреплены','warning',0);}
  };
}

const ORDER_PHOTO_MAX_BYTES=50*1024*1024;
const ORDER_PHOTO_LIMIT_MESSAGE='На все фото товаров в карточке заказа отведено до 50 МБ.';
const orderPhotoLimitNote='<small class="order-photo-limit">Фото товаров в заказе — до 50 МБ суммарно.</small>';

function orderPhotoSizes(items){
  const sizes=new Map();
  for(const item of items||[]){
    for(const photo of item.photos||[]){
      const ref=cardAttachmentReference(photo);
      let key,bytes;
      if(ref){key=ref.blobId;bytes=ref.size;}
      else if(photo?.blob instanceof Blob){key=photo.uploadId||photo.blob;bytes=photo.blob.size;}
      else{
        const src=cardAttachmentUrl(photo),comma=src.indexOf(',');
        if(!src.startsWith('data:')||comma<0)continue;
        key=photo?.uploadId||src;
        const content=src.slice(comma+1);
        if(/;base64/i.test(src.slice(0,comma))){
          bytes=Math.floor(content.replace(/[\r\n\t =]/g,'').length*3/4);
        }else{
          bytes=new TextEncoder().encode(content).length-2*(content.match(/%[a-f0-9]{2}/gi)?.length||0);
        }
      }
      sizes.set(key,Math.max(sizes.get(key)||0,bytes));
    }
  }
  return sizes;
}
function orderPhotoBytes(items){return sum([...orderPhotoSizes(items).values()]);}
function checkAdditionalOrderPhotos(items,newBytes){
  if(newBytes>0&&orderPhotoBytes(items)+newBytes>ORDER_PHOTO_MAX_BYTES){
    throw Error(ORDER_PHOTO_LIMIT_MESSAGE);
  }
}
function fitsOrderPhotoLimit(items,previous){
  const next=orderPhotoSizes(items);
  if(sum([...next.values()])<=ORDER_PHOTO_MAX_BYTES)return true;
  const old=orderPhotoSizes(previous);
  return [...next].every(([key,size])=>old.get(key)===size);
}
function editablePhotoThumbnails(photos){
  return (photos||[]).map((photo,index)=>`<div class="order-photo-thumbnail">
    <img src="${esc(cardAttachmentUrl(photo))}" alt="Фото товара ${index+1}">
    <button type="button" class="order-photo-remove" data-remove-order-photo="${index}" aria-label="Удалить фото ${index+1}" title="Удалить фото">${ico('close')}</button>
  </div>`).join('');
}
function editablePhotoGallery(item,index){
  return `<div class="photos order-photo-gallery" data-photo-gallery="${index}">${editablePhotoThumbnails(item.photos)}</div>`;
}
function updateEditablePhotos(form,item,index){
  const gallery=form?.querySelector('[data-photo-gallery="'+index+'"]');
  if(gallery)gallery.innerHTML=editablePhotoThumbnails(item.photos);
  return gallery;
}
function bindEditablePhotoRemoval(form,findItem){
  form.addEventListener('click',event=>{
    const remove=event.target.closest('[data-remove-order-photo]');
    if(!remove||!form.contains(remove))return;
    const gallery=remove.closest('[data-photo-gallery]'),index=Number(gallery.dataset.photoGallery);
    const item=findItem(index),photoIndex=Number(remove.dataset.removeOrderPhoto);
    if(!item?.photos?.[photoIndex])return;
    item.photos.splice(photoIndex,1);
    markFormDirty();
    updateEditablePhotos(form,item,index);
    const picker=gallery.parentElement.querySelector('[data-drop],.file-upload-field');
    if(picker?.nextElementSibling?.matches('[data-picker-photo-progress]'))paintPhotoProgress(picker.nextElementSibling,null);
    const remaining=gallery.querySelectorAll('[data-remove-order-photo]');
    (remaining[Math.min(photoIndex,remaining.length-1)]||picker?.querySelector('input'))?.focus({preventScroll:true});
  });
}

const CARD_FILE_MAX_BYTES=100*1024*1024;
async function readCardInputFiles(files,anchor){
  const photoCount=files.filter(file=>file.type.startsWith('image/')).length;
  const node=photoCount?pickerPhotoProgress(anchor):null;
  let ready=0;
  paintPhotoProgress(node,{label:'Подготовка фото…',tone:'active'});
  cardFileReads++;
  try{
    const entries=[];
    for(const file of files){
      if(file.size>CARD_FILE_MAX_BYTES)throw Error('Размер файла должен быть не больше 100 МБ.');
      if(globalThis.CRMServer?.mode==='mysql'&&!file.type.startsWith('image/')){
        entries.push({name:file.name,blob:file});
        continue;
      }
      const data=await new Promise((resolve,reject)=>{
        const reader=new FileReader();
        reader.onload=()=>resolve(reader.result);
        reader.onerror=()=>reject(Error('Не удалось прочитать файл.'));
        if(file.type.startsWith('image/'))reader.onprogress=event=>{
          if(!event.lengthComputable||!event.total)return;
          const value=Math.min(99,Math.floor((ready+event.loaded/event.total)*100/photoCount));
          paintPhotoProgress(node,{label:'Подготовка фото…',tone:'active',value});
        };
        reader.readAsDataURL(file);
      });
      const image=file.type.startsWith('image/');
      if(image)ready++;
      entries.push(image?localCardPhoto(data,file.name):{name:file.name,data});
    }
    paintPhotoProgress(node,{label:'Фото добавлено',tone:'done',value:100});
    return entries;
  }catch(error){
    paintPhotoProgress(node,{label:'Не удалось подготовить фото',tone:'warning',value:0});
    throw error;
  }finally{cardFileReads--;}
}
async function addClientFiles(event){
  const input=event.target,clientData=draft?.clientData;
  if(!clientData)return;
  markFormDirty();
  try{
    const entries=await readCardInputFiles([...input.files],input.closest('label'));
    if(draft?.clientData!==clientData)return;
    clientData.files.push(...entries);
    const note=$('#clientFiles')?.parentElement?.querySelector('small');
    if(note)note.textContent=clientData.files.map(file=>file.name).join(', ');
    toast('Файлы клиента добавлены');
  }catch(error){toast(error.message,true);}
  finally{input.value='';}
}
function showOrderPhotoError(anchor,error){
  const message=error?.message||'Не удалось добавить фото.';
  paintPhotoProgress(pickerPhotoProgress(anchor),{label:message,tone:'warning',value:0});
  toast(message,true);
}
async function addPhotos(index,files){
  const form=$('#orderForm'),editing=draft,item=editing?.items[index];
  if(!form||!item)return;
  const selected=[...files].filter(file=>file.type.startsWith('image/'));
  if(!selected.length)return;
  const anchor=form.querySelector('[data-drop="'+index+'"]');
  const bytes=sum(selected.map(file=>file.size));
  try{
    checkAdditionalOrderPhotos(editing.items,bytes);
    const entries=await readCardInputFiles(selected,anchor);
    if(draft!==editing||!form.isConnected||!editing.items.includes(item))return;
    checkAdditionalOrderPhotos(editing.items,bytes);
    item.photos.push(...entries);
    markFormDirty();
    updateEditablePhotos(form,item,editing.items.indexOf(item));
  }catch(error){showOrderPhotoError(anchor,error);}
  finally{
    const input=anchor?.querySelector('input');
    if(input)input.value='';
  }
}
function localCardPhoto(data,name){
  return {data,name,uploadId:'crm-file-'+crypto.randomUUID()};
}
function cardSourceBlob(data){
  const comma=data.indexOf(',');
  if(comma<0)throw Error('Не удалось прочитать содержимое вложения.');
  const header=data.slice(5,comma),content=data.slice(comma+1),type=header.split(';')[0]||'application/octet-stream';
  if(!/;base64$/i.test(header))return new Blob([decodeURIComponent(content)],{type});
  const binary=atob(content),bytes=new Uint8Array(binary.length);
  for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
  return new Blob([bytes],{type});
}
function cardFileEntries(record,groups){
  return groups.flatMap(group=>(record?.[group]||[]).map((file,index)=>({record,group,index,file})));
}
function embeddedCardFiles(order,clientRecord){
  return [...(order?.items||[]).flatMap(item=>cardFileEntries(item,['photos'])),...cardFileEntries(clientRecord,['photos','files'])]
    .filter(({file})=>file?.blob instanceof Blob||/^data:/i.test(cardAttachmentUrl(file)));
}
function cardAttachmentDefaultName(entry,blob){
  const extension=({ 'image/jpeg':'jpg','image/svg+xml':'svg','application/pdf':'pdf' })[blob.type]
    ||blob.type.match(/^image\/([a-z0-9]+)$/i)?.[1];
  return attachmentName(entry.file,entry.group,entry.index)+(extension?'.'+extension:'');
}
function cardUploadSource(entry){
  const blob=entry.file?.blob instanceof Blob?entry.file.blob:cardSourceBlob(cardAttachmentUrl(entry.file));
  return {blob,name:entry.file?.name||cardAttachmentDefaultName(entry,blob)};
}
async function uploadCardEntry(entry){
  const {blob,name}=cardUploadSource(entry);
  return CRMTasksFiles.putCard(blob,name);
}
// Pending photos belong to this browser account and are not part of the order payload.
const pendingPhotoMemory=new Map(),photoRetryBusy=new Set();
const pendingPhotoKey=id=>CRMServer.employeeId+':'+id;
async function readPendingPhotos(id){
  const key=pendingPhotoKey(id);
  if(pendingPhotoMemory.has(key))return pendingPhotoMemory.get(key);
  return CRMTasksFiles.readOrderPhotos(id).catch(()=>[]);
}
async function writePendingPhotos(id,photos){
  const key=pendingPhotoKey(id);
  pendingPhotoMemory.set(key,photos);
  try{
    await CRMTasksFiles.storeOrderPhotos(id,photos);
    if(pendingPhotoMemory.get(key)===photos)pendingPhotoMemory.delete(key);
    return true;
  }catch{return false;}
}
async function rememberPendingPhotos(id,photos){
  const existing=await readPendingPhotos(id);
  const byId=new Map([...existing,...photos].map(photo=>[photo.blobId,photo]));
  return writePendingPhotos(id,[...byId.values()]);
}
function photoRetryTarget(orderRecord,clientRecord,photo){
  if(!orderRecord)return null;
  if(photo.itemId)return orderRecord.items.find(item=>item.id===photo.itemId);
  return orderRecord.client===photo.clientId?clientRecord:null;
}
function hasRetryPhoto(target,photo){
  return Boolean(target?.[photo.group]?.some(file=>cardAttachmentReference(file)?.blobId===photo.blobId));
}
function mountPhotoRetry(id,message='',focus=false){
  const panel=$('#overlay [data-photo-retry]');
  if(!panel||globalThis.CRMServer?.mode!=='mysql')return;
  void readPendingPhotos(id).then(photos=>{
    if(!panel.isConnected)return;
    panel.hidden=!photos.length;
    if(!photos.length){panel.replaceChildren();return;}
    const notice=message||'Не все фото загрузились. Сервер не ответил вовремя.';
    const local=pendingPhotoMemory.has(pendingPhotoKey(id))?' Повтор доступен, пока эта вкладка открыта.':'';
    const busy=photoRetryBusy.has(id);
    panel.innerHTML=`<div class="flex wrap between"><div><strong>${esc(busy?'Загружаем фотографии…':notice)}</strong><small style="display:block">Осталось фото: ${photos.length}.${esc(local)}</small></div><button class="btn small" type="button" data-retry-photo ${busy?'disabled':''}>Повторить загрузку</button></div>`;
    const button=panel.querySelector('button');
    button.onclick=()=>void retryOrderPhotos(id);
    if(focus&&!button.disabled)button.focus({preventScroll:true});
  });
}
async function retryOrderPhotos(id){
  if(photoRetryBusy.has(id)||!authorize('editOrderNotes',{orderId:id}))return;
  const actor=ui.employee,context=currentModal,backend=CRMServer;
  photoRetryBusy.add(id);
  mountPhotoRetry(id);
  let message='',refocus=false,progress=null;
  try{
    const photos=await readPendingPhotos(id);
    if(!photos.length)return;
    progress=beginOrderPhotoProgress(id,photos.length);
    const {state}=await backend.request('/api/v1/workspace');
    const confirmed=state.orders.find(row=>row.id===id&&!row.deletedAt);
    if(!confirmed)throw Error('Карточка ещё не подтверждена сервером. Повторите загрузку после сохранения.');
    const confirmedClient=state.clients.find(row=>row.id===confirmed.client);
    let photoBytes=orderPhotoBytes(confirmed.items);
    const attached=new Set(),uploaded=[];
    for(const photo of photos){
      const target=photoRetryTarget(confirmed,confirmedClient,photo);
      if(!target){
        message='Товар или клиент изменились. Эти фото пока не прикреплены.';
        continue;
      }
      if(hasRetryPhoto(target,photo)){attached.add(photo.blobId);progress.uploaded();continue;}
      if(photo.itemId&&photoBytes+photo.blob.size>ORDER_PHOTO_MAX_BYTES){
        message=ORDER_PHOTO_LIMIT_MESSAGE+' Удалите лишние фото и повторите загрузку.';
        continue;
      }
      try{
        let reference;
        try{
          reference=await CRMTasksFiles.putCard(photo.blob,photo.name,{blobId:photo.blobId,keepOnTimeout:true,onProgress:progress?.onProgress});
        }catch(error){
          if(error.code!=='permission_denied'||error.message!=='Файл недоступен.')throw error;
          // A new sign-in has a new upload owner. The still-unattached photo gets a new upload ID.
          photo.blobId='crm-file-'+crypto.randomUUID();
          await writePendingPhotos(id,photos);
          reference=await CRMTasksFiles.putCard(photo.blob,photo.name,{blobId:photo.blobId,keepOnTimeout:true,onProgress:progress?.onProgress});
        }
        uploaded.push({photo,reference});
        if(photo.itemId)photoBytes+=reference.size;
        progress.uploaded();
      }catch(error){
        if(CRMTasksFiles.isUploadTimeout(error)){
          message='Сервер снова не ответил вовремя. Повторите загрузку оставшихся фото.';
          break;
        }
        message='Не удалось загрузить часть фото. Можно повторить загрузку.';
      }
    }
    if(ui.employee!==actor||!authorize('editOrderNotes',{orderId:id}))throw Error('Карточка недоступна.');
    const current=order(id);
    if(!current||current.deletedAt)throw Error('Карточка недоступна.');
    const currentClient=client(current.client),changes=[];
    photoBytes=orderPhotoBytes(current.items);
    for(const {photo,reference} of uploaded){
      const target=photoRetryTarget(current,currentClient,photo);
      if(!target){message='Товар или клиент изменились. Эти фото пока не прикреплены.';continue;}
      if(hasRetryPhoto(target,photo))continue;
      if(photo.itemId&&photoBytes+reference.size>ORDER_PHOTO_MAX_BYTES){
        message=ORDER_PHOTO_LIMIT_MESSAGE+' Удалите лишние фото и повторите загрузку.';
        continue;
      }
      if(photo.itemId)photoBytes+=reference.size;
      changes.push({photo,reference,target});
    }
    if(changes.length){
      progress.confirming('Прикрепляем фото…');
      const before=beginOrderWrite();
      try{
        for(const {photo,reference,target} of changes)(target[photo.group]??=[]).push(reference);
        log('Фотографии загружены повторно',id,{orderEvent:true});
        finishOrderWrite(before,id);
      }catch(error){cancelOrderWrite(before);throw error;}
      await backend.whenSaved({latest:true});
      for(const {photo,reference} of changes){
        attached.add(photo.blobId);
        const editable=draft?.id===id?photoRetryTarget(draft,draft.clientData,photo):null;
        if(editable&&!hasRetryPhoto(editable,photo)){
          const others=(editable[photo.group]||[]).filter(file=>file?.uploadId!==photo.blobId);
          editable[photo.group]=[...others,reference];
        }
      }
    }
    const remaining=(await readPendingPhotos(id)).filter(photo=>!attached.has(photo.blobId));
    await writePendingPhotos(id,remaining);
    progress.finish(attached.size);
    if(!remaining.length){
      if(context===currentModal&&!formDirty&&!$('#orderForm'))openOrder(id);
      toast('Фотографии прикреплены к карточке.');
    }else{
      if(!message)message='Часть фото пока не прикреплена. Можно повторить загрузку.';
      refocus=true;
    }
  }catch(error){
    progress?.fail();
    message=CRMTasksFiles.isUploadTimeout(error)?'Сервер не ответил вовремя. Повторите загрузку фото.'
      : (error.retainedSave?'Фото загружены, но сервер не подтвердил прикрепление к карточке. Можно повторить.':error.message||'Не удалось прикрепить фото. Можно повторить.');
    refocus=true;
  }finally{
    photoRetryBusy.delete(id);
    if(context===currentModal)mountPhotoRetry(id,message,refocus);
  }
}
async function cleanupCardFiles(files){
  const references=files.map(cardAttachmentReference).filter(Boolean);
  if(!references.length)return;
  try{await CRMTasksFiles.removeBatch(references);}
  catch(_){ /* A referenced file is protected by the server even after an uncertain save. */ }
}
async function migrateLegacyCardFiles(){
  if(globalThis.CRMServer?.mode!=='mysql')return;
  const state=S,actor=ui.employee;
  const candidates=[...(state.orders||[]),...(state.deletedOrders||[])].flatMap(o=>embeddedCardFiles(o));
  for(const clientRecord of state.clients||[])candidates.push(...embeddedCardFiles(null,clientRecord));
  if(!candidates.length)return;
  const staged=[];
  let retainedSave=false;
  try{
    for(const entry of candidates){
      if(S!==state||ui.employee!==actor||formDirty)break;
      try{staged.push({...entry,remote:await uploadCardEntry(entry)});}
      catch(_){ /* Preserve the legacy data when an individual file cannot be uploaded. */ }
    }
    if(S!==state||ui.employee!==actor||formDirty)return;
    const records=new Set([...(S.clients||[]),...[...(S.orders||[]),...(S.deletedOrders||[])].flatMap(o=>o.items||[])]);
    const current=staged.filter(entry=>records.has(entry.record)&&entry.record[entry.group]?.[entry.index]===entry.file);
    if(!current.length)return;
    const snapshot=beginOrderWrite();
    try{
      for(const entry of current)entry.record[entry.group][entry.index]=entry.remote;
      finishOrderWrite(snapshot);
    }catch(error){cancelOrderWrite(snapshot);throw error;}
    await CRMServer.whenSaved();
    if(!formDirty&&!$('#overlay [role=dialog]'))render();
  }catch(error){
    retainedSave=Boolean(error.retainedSave);
    toast(error.message||'Не удалось перенести старые вложения.',true);
  }finally{
    if(!retainedSave)void cleanupCardFiles(staged.map(entry=>entry.remote));
  }
}
async function camera(index){
  const editing=draft,item=editing?.items[index],origin=currentModal;
  if(!item)return;
  let stream;
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:true});
    if(currentModal!==origin||draft!==editing||!editing.items.includes(item)){
      stream.getTracks().forEach(track=>track.stop());
      return;
    }
    window.camStream=stream;
    modal('Фотография товара','<video class="camera" id="cam" autoplay playsinline></video>',
      '<button type="button" class="btn primary" id="capture">Сделать снимок</button>',()=>{
        const video=$('#cam');
        video.srcObject=stream;
        $('#capture').onclick=()=>{
          if(!video.videoWidth)return toast('Подождите, пока загрузится изображение с камеры.');
          try{
            const canvas=document.createElement('canvas');
            canvas.width=video.videoWidth;canvas.height=video.videoHeight;
            canvas.getContext('2d').drawImage(video,0,0);
            const photo=localCardPhoto(canvas.toDataURL('image/jpeg',.8));
            checkAdditionalOrderPhotos(editing.items,orderPhotoBytes([{photos:[photo]}]));
            item.photos.push(photo);
            performBackModal();
            markFormDirty();
            updateEditablePhotos($('#orderForm'),item,index);
            photoReady($('#orderForm [data-drop="'+index+'"]'));
          }catch(error){
            performBackModal();
            showOrderPhotoError($('#orderForm [data-drop="'+index+'"]'),error);
          }
        };
      },'medium','camera:'+editing.id+':'+item.id);
  }catch{
    stream?.getTracks().forEach(track=>track.stop());
    toast('Камера недоступна. Разрешите доступ или загрузите фотографию.',true);
  }
}
function creationFundingRequired(o){
  const previous=order(o.id);
  return ['buy','pledge'].includes(o.type)&&(!previous||previous.status==='draft')&&!S.tx.some(t=>t.order===o.id&&isOperationalTx(t)&&['purchase','loan'].includes(t.kind));
}
function validateOrderItemFields(o,previous=order(o.id)){
  for(const item of o.items){
    if(lockedOrderItem(previous,item.id))continue;
    const saved=previous?.items.find(i=>i.id===item.id);
    const fundedIntake=!saved||previous.status==='draft'||saved.purchasePending||itemTotalCost(saved)>0;
    if(!String(item.name??'').trim())return 'Укажите наименование каждого товара.';
    if(o.type!=='consign'&&parseOrderMoney(item.pledgeBatchTotal??item.cost)===null)return 'Укажите неотрицательную сумму приёма каждого товара с точностью до копеек.';
    if(o.type==='pledge'&&fundedIntake&&parseOrderMoney(item.pledgeBatchTotal??item.cost)<=0)return item.pledgeBatchTotal!=null?'Сумма выплаты клиенту за всю партию должна быть больше нуля.':'Сумма выплаты клиенту за каждую единицу товара на комиссии должна быть больше нуля.';
    if(o.type!=='pledge'&&parseOrderMoney(item.price)===null)return 'Укажите неотрицательную цену на витрине с точностью до копеек.';
  }
  return '';
}
function itemFundingLines(items){
  return items.map(item=>({itemId:item.id,quantity:itemQuantity(item),amount:itemTotalCost(item)}));
}
function itemFundingBasis(o,item){
  if(!['pledge','buy'].includes(o.type))return null;
  const transferred=item.transferFunding;
  if(transferred?.quantity>0&&transferred.amount>0){
    const source=S.tx.find(t=>t.id===transferred.transactionId&&isOperationalTx(t)&&numericValue(t.amount)<0);
    if(source)return {source,quantity:transferred.quantity,total:transferred.amount};
  }
  const kind=o.type==='pledge'?'loan':'purchase';
  const txs=S.tx.filter(t=>t.order===o.id&&t.kind===kind&&isOperationalTx(t)&&numericValue(t.amount)<0);
  for(const source of txs){
    const line=source.fundingLines?.find(entry=>entry.itemId===item.id);
    if(line?.amount>0&&line.quantity>0)return {source,quantity:line.quantity,total:line.amount};
    if(source.fundingLines)continue;
    if(source.itemIds?.length===1&&source.itemIds[0]===item.id||
      !source.itemIds?.length&&o.items.length===1&&o.items[0].id===item.id){
      return {source,quantity:itemQuantity(item),total:roundMoney(-source.amount)};
    }
    if(source.itemIds?.includes(item.id)){
      const funded=o.items.filter(entry=>source.itemIds.includes(entry.id));
      if(funded.length===source.itemIds.length&&sumMoney(funded.map(entry=>itemTotalCost(entry)))===roundMoney(-source.amount)){
        return {source,quantity:itemQuantity(item),total:itemTotalCost(item)};
      }
    }
  }
  return null;
}
function itemHasFunding(o,item){
  if(o.type==='consign')return consignFundedItemIds(o).has(item.id);
  if(item.transferFunding&&itemFundingBasis(o,item))return true;
  return S.tx.some(t=>t.order===o.id&&isOperationalTx(t)&&t.kind===(o.type==='pledge'?'loan':'purchase')&&numericValue(t.amount)<0&&
    (t.fundingLines?t.fundingLines.some(line=>line.itemId===item.id&&line.amount>0):!t.itemIds?.length||t.itemIds.includes(item.id)));
}
function lockedOrderItem(o,id){
  const item=o?.items.find(entry=>entry.id===id);
  return !!item&&o.status!=='draft'&&(item.state!=='available'||itemAvailableQuantity(item)===0);
}
function finishedItemMarkup(item,index){
  return `<section class="item-block" data-item="${esc(item.id)}"><div class="item-top"><h3>Товар ${index+1}</h3><small>Только просмотр</small></div><strong>${esc(item.name)}</strong>${item.description?`<p>${esc(item.description)}</p>`:''}</section>`;
}
function validateExistingItemEdits(o,previous){
  if(previous?.status==='closed')return 'Заказ завершён. Сначала верните его в работу.';
  if(previous?.items.some(item=>!o.items.some(next=>next.id===item.id))&&!can('itemDelete'))return 'Нет права удалять сохранённые товары из заказа';
  if(!previous||previous.status==='draft')return '';
  if(previous.type==='consign'&&Number(o.consignTermDays||0)!==Number(previous.consignTermDays||0)&&!can('collect'))return 'Нет права изменять срок реализации';
  for(const original of previous.items){
    const edited=o.items.find(item=>item.id===original.id),funded=itemHasFunding(previous,original);
    const processed=itemQuantityHistory(previous,original.id)||itemProcessedQuantity(original,previous)>0||original.state!=='available';
    if(!edited&&(funded||processed))return 'Нельзя удалить оплаченный или обработанный товар из формы заказа. Используйте отдельную операцию в карточке.';
    if(edited&&o.type==='consign'&&Number(consignTermDays(o,edited))!==Number(consignTermDays(previous,original))&&!can('collect'))return 'Нет права изменять срок реализации';
    if(lockedOrderItem(previous,original.id)&&JSON.stringify(edited)!==JSON.stringify(original))return 'Обработанный товар доступен только для просмотра. Откройте карточку заново.';
    if(!edited||!funded)continue;
    if(itemQuantity(edited)!==itemQuantity(original)||itemTotalCost(edited)!==itemTotalCost(original)||numericValue(edited.cost)!==numericValue(original.cost)){
      return 'Количество и сумму уже оплаченного товара нельзя менять напрямую. Сначала оформите возврат выплаты.';
    }
  }
  return '';
}
function addedOrderFundingItems(o,previous=order(o.id)){
  if(!previous||previous.status==='draft'||!['buy','pledge'].includes(o.type))return [];
  const oldItems=new Map(previous.items.map(item=>[item.id,item]));
  return o.items.filter(item=>{
    const old=oldItems.get(item.id);
    return itemTotalCost(item)>0&&(!old||item.purchasePending||itemTotalCost(old)===0&&!itemHasFunding(previous,old));
  });
}
async function saveOrder(asDraft){
  const form=$('#orderForm'),wasBlocked=globalThis.CRMServer?.saveBlocked?.();
  const reject=(message,code)=>showOrderFailure(form,draft,message,code);
  if(cardFileReads){reportFormFailure(form,draft,'files');toast('Подождите, пока будут прочитаны файлы.',true);return;}
  if(!draft||!authorize('createOrder',{branchId:draft.branch}))return;
  const previousBeforeRead=draft.id?structuredClone(order(draft.id)):null;
  if(previousBeforeRead?.status==='closed')return reject('Заказ завершён. Сначала верните его в работу.');
  if(!asDraft&&!form.reportValidity()){reportInvalidField(form,draft);if(document.createElement)aiNotifyAction('required_error');return;}
  readDraft();
  if(!fitsOrderPhotoLimit(draft.items,previousBeforeRead?.items))return reject(ORDER_PHOTO_LIMIT_MESSAGE);
  const quantityError=validateItemQuantities(draft.items);
  if(quantityError)return reject(quantityError);
  const quantityChangeError=reconcileItemQuantityChanges(draft.items,previousBeforeRead);
  if(quantityChangeError)return reject(quantityChangeError);
  applyItemQuantityInputs(draft.items);
  if(!asDraft){
    if(!String(draft.clientData.name||'').trim())return reject('Укажите фамилию, имя и отчество клиента','client');
    if(!draft.clientData.noPhone&&!validOrderPhone(draft.clientData.phone))return reject('Укажите телефон клиента или отметьте «Нет телефона»','phone');
  }
  if(draft.type==='consign')draft.items.forEach(item=>{if(!lockedOrderItem(previousBeforeRead,item.id))item.cost=0;});
  const o=structuredClone(draft),previous=order(o.id);
  if(previous?.deletedAt)return reject('Сначала восстановите карточку','deleted');
  const editError=validateExistingItemEdits(o,previous);
  if(editError)return reject(editError);
  if(!asDraft){
    const fieldError=validateOrderItemFields(o);
    if(fieldError)return reject(fieldError);
    if(needsIntakeTerms(previous)&&o.items.some(item=>!previous.items.some(old=>old.id===item.id))){
      try{newCommissionPeriod(previous,o.newCommissionTerms);}catch(error){return reject(error.message);}
    }else if(o.type==='pledge'&&!needsIntakeTerms(previous)){
      if(!Number.isFinite(Date.parse(o.start))||!Number.isFinite(Date.parse(o.end))||Date.parse(o.end)<=Date.parse(o.start))
        return reject('Дата окончания должна быть позже даты начала','dates');
      const tariff=parseOrderMoney(o.tariff);
      if(tariff===null)return reject('Укажите неотрицательную ставку с точностью до копеек.','tariff');
      o.tariff=tariff;
    }
    const intakeError=validateConsignIntake(o);
    if(intakeError)return reject(intakeError);
    const added=addedOrderFundingItems(o,previous);
    if(added.length){
      if(!can('payout'))return reject('Для выплаты нужно право на выплаты клиентам.');
      return additionalItemPaymentModal(o,added);
    }
  }
  if(!asDraft&&((creationFundingRequired(o)&&amount(o)>0)||creationAdvanceLines(o).length)){
    if(!can('payout'))return reject('Для выплаты нужно право на выплаты клиентам. Передайте карточку сотруднику с правом выплаты клиентам.');
    return creationPaymentModal(o);
  }
  try{await commitOrder(o,asDraft);}catch(error){reportCommitError(form,o,error,wasBlocked);const notice=$('#formError');if(notice)notice.textContent=error.message;else toast(error.message,true);}
}
function additionalItemPaymentModal(o,items,method='cash'){
  const previous=order(o.id),total=sumMoney(items.map(item=>itemTotalCost(item)));
  modal('Выплата за добавленный товар',`<div class="flex between"><span class="order-number">Заказ #${o.no}</span>${badgeType(o.type)}</div><div class="money-total"><span>Выплата за товар</span><strong>${money(total)}</strong></div><p class="muted" style="margin-top:10px">${items.length===1?esc(items[0].name):'Добавленные товары'}</p>${paymentsHTML(total,-1)}<div id="creationPaymentError" class="formerror" role="alert"></div>`,`<button class="btn primary" id="confirmAddedItemPayment">${ico('check')} Сохранить и выплатить</button>`,()=>{
    const row=$('#paymentRows .payrow');if(row){row.querySelector('.pm').value=method;row.querySelector('.pv').value=numberInputValue(total);row.querySelector('.pm').dispatchEvent(new Event('change',{bubbles:true}))}
    bindPayments();
    $('#confirmAddedItemPayment').onclick=async()=>{try{if(!can('payout'))throw Error('Нет права на финансовые операции');if(order(o.id)!==previous)throw Error('Заказ изменился. Откройте карточку заново.');const parts=readPayments(total,-1);o.addedPayment={parts};await commitOrder(o,false)}catch(error){const notice=$('#creationPaymentError');if(notice)notice.textContent=error.message;else toast(error.message,true)}}
  },'medium','additional-item-payment:'+o.id);
}
function creationPaymentModal(o,formDraft=draft){
  const previous=order(o.id),advanceLines=creationAdvanceLines(o,previous);
  const advance=advanceLines.length>0,retained=formDraft?.creationPayment;
  const total=advance?sumMoney(advanceLines.map(line=>line.amount)):amount(o);
  let submitted=false;
  const remember=()=>{formDraft.creationPayment={total,parts:$$('.payrow').map(r=>({method:r.querySelector('.pm').value,amount:moneyInputValue(r.querySelector('.pv').value)})),account:$('#bankAccount').value,tender:$('[name=tender]').value};};
  const back=()=>{remember();formDirty=false;performBackModal();};
  const fundedItems=advance?o.items.filter(item=>advanceLines.some(line=>line.itemId===item.id)):o.items;
  modal(advance?'Выплата аванса за товар':'Выплата при приёме товара',`<div class="flex between"><span class="order-number">Заказ #${o.no}</span>${badgeType(o.type)}</div><div class="money-total"><span>Выдать клиенту</span><strong>${money(total)}</strong></div><p class="muted" style="margin-top:10px">${fundedItems.length===1?esc(fundedItems[0].name):'Товаров: '+fundedItems.length} · ${esc(client(o.client).name||o.clientData?.name||'')}</p>${paymentsHTML(total,-1)}<div id="creationPaymentError" class="formerror" role="alert"></div>`,`<button class="btn" id="backCreation">Назад к карточке</button><button class="btn primary" id="confirmCreation">${ico('check')} ${advance?'Сохранить и выплатить аванс':'Создать заказ и выдать деньги'}</button>`,()=>{
    const parts=retained?.parts?.length?structuredClone(retained.parts):[{method:'',amount:total}];
    if(parts.length===1)parts[0].amount=total;else{const diff=total-sum(parts.map(p=>numericValue(p.amount)));parts[parts.length-1].amount=numericValue(parts[parts.length-1].amount)+diff;}
    $('#paymentRows').innerHTML=parts.map(p=>`<div class="payrow"><select class="pm" aria-label="Способ выплаты">${opt([['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],p.method||'cash')}</select><input class="pv" type="text" inputmode="decimal" autocomplete="off" ${numberInputAttrs(p.amount)} aria-label="Сумма части платежа"><button class="iconbtn delpay" type="button" aria-label="Удалить способ">${ico('close')}</button></div>`).join('');
    if(retained){$('#bankAccount').value=retained.account;$('[name=tender]').value=numberInputValue(retained.total===total?retained.tender:total);}
    bindPayments();formDirty=true;
    $('#backCreation').onclick=back;
    $('#confirmCreation').onclick=async()=>{
      if(submitted)return;
      try{
        if(!can('payout'))throw Error('Нет права на финансовые операции');
        if(advance){
          if(ui.branch!==o.branch||order(o.id)!==previous||previous?.deletedAt||previous?.status==='closed'||JSON.stringify(creationAdvanceLines(o))!==JSON.stringify(advanceLines)){
            throw Error('Заказ или филиал изменились. Откройте карточку заново.');
          }
        }else if(!creationFundingRequired(o))throw Error('Заказ уже оформлен. Закройте окно и откройте его снова.');
        const parts=readPayments(total,-1);
        submitted=true;$('#confirmCreation').disabled=true;
        await commitOrder(o,false,{amount:total,parts,advanceLines});
      }catch(e){submitted=false;const button=$('#confirmCreation'),notice=$('#creationPaymentError');if(button)button.disabled=false;if(notice)notice.textContent=e.message;else toast(e.message,true);}
    };
  },'medium','creation-payment:'+o.id);

}
async function commitOrder(o,asDraft,payment=null){
  const previous=order(o.id);
  if(!fitsOrderPhotoLimit(o.items,previous?.items))throw Error(ORDER_PHOTO_LIMIT_MESSAGE);
  if(globalThis.CRMServer?.mode!=='mysql')return commitOrderNow(o,asDraft,payment);
  if(cardFileCommitPending)throw Error('Подождите завершения текущего сохранения.');
  const previousClient=previous?client(previous.client):null;
  const oldCardFiles=[...(previous?.items||[]).flatMap(i=>i.photos||[]),...(previousClient?.photos||[]),...(previousClient?.files||[])];
  const prepared=structuredClone(o),pending=embeddedCardFiles(prepared,prepared.clientData)
    .filter(entry=>!lockedOrderItem(previous,entry.record.id));
  const uploaded=[],deferred=[],actor=ui.employee,currentBranch=ui.branch,modalContext=currentModal;
  const button=$('#overlay #saveOrder,#overlay #saveItemOnly,#overlay #confirmAddedItemPayment,#overlay #confirmCreation');
  const wasDisabled=button?.disabled;
  if(button)button.disabled=true;
  const photoCount=pending.filter(({file})=>cardAttachmentIsImage(file)||file?.blob?.type.startsWith('image/')).length;
  const progress=beginOrderPhotoProgress(o.id,photoCount);
  let acknowledged=false,retainedSave=false;
  cardFileCommitPending=true;
  try{
    const deferredArrays=new Set();
    for(const entry of pending){
      const {blob,name}=cardUploadSource(entry);
      const photo=blob.type.startsWith('image/')?{blob,name,blobId:entry.file?.uploadId||'crm-file-'+crypto.randomUUID(),
        group:entry.group,itemId:entry.record===prepared.clientData?null:entry.record.id}:null;
      if(photo&&hasRetryPhoto(entry.record,photo)){
        progress?.uploaded();
        deferredArrays.add(entry.record[entry.group]);
        entry.record[entry.group][entry.index]=null;
        continue;
      }
      let reference;
      if(!photo||!deferred.length){
        try{reference=await CRMTasksFiles.putCard(blob,name,photo?{blobId:photo.blobId,keepOnTimeout:true,onProgress:progress?.onProgress}:undefined);}
        catch(error){if(!photo||!CRMTasksFiles.isUploadTimeout(error))throw error;}
      }
      if(reference){
        uploaded.push(reference);
        if(photo)progress?.uploaded();
        entry.record[entry.group][entry.index]=reference;
      }else{
        deferred.push(photo);
        deferredArrays.add(entry.record[entry.group]);
        entry.record[entry.group][entry.index]=null;
      }
      if(ui.employee!==actor||ui.branch!==currentBranch||previous!==order(o.id)||modalContext!==currentModal){
        throw Error('Заказ или форма изменились. Откройте карточку заново.');
      }
    }
    for(const files of deferredArrays){
      for(let index=files.length-1;index>=0;index--)if(files[index]===null)files.splice(index,1);
    }
    progress?.confirming('Сохраняем карточку…');
    const present=commitOrderNow(prepared,asDraft,payment,true,deferred.length);
    if(typeof present!=='function'){progress?.fail();return present;}
    // The queued change survives a refresh; the form has been submitted.
    formDirty=false;if(currentModal?.context)currentModal.context.formDirty=false;
    const confirmation=CRMServer.whenSaved({latest:true});
    const clientId=order(o.id)?.client;
    const storing=deferred.length?rememberPendingPhotos(o.id,deferred.map(photo=>({...photo,clientId}))):Promise.resolve(true);
    const [saved]=await Promise.allSettled([confirmation,storing]);
    if(saved.status==='rejected')throw saved.reason;
    acknowledged=true;
    if(uploaded.length){
      const pendingPhotos=await readPendingPhotos(o.id);
      const sent=new Set(uploaded.map(file=>file.blobId));
      const remaining=pendingPhotos.filter(photo=>!sent.has(photo.blobId));
      if(remaining.length!==pendingPhotos.length)await writePendingPhotos(o.id,remaining);
    }
    cardFileCommitPending=false;
    progress?.finish(photoCount-deferred.length);
    const notice=deferred.length?(payment?'Карточка сохранена, выплата проведена. ':'Карточка сохранена. ')+'Не все фото загрузились.':'';
    if(modalContext===currentModal&&ui.employee===actor&&ui.branch===currentBranch)present(notice);
    else if(notice&&ui.employee===actor)toast(notice,true);
    return true;
  }catch(error){
    progress?.fail();
    retainedSave=Boolean(error.retainedSave);
    if(retainedSave&&modalContext===currentModal){
      formDirty=true;
      if(currentModal?.context)currentModal.context.formDirty=true;
    }
    throw error;
  }finally{
    cardFileCommitPending=false;
    if(button?.isConnected)button.disabled=wasDisabled;
    const saved=order(o.id),savedClient=saved?client(saved.client):null;
    const retained=new Set([...(saved?.items||[]).flatMap(i=>i.photos||[]),...(savedClient?.photos||[]),...(savedClient?.files||[])]
      .map(cardAttachmentReference).filter(Boolean).map(file=>file.blobId));
    const candidates=acknowledged?[...oldCardFiles,...uploaded]:retainedSave?[]:uploaded;
    void cleanupCardFiles(candidates.filter(file=>!retained.has(file?.blobId)));
  }
}
function commitOrderNow(o,asDraft,payment=null,waitForServer=false,deferredPhotoCount=0){
  if(!authorize('createOrder',{branchId:o.branch}))throw Error('Нет доступа к заказу');
  const previous=order(o.id);
  if(previous?.deletedAt)throw Error('Сначала восстановите карточку.');
  if(previous?.status==='closed')throw Error('Заказ завершён. Сначала верните его в работу.');
  const newPledgeItems=previous?.type==='pledge'&&previous.status==='active'&&o.items.some(item=>!previous.items.some(old=>old.id===item.id));
  const newIntake=newPledgeItems&&needsIntakeTerms(previous);
  if(asDraft&&newPledgeItems)throw Error('Подтвердите условия и выплату перед повторным приёмом.');
  const period=newIntake?newCommissionPeriod(previous,o.newCommissionTerms):null;
  if(!asDraft){
    const error=validateOrderItemFields(o,previous)||validateConsignIntake(o);
    if(error)throw Error(error);
  }
  const advanceLines=asDraft?[]:creationAdvanceLines(o,previous),advance=advanceLines.length>0;
  if(advance&&(!payment||previous?.deletedAt||previous?.status==='closed'||JSON.stringify(payment.advanceLines)!==JSON.stringify(advanceLines)))return;
  if(payment&&(asDraft||!can('payout')||(advance?ui.branch!==o.branch:!creationFundingRequired(o))))return;
  const employeeError=validateItemEmployees(o,previous);if(employeeError){
    const form=$('#orderForm');
    if(form)reportFormFailure(form,o,employeeError.startsWith('Выберите')?'itemEmployee':'itemAccess');
    return toast(employeeError);
  }
  const editError=validateExistingItemEdits(o,previous);
  if(editError)throw Error(editError);
  const added=asDraft?[]:addedOrderFundingItems(o,previous);
  const addedTotal=sumMoney(added.map(item=>itemTotalCost(item)));
  const outgoing=added.length?o.addedPayment:payment;
  const outgoingAmount=added.length?addedTotal:payment?.amount;
  if(added.length&&previous.status==='closed')throw Error('Сначала верните заказ в работу.');
  if(!asDraft&&(added.length||advance||creationFundingRequired(o)&&amount(o)>0)){
    if(!can('payout')||ui.branch!==o.branch)throw Error('Для выплаты нужен право выплаты клиентам в филиале заказа.');
    if(!outgoing?.parts?.length)throw Error('Подтвердите выплату в кассе перед сохранением.');
    const expected=added.length?addedTotal:advance?sumMoney(advanceLines.map(line=>line.amount)):amount(o);
    if(outgoingAmount!==expected)throw Error('Сумма выплаты изменилась. Подтвердите операцию заново.');
    outgoing.parts=validatePayments(expected,-1,outgoing.parts.map(part=>({...part,amount:-part.amount})),0,o.branch);
  }
  o=structuredClone(o);
  const nextItems=o.items.filter(item=>added.some(entry=>entry.id===item.id));
  const snapshot=beginOrderWrite();
  try{
    for(const item of o.items){if(lockedOrderItem(previous,item.id))continue;normalizeItemQuantity(item);const original=previous?.items.find(i=>i.id===item.id);item.employee=Object.hasOwn(item,'employee')?(item.employee||o.employee):(original?.employee||previous?.employee||o.employee);}
    o.no=previous?previous.no:reserveOrderNumber();
    o.createdByName=previous?previous.createdByName:emp(ui.employee).name;
    if(previous?.operationHistory)o.operationHistory=previous.operationHistory;
    else delete o.operationHistory;
    const oldWarnings=new Map((previous?.items||[]).map(item=>[item.id,String(item.comment||'').trim()]));
    for(const item of o.items){
      const warning=String(item.comment||'').trim();
      if(warning&&oldWarnings.get(item.id)!==warning)addItemWarningEvent(o,item,warning,now(),emp(ui.employee).name);
    }
    const c=o.clientData;
    if(c?.noPhone)c.phone='';
    delete o.addedPayment;
    if(c&&!o.client){c.id=uid();o.client=c.id;S.clients.push(c);}
    else if(c)S.clients[S.clients.findIndex(x=>x.id===o.client)]={...client(o.client),...c};
    delete o.clientData;
    if(!asDraft)delete o.creationPayment;
    if(o.type==='consign'){
      for(const item of o.items){
        if(lockedOrderItem(previous,item.id))continue;
        const saved=previous?.items.find(i=>i.id===item.id);
        if(!asDraft){
          item.consignReceivedAt=saved?.consignReceivedAt||(previous&&(!saved||previous.status==='draft')?now():o.created);
          item.consignTermDays=item.consignTermDays??(previous&&previous.status!=='draft'&&!saved?'':consignTermDays(o,item));
        }
        if(asDraft&&canEnterConsignAdvance(o,item,previous)){
          item.advanceTotal=consignIntakeAdvance(item);
          delete item.advance;
          item.advancePending=true;
        }else if(!asDraft){
          delete item.advanceTotal;
          delete item.advance;
          delete item.advancePending;
        }
      }
    }
    o.status=asDraft&&(!previous||previous.status==='draft')?'draft':previous?.status==='closed'?'closed':'active';
    if(period){
      Object.assign(o,period,{commissionBillingStart:period.start,tariffChanges:[]});
      delete o.commissionBillingPaused;
      delete o.commissionPausedAt;
    }else resumeCommissionBilling(o);
    delete o.newCommissionTerms;
    if(o.pendingComment)o.comments.push({id:uid(),text:o.pendingComment,actor:emp(ui.employee).name,time:now()});
    delete o.pendingComment;
    const idx=S.orders.findIndex(x=>x.id===o.id);
    if(idx>=0)S.orders[idx]=o;else S.orders.unshift(o);
    // Add the ledger entry before the first persistence of the newly created order.
    if(advance)addTx('Аванс клиенту за товар','consignAdvance',-payment.amount,payment.parts,o.id,{itemIds:advanceLines.map(line=>line.itemId),advanceLines,profit:0});
    else if(payment)addTx(o.type==='buy'?purchasePaymentLabel:'Выплата при приёме на комиссию',o.type==='buy'?'purchase':'loan',-payment.amount,payment.parts,o.id,{initialFunding:true,itemIds:o.items.map(i=>i.id),fundingLines:itemFundingLines(o.items),profit:0});
    if(nextItems.length){
      const purchase=o.type==='buy';
      addTx(purchase?purchasePaymentLabel:'Выплата при приёме на комиссию',purchase?'purchase':'loan',-addedTotal,outgoing.parts,o.id,{
        itemIds:nextItems.map(item=>item.id),fundingLines:itemFundingLines(nextItems),
        ...(purchase?{additionalPurchase:true}:{additionalLoan:true}),profit:0
      });
    }
    if(!asDraft){
      for(const item of o.items)if(!lockedOrderItem(previous,item.id))delete item.purchasePending;
    }else if(previous&&previous.status!=='draft'){
      const oldIds=new Set(previous.items.map(item=>item.id));
      for(const item of o.items)if(!oldIds.has(item.id))item.purchasePending=true;
    }
    if(previous){
      const newItems=o.items.filter(item=>!previous.items.some(old=>old.id===item.id));
      const orderEvent=newItems.length?(newItems.length===1?'Добавлен товар: ':'Добавлены товары: ')+newItems.map(item=>item.name).join(', '):false;
      log('Редактирование заказа: '+previous.items.map(i=>i.name).join(', ')+' → '+o.items.map(i=>i.name).join(', '),o.id,{orderEvent});
    }
    log(asDraft?'Сохранён черновик':advance?'Заказ сохранён, аванс выплачен':payment?'Заказ создан, выплата проведена':'Заказ сохранён',o.id);
    if(deferredPhotoCount)log('Не все фото загрузились',o.id,{reason:'Превышено время ожидания загрузки фото.',orderEvent:true});
    finishOrderWrite(snapshot,o.id);
  }catch(error){cancelOrderWrite(snapshot);throw error;}
  const present=(notice='')=>{
    formDirty=false;closeModal();
    if(!globalThis.CRMServer?.applySavedState())render();
    const saved=order(o.id);
    if(saved)openOrder(saved.id);
    if(!asDraft&&document.createElement){
      if(!previous||previous.status==='draft')aiNotifyAction('order_created',saved?'Заказ #'+saved.no:'');
      else aiNotifyAction('operation_completed');
    }
    toast(notice||(advance?'Из кассы выплачен аванс '+money(payment.amount):payment?'Заказ создан. Из кассы списано '+money(payment.amount):asDraft?'Черновик сохранён':'Заказ сохранён'));
    return true;
  };
  return waitForServer?present:present();
}
function consignSaleTermsError(items){
  const first=items[0];
  if(!first)return '';
  const percent=first.commissionType==='percent',rate=numericValue(first.commission);
  return items.some(item=>(item.commissionType==='percent')!==percent||numericValue(item.commission)!==rate)
    ?'У выбранных товаров разные комиссии. Продавайте их отдельно или выберите товары с одинаковыми условиями.':'';
}
function consignSaleLines(items,total,quantities={},settlement=null,advanceFinal=false){
  const quantitiesFor=items.map(i=>Math.max(1,Math.floor(numericValue(quantities[i.id]??1))));
  const prices=items.map((i,index)=>Math.max(0,itemUnitPrice(i)*quantitiesFor[index]));
  const totalPrice=sum(prices),saleCents=moneyCents(total);
  const sharedPercent=items.length>0&&items[0].commissionType==='percent'&&!consignSaleTermsError(items);
  const totalFeeCents=sharedPercent?moneyCents(numericValue(total)*numericValue(items[0].commission)/100):0;
  let weight=0,allocated=0,allocatedFee=0;
  return items.map((item,index)=>{
    weight+=totalPrice?prices[index]:1;
    const cumulative=Math.round(saleCents*weight/(totalPrice||items.length));
    const sale=(cumulative-allocated)/100;
    allocated=cumulative;
    const rate=numericValue(item.commission),percent=item.commissionType==='percent';
    const cumulativeFee=sharedPercent&&saleCents>0?Math.round(totalFeeCents*cumulative/saleCents):0;
    const advanceApplied=settlement?availableConsignAdvance(settlement,item.id,quantitiesFor[index]):null;
    const storeFee=advanceFinal?roundMoney(sale-advanceApplied):
      sharedPercent?(cumulativeFee-allocatedFee)/100:roundMoney(percent?sale*rate/100:rate*quantitiesFor[index]);
    allocatedFee=cumulativeFee;
    return {itemId:item.id,quantity:quantitiesFor[index],sale,storeFee,ownerDue:roundMoney(sale-storeFee),rate,percent,
      ...(advanceApplied!==null?{advanceApplied}:{}),...(advanceFinal?{advanceFinal:true}:{})};
  });
}
function consignSettlement(o,upgrade=false){
  const lines=new Map(),advances=new Map();
  let paid=0,recovered=0,changed=false;
  const txs=S.tx.filter(t=>t.order===o.id&&isOperationalTx(t)).reverse().sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')));
  for(const tx of txs){
    if(tx.kind==='sell'){
      let saleLines=tx.consignLines;
      if(!saleLines){
        const ids=tx.itemIds?.length?tx.itemIds:o.items.filter(i=>i.saleTransactionId===tx.id).map(i=>i.id);
        const items=ids.map(id=>o.items.find(i=>i.id===id));
        if(!items.length||items.some(i=>!i))continue;
        const quantities=Object.fromEntries(items.map(item=>[item.id,transactionItemQuantity(tx,item.id)||1]));
        saleLines=consignSaleLines(items,tx.saleTotal??tx.amount,quantities);
        if(saleLines.length===1&&tx.commission!=null&&numericValue(items[0].price)>0){
          saleLines[0].storeFee=roundMoney(tx.commission);
          saleLines[0].ownerDue=roundMoney(saleLines[0].sale-saleLines[0].storeFee);
        }
      }else if(saleLines.some(line=>line.storeFee==null)){
        // Older versions stored the entered commission as the client's share.
        saleLines=saleLines.map(line=>{
          if(line.storeFee!=null)return line;
          const storeFee=roundMoney(line.ownerDue);
          return {...line,storeFee,ownerDue:roundMoney(line.sale-storeFee)};
        });
      }
      if(upgrade&&saleLines!==tx.consignLines){
        tx.consignLines=saleLines;tx.profit=sumMoney(saleLines.map(l=>l.storeFee));changed=true;
      }
      for(const line of saleLines){
        const previous=lines.get(line.itemId);
        lines.set(line.itemId,{...line,
          quantity:roundMoney((previous?.quantity||0)+numericValue(line.quantity||transactionItemQuantity(tx,line.itemId)||1)),
          sale:roundMoney((previous?.sale||0)+numericValue(line.sale)),
          storeFee:roundMoney((previous?.storeFee||0)+numericValue(line.storeFee)),
          ownerDue:roundMoney((previous?.ownerDue||0)+numericValue(line.ownerDue)),
          advanceBooked:sumMoney([previous?.advanceBooked,line.advanceApplied]),
          bookedQuantity:(previous?.bookedQuantity||0)+(line.advanceApplied!=null?line.quantity:0),
          finalQuantity:(previous?.finalQuantity||0)+(line.advanceFinal?line.quantity:0),
          saleId:tx.id
        });
      }
    }else if(tx.kind==='refund'){
      const refundPayroll=transactionPayrollLines(tx);
      for(const itemId of tx.itemIds||[]){
        const current=lines.get(itemId);if(!current)continue;
        const quantity=Math.max(1,Math.floor(numericValue(tx.itemQuantities?.[itemId]||tx.itemLines?.find(line=>line.itemId===itemId)?.quantity||1)));
        const allocations=tx.refundAllocations?.filter(line=>line.itemId===itemId);
        const payroll=refundPayroll.find(line=>line.itemIds?.includes(itemId));
        const lineUnits=payroll?Math.max(1,transactionUnitsForLine(tx,payroll)):quantity;
        const factor=payroll&&payroll.itemIds.length>1?quantity/lineUnits:1;
        const saleReduction=allocations?.length?sumMoney(allocations.map(line=>line.sale)):payroll?Math.abs(numericValue(payroll.salesAmount))*factor:Math.min(current.sale,current.sale/Math.max(1,current.quantity)*quantity);
        const feeReduction=allocations?.length?sumMoney(allocations.map(line=>line.profit)):payroll?Math.abs(numericValue(payroll.profit))*factor:Math.min(current.storeFee,current.storeFee/Math.max(1,current.quantity)*quantity);
        const next={...current,quantity:Math.max(0,roundMoney(current.quantity-quantity)),sale:Math.max(0,roundMoney(current.sale-saleReduction)),storeFee:roundMoney(current.storeFee-feeReduction)};
        for(const part of allocations||[]){
          if(part.advanceApplied!=null){next.advanceBooked=roundMoney(next.advanceBooked-part.advanceApplied);next.bookedQuantity-=part.quantity;}
          if(part.advanceFinal)next.finalQuantity-=part.quantity;
        }
        next.ownerDue=roundMoney(next.sale-next.storeFee);
        if(next.quantity<=0)lines.delete(itemId);else lines.set(itemId,next);
      }
      if(upgrade&&!tx.consignRefund){tx.profit=-sumMoney(refundPayroll.map(line=>Math.abs(numericValue(line.profit))));tx.consignRefund=true;changed=true;}
    }else if(tx.kind==='ownerPay'){
      paid-=tx.amount;
    }else if(tx.kind==='consignRecovery'){
      recovered+=tx.amount;
    }else if(['consignAdvance','consignAdvanceReturn'].includes(tx.kind)){
      const sign=tx.kind==='consignAdvance'?1:-1;
      for(const line of tx.advanceLines||[]){
        advances.set(line.itemId,roundMoney((advances.get(line.itemId)||0)+sign*numericValue(line.amount)));
      }
    }
  }
  const sold=[...lines.values()];
  const due=sumMoney(sold.map(l=>l.ownerDue)),storeFee=sumMoney(sold.map(l=>l.storeFee));
  const stockAdvances=new Map();
  const advance=sumMoney(o.items.map(item=>{
    const outstanding=Math.max(0,numericValue(advances.get(item.id)));
    const unreturned=itemQuantity(item)-Math.min(itemQuantity(item),numericValue(item.returnedQuantity));
    // Old receipts did not assign advance shares. Keep their historical proportional settlement.
    if(unreturned<=0)return outstanding;
    const line=lines.get(item.id),sold=line?.quantity||0,booked=line?.bookedQuantity||0;
    const assigned=line?.advanceBooked||0,unassigned=roundMoney(outstanding-assigned);
    const legacyQuantity=sold-booked,basis=o.legacyConsignAdvanceBasis?.[item.id];
    const legacyShare=basis?roundMoney(basis.amount*legacyQuantity/basis.quantity):
      unreturned>booked?roundMoney(unassigned*legacyQuantity/(unreturned-booked)):0;
    stockAdvances.set(item.id,{quantity:unreturned-sold,amount:roundMoney(unassigned-legacyShare),legacyQuantity,legacyShare});
    return sumMoney([assigned,legacyShare]);
  }));
  return {lines,advances,stockAdvances,due,storeFee,advance,paid:roundMoney(paid),recovered:roundMoney(recovered),
    remaining:roundMoney(due-paid-advance+recovered),changed};
}
function retainLegacyConsignAdvances(o,items,settlement){
  for(const item of items){
    const pool=settlement.stockAdvances.get(item.id);
    if(!pool?.legacyQuantity||o.legacyConsignAdvanceBasis?.[item.id])continue;
    // Lock the existing credit before a new receipt or stock return changes the remaining pool.
    (o.legacyConsignAdvanceBasis??={})[item.id]={quantity:pool.legacyQuantity,amount:pool.legacyShare};
  }
}
function availableConsignAdvance(settlement,itemId,quantity){
  const pool=settlement.stockAdvances.get(itemId);
  if(!pool||pool.quantity<=0)return 0;
  return roundMoney(Math.max(0,pool.amount)*Math.min(pool.quantity,Math.max(0,quantity))/pool.quantity);
}
function consignCanClose(o,settlement=consignSettlement(o)){
  return !o.items.some(i=>['available','transit','inspection'].includes(i.state))&&settlement.remaining===0;
}
function syncConsignStatus(o,close=false){
  if(o?.type!=='consign'||o.status==='draft'||o.deletedAt)return false;
  const ready=consignCanClose(o);
  if(o.status==='closed'&&!ready){o.status='active';delete o.closedAt;return true;}
  if(close&&o.status==='active'&&ready){o.status='closed';o.closedAt=now();return true;}
  return false;
}
function upgradeConsignmentSales(){
  let changed=false;
  for(const o of orderNumberRecords())if(o.type==='consign'){
    if(consignSettlement(o,true).changed)changed=true;
    if(o.status==='closed'&&syncConsignStatus(o))changed=true;
  }
  return changed;
}
function orderNetIncome(o,settlement=o?.type==='consign'?consignSettlement(o):null){
  if(!o)return 0;
  const movements=sumMoney(S.tx.filter(t=>t.order===o.id&&!t.cancelled).map(t=>t.amount));
  return roundMoney(movements-Math.max(0,settlement?.remaining||0));
}
function orderIncomeMarkup(o,settlement){
  const value=orderNetIncome(o,settlement);
  const hint=settlement?'Все поступления минус списания и невыплаченная доля клиента.':'Все поступления минус все списания по заказу, включая операции из кассы.';
  return `<div class="notice order-income-note"><span>${value<0?'Чистый убыток':'Чистый доход'}: <strong class="num ${value<0?'negative':'positive'}">${money(value)}</strong></span><small>${hint}</small></div>`;
}
function consignTerms(rate,percent){return percent?`${numericValue(rate)} % от продажи`:money(rate)}
function consignSaleGroups(o,settlement){
  if(!settlement)return [];
  const groups=new Map();
  for(const lot of outstandingSaleLots(o)){
    const tx=lot.tx;
    let group=groups.get(tx.id);
    if(!group){
      const original=tx.consignLines||[];
      const itemIds=saleItemIds(o,tx);
      group={id:tx.id,tx,original,itemIds,lines:[],bundle:tx.saleMode==='bundle'||itemIds.length>1};
      groups.set(tx.id,group);
    }
    group.lines.push({itemId:lot.itemId,quantity:lot.quantity,sale:lot.sale,storeFee:lot.profit,ownerDue:roundMoney(lot.sale-lot.profit)});
  }
  return [...groups.values()];
}
function consignSaleGroupMarkup(o,group){
  const total=sumMoney(group.lines.map(line=>line.sale));
  const fee=sumMoney(group.lines.map(line=>line.storeFee)),due=sumMoney(group.lines.map(line=>line.ownerDue));
  const names=group.lines.map(line=>o.items.find(item=>item.id===line.itemId)?.name||'Товар').join(', ');
  const quantity=sum(group.lines.map(line=>line.quantity));
  return `<div class="notice sale-price-note consign-sale-group">
    <strong>${group.bundle?'Общая продажа · '+quantity+' шт.':'Продажа товара'}</strong>
    <small class="consign-sale-names">${esc(names)}${group.original.some(line=>line.advanceFinal)?' · Без доплаты клиенту':''}</small>
    <div class="consign-sale-totals">
      <span>${group.bundle?'Проданы за':'Продан за'} <strong>${money(total)}</strong></span>
      <span>${group.original.some(line=>line.advanceFinal)?'Результат магазина':'Комиссия магазина'} <strong>${money(fee)}</strong></span>
      <span>Доля клиента <strong>${money(due)}</strong></span>
    </div>
  </div>`;
}
function consignSummaryMarkup(settlement,branchId){
  if(!settlement||(!settlement.lines.size&&!settlement.paid&&!settlement.advance&&!settlement.recovered))return '';
  const {due,storeFee,advance,paid,recovered,remaining}=settlement;
  const canSettle=branchId===ui.branch;
  return `<div class="notice consign-summary">
    <div><small>${[...settlement.lines.values()].some(line=>line.finalQuantity)?'Результат магазина':'Комиссия магазина'}</small><strong>${money(storeFee)}</strong></div>
    <div><small>Доля клиента</small><strong>${money(due)}</strong></div>
    ${advance?`<div><small>Аванс в расчёте</small><strong>${money(advance)}</strong></div>`:''}
    <div><small>Выплачено после продажи</small><strong>${money(paid)}</strong></div>
    ${recovered?`<div><small>Возвращено клиентом</small><strong>${money(recovered)}</strong></div>`:''}
    <div><small>${remaining<0?'К возврату от клиента':'К выплате клиенту'}</small><strong class="${remaining<0?'negative':''}">${money(Math.abs(remaining))}</strong></div>
    ${canSettle&&can('payout')&&remaining>0?'<button class="btn small" id="ownerPay">Выплатить клиенту</button>':''}
    ${canSettle&&can('collect')&&remaining<0?'<button class="btn small" id="consignRecovery">Принять возврат</button>':''}
  </div>`;
}
function currentSaleTotal(o,settlement=o?.type==='consign'?consignSettlement(o):null){
  if(settlement)return sumMoney([...settlement.lines.values()].map(line=>line.sale));
  if(!o)return 0;
  const transactions=S.tx.filter(tx=>tx.order===o.id&&isOperationalTx(tx));
  const sales=transactions.filter(tx=>tx.kind==='sell');
  if(!sales.length)return sumMoney(o.items.filter(item=>itemSoldQuantity(item)>0).map(item=>item.sale));
  const received=sumMoney(sales.map(tx=>tx.saleTotal??tx.amount));
  const refunded=sumMoney(transactions.filter(isCustomerRefund).map(tx=>tx.amount));
  return Math.max(0,sumMoney([received,refunded]));
}

function orderHistoryEntries(o){
  const transactions=S.tx.filter(t=>t.order===o.id);
  const items=new Map((o.items||[]).map(item=>[item.id,item]));
  const entries=[...(o.operationHistory||[])].reverse();
  for(const comment of [...(o.comments||[])].reverse())entries.push({time:comment.time,actor:comment.actor,action:comment.text,commentId:comment.id});
  for(const t of transactions){
    const itemIds=t.itemIds||(t.item?[t.item]:[]);
    const names=itemIds.map(id=>{
      const name=items.get(id)?.name,quantity=t.itemQuantities?.[id];
      return name&&quantity>1?name+' × '+quantity:name;
    }).filter(Boolean);
    let label=t.label||operationTypeName(t.kind);
    if(t.kind==='consignAdvanceReturn'||(t.kind==='returnOwner'&&label===commissionRepaymentLabel))label='Выдача товара клиенту · '+label;
    const detail=[label,names.join(', '),t.amount?money(t.amount):'',t.reversedBy?'Сторнировано':t.cancelled?'Отменено':''].filter(Boolean);
    entries.push({time:t.date,actor:t.actor,action:detail.join(' · ')});
  }
  if(o.created)entries.push({time:o.created,actor:o.createdByName||transactions.find(t=>t.initialFunding)?.actor||'',action:'Заказ создан'});
  return entries.sort((a,b)=>(Date.parse(b.time)||0)-(Date.parse(a.time)||0));
}
function historyEventMarkup(event,highlight=false){
  const warning=event.kind==='itemWarning';
  return `<div class="event${highlight?' new-comment':''}"><strong>${esc(event.actor)}</strong><p${warning?' class="item-history-warning client-warning-glass"':''}>${esc(event.action)}</p><small>${event.time?dt(event.time):'Из карточки товара'}</small></div>`;
}
function bindOrderComment(id){
  const input=$('#newComment'),send=$('#sendComment'),actorId=ui.employee;
  if(!input||!send)return;
  const submit=()=>{
    const o=order(id),text=input.value.trim();
    if(!text||ui.employee!==actorId||!o||o.deletedAt||!authorize('editOrderNotes',{orderId:id}))return;
    const comment={id:uid(),text,actor:emp(ui.employee).name,time:now()};
    let snapshot;
    try{
      snapshot=beginOrderWrite();
      (o.comments||=[]).push(comment);
      log('Добавлен комментарий',id);
      finishOrderWrite(snapshot);
    }catch(error){if(snapshot)cancelOrderWrite(snapshot);return toast(error.message,true)}
    input.value='';
    const timeline=$('.history .timeline');
    timeline.innerHTML=orderHistoryEntries(o).map(entry=>historyEventMarkup(entry,entry.commentId===comment.id)).join('');
    timeline.scrollTop=0;
    input.focus();
  };
  send.onclick=submit;
  input.onkeydown=event=>{
    if(event.key!=='Enter'||event.shiftKey||event.isComposing||event.keyCode===229)return;
    event.preventDefault();
    if(!event.repeat)submit();
  };
}
function commissionPaidPeriods(o,at,paidThisPeriod){
  let needed=moneyCents(paidThisPeriod);
  if(needed<=0)return [];
  const start=Date.parse(commissionPeriodStart(o));
  const receipts=S.tx.filter(t=>t.order===o.id&&isOperationalTx(t)&&Date.parse(t.date)>=start&&Date.parse(t.date)<=at&&
    (t.kind==='returnOwner'||(t.kind==='charges'&&t.commissionPayment))).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
  // Older debt is settled first. Only the tail of these payments belongs to this intake.
  const shares=[];
  let returnCredit=moneyCents(o.feePaid);
  for(const t of receipts){
    let cents=moneyCents(t.amount);
    if(t.kind==='returnOwner'){
      const feePart=t.profit??(t.principal!=null?roundMoney(t.amount-t.principal):0);
      cents=Math.min(returnCredit,Math.max(0,moneyCents(feePart)));
      returnCredit-=cents;
    }
    cents=Math.min(needed,cents);
    if(cents<=0)continue;
    shares.push({date:t.date,kind:t.kind,cents});
    needed-=cents;
    if(!needed)break;
  }
  // Some older records contain just an accumulated fee payment, without a dated receipt.
  if(needed)shares.push({date:null,kind:null,cents:needed});
  const days=[];
  commissionAccrued(o,at,(from,to,cents)=>{if(cents>0)days.push({from,to,cents})});
  let index=0,used=0;
  const rows=[];
  for(const payment of shares.reverse()){
    let left=payment.cents,last=null;
    while(left>0&&index<days.length){
      const day=days[index],taken=Math.min(day.cents-used,left),partial=taken!==day.cents;
      if(last&&(!payment.date||(!last.partial&&!partial&&last.to===day.from))){
        last.to=day.to;last.cents+=taken;
      }else{
        last={from:day.from,to:day.to,cents:taken,partial,date:payment.date,kind:payment.kind};
        rows.push(last);
      }
      used+=taken;left-=taken;
      if(used===day.cents){index++;used=0;}
    }
  }
  return rows;
}
function commissionPaidMarkup(o,at,paidThisPeriod){
  if(!paidThisPeriod)return '';
  const stamp=new Intl.DateTimeFormat('ru-RU',{year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
  const time=value=>`<time datetime="${new Date(value).toISOString()}">${stamp.format(new Date(value))}</time>`;
  return commissionPaidPeriods(o,at,paidThisPeriod).map(row=>{
    if(!row.date)return `<dt>Оплата по прежней записи · период не сохранён</dt><dd>−${money(row.cents/100)}</dd>`;
    const receipt=(row.kind==='returnOwner'?'При выдаче товара':'Платёж')+' '+time(row.date);
    return `<dt>Оплачено за ${time(row.from)} – ${time(row.to)}${row.partial?' · частично':''}<br> <small>${receipt}</small></dt><dd>−${money(row.cents/100)}</dd>`;
  }).join('');
}
function commissionNoticeMarkup(o,at=Date.now()){
  if(o.type!=='pledge'||o.status==='closed'||!activeItems(o).length)return '';
  const {previousDue,accrued,paidThisPeriod,totalDue}=commissionBreakdown(o,at);
  const start=new Date(Date.parse(commissionPeriodStart(o)));
  let accrualLabel='Начислено за текущий период';
  if(Number.isFinite(start.getTime())){
    const day=start.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
    const time=start.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
    accrualLabel=`Начислено с <time datetime="${start.toISOString()}">${day}, ${time}</time>`;
  }
  const overdue=orderState(o,at)==='overdue';
  const deadline=Number.isFinite(Date.parse(o.end))?'Договор с '+dt(o.start)+' до '+dt(o.end)+(overdue?' · срок истёк':''):'';
  return `<section class="notice commission-notice${overdue?' amber':''}" aria-label="Комиссия по заказу">
    <div class="commission-terms"><strong>Комиссия · ${money(o.tariff)} / сутки</strong><span>${deadline}</span></div>
    <dl class="commission-amounts">
      ${o.previousCommissionAccrued!=null||previousDue>0?`<dt>Долг до нового приёма</dt><dd>${money(previousDue)}</dd>`:''}
      <dt>${accrualLabel}</dt><dd>${money(accrued)}</dd>
      ${commissionPaidMarkup(o,at,paidThisPeriod)}
      <dt class="commission-total">К оплате</dt><dd class="commission-total">${money(totalDue)}</dd>
    </dl>
    <small>Расчёт периодами по 24 часа, неполные сутки округляются вверх.</small>
  </section>`;
}
function itemCardClass(i){return ['written','returned','refunded','sold'].includes(i.state)?'is-'+i.state:''}
function openOrder(id,animate=false){selected=id;let o=order(id);if(!o)return;if(!authorize('viewOrder',{orderId:id}))return;if(o.deletedAt)return openDeletedOrder(id);log('Открытие карточки #'+o.no,id);if(document.createElement)aiNotifyAction('order_opened','Заказ #'+o.no);if(o.status==='draft'){draft=structuredClone(o);draft.clientData=structuredClone(client(o.client));return renderOrderForm()}let c=client(o.client),paid=S.tx.filter(t=>isOperationalTx(t)&&t.order===id&&['loan','purchase'].includes(t.kind)),need=Math.max(0,amount(o)-transferredFundingTotal(o)+sum(paid.map(t=>t.amount))),closed=o.status==='closed',settlement=o.type==='consign'?consignSettlement(o):null,saleTotal=currentSaleTotal(o,settlement);const saleGroups=consignSaleGroups(o,settlement);const btn=(act,label,icon='box',primary=false)=>!can(AUTHORIZATION_RULES[act]||act)?'':`<button class="btn ${primary?'primary':''}" data-op="${act}">${ico(icon)}${label}</button>`;
const actions=closed
  ?btn('reopen','Вернуть в работу','refresh',true)
  :o.type==='pledge'
    ?`${btn('returnOwner','Выдать клиенту','box',true)}${need?btn('payout','Выдать деньги','wallet'):''}${btn('refund','Возврат Д/С','refresh')}${activeItems(o).length?btn('extend','Продлить комиссию','calendar'):''}${btn('writeoff','Списать','trash')}${btn('income','Доход','plus')}${btn('cost','Расход','wallet')}${btn('sell','Продать','arrow')}`
    :`${btn('sell','Продать','arrow',true)}${o.type==='consign'&&o.branch===ui.branch&&activeItems(o).length?btn('extend',consignDeadline(o)?'Продлить срок реализации':'Установить срок реализации','calendar'):''}${o.type!=='buy'?btn('returnOwner','Выдать клиенту','box'):''}${btn('refund','Возврат Д/С','refresh')}${btn('writeoff','Списать','trash')}${btn('income','Доход','plus')}${btn('cost','Расход','wallet')}`;
const orderActions=closed?'':`
  <button class="btn small" id="closeOrderBtn">Завершить заказ</button>
  <button class="btn small" id="moveItems">Переместить товар</button>`;
const tools=`<div class="flex"><button class="btn small" id="orderPrint">${ico('print')} Документы</button><button class="iconbtn" id="editOrder" title="Редактировать" ${closed?'disabled':''}>${ico('edit')}</button><button class="iconbtn" id="closeOrderView" aria-label="Закрыть">${ico('close')}</button></div>`;
beginModal('order:'+id);$('#overlay').innerHTML=`<div class="overlay${animate?' order-opening':''}"><section class="modal wide" role="dialog" aria-modal="true" aria-label="Заказ ${o.no}"><div class="modalhead${closed?'':' order-view-head'}">${backButton()}<div class="flex wrap"><h2>Заказ <span class="order-number">#${o.no}</span></h2>${badgeType(o.type)}<span class="tag ${closed?'gray':orderState(o)==='overdue'?'amber':'green'}">${closed?'Завершён':orderState(o)==='overdue'?'Просрочен':'В работе'}</span></div>${closed?tools:`<div class="flex wrap order-view-controls">${orderActions}${tools}</div>`}</div><div class="detail-layout"><div class="detail-main"><div class="detail-actions">${actions}</div><div class="notice amber" data-photo-retry role="status" hidden></div>${closed?'<div class="notice">Заказ завершён. Чтобы добавить товар или финансовую операцию, верните его в работу.</div>':''}${commissionNoticeMarkup(o)}<section class="section"><div class="section-title"><span class="order-form-section-icon order-form-section-icon-client" aria-hidden="true"></span><h3>Клиент</h3><button class="link" id="clientOpen" style="margin-left:auto;font-size:12px">Карточка клиента ${ico('chevron')}</button></div><div class="client-summary-glass flex"><span class="avatar blue">${esc(c.name?.[0])}</span><div><strong>${esc(c.name)}</strong><small style="display:block">${esc(c.phone)} · ${esc(c.type)}</small></div></div>${clientWarningMarkup(c,closed)}</section><section class="section"><div class="section-title"><span class="order-form-section-icon order-form-section-icon-goods" aria-hidden="true"></span><h3>Товары <span class="muted">${o.items.length}</span></h3>${!closed?'<button class="link" id="addExistingItem" style="margin-left:auto;font-size:12px">+ Добавить</button>':''}</div><div class="mini-items-grid">${o.items.map(i=>{const line=settlement?.lines.get(i.id),advance=settlement?.advances.get(i.id)||0,bundle=saleGroups.some(g=>g.bundle&&g.id===line?.saleId),batch=itemIsBatch(i),quantityText=itemQuantityLabel(i),unitCost=itemUnitCost(i),unitPrice=itemUnitPrice(i);return `<div class="mini-item ${itemCardClass(i)}"><span class="deviceicon">${ico(deviceIcon(i))}</span><div class="grow"><h3><button class="link item-open" data-open-item="${i.id}"><span>${esc(i.name)}</span> ${ico('chevron')}</button></h3><small>${esc(i.serial)} · ${esc(i.storage||i.category)}</small><small style="display:block">Ответственный: ${esc(emp(i.employee||o.employee).name)}</small>${batch&&i.state==='available'&&quantityText.startsWith('В наличии:')?'':`<small style="display:block">${({available:'В наличии',sold:'Продан',returned:'Выдан клиенту',refunded:'Возвращён клиенту',written:'Списан',transit:'В пути',inspection:'Требует проверки'})[i.state]}</small>`}${batch?`<small class="item-quantity-meta">${esc(quantityText)}</small>`:''}${i.photos.length?`<div class="photos photos-collapsed"><img src="${esc(cardAttachmentUrl(i.photos[0]))}" alt="${esc(i.name)}"><span class="photos-count">${i.photos.length} фото</span></div>`:''}</div><div class="right"><strong>${money(o.type==='consign'?unitPrice:unitCost)}${batch?' <small class="unit-price-suffix">/ шт.</small>':''}</strong><small style="display:block">${i.state==='sold'?(bundle?'Продан в общей продаже':line?`Продан за ${money(line.sale)}`:i.sale?`Продан за ${money(i.sale)}`:'Продан общей суммой операции'):(o.type==='consign'?'На витрине '+money(unitPrice)+(batch?' / шт.':''):(i.state==='returned'?'Выдан клиенту':i.state==='written'?'Списан, товара нет':'На витрине '+money(unitPrice)+(batch?' / шт.':'')))}</small>${batch?`<small class="item-total-meta">Общая сумма товаров ${money(o.type==='consign'?itemTotalPrice(i):itemTotalCost(i))}</small>`:''}${line&&!bundle?`<small class="consign-item-due">Доля клиента ${money(line.ownerDue)}</small>`:''}${advance>0?`<small class="consign-item-due">Аванс клиенту ${money(advance)}</small>`:''}${costs(i)?`<small>Расходы ${money(costs(i))}</small>`:''}</div></div>`}).join('')}</div>${settlement?saleGroups.map(g=>consignSaleGroupMarkup(o,g)).join(''):saleTotal?`<div class="notice sale-price-note" style="margin-top:12px">Фактическая сумма продажи по операции: <strong>${money(saleTotal)}</strong></div>`:''}${consignDeadlineNotices(o)}${consignSummaryMarkup(settlement,o.branch)}${orderIncomeMarkup(o,settlement)}</section><div class="info-grid"><div><small>Ответственный</small><strong>${esc(emp(o.employee).name)}</strong></div><div><small>Филиал</small><strong>${esc(branch(o.branch).name)}</strong></div><div><small>Создан</small><strong>${dt(o.created)}</strong></div></div>${orderNotesMarkup(o)}<section class="section"><div class="section-title">${ico('wallet')}<h3>Финансовые операции</h3></div>${S.tx.filter(t=>t.order===id).map(t=>`<div class="setting-row"><div class="grow"><strong style="font-size:12px">${esc(t.label)}</strong><small style="display:block">${dt(t.date)} · ${t.parts.map(p=>esc(paymentMethodName(p))).join(' + ')}${t.cancelled?' · Отменена':''}</small></div><strong class="num ${t.amount>0?'positive':'negative'}" style="${t.cancelled?'text-decoration:line-through':''}">${money(t.amount)}</strong></div>`).join('')||'<small>Проведённых платежей пока нет</small>'}</section>${o.docs?.length?`<section class="section"><h3>Сохранённые документы</h3>${o.docs.map((d,i)=>`<button class="setting-row link" data-snapshot="${i}">${ico('doc')}${esc(d.name)} · ${date(d.date)}</button>`).join('')}</section>`:''}${!closed&&can('orderDelete')?'<div class="flex wrap"><button type="button" class="btn danger" id="deleteOrder">Удалить карточку</button></div>':''}</div><aside class="history"><h3>История заказа</h3><div class="timeline">${orderHistoryEntries(o).map(j=>historyEventMarkup(j)).join('')||'<small>Здесь появится история работы</small>'}</div><div class="commentform"><textarea id="newComment" placeholder="Комментарий по заказу…" aria-label="Комментарий"></textarea><button class="iconbtn" id="sendComment" title="Добавить комментарий">${ico('send')}</button></div></aside></div></section></div>`;finishModal();bindClientWarnings();$$('[data-open-item]').forEach(b=>b.onclick=()=>openItem(id,b.dataset.openItem));if($('#orderStatusTrigger'))$('#orderStatusTrigger').onclick=()=>{const menu=$('#orderStatusMenu'),open=menu.classList.toggle('hidden')===false;$('#orderStatusTrigger').setAttribute('aria-expanded',String(open))};const updateStatusPicker=()=>{const names=$$('[data-order-tag]:checked').map(x=>x.value);$('#orderStatusValue').innerHTML=names.length?names.map(tag).join(''):'<span class="status-placeholder">Выбрать статус</span>'};$$('[data-order-tag]').forEach(x=>x.onchange=updateStatusPicker);mountPhotoRetry(id);renderOrderPhotoProgress(id);$('#closeOrderView').onclick=()=>requestDiscard(closeModal);if($('#deleteOrder'))$('#deleteOrder').onclick=()=>deleteOrder(id);$('#clientOpen').onclick=()=>openClient(c.id);bindOrderComment(id);$('#editOrder').onclick=()=>{if(order(id)!==o||o.status==='closed')return;draft=structuredClone(o);draft.clientData=structuredClone(c);renderOrderForm()};if($('#addExistingItem'))$('#addExistingItem').onclick=()=>itemOnlyModal(id);$$('#orderTags option').forEach(x=>x.selected=o.tags.includes(x.value));if($('#saveOrderTags'))$('#saveOrderTags').onclick=()=>{if(saveOrderNotes(id,$$('[data-order-tag]:checked').map(x=>x.value),$('#orderColor').value)){render();openOrder(id)}};$$('[data-op]').forEach(b=>b.onclick=()=>operation(id,b.dataset.op));$('#orderPrint').onclick=()=>documentModal(id);if($('#ownerPay'))$('#ownerPay').onclick=()=>operation(id,'ownerPay');if($('#consignRecovery'))$('#consignRecovery').onclick=()=>operation(id,'consignRecovery');if($('#moveItems'))$('#moveItems').onclick=()=>transferModal(id);if($('#closeOrderBtn'))$('#closeOrderBtn').onclick=()=>{if(activeItems(o).length)return toast('Сначала продайте, выдайте или спишите все товары');if(o.type==='consign'&&!consignCanClose(o))return toast('Сначала завершите расчёты с клиентом и операции с товарами');if(!updateManualOrderStatus(o,true))return;if(document.createElement)aiNotifyAction('order_closed','Заказ #'+o.no);render();openOrder(id)};$$('[data-snapshot]').forEach(b=>b.onclick=()=>showPrint(o.docs[+b.dataset.snapshot]))}
function updateManualOrderStatus(o,closed,reason=''){
  if(!authorize(closed?'editOrderNotes':'reopen',{orderId:o.id}))return false;
  let snapshot;
  try{
    if(order(o.id)!==o)throw Error('Заказ изменился. Откройте карточку заново.');
    snapshot=beginOrderWrite();
    if(closed){o.status='closed';o.closedAt=now();}
    else reopenOrderBilling(o);
    log(closed?'Заказ завершён':'Возврат в работу: '+reason,o.id,{reason,orderEvent:true});
    finishOrderWrite(snapshot);
    return true;
  }catch(error){if(snapshot)cancelOrderWrite(snapshot);toast(error.message,true);return false;}
}
// Removing a card never removes its cash ledger or client record.
function deleteItem(oid,iid){
  if(!authorize('deleteItem',{orderId:oid}))return;
  const o=order(oid),index=o?.items.findIndex(i=>i.id===iid);if(!o||index<0)return;
  if(o.status==='closed')return toast('Сначала верните заказ в работу');
  const item=o.items[index],name=item.name||'Новый товар';
  if(item.state!=='available'||itemProcessedQuantity(item,o)>0||itemQuantityHistory(o,iid))return toast('Нельзя удалить товар с завершённой операцией');
  if(o.type==='consign'&&(consignSettlement(o).advances.get(iid)||0)>0)return toast('Сначала оформите возврат товара и аванса');
  const basis=itemFundingBasis(o,item),source=basis?.source,refundTotal=basis?.total||0;
  if(o.type!=='consign'&&!basis&&itemHasFunding(o,item))return toast('Не удалось подтвердить исходную выплату по товару. Сначала сверяйте её в кассе.');
  confirmAction('Удалить карточку товара?','Товар «'+name+'» будет удалён из заказа. Сумма его выплаты вернётся в кассу отдельной финансовой операцией. История заказа сохранится.','Удалить товар',()=>{
    if(!authorize('deleteItem',{orderId:oid}))return;
    const live=order(oid),liveIndex=live?.items.findIndex(i=>i.id===iid);
    if(live!==o||live.status==='closed'||liveIndex<0||lockedOrderItem(live,iid)||itemQuantityHistory(live,iid)||source&&itemFundingBasis(live,item)?.source!==source)return toast('Заказ изменился. Откройте карточку заново.');
    let snapshot;
    try{
      snapshot=beginOrderWrite();
      if(refundTotal>0&&source&&!source.fundingLines&&source.itemIds?.length>1){
        source.fundingLines=itemFundingLines(live.items.filter(entry=>source.itemIds.includes(entry.id)));
      }
      live.items.splice(liveIndex,1);
      if(refundTotal>0&&source){
        const parts=remainingFundingParts(source,refundTotal);
        addTx('Возврат выплаты за удалённый товар','reversal',refundTotal,parts,oid,{branch:source.branch,itemIds:[iid],reversalOf:source.id,profit:0});
      }
      log('Удалена карточка товара: '+name+(refundTotal?' · возвращено в кассу '+money(refundTotal):''),oid,{orderEvent:true});
      finishOrderWrite(snapshot);
    }catch(error){if(snapshot)cancelOrderWrite(snapshot);toast(error.message);return;}
    closeModal();render();openOrder(oid);
    toast(refundTotal?'Карточка удалена. '+money(refundTotal)+' возвращено в кассу':'Карточка товара удалена');
  });
}
function deleteOrder(id){
  if(!authorize('deleteOrder',{orderId:id}))return;
  const o=S.orders.find(o=>o.id===id);if(!o)return;
  if(o.status==='closed')return toast('Сначала верните заказ в работу');
  if(S.transfers.some(t=>t.order===id&&t.status==='pending'))return toast('Сначала завершите перемещение товаров этого заказа');
  confirmAction('Удалить карточку #'+o.no+'?','Карточка исчезнет из списка заказов и каталога. Клиент, финансовые операции и история сохранятся, баланс кассы не изменится. Администратор сможет восстановить карточку в разделе «Удалённые».','Удалить карточку',()=>{
    if(!authorize('deleteOrder',{orderId:id})||!S.orders.includes(o)||o.status==='closed')return;
    o.deletedAt=now();o.deletedBy=ui.employee;(S.deletedOrders||=[]).unshift(o);
    S.orders=S.orders.filter(x=>x.id!==id);compactActiveOrderNumbers();
    log('Удалена карточка #'+o.no+'. Финансовые операции сохранены',id,{orderEvent:true});
    closeModal();ui.pageNum=1;render();toast('Карточка удалена');
  });
}
function restoreOrder(id){
  if(!isadmin())return toast('Восстановление доступно администратору');
  const o=(S.deletedOrders||[]).find(o=>o.id===id);if(!o)return;
  delete o.deletedAt;delete o.deletedBy;
  S.deletedOrders=S.deletedOrders.filter(x=>x.id!==id);S.orders.unshift(o);compactActiveOrderNumbers();syncConsignStatus(o);
  log('Восстановлена карточка #'+o.no,id,{orderEvent:true});closeModal();render();openOrder(id);toast('Карточка восстановлена');
}
function deletedOrdersModal(){
  if(!isadmin())return toast('Раздел доступен администратору');
  const rows=(S.deletedOrders||[]).filter(o=>o.branch===ui.branch);
  const list=rows.map(o=>{
    const clientName=client(o.client)?.name?.trim()||'';
    const itemName=(o.items||[]).find(item=>item.name?.trim())?.name.trim()||'';
    const words=itemName.match(/\S*[\p{L}\p{N}]\S*/gu)?.slice(0,3)||[];
    const itemPreview=words.slice(0,2).join(' ')+(words.length>2?'…':'');
    const clientLabel=clientName?`<span class="deleted-order-client" title="${esc(clientName)}">${esc(clientName)}</span>`:'';
    const itemLabel=itemPreview?`<span class="deleted-order-item muted" title="${esc(itemName)}">${esc(itemPreview)}</span>`:'';
    return `<button type="button" class="setting-row deleted-order-row" data-deleted-order="${esc(o.id)}"><span class="order-number">#${esc(o.no)}</span><span class="grow deleted-order-summary">${clientLabel}${itemLabel}</span>${ico('chevron')}</button>`;
  }).join('')||'<p class="muted">Удалённых карточек нет</p>';
  const footer='<button type="button" class="btn danger" id="clearDeletedOrders">Очистить</button>';
  modal('Удалённые карточки',list,footer,()=>{
    $$('[data-deleted-order]').forEach(b=>b.onclick=()=>openDeletedOrder(b.dataset.deletedOrder));
    $('#clearDeletedOrders').onclick=()=>{
      if(!rows.length)return toast('В этом филиале нет удалённых карточек');
      confirmAction('Очистить удалённые карточки','Все удалённые карточки текущего филиала будут удалены окончательно.','Очистить',()=>{
        S.deletedOrders=S.deletedOrders.filter(o=>o.branch!==ui.branch);
        log('Очищены удалённые карточки филиала');persist();closeModal();render();toast('Удалённые карточки очищены');
      });
    };
  },'medium');
}
function openDeletedOrder(id){
  const o=order(id);if(!o?.deletedAt)return;
  modal('Удалённая карточка #'+o.no,`<p class="notice amber">Карточка удалена ${dt(o.deletedAt)}. Для продолжения работы администратор должен её восстановить.</p><h3>${esc(client(o.client).name||'Клиент не указан')}</h3><p>${types[o.type]} · ${esc(o.items.map(i=>i.name||'Новый товар').join(', '))}</p><p class="muted">Финансовые операции доступны в кассе, история действий в журнале.</p>`,isadmin()?'<button class="btn primary" id="restoreOrder">Восстановить карточку</button>':'',()=>{if($('#restoreOrder'))$('#restoreOrder').onclick=()=>restoreOrder(id)},'','deleted:'+id);
}

function financialFormError(expenseCode,message){
  return Object.assign(new Error(message),{expenseCode});
}
function checkOperationContext(employee,branchId,action,scope,message){
  if(ui.employee!==employee||ui.branch!==branchId)throw financialFormError('expenseContextChanged',message);
  if(authorize(action,scope))return;
  const changed=stateRevisionFrom(storageRead())!==stateRevision;
  throw financialFormError(changed?'expenseStateChanged':'expensePermission',message);
}
function methodName(m){return ({cash:'Наличные',card:'Карта / СБП',bank:'Расчётный счёт'})[m]||m}
function paymentMethodName(part){if(part.method==='bank')return 'Расчётный счёт · '+(part.accountName||S.accounts.find(a=>a.id===part.account)?.name||'Счёт не указан');return methodName(part.method)}
function paymentAccount(part,branchId=ui.branch){return part.method==='bank'?bankPartAccount(part,branchId):'';}
function paymentRowHTML(method='cash',amount=0){return `<div class="payrow"><select class="pm" aria-label="Способ расчёта">${opt([['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],method)}</select><input class="pv" type="text" inputmode="decimal" autocomplete="off" ${numberInputAttrs(roundMoney(Math.max(0,amount)))} aria-label="Сумма части платежа"><button class="iconbtn delpay" type="button" aria-label="Удалить способ">${ico('close')}</button></div>`}
function paymentsHTML(amount,sign=1,showTender=true){return `<div class="section" style="margin-top:20px"><div class="flex between" style="margin-bottom:10px"><h3>Способ ${sign>0?'оплаты':'выплаты'}</h3><button class="link" type="button" id="addPayment">${sign>0?'+ Разделить оплату':'+ Разделить выплату'}</button></div><div id="paymentRows">${paymentRowHTML('cash',amount)}</div><label id="bankAccountField" class="hidden"><span class="field-label">Расчётный счёт</span><select id="bankAccount" aria-label="Расчётный счёт">${opt(branchBankAccounts(ui.branch).map(a=>[a.id,a.name]),'')}</select></label>${showTender?`<div class="formgrid payment-cash-details" style="margin-top:10px">${field(sign>0?'Получено наличными, ₽':'Передано наличными, ₽','tender',roundMoney(Math.max(0,amount)),'number',false,'min="0" step="0.01"')}<div><small>${sign>0?'Сдача клиенту':'Сдача от клиента'}</small><strong id="changeDue" style="display:block;font-size:22px">0 ₽</strong><small class="payment-hint">Расчёт сдачи только для ориентира, на операцию не влияет</small></div></div>`:''}</div>`}
function bindPayments(){
  const box=$('#paymentRows');
  if(!box)return;
  const body=box.closest('.modalbody');
  const error=body?.querySelector('.formerror');
  const account=$('#bankAccount'),tender=$('[name=tender]');
  const update=()=>{
    const vals=[...box.querySelectorAll('.payrow')].map(r=>({method:r.querySelector('.pm').value,amount:numericValue(r.querySelector('.pv').value)}));
    const cash=sum(vals.filter(v=>v.method==='cash').map(v=>v.amount)),given=numericValue(tender?.value||0),hasAccountMethod=vals.some(v=>v.method==='bank');
    $('#bankAccountField')?.classList.toggle('hidden',!hasAccountMethod);$('.payment-cash-details')?.classList.toggle('hidden',!vals.some(v=>v.method==='cash'));
    if($('#changeDue'))$('#changeDue').textContent=cash?(given>=cash?money(given-cash):'Не хватает '+money(cash-given)):'Без сдачи';
  };
  const paymentChanged=()=>{
    if(error)error.textContent='';
    update();
  };
  box.oninput=box.onchange=paymentChanged;
  if(account)account.onchange=paymentChanged;
  if(tender)tender.oninput=update;
  $('#addPayment').onclick=()=>{
    box.insertAdjacentHTML('beforeend',paymentRowHTML('card',0));
    paymentChanged();
  };
  box.onclick=event=>{
    const button=event.target.closest('.delpay');
    if(!button)return;
    const row=button.closest('.payrow');
    if(box.children.length>1)row.remove();
    else row.querySelector('.pv').value='';
    paymentChanged();
  };
  update();
}
function validatePayments(amount,sign,parts,tender,branchId=ui.branch,excludeTxId=null){
  const validMoney=n=>Number.isFinite(n)&&n>=0&&Number.isSafeInteger(moneyCents(n))&&Math.abs(n-roundMoney(n))<0.000001;
  if(!validMoney(amount)||![-1,1].includes(sign))throw financialFormError('expenseAmountInvalid','Введите корректную сумму');
  const partsTotal=sum(parts.map(p=>p.amount));
  if(parts.some(p=>!validMoney(p.amount))||Math.abs(partsTotal-amount)>0.000001)throw financialFormError('expensePartTotal','Сумма способов оплаты должна совпадать с суммой операции');
  const used=parts.filter(p=>p.amount>0);
  if(used.some(p=>!['cash','card','bank'].includes(p.method)))throw financialFormError('expenseMethod','Выберите способ выплаты или оплаты');
  const bankParts=used.filter(p=>p.method==='bank');
  if(bankParts.length){
    const accounts=branchBankAccounts(branchId);
    if(!accounts.length)throw financialFormError('expenseNoBankAccount','В филиале нет действующего расчётного счёта');
    if(bankParts.some(part=>!accounts.some(account=>account.id===part.account)))throw financialFormError('expenseBankAccount','Выберите действующий расчётный счёт филиала');
  }
  if(sign<0)for(const method of new Set(used.map(p=>p.method))){
    if(method==='bank'){
      for(const account of new Set(used.filter(p=>p.method===method).map(p=>paymentAccount(p,branchId)))){
        const total=sum(used.filter(p=>p.method===method&&paymentAccount(p,branchId)===account).map(p=>p.amount));
        if(total>balance(branchId,method,account,excludeTxId)+0.000001)throw financialFormError('expenseBankBalance','Недостаточно средств на счёте «'+S.accounts.find(a=>a.id===account).name+'»');
      }
    }else if(sum(used.filter(p=>p.method===method).map(p=>p.amount))>balance(branchId,method,null,excludeTxId)+0.000001){
      throw financialFormError(method==='cash'?'expenseCashBalance':'expenseCardBalance','Недостаточно средств: '+methodName(method));
    }
  }
  return used.map(p=>{const account=paymentAccount(p,branchId);return {method:p.method,amount:sign*p.amount,...(p.method==='bank'?{account,accountName:S.accounts.find(a=>a.id===account)?.name||''}:{})}});
}
function paymentParts(){
  return $$('#paymentRows .payrow').map(row=>{
    const method=row.querySelector('.pm').value;
    const amount=parseOrderMoney(row.querySelector('.pv').value||'0');
    if(amount===null)throw financialFormError('expenseAmountFormat','Укажите сумму оплаты в рублях и копейках.');
    return {method,amount,account:method==='bank'?$('#bankAccount')?.value:undefined};
  });
}
function paymentTotal(){
  const totalCents=sum(paymentParts().map(part=>moneyCents(part.amount)));
  if(!Number.isSafeInteger(totalCents))throw financialFormError('expenseAmountTooLarge','Сумма операции слишком велика.');
  return totalCents/100;
}
function readPayments(amount,sign){return validatePayments(amount,sign,paymentParts(),+($('[name=tender]')?.value||0));}
function addTx(label,kind,amount,parts,oid=null,extras={}){
  parts=(parts||[]).map(p=>['bank','card'].includes(p.method)?{...p,accountName:p.accountName||S.accounts.find(a=>a.id===p.account)?.name||''}:p);
  const o=order(oid),item=extras.item?o?.items.find(i=>i.id===extras.item):null;
  const t={id:uid(),date:now(),branch:ui.branch,actor:emp(ui.employee).name,employee:itemResponsibleEmployee(o,item)||ui.employee,order:oid,label,kind,amount,parts,...extras,actorEmployee:ui.employee};
  t.payrollLines=structuredClone(transactionPayrollLines(t));
  S.tx.unshift(t);log(label+': '+money(amount),oid);return t;
}
function fundingHasReturn(t){
  const ids=t.fundingLines?.filter(line=>line.amount>0).map(line=>line.itemId)||t.itemIds;
  return S.tx.some(refund=>{
    if(refund.cancelled||refund.reversedBy||refund.order!==t.order)return false;
    if(refund.reversalOf===t.id)return true;
    if(refund.kind!=='refund'||!(refund.direction==='purchase_reversal'||numericValue(refund.amount)>0))return false;
    if(refund.fundingSourceIds?.length)return refund.fundingSourceIds.includes(t.id);
    if(refund.date&&t.date&&Date.parse(refund.date)<Date.parse(t.date))return false;
    return !ids?.length||!refund.itemIds?.length||refund.itemIds.some(itemId=>ids.includes(itemId));
  });
}
function fundingHasDependentMovement(t){
  const ids=t.fundingLines?.filter(line=>numericValue(line.amount)>0).map(line=>line.itemId)||t.itemIds||[];
  const touches=movementIds=>!ids.length||!movementIds.length||movementIds.some(id=>ids.includes(id));
  if(S.tx.some(tx=>tx.order===t.order&&isOperationalTx(tx)&&
    ['sell','returnOwner','consignAdvanceReturn','writeoff'].includes(tx.kind)&&
    touches([...new Set([...(tx.itemIds||[]),...Object.keys(tx.itemQuantities||{})])])))return true;
  if((S.transfers||[]).some(transfer=>transfer.order===t.order&&transfer.kind==='items'&&
    ['pending','received'].includes(transfer.status)&&touches(transfer.items||[])))return true;
  // Older write-offs and owner returns may have changed the item without a transaction.
  return (order(t.order)?.items||[]).some(item=>(!ids.length||ids.includes(item.id))&&
    (itemSoldQuantity(item)>0||numericValue(item.returnedQuantity)>0||numericValue(item.writtenQuantity)>0||
      ['returned','written','transit'].includes(item.state)));
}
function remainingFundingParts(source,total){
  const sourceParts=(source.parts||[]).filter(part=>moneyCents(part.amount)<0);
  const partKey=part=>JSON.stringify([part.method,part.account||'']);
  const remaining=new Map();
  for(const part of sourceParts){
    const key=partKey(part);
    if(!remaining.has(key))remaining.set(key,{method:part.method,...(part.account?{account:part.account}:{}),... (part.accountName?{accountName:part.accountName}:{}),cents:0});
    remaining.get(key).cents-=moneyCents(part.amount);
  }
  for(const refund of S.tx.filter(tx=>tx.reversalOf===source.id&&!tx.cancelled&&!tx.reversedBy)){
    for(const part of refund.parts||[]){
      const original=remaining.get(partKey(part));
      if(original)original.cents-=moneyCents(part.amount);
    }
  }
  let due=moneyCents(total),available=sum([...remaining.values()].map(part=>Math.max(0,part.cents)));
  if(available<due)throw Error('Остаток исходной выплаты по способам оплаты меньше суммы возврата.');
  const result=[];
  for(const {cents,...part} of remaining.values()){
    if(cents<=0)continue;
    const share=Math.min(cents,due,Math.round(due*cents/available));
    if(share)result.push({...part,amount:share/100});
    due-=share;available-=cents;
  }
  return result;
}
function cancelTx(id){
  const t=S.tx.find(item=>item.id===id);if(!t)return;
  if(!authorize('cancelTransaction',{branchId:t.branch,orderId:t.order}))return;
  if(t.cancelled)return toast('Операция уже отменена');
  if(t.reversalOf||t.reversedBy)return toast('Операция уже является сторно или уже сторнирована');
  if(t.kind==='refund'&&t.direction!=='purchase_reversal'&&(t.direction==='customer_refund'||numericValue(t.amount)<0))return toast('Возврат покупателя нельзя сторнировать из кассы: товар уже возвращён в продажу. Оформите новую продажу товара.');
  if(t.kind==='refund'&&t.direction==='purchase_reversal'&&t.purchaseReturnUnits)return toast('Возврат выплаты нельзя сторнировать отдельно: товар уже выдан клиенту. Оформите новый приём товара.');
  if(['returnOwner','consignAdvanceReturn'].includes(t.kind))return toast('Выдачу товара клиенту нельзя сторнировать отдельно от товара: платёж погашает заём или возвращает аванс. Для повторного приёма оформите новый заказ.');
  if(t.kind==='writeoff'||t.inventoryWriteoff)return toast('Списание связано с остатком товара и его себестоимостью. Сторно из кассы недоступно.');
  if(t.kind==='sell'&&S.tx.some(refund=>{
    if(refund.order!==t.order||!isOperationalTx(refund)||!isCustomerRefund(refund))return false;
    if(refund.refundOf?.includes(t.id)||refund.payrollLines?.some(line=>line.sourceSale===t.id))return true;
    if(refund.refundOf?.length||refund.payrollLines?.some(line=>line.sourceSale))return false;
    return Date.parse(refund.date)>=Date.parse(t.date)&&(!t.itemIds?.length||refund.itemIds?.some(id=>t.itemIds.includes(id)));
  }))return toast('Продажа уже связана с возвратом покупателя. Её сторно повторно уменьшит деньги и зарплату.');
  const originalFunding=['purchase','loan'].includes(t.kind);
  if(originalFunding&&fundingHasReturn(t))return toast('По этой выплате уже проведён возврат. Сторно всей суммы вернёт деньги повторно.');
  if(originalFunding&&fundingHasDependentMovement(t))return toast('Выплату нельзя сторнировать: по связанным товарам уже есть продажа, выдача, списание или перемещение.');
  if(t.kind==='transfer')return toast('Перемещение отменяется из раздела перемещений');
  confirmAction('Сторнировать финансовую операцию','Исходная операция останется в журнале. Будет добавлена обратная операция с такой же суммой и способом расчёта.','Сторнировать',()=>{
    if(!authorize('cancelTransaction',{branchId:t.branch,orderId:t.order})||!S.tx.includes(t)||t.cancelled||t.reversedBy)return;
    if(originalFunding&&fundingHasReturn(t))return toast('По этой выплате уже проведён возврат. Сторно всей суммы вернёт деньги повторно.');
    if(originalFunding&&fundingHasDependentMovement(t))return toast('Выплату нельзя сторнировать: по связанным товарам уже есть продажа, выдача, списание или перемещение.');
    let snapshot;
    try{
    snapshot=beginOrderWrite();
    const reversal={id:uid(),date:now(),branch:t.branch,actor:emp(ui.employee).name,actorEmployee:ui.employee,employee:t.employee||ui.employee,order:t.order||null,label:'Сторно: '+t.label,kind:'reversal',amount:-numericValue(t.amount),parts:(t.parts||[]).map(part=>({...part,amount:-numericValue(part.amount)})),reversalOf:t.id,...(t.itemQuantities?{itemQuantities:structuredClone(t.itemQuantities)}:{}),reason:'Сторно сотрудником с разрешением',profit:-numericValue(t.profit||0),payrollLines:transactionPayrollLines(t).map(line=>({...line,salesAmount:-line.salesAmount,profit:-line.profit,sourceSale:t.id}))};
    t.reversedBy=reversal.id;t.reversedAt=reversal.date;t.reversedByEmployee=ui.employee;S.tx.unshift(reversal);
    if(t.kind==='salary'&&t.salaryRun){const run=S.salaryRuns.find(item=>item.id===t.salaryRun);if(run){run.paid=Math.max(0,roundMoney(numericValue(run.paid)+numericValue(t.amount)));run.status=run.paid>0?(run.paid>=run.total?'paid':'partial'):'approved';}}
    if(t.kind==='sell'&&t.order){
      const saleOrder=order(t.order),restored=[];
      if(saleOrder){
        const remainingLots=outstandingSaleLots(saleOrder);
        for(const lot of originalSaleLots(saleOrder,t)){
          const item=saleOrder.items.find(record=>record.id===lot.itemId);
          if(!item)continue;
          const principalBefore=item.pledgeBatchTotal!=null?remainingPrincipal(item):null;
          if(!restoreSoldUnits(item,lot.quantity))continue;
          if(principalBefore!==null)item.pledgeStockPrincipal=sumMoney([principalBefore,lot.sale,-lot.profit]);
          refreshItemSale(saleOrder,item,remainingLots);
          restored.push(item.name);
        }
        if(restored.length)reopenAfterSaleReturn(saleOrder);
        if(restored.length)log('Товар возвращён в продажу после сторно: '+restored.join(', '),t.order,{orderEvent:true});
      }
    }
        syncConsignStatus(order(t.order),true);
    log('Сторнирована финансовая операция: '+t.label,t.order,{reason:'Сторно сотрудником с разрешением'});
    finishOrderWrite(snapshot);
    }catch(error){if(snapshot)cancelOrderWrite(snapshot);toast(error.message,true);return;}
    render();toast('Операция сторнирована');
  });
}
function deleteTx(id){return cancelTx(id)}
function localDateTimeValue(value){
  const two=n=>String(n).padStart(2,'0');
  return localDateKey(value)+'T'+two(value.getHours())+':'+two(value.getMinutes());
}
function orderDateInput(value){
  return value&&Number.isFinite(Date.parse(value))?localDateTimeValue(new Date(value)):'';
}
function consignTermModal(o,itemId=''){
  if(o.status!=='active'||o.branch!==ui.branch||!activeItems(o).length)return toast('Выберите действующий заказ с товаром на реализации в этом филиале');
  const items=activeItems(o),item=itemId?items.find(i=>i.id===itemId):items[0];if(!item)return;
  const actor=ui.employee,branchId=ui.branch,previous=consignItemDeadline(o,item);
  const currentDay=localDateKey(new Date()),received=localDateKey(item.consignReceivedAt||o.created);
  const base=[currentDay,previous,received].sort().at(-1);
  const next=new Date(base+'T12:00:00');next.setDate(next.getDate()+7);
  const maximum=consignDateAfter(received,36500);
  const minimumDate=new Date((previous||received)+'T12:00:00');minimumDate.setDate(minimumDate.getDate()+1);
  const minimum=[currentDay,localDateKey(minimumDate)].sort().at(-1);
  if(!maximum||minimum>maximum)return toast('Достигнут максимальный срок реализации');
  const proposed=[localDateKey(next),maximum].sort()[0];
  const heading=previous?'Продлить срок реализации':'Установить срок реализации';
  let completed=false;
  modal(heading,selectField('Товар','consignTermItem',items.map(i=>[i.id,i.name]),item.id)+(previous?'<p>Текущий срок до '+templateDate(previous)+'</p>':'')+
    field('Новая дата окончания','consignEndDate',proposed,'date',true,`min="${minimum}" max="${maximum}"`)+
    '<div class="formerror" id="operationError" role="alert"></div>',
    '<button class="btn" id="backToOrder">Назад к заказу</button><button class="btn primary" id="confirmOp">Сохранить срок</button>',()=>{
      $('[name=consignTermItem]').onchange=e=>consignTermModal(o,e.target.value);
      $('#backToOrder').onclick=backModal;
      $('#confirmOp').onclick=()=>{
        if(completed)return;
        let snapshot;
        try{
          if(ui.employee!==actor||ui.branch!==branchId||!authorize('extend',{orderId:o.id}))throw Error('Нет права изменить срок этого заказа');
          if(order(o.id)!==o||o.status!=='active'||!activeItems(o).includes(item)||consignItemDeadline(o,item)!==previous)throw Error('Заказ изменился. Откройте его заново.');
          const value=$('[name=consignEndDate]').value;
          if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||localDateKey(new Date(value+'T12:00:00'))!==value||value<minimum||value<localDateKey(new Date())||value>maximum)throw Error('Выберите новую дату позже прежнего срока и не раньше сегодняшнего дня');
          // Date-only ISO keys represent calendar days, independent of daylight saving time.
          const days=(Date.parse(value)-Date.parse(received))/86400000;
          snapshot=beginOrderWrite();
          item.consignTermDays=days;
          log((previous?'Срок реализации продлён с '+templateDate(previous)+' до '+templateDate(value):'Установлен срок реализации до '+templateDate(value))+' · '+item.name,o.id,{orderEvent:true});
          finishOrderWrite(snapshot);completed=true;closeModal();render();openOrder(o.id);toast('Срок реализации сохранён');
        }catch(error){if(snapshot)cancelOrderWrite(snapshot);$('#operationError').textContent=error.message;}
      };
    },'medium');
}
function extensionPeriodFields(o){
  const current=new Date(),nextWeek=new Date(current);
  nextWeek.setDate(nextWeek.getDate()+7);
  const start=localDateTimeValue(current);
  const end=localDateTimeValue(!o.closedAt&&Date.parse(o.end)>+current?new Date(o.end):nextWeek);
  return '<div class="formgrid">'+field('Новая дата начала','newStart',start,'datetime-local',true,`min="${localDateKey(current)}T00:00" max="${start}"`)+field('Новая дата окончания','newEnd',end,'datetime-local',true,`min="${start}"`)+'</div>';
}
function readExtensionPeriod(){
  const start=$('[name=newStart]').value,end=$('[name=newEnd]').value,today=localDateKey(new Date());
  const startTime=Date.parse(start),endTime=Date.parse(end);
  if(!Number.isFinite(startTime)||localDateKey(new Date(startTime))<today)throw Error('Укажите дату начала не раньше сегодняшнего дня');
  if(startTime>Date.now())throw Error('Начало продления не может быть в будущем. Выберите текущее или более раннее время сегодня.');
  if(!Number.isFinite(endTime)||endTime<=startTime)throw Error('Дата окончания должна быть позже даты начала');
  return {start,end,startTime};
}
function renewCommission(o,period,rate,at=Date.now()){
  if(Date.parse(period.start)>at)throw Error('Начало продления не может быть в будущем.');
  const oldStart=o.start,oldEnd=o.end,oldRate=o.tariff;
  const billingStart=commissionPeriodStart(o);
  if(o.closedAt||Date.parse(billingStart)>at){
    // Reopening starts a new cycle. Keep the completed cycle's charges and cash payments.
    if(o.closedAt)o.previousCommissionAccrued=sumMoney([o.previousCommissionAccrued,commissionAccrued(o,at)]);
    o.commissionBillingStart=period.start;
    o.tariffChanges=[];
    delete o.closedAt;
  }else{
    o.commissionBillingStart=billingStart;
    const changes=o.tariffChanges||[],initial=changes[0]?.old??oldRate;
    o.tariffChanges=changes.filter(change=>{
      const time=Date.parse(change.time);
      return time<=at&&time<period.startTime;
    });
    const preceding=o.tariffChanges.at(-1)?.value??initial;
    if(numericValue(preceding)!==numericValue(rate)){
      o.tariffChanges.push({time:new Date(period.startTime).toISOString(),old:preceding,value:rate});
    }
  }
  o.start=period.start;
  o.end=period.end;
  o.tariff=rate;
  return `Срок комиссии ${dt(oldStart)} → ${dt(oldEnd)} изменён на ${dt(o.start)} → ${dt(o.end)} · тариф ${money(oldRate)} → ${money(rate)}`;
}
function extensionTariffFields(o){
  const options=[['','Произвольно'],...S.tariffs.filter(t=>!t.archived||Number(t.value)===Number(o.tariff)).map(t=>[t.value,t.archived?'Архивный тариф · '+t.name:t.name])];
  return '<div class="formgrid extension-tariff-fields">'+selectField('Готовый тариф','extendTariffPreset',options,o.tariff)+field('Новая ставка, ₽ / сутки','newTariff',o.tariff,'number',true,'min="0" step="0.01"')+'</div>';
}
function bindExtensionTariff(){
  const preset=$('[name=extendTariffPreset]'),input=$('[name=newTariff]');
  if(!preset||!input)return;
  const sync=()=>{const fixed=preset.value!=='';if(fixed)input.value=numberInputValue(moneyInputValue(preset.value));input.readOnly=fixed;input.classList.toggle('readonly',fixed);input.title=fixed?'Сумма готового тарифа':'Введите произвольную сумму'};
  preset.onchange=sync;sync();
}
function readCommissionRate(input){
  const value=parseOrderMoney(input);
  if(value===null)throw Error('Укажите корректную ставку с точностью до копеек');
  return value;
}
function readExtensionTariff(){
  return readCommissionRate($('[name=extendTariffPreset]')?.value||readNumberInput($('[name=newTariff]')));
}
function operation(id,kind,saleReceipt=''){if(!authorize(kind,{orderId:id}))return;let o=order(id);if(!o)return toast('Заказ не найден');const operationActor=ui.employee,operationBranch=ui.branch;if(kind==='payout'&&o.type==='buy')return toast('Поступление от покупателя оформляется через «Продать»');if(kind==='reopen'){if(!can('reopen'))return toast('Право на повторное открытие выдаёт администратор');return modal('Вернуть заказ в работу',field('Причина','reason','','text',true),'<button class="btn primary" id="confirmReopen">Вернуть в работу</button>',()=>{$('#confirmReopen').onclick=()=>{if(ui.employee!==operationActor||ui.branch!==operationBranch||!authorize('reopen',{orderId:id}))return;let r=$('[name=reason]').value.trim();if(!r)return toast('Укажите причину');if(updateManualOrderStatus(o,false,r)){render();openOrder(id)}}})}if(o.status==='closed'&&!['refund','ownerPay'].includes(kind))return toast('Сначала верните заказ в работу');if(kind==='extend'&&o.type==='consign')return consignTermModal(o);if(kind==='extend'&&o.type!=='pledge')return toast('Продление доступно для комиссии и реализации');if(kind==='extend'&&o.type==='pledge'&&!activeItems(o).length)return toast('Нельзя продлить комиссию без товара');if(['ownerPay','consignRecovery'].includes(kind)&&o.branch!==ui.branch)return toast('Выберите филиал заказа');if(kind==='refund'&&!can('return'))return toast('Право на возврат выдаёт администратор');if(kind==='sell'&&o.type==='pledge'&&amount(o)-transferredFundingTotal(o)+sum(S.tx.filter(t=>t.order===id&&isOperationalTx(t)&&['loan','purchase'].includes(t.kind)).map(t=>t.amount))>.01)return toast('Сначала проведите выплату клиенту');const refundablePurchase=['buy','pledge'].includes(o.type)&&S.tx.some(t=>t.order===id&&isOperationalTx(t)&&['purchase','loan'].includes(t.kind));
const settlement=o.type==='consign'?consignSettlement(o):null;
const saleLots=kind==='refund'?outstandingSaleLots(o).filter(lot=>!saleReceipt||lot.tx.id===saleReceipt):[];
if(saleReceipt&&!saleLots.length)return toast('По этому чеку больше нет товара для возврата.');
let sourceSale=saleReceipt,completed=false;
const purchaseRefundAmount=(item,quantity)=>{
  if(typeof itemFundingBasis!=='function')return itemTotalCost(item,quantity);
  const basis=itemFundingBasis(o,item);
  if(!basis)return 0;
  if(item.pledgeBatchTotal!=null)return remainingPrincipal(item,quantity,o);
  const prior=Math.min(basis.quantity,numericValue(item.purchaseReturnedQuantity));
  return sumMoney([
    roundMoney(basis.total*Math.min(basis.quantity,prior+quantity)/basis.quantity),
    -roundMoney(basis.total*prior/basis.quantity)
  ]);
};
const canRefundPurchase=item=>o.status!=='closed'&&!saleReceipt&&refundablePurchase&&itemAvailableQuantity(item)>0&&purchaseRefundAmount(item,itemAvailableQuantity(item))>0;
const items=o.items.filter(item=>item.branch===ui.branch&&(!saleReceipt||saleLots.some(lot=>lot.itemId===item.id))&&(kind==='refund'?(itemSoldQuantity(item)>0||canRefundPurchase(item)):itemAvailableQuantity(item)>0));
const refundSelection=items.some(item=>itemSoldQuantity(item)>0)?items.filter(item=>itemSoldQuantity(item)>0):items;
const receipts=new Map();
for(const lot of saleLots){
  if(items.some(item=>item.id===lot.itemId))receipts.set(lot.tx.id,lot.tx);
}
const receiptOptions=[['','По последним продажам'],...Array.from(receipts.values(),tx=>{
  const lots=saleLots.filter(lot=>lot.tx.id===tx.id);
  const quantity=sum(lots.map(lot=>lot.quantity));
  const price=lots.length===1?' · '+money(lots[0].sale/quantity)+' за шт.':'';
  return [tx.id,'Чек '+tx.id+' · '+dt(tx.date)+' · '+money(tx.saleTotal??tx.amount)+price+' · осталось '+quantity+' шт.'];
})];
const receiptLots=()=>sourceSale?saleLots.filter(lot=>lot.tx.id===sourceSale):saleLots;
const itemsForReceipt=()=>sourceSale?items.filter(i=>receiptLots().some(lot=>lot.itemId===i.id)):items;
const refundQty=item=>sourceSale?sum(receiptLots().filter(lot=>lot.itemId===item.id).map(lot=>lot.quantity)):itemSoldQuantity(item)||1;
const refundValue=item=>{
  const lot=receiptLots().find(entry=>entry.itemId===item.id);
  if(lot)return roundMoney(lot.sale/lot.quantity);
  return itemSoldQuantity(item)>0?roundMoney(numericValue(item.sale??itemUnitPrice(item))/itemSoldQuantity(item)):purchaseRefundAmount(item,1);
};
const refundQuote=(chosen,quantities,lots=saleLots)=>{
  const sold=chosen.filter(item=>itemSoldQuantity(item)>0);
  if(sourceSale&&sold.length!==chosen.length)return {amount:0,error:'В этом чеке больше нет выбранного товара.'};
  if(sold.length&&sold.length!==chosen.length)return {amount:0,error:'Оформите возврат продажи и возврат выплаты за товар отдельными операциями.'};
  if(!sold.length)return {amount:sumMoney(chosen.map(item=>purchaseRefundAmount(item,quantities[item.id]||0))),allocations:[],error:''};
  const result=allocateSaleRefund(o,sold,quantities,lots,sourceSale);
  return {...result,amount:sumMoney(result.allocations.map(line=>line.sale))};
};
const multipleSalePrices=new Set(items.filter(item=>{
  const prices=new Set(saleLots.filter(lot=>lot.itemId===item.id).map(lot=>lot.sale/lot.quantity));
  return prices.size>1;
}).map(item=>item.id));
const itemCards=()=>{
  const lots=receiptLots(),grouped=new Set(lots.filter(lot=>lot.bundle).map(lot=>lot.itemId));
  const available=itemsForReceipt();
  const quantities=sourceSale?new Map(available.map(i=>[i.id,refundQty(i)])):null;
  return operationItemCards(kind,available,o.type,refundValue,grouped,o,sourceSale?new Set():multipleSalePrices,quantities);
};
const hasPayments=!['writeoff','extend'].includes(kind),pledgeReturn=kind==='returnOwner'&&o.type==='pledge';
const pledgeIncome=kind==='income'&&o.type==='pledge'&&o.branch===ui.branch;
const employeeField=['income','cost'].includes(kind)?selectField('Ответственный сотрудник','operationEmployee',branchEmployeeOptions(ui.branch,ui.employee),ui.employee,true):'';
const consignReturn=kind==='returnOwner'&&Boolean(settlement);
const advanceReturnLines=(chosen,current=settlement,quantityMap={})=>chosen.map(item=>{
  const quantity=quantityMap[item.id]??itemAvailableQuantity(item);
  return {itemId:item.id,quantity,amount:availableConsignAdvance(current,item.id,quantity)};
}).filter(line=>line.amount>0);
const advanceReturnTotal=lines=>sumMoney(lines.map(line=>line.amount));
const quoteReturn=(chosen,quantityMap={})=>{
  const principalLines=chosen.map(item=>{
    const quantity=quantityMap[item.id]??itemAvailableQuantity(item);
    return {itemId:item.id,quantity,amount:remainingPrincipal(item,quantity,o)};
  });
  const principal=sumMoney(principalLines.map(line=>line.amount)),charges=chosen.length?fee(o):0;
  return {principal,principalLines,charges,total:sumMoney([principal,charges])};
};
const saleCost=(item,quantity)=>{
  if(o.type==='pledge')return remainingPrincipal(item,quantity,o);
  const basis=itemFundingBasis(o,item);
  return basis?roundMoney(basis.total*quantity/basis.quantity):itemTotalCost(item,quantity);
};
const saleQuote=(chosen,quantityMap)=>sumMoney(chosen.map(item=>{
  const quantity=quantityMap[item.id]??1;
  return o.type==='pledge'?saleCost(item,quantity):itemTotalPrice(item,quantity);
}));
const initialQuantities=Object.fromEntries(items.map(item=>[item.id,1]));
const initialReturn=pledgeReturn?quoteReturn(items,initialQuantities):null;
let amount0=kind==='sell'?saleQuote(items,initialQuantities):kind==='payout'?Math.max(0,amount(o)-transferredFundingTotal(o)+sum(S.tx.filter(t=>t.order===id&&isOperationalTx(t)&&['loan','purchase'].includes(t.kind)).map(t=>t.amount))):pledgeReturn?initialReturn.total:consignReturn?advanceReturnTotal(advanceReturnLines(items,settlement,initialQuantities)):kind==='refund'?refundQuote(refundSelection,Object.fromEntries(refundSelection.map(item=>[item.id,refundQty(item)]))).amount:kind==='ownerPay'?Math.max(0,settlement?.remaining||0):kind==='consignRecovery'?Math.max(0,-(settlement?.remaining||0)):0;if(['ownerPay','consignRecovery'].includes(kind)&&!amount0)return toast('По этому заказу нет остатка для расчёта');const refundSign=chosen=>chosen.some(item=>itemSoldQuantity(item)>0)?-1:1;let sign=kind==='refund'?refundSign(refundSelection):['payout','ownerPay','cost'].includes(kind)?-1:1;const titles={sell:'Продажа товара',payout:'Выдать деньги клиенту',returnOwner:'Выдача товара клиенту',extend:'Продлить комиссию',income:'Дополнительный доход',cost:'Расход',writeoff:'Списание товара',refund:sign<0?'Возврат покупателя':'Возврат выплаты за товар',ownerPay:'Выплата клиенту за реализацию',consignRecovery:'Возврат переплаты клиентом'};let selectable=['sell','returnOwner','writeoff','refund'].includes(kind);op={id,kind};modal(titles[kind],`<div class="flex between"><span class="order-number">Заказ #${o.no}</span>${badgeType(o.type)}</div>${receipts.size>1?selectField('Чек продажи для возврата','refundSourceSale',receiptOptions,''):''}${selectable?`<div id="operationItems">${itemCards()}</div>`:''}${kind==='sell'&&settlement?`<label class="checkbox"><input type="checkbox" id="consignAdvanceFinal" aria-describedby="consignAdvanceFinalNote"> Продать без доплаты клиенту</label><small class="muted" id="consignAdvanceFinalNote" aria-live="polite" hidden></small><div class="notice amber" id="consignTermsError" role="status" tabindex="-1" ${consignSaleTermsError(items)?'':'hidden'}>${consignSaleTermsError(items)}</div>`:''}${kind==='ownerPay'||kind==='consignRecovery'?`<div class="notice">${kind==='ownerPay'?'Остаток к выплате клиенту':'Остаток к возврату от клиента'} <strong>${money(amount0)}</strong></div>`:''}${kind==='refund'?`<div class="notice">Сумма возврата <strong id="refundDue" aria-live="polite">${money(amount0)}</strong></div>`:''}${consignReturn?`<div class="notice">Возврат аванса от клиента <strong id="advanceReturnTotal" aria-live="polite">${money(amount0)}</strong></div>`:''}${o.type==='pledge'&&kind==='sell'?`<div class="notice amber">Выручка минус непогашенный основной долг и расходы. Решение о продаже и закрытии обязательств фиксируется вручную.</div>`:''}${kind==='extend'?`${extensionPeriodFields(o)}${extensionTariffFields(o)}<div class="notice" style="margin-top:12px">Новая ставка применяется к расчётным суткам с выбранной даты начала. К оплате сейчас ${money(fee(o))}.</div>`:''}${kind==='sell'?`${field('Рекомендованная цена продажи, ₽','opRecommended',amount0,'text',false,'readonly class="readonly"')}<div class="notice sale-price-note">Цена на витрине подставлена как рекомендация. Фактическая сумма продажи определяется строками способов оплаты ниже.</div>`:''}${pledgeReturn?`<div class="formgrid" style="margin-top:12px">${field('Начисления, ₽','charges',initialReturn.charges,'text',false,'readonly class="readonly"')}${field('Тариф оставшихся товаров, ₽ / день','remainingTariff',o.tariff,'number',true,'min="0"')}</div><div class="notice" style="margin-top:12px">К оплате <strong id="ownerReturnTotal" aria-live="polite">${money(initialReturn.total)}</strong></div>`:''}${kind==='sell'&&o.type==='pledge'?field('Решение по оставшемуся долгу и начислениям','settlement','','text',true,'placeholder="Например: закрыть выбранные обязательства"'):''}${['refund','extend'].includes(kind)?'':field(['income','cost'].includes(kind)?'Основание / название':'Комментарий / причина','reason','','text',['writeoff','cost','income'].includes(kind))}${employeeField}${pledgeIncome?`<label class="checkbox" style="margin-top:12px"><input type="checkbox" id="commissionPayment"> Зачесть в оплату начислений комиссии</label><small>К оплате по комиссии ${money(fee(o))}</small>`:''}${hasPayments?paymentsHTML(amount0,sign):''}<div class="formerror" id="operationError"></div>`,`<button class="btn" id="backToOrder">Назад к заказу</button><button class="btn primary" id="confirmOp">${ico('check')} Подтвердить</button>`,()=>{if(hasPayments)bindPayments();if(kind==='extend'){bindExtensionTariff();const start=$('[name=newStart]'),end=$('[name=newEnd]');start.oninput=()=>{end.min=start.value;};}
const selectedItems=()=>itemsForReceipt().filter(i=>$$('[name=op_item]:checked').some(input=>input.value===i.id));
const selectedQuantities=()=>Object.fromEntries(selectedItems().map(item=>{const input=$$('[data-item-qty]').find(node=>node.dataset.itemQty===item.id),parsed=input?parseQuantityInput(input.value):kind==='refund'?refundQty(item):1,value=parsed===null?0:parsed;return [item.id,value]}));
const operationValue=(chosen,quantityMap=selectedQuantities())=>kind==='sell'?saleQuote(chosen,quantityMap):kind==='refund'?refundQuote(chosen,quantityMap).amount:consignReturn?advanceReturnTotal(advanceReturnLines(chosen,settlement,quantityMap)):pledgeReturn?quoteReturn(chosen,quantityMap).total:0;
const showReturnQuote=({charges,total})=>{
  $('[name=charges]').value=charges;
  $('#ownerReturnTotal').textContent=money(total);
};
const refreshConsignSale=()=>{
  const chosen=selectedItems(),final=$('#consignAdvanceFinal').checked;
  const terms=$('#consignTermsError'),error=final?'':consignSaleTermsError(chosen);
  terms.textContent=error;terms.hidden=!error;
  const hint=$('#consignAdvanceFinalNote');
  hint.hidden=!final;
  if(final){
    const quantities=selectedQuantities(),credit=sumMoney(chosen.map(item=>availableConsignAdvance(settlement,item.id,quantities[item.id])));
    hint.textContent='Окончательный расчёт за выбранный товар. Зачтённый аванс '+money(credit)+'. К доплате 0 ₽.';
  }
};
if(kind==='sell'&&settlement)$('#consignAdvanceFinal').onchange=refreshConsignSale;
const refreshOperationAmount=()=>{
  if(!['sell','refund','returnOwner'].includes(kind))return;
  const chosen=selectedItems(),value=operationValue(chosen);
  if(kind==='sell'){
    $('[name=opRecommended]').value=money(value);
    if(settlement)refreshConsignSale();
  }
  if(kind==='refund'){
    $('#refundDue').textContent=money(value);
    const customer=refundSign(chosen)<0;
    const heading=$('#overlay .modalhead h2');
    if(heading)heading.textContent=customer?'Возврат покупателя':'Возврат выплаты за товар';
    const paymentHeading=$('#paymentRows')?.previousElementSibling?.querySelector('h3');
    if(paymentHeading)paymentHeading.textContent=customer?'Способ выплаты':'Способ оплаты';
    const label=$('[name=tender]')?.parentElement?.querySelector('.field-label');
    if(label)label.textContent=customer?'Передано наличными, ₽':'Получено наличными, ₽';
    if($('#addPayment'))$('#addPayment').textContent=customer?'+ Разделить выплату':'+ Разделить оплату';
  }
  if(pledgeReturn)showReturnQuote(quoteReturn(chosen,selectedQuantities()));
  if(consignReturn)$('#advanceReturnTotal').textContent=money(value);
  if(sourceSale){
    const parts=receiptRefundPayments(receipts.get(sourceSale),value);
    $('#paymentRows').innerHTML=parts.map(p=>paymentRowHTML(p.method,p.amount)).join('')||paymentRowHTML();
    const bank=parts.find(p=>p.method==='bank');
    if(bank)$('#bankAccount').value=bankPartAccount(bank,ui.branch)||'';
    $('[name=tender]').value=numberInputValue(sumMoney(parts.filter(p=>p.method==='cash').map(p=>p.amount)));
    $('#paymentRows').oninput?.();
  }else if($$('.payrow').length===1){$('.pv').value=$('[name=tender]').value=numberInputValue(value);$('#paymentRows').oninput?.();}
};
const bindItemInputs=()=>$$('[name=op_item], [data-item-qty]').forEach(el=>{if(el.dataset?.itemQty!==undefined)el.onclick=event=>event.stopPropagation();el.onchange=refreshOperationAmount;el.oninput=refreshOperationAmount;});
bindItemInputs();
if(saleReceipt)refreshOperationAmount();
if(receipts.size>1)$('[name=refundSourceSale]').onchange=event=>{
  sourceSale=receipts.has(event.target.value)?event.target.value:'';
  $('#operationItems').innerHTML=itemCards();
  if(!sourceSale)$('#paymentRows').innerHTML=paymentRowHTML();
  $('#operationError').textContent='';
  bindItemInputs();refreshOperationAmount();
};
$('#backToOrder').onclick=backModal;
$('#confirmOp').onclick=()=>{let snapshot;try{
if(completed)return;
checkOperationContext(operationActor,operationBranch,kind,{orderId:id},'Права или аккаунт изменились. Откройте операцию заново.');
if(order(id)!==o)throw financialFormError('expenseOrderChanged','Заказ изменился. Откройте операцию заново.');
if(o.status==='closed'&&!['ownerPay','refund'].includes(kind))throw financialFormError('expenseOrderClosed','Заказ завершён. Сначала верните его в работу.');
const chosen=selectable?selectedItems():kind==='cost'?[]:items;
if(selectable&&!chosen.length)throw Error('Выберите хотя бы один товар');
if(o.status==='closed'&&kind==='refund'&&chosen.some(item=>!itemSoldQuantity(item)))throw Error('Сначала верните заказ в работу.');
const qtyMap=selectable?selectedQuantities():{};
if(selectable)chosen.forEach(item=>{const max=kind==='refund'?(itemSoldQuantity(item)>0?refundQty(item):itemAvailableQuantity(item)):itemAvailableQuantity(item),qty=qtyMap[item.id]||0;if(!Number.isInteger(qty)||qty<1||qty>max)throw Error('Укажите корректное количество товара для операции');});
const a=hasPayments?paymentTotal():0,r=$('[name=reason]')?.value.trim()||'',responsibleEmployee=['income','cost'].includes(kind)?String($('[name=operationEmployee]')?.value||ui.employee||''):'';
if(!Number.isFinite(a)||a<0)throw financialFormError('expenseAmountInvalid','Введите корректную сумму');
if(['writeoff','cost','income'].includes(kind)&&!r)throw financialFormError('expensePurpose','Укажите причину или основание');
if(['income','cost'].includes(kind)&&!S.employees.some(e=>e.id===responsibleEmployee&&employeeHasBranch(e,ui.branch)))throw financialFormError('expenseEmployee','Выберите сотрудника этого филиала');
if(['sell','payout','ownerPay','consignRecovery','income','cost'].includes(kind)&&a<=0)throw financialFormError('expenseAmountRequired','Сумма должна быть больше нуля');
if(kind==='payout'&&a>amount0+.01)throw Error('Выплата превышает остаток');
if(['ownerPay','consignRecovery'].includes(kind)){
  const remaining=consignSettlement(o).remaining;
  if(Math.abs(a-roundMoney(a))>0.000001||a>(kind==='ownerPay'?remaining:-remaining)+0.000001){
    throw Error('Укажите сумму в рублях и копейках в пределах остатка по расчёту');
  }
}
const advanceFinal=kind==='sell'&&Boolean(settlement)&&Boolean($('#consignAdvanceFinal')?.checked);
const termsError=kind==='sell'&&settlement&&!advanceFinal?consignSaleTermsError(chosen):'';
if(termsError){
  $('#operationError').textContent='';
  $('#consignTermsError').focus();
  return;
}
const saleEmployees=kind==='sell'?[...new Set(chosen.map(i=>itemResponsibleEmployee(o,i)||ui.employee))]:[];
if(saleEmployees.length>1)throw Error('Продайте товары разных сотрудников отдельными операциями');
const refund=kind==='refund'?refundQuote(chosen,qtyMap,outstandingSaleLots(o)):null;
if(refund?.error)throw Error(refund.error);
if(refund&&!refund.allocations.length&&a<=0)throw Error('Сумма должна быть больше нуля');
const refundLines=refund?saleRefundPayrollLines(refund.allocations):[];
const operationSign=kind==='refund'?refundSign(chosen):sign;
const currentIntake=settlement&&(kind==='sell'||consignReturn)?consignSettlement(o):null;
const consignLines=kind==='sell'&&settlement?consignSaleLines(chosen,a,qtyMap,currentIntake,advanceFinal):null;if(!advanceFinal&&consignLines?.some(l=>l.rate<0||(l.percent&&l.rate>100)||l.storeFee>l.sale))throw Error('Комиссия магазина должна быть от нуля до суммы продажи товара');const newPeriod=kind==='extend'?readExtensionPeriod():null;const newRate=newPeriod?readExtensionTariff():null;const partialPledgeReturn=pledgeReturn&&activeItems(o).some(item=>(qtyMap[item.id]??0)<itemAvailableQuantity(item));
const remainingTariffInput=$('[name=remainingTariff]')?.value;
const remainingTariff=partialPledgeReturn?readCommissionRate(remainingTariffInput||o.tariff):null;
if(refund&&moneyCents(a)!==moneyCents(refund.amount))throw Error('Сумма возврата должна совпадать с суммой выбранных операций');if(o.type==='pledge'&&kind==='sell'&&!$('[name=settlement]').value.trim())throw Error('Укажите решение по обязательствам');
const commissionPayment=pledgeIncome&&$('#commissionPayment').checked;
if(commissionPayment&&(!(a>0)||Math.abs(a-roundMoney(a))>0.000001||a>fee(o)+0.000001)){
  throw Error('Укажите сумму оплаты в рублях и копейках в пределах начислений по комиссии');
}
const quote=pledgeReturn?quoteReturn(chosen,qtyMap):null;
if(quote&&Math.abs(a-quote.total)>0.000001){
  showReturnQuote(quote);
  throw Error('Сумма способов оплаты должна совпадать с суммой к оплате '+money(quote.total));
}
const returnedAdvances=consignReturn?advanceReturnLines(chosen,currentIntake,qtyMap):null;
const returnAmount=returnedAdvances?advanceReturnTotal(returnedAdvances):null;
if(returnAmount!==null&&Math.abs(a-returnAmount)>0.000001){
  $('#advanceReturnTotal').textContent=money(returnAmount);
  throw Error('Сумма оплаты должна совпадать с авансом к возврату '+money(returnAmount));
}
const parts=hasPayments?readPayments(quote?.total??returnAmount??a,operationSign):[];
const wasClosed=o.status==='closed';
snapshot=beginOrderWrite();
$('#confirmOp').disabled=true;
if(currentIntake)retainLegacyConsignAdvances(o,chosen,currentIntake);
// Save the exact principal left in stock. A rounded unit price cannot represent every lot.
const updatedPledgeStock=new Map();
if(o.type==='pledge'&&['sell','returnOwner','refund','writeoff'].includes(kind)){
  for(const item of chosen){
    if(item.pledgeBatchTotal==null)continue;
    const current=remainingPrincipal(item),restored=kind==='refund'&&operationSign<0;
    const change=restored?sumMoney(refund.allocations.filter(line=>line.itemId===item.id).map(line=>line.sale-line.profit)):-remainingPrincipal(item,qtyMap[item.id]);
    updatedPledgeStock.set(item,sumMoney([current,change]));
  }
}
if(kind==='sell'){
  const costTotal=sumMoney(chosen.map(item=>saleCost(item,qtyMap[item.id]??1)));
  const weights=chosen.map(i=>o.type==='pledge'?saleCost(i,qtyMap[i.id]||1):Math.max(0,itemTotalPrice(i,qtyMap[i.id]||1)));
  const salesByItem=splitSaleAmount(a,weights);
  const itemLines=chosen.map((i,index)=>{const sale=salesByItem[index];const line=consignLines?.[index],cost=saleCost(i,qtyMap[i.id]??1),feeValue=line?line.storeFee:roundMoney(sale-cost);return {itemId:i.id,quantity:qtyMap[i.id]||1,sale,storeFee:line?.storeFee,ownerDue:line?.ownerDue,cost,profit:feeValue};});
  const profit=consignLines?sumMoney(consignLines.map(l=>l.storeFee)):sumMoney([a,-costTotal]);
  const employee=saleEmployees[0],itemIds=chosen.map(i=>i.id),itemQuantities=Object.fromEntries(chosen.map(i=>[i.id,qtyMap[i.id]||1]));
  chosen.forEach(i=>{const quantity=qtyMap[i.id]||1,available=Math.max(0,itemAvailableQuantity(i)-quantity);i.availableQuantity=available;i.soldQuantity=Math.min(itemQuantity(i),itemSoldQuantity(i)+quantity);i.state=available>0?'available':'sold';i.soldBy=ui.employee;i.saleDate=now();i.saleTransactionId='pending';});
  addTx(advanceFinal?'Продажа без доплаты клиенту':titles[kind],kind,a,parts,id,{employee,itemIds,itemQuantities,itemLines,profit,saleTotal:a,saleMode:chosen.length>1?'bundle':'single',payrollLines:[{employee,itemIds,metricItemIds:itemIds,quantity:sum(Object.values(itemQuantities)),salesAmount:a,profit}],...(consignLines?{consignLines}:{})});
  const remainingLots=outstandingSaleLots(o);
  chosen.forEach(item=>refreshItemSale(o,item,remainingLots));
  if(o.type==='pledge')log('Решение по обязательствам: '+$('[name=settlement]').value,id,{orderEvent:true})
}
else if(kind==='returnOwner'){
  const itemIds=chosen.map(item=>item.id);
  const principalByItem=new Map(quote?.principalLines.map(line=>[line.itemId,line.amount]));
  chosen.forEach(item=>{
    const quantity=qtyMap[item.id];
    item.availableQuantity=Math.max(0,itemAvailableQuantity(item)-quantity);
    item.returnedQuantity=Math.min(itemQuantity(item),numericValue(item.returnedQuantity)+quantity);
    item.state=item.availableQuantity>0?'available':'returned';
    if(pledgeReturn)item.repaid=sumMoney([item.repaid,principalByItem.get(item.id)]);
  });
  if(quote){
    o.feePaid=sumMoney([o.feePaid,quote.charges]);
    if(remainingTariff!==null&&remainingTariff!==o.tariff){
      (o.tariffChanges||=[]).push({time:now(),old:o.tariff,value:remainingTariff});
      o.tariff=remainingTariff;
    }
  }
  const total=quote?.total??a;
  if(returnAmount){
    addTx('Возврат аванса за товар','consignAdvanceReturn',returnAmount,parts,id,{
      advanceLines:returnedAdvances,itemIds,itemQuantities:qtyMap,profit:0
    });
  }else{
    addTx(pledgeReturn?commissionRepaymentLabel:'Выдача клиенту',kind,total,parts,id,{
      itemIds,itemQuantities:qtyMap,principalLines:quote?.principalLines,
      principal:quote?.principal??0,profit:quote?.charges??0
    });
  }
  log('Товары выданы клиенту: '+chosen.map(i=>i.name).join(', '),id,{orderEvent:false});
}
else if(kind==='extend'){
  log(renewCommission(o,newPeriod,newRate),id,{orderEvent:true});
}
else if(commissionPayment){
  addTx('Оплата начислений: '+r,'charges',roundMoney(a),parts,id,{profit:roundMoney(a),commissionPayment:true});
}
else if(kind==='writeoff'){
  const itemLines=chosen.map(item=>({itemId:item.id,quantity:qtyMap[item.id],cost:o.type==='buy'?itemTotalCost(item,qtyMap[item.id]):0}));
  const loss=sumMoney(itemLines.map(line=>line.cost));
  chosen.forEach(item=>{
    const quantity=qtyMap[item.id];
    item.availableQuantity=Math.max(0,itemAvailableQuantity(item)-quantity);
    item.writtenQuantity=Math.min(itemQuantity(item),numericValue(item.writtenQuantity)+quantity);
    item.state=itemAvailableQuantity(item)>0?'available':'written';
  });
  // Inventory loss is a non-cash expense. It is not an employee payroll deduction.
  // Custody/consignment goods are not purchased inventory; keep their obligations intact.
  addTx('Списание товара: '+r,'writeoff',0,[],id,{
    itemIds:chosen.map(item=>item.id),itemQuantities:qtyMap,itemLines,
    profit:-loss,payrollLines:[],inventoryWriteoff:true,reason:r
  });
  log('Списание: '+chosen.map(item=>item.name).join(', ')+'. '+r,id,{orderEvent:false});
}
else if(kind==='refund'){
  const customerReturn=operationSign<0;
  const owners=[...new Set(refundLines.map(line=>line.employee))];
  const profit=sumMoney(refundLines.map(line=>line.profit));
  const allocations=refund.allocations.map(({tx,itemId,quantity,sale,profit,advanceApplied,advanceFinal})=>({sourceSale:tx?.id,itemId,quantity,sale,profit,
    ...(advanceApplied!=null?{advanceApplied}:{}),...(advanceFinal?{advanceFinal:true}:{})}));
  const itemIds=chosen.map(item=>item.id);
  addTx(customerReturn?'Возврат покупателю':'Возврат выплаты за товар',kind,operationSign*a,parts,id,{
    employee:owners.length===1?owners[0]:owners.length?'':o.employee,itemIds,itemQuantities:qtyMap,
    itemLines:chosen.map(item=>({itemId:item.id,quantity:qtyMap[item.id]})),
    profit,payrollLines:refundLines,refundOf:[...new Set(allocations.map(line=>line.sourceSale).filter(Boolean))],
    ...(customerReturn?{refundAllocations:allocations}:{
      purchaseReturnUnits:true,
      fundingSourceIds:[...new Set(chosen.map(item=>itemFundingBasis(o,item)?.source.id).filter(Boolean))]
    }),
    adjustment:true,refundSignFixed:true,...(settlement?{consignRefund:true}:{}),
    direction:customerReturn?'customer_refund':'purchase_reversal'
  });
  const remainingLots=customerReturn?outstandingSaleLots(o):[];
  for(const item of chosen){
    const quantity=qtyMap[item.id];
    if(customerReturn){
      restoreSoldUnits(item,quantity);
      item.refunded=sumMoney([item.refunded,...allocations.filter(line=>line.itemId===item.id).map(line=>line.sale)]);
      refreshItemSale(o,item,remainingLots);
    }else{
      item.availableQuantity=itemAvailableQuantity(item)-quantity;
      item.returnedQuantity=numericValue(item.returnedQuantity)+quantity;
      item.purchaseReturnedQuantity=numericValue(item.purchaseReturnedQuantity)+quantity;
      if(!item.availableQuantity)item.state='refunded';
    }
  }
  if(customerReturn)reopenAfterSaleReturn(o);
  if(!customerReturn&&!activeItems(o).length){o.status='closed';o.closedAt=now();}
}

else if(kind==='cost'){if(chosen.length){const per=a/chosen.length;chosen.forEach(i=>addTx('Расход: '+r,kind,-per,parts.map(p=>({...p,amount:p.amount/chosen.length})),id,{item:i.id,profit:-per,employee:responsibleEmployee}))}else addTx('Расход: '+r,kind,-a,parts,id,{profit:-a,employee:responsibleEmployee,orderLevel:true});}
else addTx((kind==='income'?'Доход: '+r:titles[kind]),kind==='payout'?(o.type==='pledge'?'loan':'purchase'):kind,sign*a,parts,id,{profit:kind==='income'?a:0,...(responsibleEmployee?{employee:responsibleEmployee}: {})});
for(const [item,principal] of updatedPledgeStock)item.pledgeStockPrincipal=principal;
if(o.type==='consign'){
  if(['sell','returnOwner','writeoff','ownerPay','consignRecovery'].includes(kind))syncConsignStatus(o,true);
}else if(!activeItems(o).length&&['sell','returnOwner','writeoff'].includes(kind)){
  o.status='closed';o.closedAt=now();
}
finishOrderWrite(snapshot);completed=true;render();openOrder(id);
if(document.createElement){
  if(!wasClosed&&o.status==='closed')aiNotifyAction('order_closed','Заказ #'+o.no);
  else aiNotifyAction(kind==='refund'?'operation_cancelled':'operation_completed');
}
toast('Операция сохранена');
}catch(e){
  if(snapshot)cancelOrderWrite(snapshot);
  if(kind==='cost'&&!completed)reportExpenseFailure(e,id,operationBranch);
  const feedback=$('#operationError'),confirm=$('#confirmOp');
  if(feedback)feedback.textContent=e.message;
  if(document.createElement)aiNotifyAction('operation_error',e.message);
  if(confirm)confirm.disabled=false;
}}},'medium')}
const cashKindNames={reversal:'Сторно',fund:'Пополнение',purchase:'Скупка',loan:'Комиссия',sell:'Продажа',income:'Доход',cost:'Расход',writeoff:'Списание товара',withdraw:'Вывод',charges:'Начисления',returnOwner:commissionRepaymentLabel,refund:'Возврат Д/С',salary:'Зарплата',ownerPay:'Выплата клиенту за реализацию',consignAdvance:'Аванс клиенту за товар',consignAdvanceReturn:'Возврат аванса за товар',consignRecovery:'Возврат переплаты клиентом',orderPayment:'Оплата по заказу',transfer:'Перемещение'};
function operationTypeName(kind){return cashKindNames[kind]||'Операция'}
function selectedCashBankAccount(){
  const selected=ui.cashBankAccounts?.[ui.branch]||'';
  return S.accounts.some(a=>a.id===selected&&a.branch===ui.branch&&!a.archived)?selected:'';
}
function cashBankSummary(){
  const selected=selectedCashBankAccount(),accounts=S.accounts.filter(a=>a.branch===ui.branch&&!a.archived);
  const choices=[['','Все счета'],...accounts.map(a=>[a.id,a.name])];
  return `<div class="cash-account-selector"><label for="cashBankAccount"><span class="field-label">Счёт для операций</span><select id="cashBankAccount" aria-label="Счёт в кассе">${opt(choices,selected)}</select></label><small>Выберите счёт, чтобы отфильтровать операции</small></div>`;
}
function cashSaleRefundButton(t){
  if(t.kind!=='sell'||!isOperationalTx(t)||!can('return'))return '';
  const o=order(t.order);
  if(!o||o.deletedAt||o.status!=='closed'||!outstandingSaleLots(o).some(lot=>lot.tx.id===t.id))return '';
  return '<button class="btn small" data-refund-receipt="'+esc(t.id)+'">Возврат по чеку</button>';
}
function canEditTxPayments(t){return isadmin()&&!t.cancelled&&!t.reversedBy&&!t.reversalOf&&t.parts?.length>0&&!['transfer','salary'].includes(t.kind)}
function editTxPayments(id){
  const tx=S.tx.find(t=>t.id===id&&t.branch===ui.branch);if(!tx||!canEditTxPayments(tx))return toast('Нет доступа к изменению способа расчёта');
  const original=JSON.stringify(tx.parts),total=Math.abs(numericValue(tx.amount)),sign=tx.amount<0?-1:1;
  modal('Изменить способ расчёта',`<div class="notice"><strong>${esc(tx.label)} · ${money(total)}</strong><small style="display:block">Изменится только способ расчёта. Сумма операции и связь с заказом сохранятся.</small></div>${paymentsHTML(total,sign,false)}<div class="formerror" id="paymentEditError"></div>`,`<button class="btn primary" id="saveTxPayments">Сохранить способ расчёта</button>`,()=>{
    $('#paymentRows').innerHTML=tx.parts.map(p=>paymentRowHTML(p.method,Math.abs(p.amount))).join('');
    const bank=tx.parts.find(p=>p.method==='bank');if(bank)$('#bankAccount').value=bankPartAccount(bank,tx.branch);
    bindPayments();
    $('#saveTxPayments').onclick=()=>{
      let snapshot;
      try{
        if(S.tx.find(t=>t.id===id)!==tx||tx.branch!==ui.branch||!canEditTxPayments(tx)||JSON.stringify(tx.parts)!==original)throw Error('Операция уже изменена. Откройте её снова.');
        const parts=validatePayments(total,sign,paymentParts(),0,tx.branch,tx.id);
        if(JSON.stringify(parts)===original){closeModal();return;}
        snapshot=beginOrderWrite();
        const before=structuredClone(tx.parts);tx.parts=parts;
        (tx.paymentChanges||=[]).push({time:now(),actor:emp(ui.employee).name,before,after:structuredClone(parts)});
        log('Изменён способ расчёта: '+parts.map(p=>paymentMethodName(p)).join(' + '),tx.order,{orderEvent:true});finishOrderWrite(snapshot);closeModal();render();toast('Способ расчёта обновлён');
      }catch(error){if(snapshot)cancelOrderWrite(snapshot);$('#paymentEditError').textContent=error.message;}
    };
  });
}
function cashQuickFilterMatches(t,quick){
  if(!quick||quick==='all')return true;
  if(quick==='income')return !t.cancelled&&t.amount>0;
  if(quick==='expense')return !t.cancelled&&t.amount<0;
  if(quick==='unlinked')return !t.order;
  if(quick==='cancelled')return Boolean(t.cancelled);
  if(quick==='bank')return (t.parts||[]).some(p=>p.method==='bank');
  return true;
}
function cashTransactionView(t){
  if(!Array.isArray(t.parts)||!t.parts.length)return t;
  const parts=t.parts.filter(p=>activeBankPart(p,t.branch));
  if(!parts.length)return null;
  return {...t,parts,amount:sumMoney(parts.map(p=>p.amount))};
}
function cashRows(options={}){
  const f=ui.cashFilter||{},account=selectedCashBankAccount(),quick=options.ignoreQuick?'':(ui.cashQuickFilter||'');
  return S.tx.map(cashTransactionView).filter(Boolean).filter(t=>t.branch===ui.branch&&(!account||(t.parts||[]).some(p=>bankPartAccount(p,t.branch)===account))&&(!f.kind||t.kind===f.kind)&&(!f.order||String(t.order||'')===String(f.order))&&(!f.employee||t.employee===f.employee)&&(!f.method||t.parts.some(p=>p.method===f.method))&&(!f.from||localDateKey(t.date)>=f.from)&&(!f.to||localDateKey(t.date)<=f.to)&&(!f.min||Math.abs(t.amount)>=numericValue(f.min))&&(!f.max||Math.abs(t.amount)<=numericValue(f.max))&&cashQuickFilterMatches(t,quick)).sort((a,b)=>Date.parse(b.date||0)-Date.parse(a.date||0));
}
function cashAccountParts(accountId){
  const f=ui.cashFilter||{};
  return S.tx.filter(t=>!t.cancelled&&t.branch===ui.branch&&(!f.from||localDateKey(t.date)>=f.from)&&(!f.to||localDateKey(t.date)<=f.to)).flatMap(t=>(t.parts||[]).filter(p=>p.method==='bank'&&bankPartAccount(p,t.branch)===accountId).map(p=>({tx:t,amount:p.amount})));
}
function cashCardActions(id,method){
  const account=method==='bank'?id:'',button=(action,label,icon)=>`<button type="button" class="btn small" data-cash-card-action="${action}" data-cash-card-method="${method}" data-cash-card-account="${esc(account)}">${ico(icon)}${label}</button>`;
  return `<div class="cash-card-actions">${can('cash')?button('out','Выдача','arrow'):''}${method==='cash'&&can('cash')?button('in','Внесение','download'):''}${method==='bank'&&can('transfer')?button('transfer','Перевод','swap'):''}</div>`;
}
function cashCardMarkup(card){
  const cash=card.cash||0,account=card.account||0,total=roundMoney(cash+account),latest=card.parts.slice().sort((a,b)=>Date.parse(b.tx.date||0)-Date.parse(a.tx.date||0))[0]?.tx;
  const values=card.method==='cash'?`<div><dt>Денег наличными в кассе</dt><dd class="num">${money(cash)}</dd></div><div><dt>Денег на карте / СБП</dt><dd class="num">${money(account)}</dd></div>`:`<div><dt>Денег на счёте</dt><dd class="num">${money(account)}</dd></div>`;
  return `<article class="cash-ledger-card card ${card.method==='cash'?'cash-ledger-main':'cash-ledger-account'}"><div class="cash-ledger-head"><div><h2>${esc(card.name)}</h2><small>${esc(card.subtitle)}</small></div><span class="cash-ledger-icon">${ico(card.method==='cash'?'wallet':'bank')}</span></div><dl class="cash-ledger-values">${values}<div class="cash-ledger-total"><dt>Всего денег</dt><dd class="num">${money(total)}</dd></div></dl>${cashCardActions(card.id,card.method)}<small class="cash-ledger-latest">${latest?`Последняя операция ${dt(latest.date)}`:'Операций пока нет'}</small></article>`;
}
function cashAccountCards(){
  const accounts=S.accounts.filter(a=>a.branch===ui.branch&&!a.archived),f=ui.cashFilter||{};
  const rangeTx=S.tx.filter(t=>!t.cancelled&&t.branch===ui.branch&&(!f.from||localDateKey(t.date)>=f.from)&&(!f.to||localDateKey(t.date)<=f.to));
  const cashParts=rangeTx.flatMap(t=>(t.parts||[]).filter(p=>p.method==='cash').map(p=>({tx:t,amount:p.amount})));
  const cardParts=rangeTx.flatMap(t=>(t.parts||[]).filter(p=>p.method==='card').map(p=>({tx:t,amount:p.amount})));
  const bankParts=accountId=>rangeTx.flatMap(t=>(t.parts||[]).filter(p=>p.method==='bank'&&bankPartAccount(p,t.branch)===accountId).map(p=>({tx:t,amount:p.amount})));
  const cards=[{id:'',name:'Касса',subtitle:'Наличные и карта / СБП филиала',method:'cash',cash:balance(ui.branch,'cash'),account:balance(ui.branch,'card'),parts:[...cashParts,...cardParts]},...accounts.map(a=>({id:a.id,name:a.name,subtitle:'Расчётный счёт филиала',method:'bank',cash:0,account:balance(ui.branch,'bank',a.id),parts:bankParts(a.id)}))];
  const total=balance(ui.branch),selected=selectedCashBankAccount();
  return `<section class="cash-ledger-section cash-accounts-card"><div class="cash-section-head"><div><h2>Кассы и расчётные счета</h2><small>Выберите способ расчёта при оплате. Балансы обновляются по проведённым операциям.</small></div><div class="cash-ledger-total-summary"><span>Общий баланс филиала</span><strong class="num">${money(total)}</strong></div></div><div class="cash-ledger-grid">${cards.map(card=>cashCardMarkup(card)).join('')}</div><div class="cash-account-filter-row">${cashBankSummary()}${selected?`<span class="tag blue">Фильтр: ${esc(S.accounts.find(a=>a.id===selected)?.name||'Счёт')}</span>`:''}</div></section>`;
}
function cashSummaryStats(tx){
  const valid=tx.filter(t=>!t.cancelled),inflow=sumMoney(valid.filter(t=>t.amount>0).map(t=>t.amount)),outflow=-sumMoney(valid.filter(t=>t.amount<0).map(t=>t.amount));
  return {inflow,outflow,net:roundMoney(inflow-outflow),count:valid.length,cancelled:tx.filter(t=>t.cancelled).length};
}
const cashSummaryPeriods={
  week:{label:'Неделя',comparison:'К прошлой неделе'},
  month:{label:'Месяц',comparison:'К прошлому месяцу'},
  year:{label:'Год',comparison:'К прошлому году'},
  custom:{label:'За период',comparison:'К предыдущему периоду'},
};
const cashSummaryMetrics=[
  {key:'inflow',label:'Поступления',accent:'green'},
  {key:'outflow',label:'Расходы',accent:'red'},
  {key:'net',label:'Чистое движение',accent:'purple'},
];
const cashSummaryDayMs=86400000;
const cashSummaryDateFormat=new Intl.DateTimeFormat('ru-RU',{timeZone:'UTC',day:'numeric',month:'short',year:'numeric'});
const cashSummaryDayFormat=new Intl.DateTimeFormat('ru-RU',{timeZone:'UTC',day:'numeric',month:'short'});

function cashSummaryDayValue(key){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(key||''))return NaN;
  const time=Date.parse(key+'T00:00:00Z');
  return Number.isFinite(time)&&cashSummaryDayKey(time)===key?time:NaN;
}
function cashSummaryDayKey(time){return new Date(time).toISOString().split('T')[0]}

function cashSummaryWindows(period,custom,todayKey){
  const day=cashSummaryDayValue(todayKey);
  let first,next,prior;
  if(period==='custom'){
    first=cashSummaryDayValue(custom.from);
    next=cashSummaryDayValue(custom.to)+cashSummaryDayMs;
    prior=first-(next-first);
  }else if(period==='week'){
    const offset=(new Date(day).getUTCDay()+6)%7;
    first=day-offset*cashSummaryDayMs;
    next=first+7*cashSummaryDayMs;
    prior=first-7*cashSummaryDayMs;
  }else{
    const firstOfPeriod=new Date(day);
    firstOfPeriod.setUTCDate(1);
    if(period==='year')firstOfPeriod.setUTCMonth(0);
    first=firstOfPeriod.getTime();
    const months=period==='year'?12:1;
    next=firstOfPeriod.setUTCMonth(firstOfPeriod.getUTCMonth()+months);
    prior=firstOfPeriod.setUTCMonth(firstOfPeriod.getUTCMonth()-months*2);
  }
  return {
    current:{from:cashSummaryDayKey(first),to:cashSummaryDayKey(next-cashSummaryDayMs)},
    previous:{from:cashSummaryDayKey(prior),to:cashSummaryDayKey(first-cashSummaryDayMs)},
  };
}

function cashSummaryRangeLabel(range){
  const start=new Date(range.from+'T00:00:00Z'),end=new Date(range.to+'T00:00:00Z');
  return cashSummaryDateFormat.formatRange(start,end);
}

function cashSummaryTotals(transactions,range){
  return cashSummaryStats(transactions.filter(t=>range.from<=t.day&&t.day<=range.to));
}

function cashSummaryDelta(current,previous,metric){
  const difference=roundMoney(current-previous);
  const label=difference>0?'Больше на '+money(difference):difference<0?'Меньше на '+money(-difference):'Без изменений';
  const tone=difference===0?'neutral':(difference>0)!==(metric==='outflow')?'positive':'negative';
  const text=(difference>0?'+':difference<0?'−':'')+money(Math.abs(difference));
  return `<span class="cash-summary-delta ${tone}" aria-label="${esc(label)}">${esc(text)}</span>`;
}

function cashSummaryMarkup(){
  const {period,range,draft}=ui.cashOverview;
  const todayKey=localDateKey(),yesterdayKey=cashSummaryDayKey(cashSummaryDayValue(todayKey)-cashSummaryDayMs);
  const windows=cashSummaryWindows(period,range,todayKey);
  const operations=S.tx.filter(t=>t.branch===ui.branch).map(t=>({amount:t.amount,cancelled:t.cancelled,day:localDateKey(t.date)}));
  const current=cashSummaryTotals(operations,windows.current),previous=cashSummaryTotals(operations,windows.previous);
  const todayTotals=cashSummaryTotals(operations,{from:todayKey,to:todayKey});
  const yesterdayTotals=cashSummaryTotals(operations,{from:yesterdayKey,to:yesterdayKey});
  const formatDay=key=>cashSummaryDayFormat.format(new Date(key+'T00:00:00Z'));
  const cards=[{key:'balance',label:'Баланс филиала',value:balance(ui.branch),hint:'Текущий остаток',accent:'blue'},
    ...cashSummaryMetrics.map(({key,label,accent})=>({key,label,value:current[key],accent,hint:cashSummaryDelta(current[key],previous[key],key)}))];
  const tabs=Object.entries(cashSummaryPeriods).map(([id,entry])=>{
    const expanded=id==='custom'?` aria-expanded="${Boolean(draft)}"`:'';
    return `<button type="button" class="cash-period-button" data-cash-summary-period="${id}" aria-pressed="${id===period}"${expanded}>${entry.label}</button>`;
  }).join('');
  const dates=draft?`<form class="cash-summary-custom" aria-label="Диапазон дат сводки">
    ${field('С даты','summaryFrom',draft.from,'date',true)}${field('По дату','summaryTo',draft.to,'date',true)}
    <button type="submit" class="btn primary">Применить</button>
    <p class="formerror cash-summary-error" id="cashSummaryDateError" role="alert" hidden></p>
  </form>`:'';
  return `<div class="cash-kpi-grid">${cards.map(({key,label,value,hint,accent})=>`<article class="card cash-kpi-card accent-${accent}"><span class="cash-kpi-icon cash-kpi-icon-${key}" aria-hidden="true"></span><div class="cash-kpi-body"><small>${label}</small><strong class="num">${money(value)}</strong><span class="cash-kpi-hint">${hint}</span></div></article>`).join('')}</div>
    <div class="cash-period-tabs" role="group" aria-label="Период сводки кассы">${tabs}</div>
    ${dates}
    <p class="cash-period-context"><strong>${esc(cashSummaryRangeLabel(windows.current))}</strong><span>${cashSummaryPeriods[period].comparison} · ${esc(cashSummaryRangeLabel(windows.previous))}</span></p>
    <section class="cash-today-summary" aria-labelledby="cashTodayHeading">
      <div class="cash-today-heading"><h2 id="cashTodayHeading">Сегодня <time datetime="${todayKey}">${formatDay(todayKey)}</time></h2><p>Сравнение со вчера · ${formatDay(yesterdayKey)}</p></div>
      <dl class="cash-today-metrics">${cashSummaryMetrics.map(({key,label})=>`<div><dt>${label}</dt><dd><strong class="num">${money(todayTotals[key])}</strong>${cashSummaryDelta(todayTotals[key],yesterdayTotals[key],key)}</dd></div>`).join('')}</dl>
    </section>`;
}

function bindCashSummary(){
  const root=$('#cashSummary');
  if(!root)return;
  const summary=ui.cashOverview;
  const update=focus=>{
    root.innerHTML=cashSummaryMarkup();
    bindCashSummary();
    root.querySelector(focus)?.focus({preventScroll:true});
  };
  root.querySelectorAll('[data-cash-summary-period]').forEach(button=>{
    button.onclick=()=>{
      const period=button.dataset.cashSummaryPeriod;
      if(period==='custom'&&!summary.draft){
        summary.draft={...(summary.range||cashSummaryWindows(summary.period,summary.range,localDateKey()).current)};
        return update('[name="summaryFrom"]');
      }
      if(period!=='custom')summary.period=period;
      summary.draft=null;
      update(`[data-cash-summary-period="${period}"]`);
    };
  });
  const form=root.querySelector('.cash-summary-custom');
  if(!form)return;
  const from=form.elements.summaryFrom,to=form.elements.summaryTo,error=form.querySelector('#cashSummaryDateError');
  form.oninput=()=>{
    summary.draft={from:from.value,to:to.value};
    error.hidden=true;
    to.removeAttribute('aria-invalid');
    to.removeAttribute('aria-describedby');
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const first=cashSummaryDayValue(from.value),last=cashSummaryDayValue(to.value);
    if(!Number.isFinite(first)||!Number.isFinite(last)||last<first){
      error.textContent='Укажите дату окончания не раньше даты начала.';
      error.hidden=false;
      to.setAttribute('aria-invalid','true');
      to.setAttribute('aria-describedby',error.id);
      to.focus();
      return;
    }
    summary.range={from:from.value,to:to.value};
    summary.period='custom';
    summary.draft=null;
    update('[data-cash-summary-period="custom"]');
  };
}

function cashQuickFilters(){
  const base=cashRows({ignoreQuick:true}),current=ui.cashQuickFilter||'all',items=[['all','Все операции',base.length],['income','Поступления',base.filter(t=>!t.cancelled&&t.amount>0).length],['expense','Расходы',base.filter(t=>!t.cancelled&&t.amount<0).length],['bank','Расчётные счета',base.filter(t=>(t.parts||[]).some(p=>p.method==='bank')).length],['unlinked','Без заказа',base.filter(t=>!t.order).length],['cancelled','Отменённые',base.filter(t=>t.cancelled).length]];
  return `<div class="cash-quick-filters" role="toolbar" aria-label="Быстрые фильтры кассы">${items.map(([id,label,count])=>`<button type="button" class="cash-quick-filter ${current===id?'active':''}" data-cash-quick="${id}" aria-pressed="${current===id}">${label}<span>${count}</span></button>`).join('')}</div>`;
}
function cashFlowSeries(tx){
  const filter=ui.cashFilter||{},endKey=filter.to||today,end=new Date(endKey+'T12:00:00');if(!Number.isFinite(end.getTime()))return [];
  const start=filter.from?new Date(filter.from+'T12:00:00'):new Date(end);if(!filter.from)start.setDate(start.getDate()-13);if(!Number.isFinite(start.getTime()))return [];
  const days=[];for(let cursor=new Date(start);cursor<=end;cursor.setDate(cursor.getDate()+1)){const key=localDateKey(cursor),items=tx.filter(t=>!t.cancelled&&localDateKey(t.date)===key),income=sumMoney(items.filter(t=>t.amount>0).map(t=>t.amount)),expense=-sumMoney(items.filter(t=>t.amount<0).map(t=>t.amount));days.push({key,income,expense,net:roundMoney(income-expense),label:cursor.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})})}return days.slice(-14);
}
const moneyFlowDates=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric'});
function moneyFlowAttributes(bucket){
  const start=new Date(bucket.key+'T12:00:00');
  const date=bucket.endKey&&bucket.endKey!==bucket.key?moneyFlowDates.formatRange(start,new Date(bucket.endKey+'T12:00:00')):moneyFlowDates.format(start);
  const income=money(bucket.income),expense=money(bucket.expense||0),net=money(roundMoney(bucket.net)||0);
  return `data-flow-date="${esc(date)}" data-income="${esc(income)}" data-expense="${esc(expense)}" data-net="${esc(net)}" aria-label="${esc(date)} Поступления ${esc(income)}, расходы ${esc(expense)}, результат ${esc(net)}"`;
}
function moneyFlowTooltip(){return '<div class="cash-flow-tip" role="tooltip" hidden><strong><span aria-hidden="true">🐱</span><span data-flow-value="date"></span></strong><dl><div><dt>Поступления</dt><dd data-flow-value="income"></dd></div><div><dt>Расходы</dt><dd data-flow-value="expense"></dd></div><div><dt>Результат</dt><dd data-flow-value="net"></dd></div></dl></div>'}
function cashFlowChartMarkup(tx){
  const series=cashFlowSeries(tx),max=Math.max(1,...series.flatMap(d=>[d.income,d.expense,Math.abs(d.net)]));
  const bars=series.map(d=>{
    return `<button type="button" class="cash-flow-day" ${moneyFlowAttributes(d)}><span class="cash-flow-bars" aria-hidden="true"><i class="income" style="height:${Math.max(3,d.income/max*100)}%"></i><i class="expense" style="height:${Math.max(3,d.expense/max*100)}%"></i><i class="net ${d.net<0?'negative':''}" style="height:${Math.max(3,Math.abs(d.net)/max*100)}%"></i></span><small>${d.label}</small></button>`;
  }).join('');
  return `<div class="cash-flow-legend"><span><i class="income"></i>Поступления</span><span><i class="expense"></i>Расходы</span><span><i class="net"></i>Результат</span></div><div class="cash-flow-plot"><div class="cash-flow-chart" data-flow-chart role="group" aria-label="Движение денег по дням" style="--flow-days:${series.length||1}">${bars||'<div class="empty">Нет операций за выбранный период</div>'}</div>${moneyFlowTooltip()}</div>`;
}
let dismissMoneyFlowTip=null;
function bindMoneyFlowChart(){
  dismissMoneyFlowTip?.();
  const days=$$('[data-flow-date]');
  if(!days.length)return;
  const chart=days[0].closest('[data-flow-chart]'),plot=chart.parentElement,tip=plot.querySelector('.cash-flow-tip');
  const values=Object.fromEntries([...tip.querySelectorAll('[data-flow-value]')].map(el=>[el.dataset.flowValue,el]));
  let current=null;
  function hide(){
    current?.classList.remove('is-shown');
    current=null;tip.hidden=true;dismissMoneyFlowTip=null;
    document.removeEventListener('pointerdown',outside,true);
    window.removeEventListener('resize',hide);
  }
  function outside(event){if(!chart.contains(event.target))hide();}
  function position(day){
    const bounds=day.getBoundingClientRect(),area=plot.getBoundingClientRect();
    if(bounds.right<=area.left||bounds.left>=area.right){hide();return;}
    tip.style.setProperty('--flow-x',(bounds.left+bounds.width/2-area.left)+'px');
  }
  function show(day){
    if(current===day)return;
    current?.classList.remove('is-shown');
    current=day;current.classList.add('is-shown');
    values.date.textContent=day.dataset.flowDate;
    for(const key of ['income','expense','net'])values[key].textContent=day.dataset[key];
    tip.hidden=false;dismissMoneyFlowTip=hide;
    document.addEventListener('pointerdown',outside,true);
    window.addEventListener('resize',hide);
    position(day);
  }
  days.forEach((day,index)=>{
    day.onpointerenter=event=>{if(event.pointerType!=='touch')show(day);};
    day.onpointerleave=event=>{if(event.pointerType!=='touch'&&current===day)hide();};
    day.onfocus=day.onclick=()=>show(day);
    day.onblur=()=>{if(current===day)hide();};
    day.onkeydown=event=>{
      if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
      event.preventDefault();
      days[Math.max(0,Math.min(days.length-1,index+(event.key==='ArrowRight'?1:-1)))].focus();
    };
  });
  if(chart.scrollWidth>chart.clientWidth)chart.scrollLeft=chart.scrollWidth;
  chart.onscroll=()=>{if(current)position(current);};
}
function cashPaymentMarkup(t){return (t.parts||[]).map(p=>`<span class="cash-payment"><i class="cash-payment-dot ${esc(p.method)}"></i><span>${esc(paymentMethodName(p))}</span><strong class="num">${money(Math.abs(p.amount))}</strong></span>`).join('')||'<span class="muted">Способ не указан</span>'}
function ledgerOrderLink(id){
  const record=order(id);
  return record?`<button class="link" data-cashorder="${esc(id)}">#${esc(record.no)}</button>`:'<span class="muted">Заказ недоступен</span>';
}
function cashOperationTag(t){if(t.reversalOf)return '<span class="tag red">Сторно</span>';if(t.reversedBy)return '<span class="tag gray">Сторнирована</span>';if(t.cancelled)return '<span class="tag red">Отменена</span>';const label=cashKindNames[t.kind]||'Операция',tone=t.amount>0?'green':t.amount<0?'red':'gray';return `<span class="tag ${tone}">${esc(label)}</span>`}
function cashFilterPanel(){const f=ui.cashFilterDraft||{};return `<div class="filters cash-filters">${selectField('Операция','cf_kind',[['','Все операции'],...Object.entries(cashKindNames)],f.kind)}${selectField('Сотрудник','cf_employee',[['','Все сотрудники'],...S.employees.map(e=>[e.id,e.name])],f.employee)}${selectField('Способ расчёта','cf_method',[['','Все способы'],['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],f.method)}${field('С даты','cf_from',f.from,'date')}${field('По дату','cf_to',f.to,'date')}${field('Сумма от','cf_min',f.min,'number',false,'min="0" step="0.01"',true)}${field('Сумма до','cf_max',f.max,'number',false,'min="0" step="0.01"',true)}<div class="filter-controls"><button class="btn primary" data-action="applyCashFilters">Применить</button><button class="btn" data-action="clearCashFilters">Сбросить</button></div></div>`}
function cashPage(){
  const tx=cashRows(),stats=cashSummaryStats(tx),pageSize=20,totalPages=Math.max(1,Math.ceil(tx.length/pageSize)),pageNum=Math.min(Math.max(1,Number(ui.cashPageNum)||1),totalPages);ui.cashPageNum=pageNum;const start=(pageNum-1)*pageSize,visible=tx.slice(start,start+pageSize),has=Object.values(ui.cashFilter||{}).some(Boolean)||Boolean(ui.cashQuickFilter&&ui.cashQuickFilter!=='all'),pager=totalPages>1?`<div class="pagination">${Array.from({length:totalPages},(_,i)=>`<button data-cash-page="${i+1}" class="${pageNum===i+1?'active':''}">${i+1}</button>`).join('')}</div>`:'';
  return head('Касса','Операционный журнал денег и контроль счетов филиала',` ${can('cash')?'<button class="btn" data-action="cashOut">Вывести</button>':''}${can('cash')?`<button class="btn primary" data-action="cashIn">${ico('plus')} Внести деньги</button>`:''}`)+`<section id="cashSummary" aria-label="Сводка кассы">${cashSummaryMarkup()}</section>${cashAccountCards()}<section class="cash-flow-layout"><article class="card cash-flow-card"><div class="cash-section-head"><div><h2>Движение денег</h2><small>Поступления, расходы и результат по дням</small></div><span class="tag gray">${stats.count} операций</span></div>${cashFlowChartMarkup(tx)}</article></section><div class="toolbar cash-toolbar"><div class="tabs grow"><button class="active">Операции <span class="count">${tx.length}</span></button></div><button class="btn" data-action="cashFilters">${ico('filter')} Подробные фильтры ${has?'<i class="dot" style="color:var(--blue)"></i>':''}</button></div>${cashQuickFilters()}${ui.cashFilters?cashFilterPanel():''}<div class="tablebox table-scroll cash-tablebox"><table class="cash-table"><thead><tr><th>Операция</th><th>Заказ</th><th>Сотрудник</th><th>Способ и счёт</th><th>Дата</th><th class="right">Сумма</th><th></th></tr></thead><tbody>${visible.map(t=>`<tr class="cash-row ${t.cancelled?'is-cancelled':''}"><td><div class="cash-operation-cell"><strong>${esc(t.label)}</strong>${cashOperationTag(t)}<small>${t.cancelled?'Причина: '+esc(t.cancelReason||'Операция отменена'):t.kind==='fund'?'Пополнение собственными средствами':''}</small></div></td><td>${t.order?ledgerOrderLink(t.order):'<span class="muted">Без заказа</span>'}</td><td><span class="employee-cell">${esc(t.actor)}</span></td><td><div class="cash-payment-list">${cashPaymentMarkup(t)}</div></td><td class="cash-date">${dt(t.date)}</td><td class="right num ${t.amount>0?'positive':'negative'}">${t.amount>0?'+':''}${money(t.amount)}</td><td><div class="cash-tx-actions">${cashSaleRefundButton(t)}${canEditTxPayments(t)?`<button class="iconbtn" data-edit-tx-payments="${t.id}" title="Изменить способ расчёта" aria-label="Изменить способ расчёта">${ico('edit')}</button>`:''}${!t.cancelled&&can('reverse')&&!t.reversedBy&&!t.reversalOf?`<button class="iconbtn" data-cancel-tx="${t.id}" title="Сторнировать операцию" aria-label="Сторнировать операцию">${ico('refresh')}</button>`:''}</div></td></tr>`).join('')||`<tr><td colspan="7"><div class="empty"><h3>Операций не найдено</h3>Измените условия фильтра.</div></td></tr>`}</tbody></table><div class="tablefoot cash-pagination"><span>Показано ${tx.length?start+1:0}–${Math.min(start+pageSize,tx.length)} из ${tx.length} операций</span>${pager}</div></div><div class="footnote"><span>На странице не более ${pageSize} операций</span><span>Изменения и сторно операций записываются в журнал действий</span></div>`;
}
function cashOperation(sign){
  const cashActor=ui.employee,cashBranch=ui.branch;
  if(!requirePermission('cash'))return;
  let completed=false;
  const preset=ui.cashOperationPreset||{};ui.cashOperationPreset=null;
  const cashEmployees=branchEmployeeOptions(ui.branch,ui.employee);
  const bankDirect=sign<0&&preset.method==='bank'&&S.accounts.some(account=>account.id===preset.account&&account.branch===ui.branch&&!account.archived);
  if(bankDirect){
    const account=S.accounts.find(item=>item.id===preset.account);
    return modal('Вывести деньги',`${selectField('Основание','cashKind',[['withdraw','Изъятие средств']],'withdraw',true)}${field('Название / комментарий','cashReason','','text',true)}${selectField('Ответственный сотрудник','cashEmployee',cashEmployees,ui.employee,true)}${field('Сумма, ₽','cashAmount','','number',true,'min="0" step="0.01"')}<div class="notice">Счёт списания: <strong>${esc(account.name)}</strong>. Способ выплаты и номер заказа для операции со счётом не требуются.</div><div class="formerror" id="cashError"></div>`,`<button class="btn primary" id="confirmCash">Провести операцию</button>`,()=>{
      $('#confirmCash').onclick=()=>{let snapshot;try{if(completed)return;if(ui.employee!==cashActor||ui.branch!==cashBranch||!authorize('cash',{branchId:cashBranch}))throw Error('Нет права на эту операцию');
        const a=parseOrderMoney($('[name=cashAmount]').value),r=$('[name=cashReason]').value.trim(),employee=$('[name=cashEmployee]').value||ui.employee;
        if(!(a>0)||!r)throw Error('Введите сумму и комментарий');
        if(!S.employees.some(e=>e.id===employee&&employeeHasBranch(e,ui.branch)))throw Error('Выберите сотрудника этого филиала');
        if(!branchBankAccounts(cashBranch).some(account=>account.id===preset.account))throw Error('Счёт списания недоступен');
        if(a>balance(ui.branch,'bank',preset.account))throw Error('Недостаточно средств на выбранном счёте');
        const label=[cashKindNames.withdraw,r].filter(Boolean).join(': ');
        snapshot=beginOrderWrite();
        addTx(label,'withdraw',-a,[{method:'bank',amount:-a,account:preset.account}],null,{employee,profit:0});finishOrderWrite(snapshot);completed=true;closeModal();render();toast('Деньги выведены со счёта');
      }catch(error){if(snapshot)cancelOrderWrite(snapshot);$('#cashError').textContent=error.message}}
    });
  }
  const kinds=sign>0?[['fund','Пополнение собственными средствами']]:[['withdraw','Изъятие средств']];
  if(sign>0&&can('cashIncome'))kinds.push(['income','Дополнительный доход'],['orderPayment','Оплата по заказу']);
  if(sign<0&&can('cashExpense'))kinds.push(['cost','Расход филиала']);
  modal(sign>0?'Внести деньги':'Вывести деньги',`${selectField('Основание','cashKind',kinds,sign>0?'fund':'withdraw')}${field('Название / комментарий','cashReason','','text',true)}${selectField('Ответственный сотрудник','cashEmployee',cashEmployees,ui.employee,true)}${field('Номер заказа','cashOrderSearch','','text',false,'inputmode="numeric" placeholder="Например: 1052" autocomplete="off"')}<input type="hidden" name="cashOrder" value=""><div id="cashOrderLookup" class="cash-order-lookup"></div>${paymentsHTML(0,sign,false)}<div class="formerror" id="cashError"></div>`,`<button class="btn primary" id="confirmCash">Провести операцию</button>`,()=>{
    bindPayments();
    if(preset.method){const row=$('#paymentRows .payrow');if(row){row.querySelector('.pm').value=preset.method;row.querySelector('.pm').dispatchEvent(new Event('change',{bubbles:true}));}if(preset.method==='bank'&&$('#bankAccount'))$('#bankAccount').value=preset.account||'';$('#paymentRows').dispatchEvent(new Event('input',{bubbles:true}));}
    const search=$('[name=cashOrderSearch]'),hidden=$('[name=cashOrder]'),list=$('#cashOrderLookup');
    const numberOf=value=>(String(value).trim().match(/^[#№]?\s*(\d+)$/)?.[1]||'').replace(/^0+(?=\d)/,'');
    const eligible=()=>S.orders.filter(o=>o.branch===cashBranch&&!o.deletedAt&&(o.status==='active'||o.status==='closed'));
    const lookup=()=>{
      const q=numberOf(search.value);
      hidden.value='';
      if(!search.value.trim()){list.innerHTML='';return;}
      if(!q){list.textContent='Введите номер заказа цифрами';return;}
      const candidates=eligible().filter(o=>numberOf(o.no).includes(q));
      const exact=candidates.filter(o=>numberOf(o.no)===q);
      if(exact.length===1)hidden.value=exact[0].id;
      const matches=exact.concat(candidates.filter(o=>numberOf(o.no)!==q)).slice(0,8);
      list.innerHTML=matches.length?`<div class="clientlist">${matches.map(o=>`<button type="button" data-pick-cash-order="${esc(o.id)}"><strong>#${esc(o.no)} · ${o.status==='closed'?'Завершён':'В работе'}</strong><small>${esc(client(o.client).name)} · ${esc((o.items||[]).map(i=>i.name).join(', '))}</small></button>`).join('')}</div>`:'<small class="muted">Заказ не найден в этом филиале</small>';
      $$('[data-pick-cash-order]').forEach(b=>b.onclick=()=>{
        const o=eligible().find(row=>row.id===b.dataset.pickCashOrder);
        if(!o){lookup();return;}
        hidden.value=o.id;search.value='#'+o.no;list.innerHTML=`<small class="positive">Выбран заказ #${esc(o.no)}</small>`;
      });
    };
    search.oninput=lookup;
    $('#confirmCash').onclick=()=>{
      if(completed)return;
      const kind=$('[name=cashKind]').value,requested=search.value.trim(),number=numberOf(requested);
      const exact=number?eligible().filter(o=>numberOf(o.no)===number):[];
      const selected=exact.find(o=>o.id===hidden.value);
      const outdated=Boolean(requested&&hidden.value&&!selected);
      const linked=selected??(!outdated&&exact.length===1?exact[0]:null);
      let snapshot;
      try{
        checkOperationContext(cashActor,cashBranch,'cash',{branchId:cashBranch},'Нет права на эту операцию');
        const a=paymentTotal(),reason=$('[name=cashReason]').value.trim(),employee=$('[name=cashEmployee]').value||ui.employee;
        if(!(a>0))throw financialFormError('expenseAmountRequired','Сумма должна быть больше нуля');
        if(!reason)throw financialFormError('expensePurpose','Укажите причину или основание');
        if(!S.employees.some(e=>e.id===employee&&employeeHasBranch(e,ui.branch)))throw financialFormError('expenseEmployee','Выберите сотрудника этого филиала');
        if(requested&&!linked){
          if(outdated)throw financialFormError('expenseOrderUnavailable','Выбранный заказ больше недоступен. Проверьте номер заказа.');
          if(!number)throw financialFormError('expenseOrderNumber','Укажите корректный номер заказа.');
          if(exact.length)throw financialFormError('expenseOrderAmbiguous','Выберите нужный заказ из списка');
          throw financialFormError('expenseOrderMissing','Введите точный номер заказа этого филиала или выберите заказ из списка');
        }
        if(!(sign>0?['fund','income','orderPayment']:['withdraw','cost']).includes(kind))throw Error('Недопустимый вид операции');
        if((kind==='income'&&!can('cashIncome'))||(kind==='cost'&&!can('cashExpense')))throw financialFormError('expensePermission','Нет права на выбранный вид операции');
        if(kind==='orderPayment')throw Error('Оплату существующей операции проведите из карточки заказа, чтобы не задвоить выручку');
        const parts=readPayments(a,sign),label=[cashKindNames[kind],reason].filter(Boolean).join(': ');
        snapshot=beginOrderWrite();
        addTx(label,kind,sign*a,parts,linked?.id??null,{employee,profit:kind==='income'?a:kind==='cost'?-a:0});
        finishOrderWrite(snapshot);completed=true;
        closeModal();render();toast('Операция проведена');
      }catch(e){
        if(snapshot)cancelOrderWrite(snapshot);
        if(kind==='cost'&&!completed)reportExpenseFailure(e,linked?.id,cashBranch);
        const feedback=$('#cashError');
        if(feedback)feedback.textContent=e.message;
      }
    };
  });
}
function transferItemCards(items){return `<div class="sale-item-grid transfer-item-grid" aria-label="Товары для перемещения">${items.map(i=>{const max=itemAvailableQuantity(i),batch=itemIsBatch(i);return `<label class="sale-item-card"><input type="checkbox" name="move_item" value="${i.id}" checked><span class="sale-item-name">${esc(i.name)}</span><span class="sale-item-price">${money(itemUnitPrice(i)||itemUnitCost(i))}${batch?' / шт.':''}</span><small>${esc(i.storage||'Склад')} · ${esc(i.category||'Товар')}${batch?' · '+esc(itemQuantityLabel(i)):''}</small>${batch?`<div class="sale-item-quantity">Количество, шт.<input type="number" name="move_qty" placeholder="0" data-move-qty="${i.id}" value="1" min="1" max="${max}" step="1"></div>`:''}</label>`}).join('')||'<div class="notice">Нет доступных товаров для перемещения.</div>'}</div>`}

function transferredFundingTotal(o){
  return sumMoney((o.items||[]).filter(item=>item.transferFunding).map(item=>{
    const basis=itemFundingBasis(o,item);
    return basis?roundMoney(basis.total*itemQuantity(item)/basis.quantity):0;
  }));
}
function itemTransferTermsError(o){
  return o?.type==='pledge'&&(numericValue(o.tariff)!==0||fee(o)>0)
    ?'Перед перемещением комиссии погасите начисления и установите нулевой тариф. Тариф и начисления нельзя автоматически разделить между заказами.'
    :'';
}
function ensureTransferTarget(t){
  let target=order(t.targetOrder);
  if(t.itemsApplied)return target||null;
  const source=order(t.order);if(!source)return target||null;
  const termsError=itemTransferTermsError(source);
  if(termsError){toast(termsError);return null;}
  const sourceItems=(source.items||[]).filter(i=>(t.items||[]).includes(i.id));if(!sourceItems.length)return target||null;
  let targetClientId=t.targetClient||source.client;
  if(!target){
    const sourceClient=client(source.client),clone=structuredClone(sourceClient);clone.id=uid();S.clients.push(clone);targetClientId=clone.id;
    const employee=S.employees.find(e=>employeeHasBranch(e,t.to))?.id||'admin';
    target=structuredClone(source);delete target.operationHistory;target.createdByName=emp(ui.employee).name;target.id=uid();target.no=reserveOrderNumber();target.client=targetClientId;target.branch=t.to;target.employee=employee;target.created=now();target.status='active';delete target.closedAt;delete target.deletedAt;delete target.deletedBy;delete target.legacyNo;delete target.transferId;delete target.transferredTo;target.sourceOrder=source.id;target.sourceTransfer=t.id;target.items=[];target.comments=[{text:'Товар перемещён из филиала '+branch(t.from).name+' · исходный заказ #'+source.no,actor:emp(ui.employee).name,time:now()}];target.docs=[];
    if(target.type==='pledge'){
      target.feePaid=0;target.previousCommissionAccrued=0;target.tariffChanges=[];target.commissionBillingStart=target.created;delete target.commissionBillingPaused;delete target.commissionPausedAt;
    }
    S.orders.unshift(target);
  }
  const storage=S.storage.find(v=>v.branch===t.to&&!v.archived)?.name||'';
  const targetItems=[];
  sourceItems.forEach(i=>{
    const existing=target.items.find(x=>x.transferSourceId===i.id&&x.transferId===t.id);
    if(existing){targetItems.push(existing);return}
    const movingQuantity=Math.max(1,Math.min(itemAvailableQuantity(i),Math.floor(numericValue(t.itemQuantities?.[i.id]||itemAvailableQuantity(i)))));
    const basis=itemFundingBasis(source,i),unitPrincipal=basis?basis.total/basis.quantity:itemUnitCost(i);
    const movingPrincipal=source.type==='pledge'?remainingPrincipal(i,movingQuantity,source):0;
    const movingRepaid=source.type==='pledge'?Math.max(0,roundMoney(unitPrincipal*movingQuantity-movingPrincipal)):0;
    const copy=structuredClone(i);copy.id=uid();copy.transferId=t.id;copy.transferSourceId=i.id;copy.transferQuantity=movingQuantity;copy.branch=t.to;copy.storage=storage||copy.storage;copy.quantity=movingQuantity;copy.availableQuantity=movingQuantity;copy.soldQuantity=0;copy.returnedQuantity=0;copy.writtenQuantity=0;copy.repaid=movingRepaid;copy.state='transit';delete copy.sale;delete copy.saleDate;delete copy.saleMargin;delete copy.saleTransactionId;delete copy.purchaseReturnedQuantity;delete copy.refunded;
    if(i.pledgeBatchTotal!=null){
      setPledgePayoutInput(copy,'total',movingPrincipal);
      copy.pledgeStockPrincipal=movingPrincipal;
      copy.repaid=0;
    }
    if(basis)copy.transferFunding={transactionId:basis.source.id,quantity:movingQuantity,amount:i.pledgeBatchTotal!=null?movingPrincipal:roundMoney(unitPrincipal*movingQuantity)};
    if(source.type==='consign'){copy.consignReceivedAt=i.consignReceivedAt||source.created;copy.consignTermDays=consignTermDays(source,i);}
    target.items.push(copy);targetItems.push(copy);
    if(copy.comment?.trim())addItemWarningEvent(target,copy,copy.comment.trim(),now(),emp(ui.employee).name);
    if(movingQuantity>=itemAvailableQuantity(i))i.state='transit';
  });
  t.targetOrder=target.id;t.targetClient=targetClientId;t.targetItems=targetItems.map(i=>i.id);t.itemNames=sourceItems.map(i=>{const quantity=t.itemQuantities?.[i.id]||itemAvailableQuantity(i);return quantity>1?quantity+' шт. '+i.name:i.name}).join(', ');return target;
}
function receiveItemTransfer(t){if(!requirePermission('transfer'))return;
  if(t.itemsApplied)return order(t.targetOrder)||null;
  const source=order(t.order);if(!source)return order(t.targetOrder)||null;
  const target=ensureTransferTarget(t);if(!target)return null;
  const moving=(source.items||[]).filter(i=>t.items.includes(i.id));
  if(!moving.length)return target;
  const targetIds=new Set(t.targetItems||[]);
  target.items.filter(i=>targetIds.has(i.id)).forEach(i=>{i.state='available';i.availableQuantity=itemQuantity(i)});
  const remaining=[];
  moving.forEach(item=>{
    const before=itemAvailableQuantity(item),quantity=Math.max(1,Math.min(before,Math.floor(numericValue(t.itemQuantities?.[item.id]||before))));
    const retainedQuantity=itemQuantity(item)-quantity;
    if(retainedQuantity>0){
      const copy=target.items.find(i=>i.transferSourceId===item.id&&i.transferId===t.id);
      if(item.pledgeBatchTotal!=null&&copy){
        item.pledgeStockPrincipal=sumMoney([remainingPrincipal(item),-numericValue(copy.pledgeBatchTotal)]);
        item.pledgeBatchTotal=sumMoney([item.pledgeBatchTotal,-numericValue(copy.pledgeBatchTotal)]);
        item.cost=item.unitCost=roundMoney(item.pledgeBatchTotal/retainedQuantity);
        if(item.transferFunding)item.transferFunding={...item.transferFunding,quantity:retainedQuantity,amount:item.pledgeBatchTotal};
      }
      item.quantity=retainedQuantity;item.availableQuantity=before-quantity;
      item.repaid=Math.max(0,roundMoney(numericValue(item.repaid)-numericValue(copy?.repaid)));
      item.state=item.availableQuantity>0?'available':numericValue(item.soldQuantity)>0?'sold':numericValue(item.returnedQuantity)>0?'returned':'written';
      remaining.push(item);
    }
  });
  source.items=source.items.filter(item=>!t.items.includes(item.id)||remaining.includes(item));
  if(!source.items.length){const archived=structuredClone(source);archived.deletedAt=now();archived.deletedBy=ui.employee;archived.transferId=t.id;archived.transferredTo=t.to;(S.deletedOrders||=[]).unshift(archived);S.orders=S.orders.filter(x=>x.id!==source.id)}
  t.targetOrder=target.id;t.targetClient=target.client;t.itemsApplied=true;t.itemNames=moving.map(i=>{const quantity=t.itemQuantities?.[i.id]||itemAvailableQuantity(i);return quantity>1?quantity+' шт. '+i.name:i.name}).join(', ');return target;
}
function transferModal(oid){if(!requirePermission('transfer'))return;
  if(order(oid)?.status==='closed')return toast('Сначала верните заказ в работу');
  if(!can('transfer'))return toast('Право на перемещение выдаёт администратор');
  const preset=ui.cashTransferPreset||{};ui.cashTransferPreset=null;
  const o=order(oid),isItems=!!o,destinations=S.branches.filter(b=>b.id!==ui.branch),sourceAccounts=branchBankAccounts(ui.branch),presetAccount=sourceAccounts.find(a=>a.id===preset.account),sourceLocked=Boolean(preset.method==='bank'&&presetAccount),sourceAccount=sourceLocked?presetAccount.id:'',internalDestinations=sourceAccounts.map(a=>['bank:'+a.id,'Расчётный счёт · '+a.name]);
  const sourceField=sourceLocked?`<div class="transfer-source-locked"><span class="field-label">Счёт отправителя</span><strong>${esc(transferPlaceLabel('bank',sourceAccount))}</strong><small>Источник выбран в карточке счёта</small></div>`:`<label id="transferAccountField"><span class="field-label">Счёт отправителя</span><select name="transferAccount" aria-label="Счёт отправителя">${opt(sourceAccounts.map(a=>[a.id,a.name]),sourceAccounts[0]?.id||'')}</select></label>`;
  const moneyFields=isItems?transferItemCards(o.items.filter(i=>i.state==='available'&&i.branch===ui.branch)):`<div class="formgrid">${sourceField}<label><span class="field-label">Куда</span><select name="destination" aria-label="Куда">${opt(internalDestinations,'')}</select></label></div>${field('Сумма, ₽','transferAmount','','number',true,'min="0"')}`;
  modal(o?'Переместить товары':'Переместить деньги',`${isItems?selectField('Куда','destination',destinations.map(b=>[b.id,b.name]),''):''}${moneyFields}${field('Комментарий','moveReason','')}<div class="notice">${isItems?'В филиале назначения будет создан отдельный заказ с новым номером и карточкой клиента. Перемещается только доступный остаток; история обработанных товаров сохранится в исходном заказе.':'Перевод выполняется внутри текущего филиала. Выберите источник и счёт или кассу назначения. Баланс источника проверяется перед отправкой.'}</div>`,`<button class="btn primary" id="saveTransfer">${isItems?'Перенести':'Отправить'}</button>`,()=>{
    if(isItems){
      $$('[data-move-qty]').forEach(input=>{input.onclick=event=>event.stopPropagation();input.onpointerdown=event=>event.stopPropagation()});
      let submitted=false;
      $('#saveTransfer').onclick=()=>{if(!requirePermission('transfer'))return;
        if(submitted)return;
        let snapshot;
        try{
          if(order(oid)!==o||o.status==='closed')throw Error('Заказ изменился. Откройте перемещение заново.');
          const termsError=itemTransferTermsError(o);if(termsError)throw Error(termsError);
          const to=$('[name=destination]').value;
          if(!destinations.some(b=>b.id===to))throw Error('Выберите филиал назначения');
          const ids=$$('[name=move_item]:checked').map(e=>e.value);
          if(!ids.length)throw Error('Выберите товары');
          const itemQuantities={};
          for(const itemId of ids){
            const input=$$('[data-move-qty]').find(node=>node.dataset.moveQty===itemId),item=o.items.find(value=>value.id===itemId);
            if(!item||item.branch!==ui.branch||item.state!=='available')throw Error('Товар уже изменился. Откройте перемещение заново.');
            const max=itemAvailableQuantity(item),quantity=input?parseQuantityInput(input.value):1;
            if(quantity===null||quantity<1||quantity>max)throw Error('Количество для перемещения должно быть от 1 до '+max+' шт.');
            itemQuantities[itemId]=quantity;
          }
          if(o.type==='consign'){
            const advances=consignSettlement(o).advances;
            if(ids.some(id=>(advances.get(id)||0)>0))throw Error('Товар с выданным авансом можно переместить после расчёта с клиентом');
          }
          snapshot=beginOrderWrite();
          const t={id:uid(),from:ui.branch,to,kind:'items',status:'received',date:now(),order:oid,items:ids,itemQuantities};
          const target=receiveItemTransfer(t);
          if(!target)throw Error('Не удалось завершить перемещение');
          t.received=now();S.transfers.push(t);log('Товар перемещён в '+branch(to).name,oid,{orderEvent:true});
          finishOrderWrite(snapshot);submitted=true;closeModal();render();
          toast('Товар перенесён. Создан заказ #'+target.no+' в филиале назначения');
        }catch(e){if(snapshot)cancelOrderWrite(snapshot);toast(e.message)}
      };return;
    }
    const source=$('[name=transferAccount]'),destination=$('[name=destination]');
    const sync=()=>{const account=sourceLocked?sourceAccount:(source?.value||''),sourceKey='bank:'+account;Array.from(destination.options).forEach(option=>{option.disabled=option.value===sourceKey});if(destination.value===sourceKey){const next=Array.from(destination.options).find(option=>!option.disabled);if(next)destination.value=next.value;}};
    if(source)source.onchange=sync;sync();
    $('#saveTransfer').onclick=()=>{if(!requirePermission('transfer'))return;const destinationValue=destination.value,a=numericValue($('[name=transferAmount]').value),m='bank',account=sourceLocked?sourceAccount:(source?.value||''),targetMethod=destinationValue.startsWith('bank:')?'bank':'',targetAccount=targetMethod?destinationValue.slice(5):'';if(!destinationValue)return toast('Выберите расчётный счёт назначения');if(!targetMethod||!targetAccount)return toast('Выберите корректный расчётный счёт назначения');if(account===targetAccount)return toast('Выберите другой счёт назначения');if(!(a>0))return toast('Введите сумму перемещения');if(!account)return toast('Выберите счёт отправителя');if(a>balance(ui.branch,m,account))return toast('Проверьте доступный остаток источника');const t={id:uid(),from:ui.branch,to:ui.branch,kind:'money',status:'received',date:now(),order:null,amount:a,method:m,account,toAccount:targetAccount,destinationMethod:targetMethod};const parts=[{method:m,amount:-a,account},{method:targetMethod,amount:a,account:targetAccount}];addTx('Перевод между расчётными счетами','transfer',0,parts,null,{transfer:t.id,toAccount:targetAccount,destinationMethod:targetMethod});S.transfers.push(t);log('Перевод между расчётными счетами');persist();closeModal();render();toast('Перевод между расчётными счетами выполнен')};
  },'medium');
}
function analyticsBranches(){
  if(isadmin())return S.branches;
  const employee=S.employees.find(e=>e.id===ui.employee&&!e.archived&&!e.disabled&&e.active!==false);
  return S.branches.filter(b=>employeeHasBranch(employee,b.id));
}
function analyticsBranchScope(){
  const selected=ui.reportBranch||ui.branch;
  return new Set(analyticsBranches().filter(b=>b.id===selected||(selected==='all'&&isadmin())).map(b=>b.id));
}
function analyticsReportEmployees(){
  if(isadmin())return S.employees;
  const branches=new Set(analyticsBranches().map(b=>b.id));
  const participants=new Set(S.tx.filter(t=>branches.has(t.branch)).map(t=>t.employee));
  for(const o of S.orders)if(branches.has(o.branch))participants.add(o.employee);
  return S.employees.filter(e=>participants.has(e.id)||[...branches].some(id=>employeeHasBranch(e,id)));
}
function analyticsTxForBounds(from,to){
  const scope=analyticsBranchScope();
  return S.tx.filter(t=>{
    const day=localDateKey(t.date);
    return !t.cancelled&&scope.has(t.branch)&&day>=from&&day<=to&&(!ui.reportEmployee||t.employee===ui.reportEmployee);
  });
}
function rangeTx(){
  return analyticsTxForBounds(ui.periodFrom||'0000-01-01',ui.periodTo||'9999-12-31');
}
function analyticsPreviousTransactions(){
  if(!ui.periodFrom&&!ui.periodTo)return [];
  const from=ui.periodFrom||ui.periodTo||today;
  const to=ui.periodTo||ui.periodFrom||today;
  const start=new Date(from+'T12:00:00'),end=new Date(to+'T12:00:00');
  if(!Number.isFinite(start.getTime())||!Number.isFinite(end.getTime())||end<start)return [];
  const days=Math.max(1,Math.round((end-start)/86400000)+1);
  const previousEnd=new Date(start);previousEnd.setDate(previousEnd.getDate()-1);
  const previousStart=new Date(previousEnd);previousStart.setDate(previousStart.getDate()-days+1);
  return analyticsTxForBounds(localDateKey(previousStart),localDateKey(previousEnd));
}
function isAnalyticsExcluded(t){return t.kind==='transfer'||((t.kind==='fund'||t.kind==='withdraw')&&!t.order)}
function analyticsSalesStats(transactions){
  const confirmed=transactions.filter(t=>t.kind==='sell'&&t.amount>0&&isOperationalTx(t));
  const sales=confirmed.length;
  return {sales,avg:sales?sumMoney(confirmed.map(t=>t.amount))/sales:0};
}
function analyticsStats(transactions){
  const activity=transactions.filter(t=>!isAnalyticsExcluded(t));
  const inflow=sum(activity.filter(t=>t.amount>0).map(t=>t.amount));
  const outflow=-sum(activity.filter(t=>t.amount<0).map(t=>t.amount));
  const clients=new Set(activity.map(t=>t.order?order(t.order)?.client:null).filter(Boolean)).size;
  const returns=sum(activity.filter(t=>['refund','returnOwner','consignAdvanceReturn','consignRecovery'].includes(t.kind)&&t.amount<0).map(t=>-t.amount));
  return {activity,inflow,outflow,net:inflow-outflow,profit:sumMoney(activity.map(t=>t.profit||0)),...analyticsSalesStats(activity),clients,returns};
}
function analyticsTrend(value,previous,reverse=false){
  if(previous===null||previous===undefined)return '<span class="analytics-trend neutral">За выбранный период</span>';
  const current=numericValue(value),old=numericValue(previous);
  const percent=old===0?(current===0?0:100):((current-old)/Math.abs(old))*100;
  const good=reverse?percent<=0:percent>=0;
  const tone=percent===0?'neutral':good?'positive':'negative';
  const arrow=percent>0?'↑':percent<0?'↓':'→';
  return `<span class="analytics-trend ${tone}">${arrow} ${Math.abs(percent).toFixed(1)}% к прошлому периоду</span>`;
}
function analyticsMetricCard(key,label,value,hint,trend,accent='blue'){
  return `<article class="card analytics-kpi-card accent-${accent}"><div class="analytics-kpi-head"><span class="analytics-kpi-icon analytics-kpi-icon-${key}" aria-hidden="true"></span><small>${label}</small></div><strong class="analytics-kpi-value">${value}</strong><div class="analytics-kpi-foot"><span>${hint}</span>${trend}</div></article>`;
}
function analyticsSeries(transactions){
  const activity=transactions.filter(t=>!isAnalyticsExcluded(t));
  const dayMs=86400000, time=key=>Date.parse(key+'T00:00:00Z');
  const key=value=>new Date(value).toISOString().slice(0,10);
  let firstActivity=null,lastActivity=null;
  for(const tx of activity){
    const day=time(localDateKey(tx.date));
    if(!Number.isFinite(day))continue;
    firstActivity=firstActivity===null?day:Math.min(firstActivity,day);
    lastActivity=lastActivity===null?day:Math.max(lastActivity,day);
  }
  const startBound=ui.periodFrom?time(ui.periodFrom):null;
  const end=ui.periodTo?time(ui.periodTo):Math.max(time(today),startBound??-Infinity,lastActivity??-Infinity);
  const start=startBound??firstActivity??end-29*dayMs;
  if(!Number.isFinite(start)||!Number.isFinite(end)||start>end)return [];
  const days=Math.floor((end-start)/dayMs)+1;
  const intervalDays=Math.ceil(days/31),intervalMs=intervalDays*dayMs;
  const series=Array.from({length:Math.ceil(days/intervalDays)},(_,index)=>{
    const first=start+index*intervalMs,last=Math.min(end,first+intervalMs-dayMs);
    return {key:key(first),endKey:key(last),income:0,expense:0,net:0};
  });
  for(const tx of activity){
    const day=time(localDateKey(tx.date));
    if(!Number.isFinite(day)||day<start||day>end)continue;
    const bucket=series[Math.floor((day-start)/intervalMs)];
    const amount=numericValue(tx.amount);
    if(amount>0)bucket.income+=amount;
    else if(amount<0)bucket.expense-=amount;
    bucket.net=bucket.income-bucket.expense;
  }
  return series;
}
function analyticsChartMarkup(series){
  const max=Math.max(1,...series.flatMap(item=>[item.income,item.expense,Math.abs(item.net)]));
  const label=series.length?`${series[0].key} — ${series.at(-1).endKey}`:'Нет данных';
  const height=value=>value?Math.max(4,Math.round(Math.abs(value)/max*100)):2;
  const bars=series.map(item=>{
    const shortDate=new Date(item.key+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
    return `<button type="button" class="analytics-day-column" ${moneyFlowAttributes(item)}><span class="analytics-bars" aria-hidden="true"><i class="analytics-bar income" style="height:${height(item.income)}%"></i><i class="analytics-bar expense" style="height:${height(item.expense)}%"></i><i class="analytics-bar net ${item.net<0?'is-negative':''}" style="height:${height(item.net)}%"></i></span><small>${esc(shortDate)}</small></button>`;
  }).join('');
  const grouped=series.some(item=>item.key!==item.endKey);
  const summary=series.length?`Период ${esc(label)}. ${grouped?'Каждый столбец объединяет несколько дней.':'Один столбец на день.'}`:'';
  return `<div class="analytics-chart"><div class="cash-flow-plot"><div class="analytics-chart-plot" data-flow-chart role="group" aria-label="Движение денег за ${esc(label)}">${bars||'<div class="empty">Нет операций за выбранный период</div>'}</div>${moneyFlowTooltip()}</div><p class="analytics-chart-summary">${summary}</p></div>`;
}
function analyticsOrdersForPeriod(){
  const scope=analyticsBranchScope(),from=ui.periodFrom||'0000-01-01',to=ui.periodTo||'9999-12-31';
  return S.orders.filter(o=>scope.has(o.branch)&&localDateKey(o.created)>=from&&localDateKey(o.created)<=to&&(!ui.reportEmployee||o.employee===ui.reportEmployee));
}
function analyticsFunnelMarkup(orders){
  const total=Math.max(1,orders.length);
  return Object.entries(types).map(([key,label])=>{
    const rows=orders.filter(o=>o.type===key),value=sum(rows.map(o=>amount(o))),percent=rows.length/total*100;
    return `<div class="analytics-funnel-row"><div class="flex between"><span>${esc(label)}</span><strong>${rows.length}</strong></div><div class="analytics-funnel-meta"><span>${money(value)}</span><small>${percent.toFixed(0)}% от заказов</small></div><div class="analytics-funnel-bar"><span class="${typeColor[key]||'blue'}" style="width:${percent}%"></span></div></div>`;
  }).join('');
}
function analyticsDetailMarkup(detail){
  const size=30,totalPages=Math.max(1,Math.ceil(detail.length/size));
  let page=Math.max(1,Number(ui.analyticsPageNum)||1);page=Math.min(page,totalPages);ui.analyticsPageNum=page;
  const start=(page-1)*size,rows=detail.slice(start,start+size);
  const body=rows.map(t=>{
    const o=t.order?order(t.order):null,c=o?client(o.client):null,result=Number.isFinite(t.profit)?t.profit:t.amount;
    return `<tr class="analytics-detail-row" ${o?`data-cashorder="${o.id}"`:''}><td class="num">${dt(t.date)}</td><td><strong>${esc(t.label)}</strong><small>${o?`#${o.no} · ${esc(c?.name||'Клиент')}`:'Без заказа'}</small></td><td>${o?badgeType(o.type):`<span class="tag gray">${esc(operationTypeName(t.kind))}</span>`}</td><td class="right num ${t.amount>=0?'positive':'negative'}">${t.amount>=0?'+':''}${money(t.amount)}</td><td class="right num ${result>=0?'positive':'negative'}">${result>=0?'+':''}${money(result)}</td><td>${esc(emp(t.employee).name||t.actor||'')}</td><td>${esc(branch(t.branch).name||'')}</td></tr>`;
  }).join('')||'<tr><td colspan="7"><div class="empty"><h3>Операций нет</h3>В выбранном периоде движения не найдены.</div></td></tr>';
  const pager=totalPages>1?`<div class="tablefoot analytics-detail-foot"><span>Показано ${start+1}–${Math.min(page*size,detail.length)} из ${detail.length}</span><div class="pagination">${Array.from({length:totalPages},(_,i)=>`<button type="button" data-analytics-page="${i+1}" class="${page===i+1?'active':''}">${i+1}</button>`).join('')}</div></div>`:'';
  return `<tbody>${body}</tbody>${pager}`;
}
function analyticsPage(){
  const transactions=rangeTx(),stats=analyticsStats(transactions),previous=analyticsPreviousTransactions(),previousStats=previous.length?analyticsStats(previous):null,orders=analyticsOrdersForPeriod(),series=analyticsSeries(transactions),detail=stats.activity.slice().sort((a,b)=>Math.abs(b.amount)-Math.abs(a.amount)),active=orders.filter(o=>o.status==='active').length,overdue=orders.filter(o=>orderState(o)==='overdue').length,top=detail.filter(t=>Math.abs(numericValue(t.amount))>=30000).slice(0,5);
  const trend=(key,reverse=false)=>analyticsTrend(stats[key],previousStats?.[key],reverse);
  const topRows=top.map(t=>{const o=t.order?order(t.order):null;return `<div class="analytics-top-row"><div class="grow"><strong>${esc(t.label)}</strong><small>${o?`#${o.no} · ${esc(client(o.client).name)}`:'Без заказа'}</small></div><strong class="num ${t.amount>=0?'positive':'negative'}">${t.amount>=0?'+':''}${money(t.amount)}</strong></div>`}).join('')||'<div class="empty">Нет операций</div>';
  return head('Аналитика','Показатели работы и отчёты за выбранный период',`<button class="btn primary" data-action="export">${ico('download')} Скачать Excel</button>`)+`<section class="filters analytics-filters"><div class="analytics-filter-title"><span class="analytics-filter-icon">${ico('filter')}</span><div><strong>Параметры отчёта</strong><small>Фильтры обновляют все показатели и детализацию</small></div></div>${field('Начало периода','reportFrom',ui.periodFrom,'date')}${field('Конец периода','reportTo',ui.periodTo,'date')}${selectField('Филиал','reportBranch',[...analyticsBranches().map(b=>[b.id,b.name]),...(isadmin()?[['all','Все филиалы']]:[])],ui.reportBranch||ui.branch)}${selectField('Сотрудник','reportEmployee',[['','Все сотрудники'],...analyticsReportEmployees().map(e=>[e.id,e.name])],ui.reportEmployee||'')}<div class="analytics-filter-actions"><button class="btn small" data-period="1">День</button><button class="btn small" data-period="7">Неделя</button><button class="btn small" data-period="30">Месяц</button><button class="btn small" data-action="resetAnalyticsFilters">Сбросить фильтры</button></div></section><section class="analytics-kpi-grid">${analyticsMetricCard('inflow','Поступления',money(stats.inflow),'Все входящие операции',trend('inflow'),'blue')}${analyticsMetricCard('outflow','Расходы',money(stats.outflow),'Все списания и выплаты',trend('outflow',true),'amber')}${analyticsMetricCard('net','Чистый результат',money(stats.net),'Поступления минус расходы',trend('net'),'green')}${analyticsMetricCard('sales','Продажи',String(stats.sales),'Подтверждённые продажи',trend('sales'),'purple')}</section><section class="analytics-layout"><article class="card analytics-chart-card"><div class="analytics-section-head"><div><h3>Движение денег</h3><small>Поступления, расходы и результат за выбранный период</small></div></div><div class="analytics-chart-legend"><span><i class="analytics-legend-dot income"></i>Поступления</span><span><i class="analytics-legend-dot expense"></i>Расходы</span><span><i class="analytics-legend-dot net"></i>Результат</span></div>${analyticsChartMarkup(series)}</article><article class="card analytics-funnel-card"><div class="analytics-section-head"><div><h3>Заказы по операциям</h3><small>Распределение за выбранный период</small></div><strong class="analytics-section-total">${orders.length}</strong></div><div class="analytics-funnel">${analyticsFunnelMarkup(orders)}</div></article></section><section class="analytics-summary-grid"><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('clock')}</span><div><small>Просроченные заказы</small><strong>${overdue}</strong><span>Требуют внимания</span></div></article><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('orders')}</span><div><small>Активные заказы</small><strong>${active}</strong><span>В выбранном периоде</span></div></article><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('wallet')}</span><div><small>Средний чек</small><strong class="num">${money(stats.avg)}</strong><span>По подтверждённым продажам</span></div></article><article class="card analytics-top-card"><div class="analytics-section-head"><div><div class="analytics-title-row"><h3>Крупные операции</h3><span class="analytics-help-wrap"><button type="button" class="help-tip" aria-label="Что такое крупные операции?" title="Показать пояснение">?</button><span class="help-tip-text" role="tooltip">Показываются операции от 30 000 ₽ за выбранный период. В список попадают как поступления, так и расходы.</span></span></div><small>От 30 000 ₽</small></div></div><div class="analytics-top-list">${topRows}</div></article></section><section class="card analytics-table-card"><div class="analytics-section-head"><div><h3>Детализация операций</h3><small>До 30 строк на странице, нажмите на заказ для открытия карточки</small></div><span class="tag gray">${detail.length} операций</span></div><div class="table-scroll"><table class="analytics-table"><thead><tr><th>Дата</th><th>Операция</th><th>Тип</th><th class="right">Сумма</th><th class="right">Результат</th><th>Сотрудник</th><th>Филиал</th></tr></thead>${analyticsDetailMarkup(detail)}</table></div></section>`;
}
function clearTransfers(){if(!isadmin())return toast('Очищать перемещения может только администратор');
  if(!isadmin())return toast('Очищать перемещения может только администратор');
  confirmAction('Очистить перемещения','Все записи о перемещениях товаров и денег будут удалены. Журнал действий и операции кассы не изменятся.','Очистить',()=>{
    S.transfers=[];persist();closeModal();render();toast('Перемещения очищены')
  });
}
function transferPlaceLabel(method,accountId){if(method==='bank')return 'Расчётный счёт · '+(S.accounts.find(a=>a.id===accountId)?.name||'Счёт');return methodName(method)}
function confirmTransferReceipt(id){if(!requirePermission('transfer'))return;
  if(!can('transfer'))return toast('Недостаточно прав');
  const t=S.transfers.find(t=>t.id===id);
  if(!t||t.to!==ui.branch||t.status!=='pending')return;
  if(t.kind==='money'){
    addTx('Получено из '+branch(t.from).name,'transfer',t.amount,[{method:t.method,amount:t.amount}],null,{transfer:t.id});
  }else if(!receiveItemTransfer(t)){
    return toast('Товар для перемещения не найден');
  }
  t.status='received';
  t.received=now();
  log('Перемещение получено'+(t.kind==='items'?' · создана карточка в филиале '+branch(t.to).name:''),t.targetOrder||t.order,{orderEvent:true});
  persist();
  render();
  transferLogModal();
}
function transferLogModal(){if(!requirePermission('transfer'))return;
  const rows=S.transfers.filter(t=>t.from===ui.branch||t.to===ui.branch).slice().sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const body=rows.length?`<div class="transfer-log-list">${rows.map(t=>{
    const internalMoney=t.kind==='money'&&t.from===t.to;
    const title=t.kind==='money'?(internalMoney?'Перевод внутри филиала · '+money(t.amount):money(t.amount)):esc(t.itemNames||'Товары');
    const status=t.status==='pending'?'В пути':'Получено';
    const source=order(t.order),target=order(t.targetOrder);
    const cards=t.kind==='items'?`<div class="flex wrap" style="gap:8px;margin-top:6px">${source?`<button class="link" data-transfer-order="${source.id}">Исходный заказ #${source.no}</button>`:''}${source&&target?'→':''}${target?`<button class="link" data-transfer-order="${target.id}">Новый заказ #${target.no}</button>`:''}</div>`:'';
    const receipt=t.status==='pending'&&t.to===ui.branch&&can('transfer')?`<button class="btn small" style="margin-top:6px" data-receive="${t.id}">Подтвердить получение</button>`:'';
    const route=internalMoney?transferPlaceLabel(t.method,t.account)+' → '+transferPlaceLabel(t.destinationMethod,t.toAccount):esc(branch(t.from).name)+' → '+esc(branch(t.to).name);
    return `<div class="setting-row transfer-log-row"><div class="grow"><strong>${title}</strong><small>${route} · ${status} · ${dt(t.date)}</small>${cards}${receipt}</div><span class="tag ${t.status==='pending'?'amber':'green'}">${t.kind==='money'?'Деньги':'Товары'}</span></div>`;
  }).join('')}</div>`:'<div class="empty"><h3>Перемещений нет</h3>Создайте перемещение из раздела «Касса» или карточки заказа.</div>';
  modal('Перемещения',`<div class="notice">Отдельный список перемещений. Очистка этого списка не удаляет журнал действий и операции кассы.</div>${body}`,isadmin()?'<button class="btn danger" id="clearTransfers">Очистить перемещения</button>':'',()=>{
    if($('#clearTransfers'))$('#clearTransfers').onclick=clearTransfers;
    $$('[data-transfer-order]').forEach(b=>b.onclick=()=>openOrder(b.dataset.transferOrder));
    $$('[data-receive]').forEach(b=>b.onclick=()=>confirmTransferReceipt(b.dataset.receive));
  },'medium','transfer-log');
}
// Errors are read separately. They must not return to the workspace save queue.
let failedSaves=[], failureReadAt=0, failureLoading=false, failureReadError=false, journalVisible=false;
async function refreshSaveJournal(force=false){
  if(!globalThis.CRMServer?.saveJournal||!can('journal')||failureLoading||ui.page!=='journal')return;
  if(!force&&Date.now()-failureReadAt<12000)return;
  failureLoading=true;
  const previous=failedSaves[0]?.id,hadError=failureReadError;
  try{
    const result=await CRMServer.saveJournal('GET');
    failedSaves=result.rows;
    failureReadError=false;
  }catch{failureReadError=true;}
  finally{failureReadAt=Date.now();failureLoading=false;}
  if(ui.page==='journal'&&!$('#overlay .overlay')&&(previous!==failedSaves[0]?.id||hadError!==failureReadError)){
    const input=$('#journalSearch');
    const cursor=input&&input===document.activeElement?[input.selectionStart,input.selectionEnd]:null;
    render();
    if(cursor){$('#journalSearch')?.focus();$('#journalSearch')?.setSelectionRange(...cursor);}
  }
}
function bindSaveJournal(){
  const filter=$('#journalErrors');
  if(!filter){journalVisible=false;return;}
  filter.onclick=()=>{ui.journalErrors=!ui.journalErrors;ui.journalPageNum=1;render();};
  const reload=$('#journalRetry');
  if(reload)reload.onclick=()=>void refreshSaveJournal(true);
  if(!journalVisible){journalVisible=true;void refreshSaveJournal(true);}
}
if(globalThis.CRMServer)window.setInterval(()=>{
  if(!document.hidden&&ui.page==='journal'&&!$('#overlay .overlay'))void refreshSaveJournal();
},12000);

function auditFormField(name,position){
  if(!name)return '';
  const match=name.match(/^i(\d*)_(\w+)$/);
  if(match)return String(match[1]?Number(match[1])+1:position)+'.'+match[2];
  if(name.startsWith('c_'))return name;
  if(/^(cx|ix\d+|io|x)_/.test(name))return 'custom';
  return name==='comment'?'comments':name;
}
function watchOrderFields(form,position=1){
  form.saveFields=new Set();
  form.itemPosition=position;
  const track=e=>{
    const name=e.target.hasAttribute('data-batch-toggle')
      ?e.target.closest('[data-batch-fields]')?.querySelector('[name$="_batchMode"]')?.name:e.target.name;
    const key=auditFormField(name,position);
    if(key)form.saveFields.add(key);
  };
  form.addEventListener('input',track);
  form.addEventListener('change',track);
}
function sendFormFailure(body){
  if(!globalThis.CRMServer?.saveJournal)return;
  void CRMServer.saveJournal('POST',{...body,requestId:crypto.randomUUID()}).then(()=>{failureReadAt=0;}).catch(()=>{
    toast('Запись об ошибке не отправлена в журнал. Проверьте подключение.');
  });
}
function reportExpenseFailure(error,orderId,branchId){
  sendFormFailure({code:error?.expenseCode||'expenseFormError',fields:[],order:orderId||'',branch:branchId});
}
function reportFormFailure(form,o,code,key=''){
  if(!o||!form)return;
  const fields=new Set(form.saveFields);
  if(key)fields.add(auditFormField(key,form.itemPosition||1));
  sendFormFailure({code,fields:[...fields].slice(0,60),order:order(o.id)?.id||'',branch:o.branch||ui.branch});
}
function reportInvalidField(form,o){
  const invalid=form.querySelector(':invalid');
  reportFormFailure(form,o,invalid?.validity?.valueMissing?'required':'invalid',invalid?.name);
}
function showOrderFailure(form,o,message,code){
  const error=$(form.id==='orderForm'?'#formError':'#itemOnlyError');
  if(error)error.textContent=message;
  if(!code){
    const match=[
      [/неотрицательную цену на витрине/i,'price'],[/наименование каждого/i,'name'],
      [/количеств.*оплаченн/i,'funded'],[/уменьшить ниже/i,'processed'],[/количество товара/i,'quantity'],
      [/выберите ответственного сотрудника/i,'itemEmployee'],[/ответственный за товар должен/i,'itemAccess'],
      [/нет права удалять/i,'removeAccess'],[/обработанный товар доступен/i,'locked'],[/удалять|удалить/i,'remove'],[/ответственн/i,'employee'],
      [/нет права изменять срок/i,'termAccess'],[/срок реализации/i,'term'],[/комиссию магазина/i,'commission'],
      [/аванс/i,'advance'],[/сумму приёма|сумма выплаты/i,'cost'],[/выплат/i,'payout'],
      [/заказ изменился|форма изменил/i,'changed'],[/заказ завершён/i,'closed']
    ].find(([re])=>re.test(message));
    code=match?.[1]||'invalid';
  }
  reportFormFailure(form,o,code);
  return message;
}
function reportCommitError(form,o,error,wasBlocked){
  if(!form)return;
  if(wasBlocked)reportFormFailure(form,o,'pending');
  else if(error.code==='edit_conflict'||error.code==='stale_revision')reportFormFailure(form,o,'conflict');
  else if(!error.status&&!error.code)showOrderFailure(form,o,error.message);
}

function clearJournal(){
  if(!isadmin())return toast('Очищать журнал может только администратор');
  confirmAction('Очистить журнал','История действий и ошибок сохранения будет очищена. Заказы, клиенты, товары и финансовые операции не изменятся.','Очистить',async()=>{
    const previous=S.journal;
    S.journal=[];
    if(!persist()){S.journal=previous;return;}
    try{
      if(globalThis.CRMServer){
        await CRMServer.whenSaved();
        await CRMServer.saveJournal('DELETE');
      }
      failedSaves=[];failureReadAt=0;
      render();toast('Журнал очищен');
    }catch{toast('Не удалось подтвердить полную очистку журнала.');}
  });
}
function journalPage(){
  const query=(ui.journalQuery||'').toLowerCase();
  const failures=failedSaves.filter(j=>j.branch===ui.branch);
  const events=ui.journalErrors?failures:[...failures,...S.journal];
  const orderNo=j=>j.orderNo||order(j.order)?.no||'';
  const rows=events.filter(j=>j.branch===ui.branch&&[j.action,j.actor,j.login,j.sessionId,j.source,j.hostname,j.ip||'',j.reason||'',(j.fields||[]).join(' '),'#'+orderNo(j),'№'+orderNo(j)].join(' ').toLowerCase().includes(query.trim().replace(/^№\s*/,'№')))
    .sort((a,b)=>Date.parse(b.time)-Date.parse(a.time));
  const pageSize=30,totalPages=Math.max(1,Math.ceil(rows.length/pageSize));
  const page=Math.min(totalPages,Math.max(1,ui.journalPageNum||1));
  ui.journalPageNum=page;
  const start=(page-1)*pageSize,visible=rows.slice(start,start+pageSize);
  const body=visible.map(j=>{
    if(j.failed){
      const time=new Date(j.time).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit'});
      const link=j.order&&order(j.order)?ledgerOrderLink(j.order):j.orderNo?'№'+esc(j.orderNo):'—';
      return `<tr class="save-failed"><td class="num">${esc(time)}</td><td><strong>${esc(j.actor)}</strong><small>${esc(j.login)}</small></td><td style="min-width:240px;white-space:normal;overflow-wrap:anywhere"><span class="tag red">${esc(j.action||'Ошибка сохранения')}</span><div style="margin-top:6px">${esc(j.reason)}</div>${j.fields?.length?`<small>Изменения · ${esc(j.fields.join(' · '))}</small>`:''}</td><td>${link}</td><td>${esc(j.source)}</td></tr>`;
    }
    const action=j.reason&&j.action===`Возврат в работу: ${j.reason}`?'Возврат в работу':j.action;
    return `<tr><td class="num">${dt(j.time)}</td><td><strong>${esc(j.actor)}</strong><small>${esc(j.login)}</small></td><td><strong>${esc(action)}</strong>${j.reason?`<small>${esc(j.reason)}</small>`:''}</td><td>${j.order?ledgerOrderLink(j.order):''}</td><td class="num" title="${esc(j.hostname||j.ip||'Локальная сессия')}">${esc(j.sessionId||'—')}<small>${esc(j.source||'')}</small></td></tr>`;
  }).join('')
    ||'<tr><td colspan="5"><div class="empty"><h3>Действий не найдено</h3></div></td></tr>';
  const pager=totalPages>1?`<nav class="pagination" aria-label="Страницы журнала">
    <button type="button" data-journal-page="${page-1}" ${page===1?'disabled':''}>Назад</button>
    <span>Страница ${page} из ${totalPages}</span>
    <button type="button" data-journal-page="${page+1}" ${page===totalPages?'disabled':''}>Далее</button>
  </nav>`:'';
  return head('Журнал действий','История сотрудников, операций и изменений',`<button class="btn" data-action="transferLog">${ico('swap')} Перемещения</button>${isadmin()?'<button class="btn danger" data-action="clearJournal">Очистить журнал</button>':''}`)
    +`<div class="toolbar"><div class="search">${ico('search')}<input id="journalSearch" value="${esc(ui.journalQuery||'')}" placeholder="Заказ, сотрудник, поле или причина"></div><button type="button" id="journalErrors" aria-pressed="${!!ui.journalErrors}" class="btn${ui.journalErrors?' primary':''}">Ошибки сохранения · ${failures.length}</button></div>
    ${failureReadError?'<div role="alert" class="formerror">Не удалось загрузить ошибки сохранения. <button class="link" id="journalRetry">Повторить</button></div>':''}
    <div class="tablebox table-scroll"><table><thead><tr><th>Время</th><th>Сотрудник</th><th>Действие</th><th>Заказ</th><th>Сессия / источник</th></tr></thead><tbody>${body}</tbody></table>
    <div class="tablefoot journal-pagination"><span>Показано ${rows.length?start+1:0}–${start+visible.length} из ${rows.length} операций</span>${pager}</div></div>`;
}
function bindPage(){bindSaveJournal();bindMoneyFlowChart();bindCashSummary();$$('[data-refund-receipt]').forEach(button=>button.onclick=()=>{const tx=S.tx.find(t=>t.id===button.dataset.refundReceipt&&t.branch===ui.branch);if(tx)operation(tx.order,'refund',tx.id)});$$('[data-cash-card-action]').forEach(b=>b.onclick=()=>{const action=b.dataset.cashCardAction,method=b.dataset.cashCardMethod,account=b.dataset.cashCardAccount||'';if(action==='out'||action==='in'){ui.cashOperationPreset={method,account};return cashOperation(action==='in'?1:-1)}if(action==='transfer'){ui.cashTransferPreset={method,account};return transferModal()}});$$('[data-edit-tx-payments]').forEach(b=>b.onclick=()=>editTxPayments(b.dataset.editTxPayments));if($('#cashBankAccount'))$('#cashBankAccount').onchange=e=>{ui.cashBankAccounts[ui.branch]=e.target.value;ui.cashPageNum=1;render()};$$('[data-cash-quick]').forEach(b=>b.onclick=()=>{ui.cashQuickFilter=b.dataset.cashQuick||'all';ui.cashPageNum=1;render()});$$('[data-cash-account]').forEach(b=>b.onclick=()=>{ui.cashBankAccounts[ui.branch]=b.dataset.cashAccount||'';ui.cashPageNum=1;render()}); $$('[data-analytics-page]').forEach(b=>b.onclick=()=>{ui.analyticsPageNum=+b.dataset.analyticsPage;render()});$$('[data-cash-page]').forEach(b=>b.onclick=()=>{ui.cashPageNum=+b.dataset.cashPage;render()});$$('[data-cashorder]').forEach(b=>b.onclick=()=>b.dataset.cashorder&&openOrder(b.dataset.cashorder));$$('[data-cancel-tx]').forEach(b=>b.onclick=()=>cancelTx(b.dataset.cancelTx));$$('[name^=cf_]').forEach(i=>i.onchange=()=>{ui.cashFilterDraft[i.name.slice(3)]=i.value});['reportFrom','reportTo','reportBranch','reportEmployee'].forEach(k=>{let e=$('[name='+k+']');if(e)e.onchange=()=>{ui[k==='reportFrom'?'periodFrom':k==='reportTo'?'periodTo':k]=e.value;render()}});$$('[data-period]').forEach(b=>b.onclick=()=>{let end=new Date(today+'T12:00'),start=new Date(end);start.setDate(start.getDate()-+b.dataset.period+1);ui.periodTo=today;ui.periodFrom=start.toISOString().slice(0,10);render()});$$('[data-journal-page]').forEach(b=>b.onclick=()=>{ui.journalPageNum=Number(b.dataset.journalPage);render()});if($('#journalSearch'))$('#journalSearch').oninput=e=>{ui.journalQuery=e.target.value;ui.journalPageNum=1;let pos=e.target.selectionStart;render();$('#journalSearch').focus();$('#journalSearch').setSelectionRange(pos,pos)};bindSettings();bindTemplates();bindInstructions()}
// Minimal standards-compliant XLSX, stored ZIP with XML sheets. No external runtime dependencies.
function zipFiles(files){const enc=new TextEncoder(),chunks=[],central=[];let offset=0;function crc(data){let c=0xffffffff;for(let b of data){c^=b;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xedb88320:0)}return (c^0xffffffff)>>>0}function hdr(size,fn){let a=new Uint8Array(size),d=new DataView(a.buffer);fn(d);return a}for(let [name,content]of Object.entries(files)){let n=enc.encode(name),b=enc.encode(content),c=crc(b),h=hdr(30,d=>{d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint32(14,c,true);d.setUint32(18,b.length,true);d.setUint32(22,b.length,true);d.setUint16(26,n.length,true)});chunks.push(h,n,b);let ch=hdr(46,d=>{d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint32(16,c,true);d.setUint32(20,b.length,true);d.setUint32(24,b.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true)});central.push(ch,n);offset+=h.length+n.length+b.length}let size=central.reduce((s,a)=>s+a.length,0),end=hdr(22,d=>{d.setUint32(0,0x06054b50,true);d.setUint16(8,Object.keys(files).length,true);d.setUint16(10,Object.keys(files).length,true);d.setUint32(12,size,true);d.setUint32(16,offset,true)});return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function exportReport(){if(!requirePermission('analytics'))return;if(!analyticsBranchScope().size)return toast('Выберите доступный филиал для отчёта');try{
const transactions=rangeTx(),isAnalytics=ui.page==='analytics';
const stats=isAnalytics?analyticsStats(transactions):null;
// Analytics exports share the screen's operational scope. Other entry points
// retain their existing transaction scope, including funding and transfers.
const ts=stats?stats.activity:transactions,os=isAnalytics?analyticsOrdersForPeriod():dataOrders();
const inflow=stats?roundMoney(stats.inflow):sumMoney(ts.filter(t=>t.amount>0).map(t=>t.amount));
const outflow=stats?roundMoney(stats.outflow):-sumMoney(ts.filter(t=>t.amount<0).map(t=>t.amount));
const net=roundMoney(inflow-outflow),profit=stats?stats.profit:sumMoney(ts.map(t=>t.profit||0));
let summary=[['Отчёт CRM','Скупка'],['Период',!ui.periodFrom&&!ui.periodTo?'Все даты':(ui.periodFrom||'Без ограничения')+' - '+(ui.periodTo||'Без ограничения')],['Филиал',ui.reportBranch==='all'?'Все филиалы':branch(ui.reportBranch||ui.branch).name],['Заказов',os.length],['Приход',inflow],['Расход',outflow],['Денежный результат',net],['Прибыль',profit]];let rows=[['Дата','Операция','Заказ','Сотрудник','Сумма','Методы','Прибыль'],...ts.map(t=>[dt(t.date),t.label,t.order?order(t.order)?.no:'',t.actor,t.amount,t.parts.map(p=>paymentMethodName(p)+': '+p.amount).join('; '),t.profit||0])];let orders=[['Номер','Клиент','Тип','Товары','Сумма','Состояние'],...os.map(o=>[o.no,client(o.client).name,types[o.type],o.items.map(i=>i.name).join('; '),amount(o),o.status])];function sheet(data){return '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="8" width="26" customWidth="1"/></cols><sheetData>'+data.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>typeof v==='number'?'<c r="'+String.fromCharCode(65+j)+(i+1)+'"><v>'+v+'</v></c>':'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+esc(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>'}let f={'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+[1,2,3].map(n=>'<Override PartName="/xl/worksheets/sheet'+n+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+['Итоги','Операции','Заказы'].map((n,i)=>'<sheet name="'+n+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>','xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[1,2,3].map(n=>'<Relationship Id="rId'+n+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+n+'.xml"/>').join('')+'</Relationships>','xl/worksheets/sheet1.xml':sheet(summary),'xl/worksheets/sheet2.xml':sheet(rows),'xl/worksheets/sheet3.xml':sheet(orders)};downloadBlob(zipFiles(f),'CRM-report.xlsx');log('Экспорт отчёта Excel');toast('Excel сформирован: итоги, операции и заказы')}catch(e){console.error(e);toast('Ошибка экспорта: '+(e?.message||'неизвестная ошибка'))}}
function downloadBlob(blob,name){
  if(window.navigator?.msSaveOrOpenBlob)return window.navigator.msSaveOrOpenBlob(blob,name);
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=name;a.setAttribute('download',name);a.rel='noopener';
  a.style.position='fixed';a.style.left='-9999px';
  document.body.appendChild(a);
  try{a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}catch{a.click()}
  a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
const settingNames={branches:'Филиалы',employees:'Сотрудники и права',tags:'Пометки и цвета',categories:'Категории товаров',tariffs:'Тарифы комиссии',storage:'Места хранения',accounts:'Расчётные счета',sources:'Источники клиентов',schedule:'График сотрудников',salary:'Расчёт зарплаты',data:'Данные и резервное копирование',aiModels:'ИИ-помощник'};
function settingMeta(key,v){
  if(key==='employees')return esc(v.login)+' · '+esc(v.role);
  if(key==='branches')return esc(v.address||'');
  if(key==='fields')return esc(({client:'Клиент',order:'Заказ',...types})[v.scope]||'')+' · '+(v.required?'Обязательное':'Необязательное')+(v.type==='section'?' · Раздел':'');
  if(key==='tariffs')return 'На весь заказ, за сутки';
  if(key==='storage'||key==='accounts')return esc(branch(v.branch).name||'');
  return '';
}
function employeeStats(employeeId){
  const orders=S.orders.filter(o=>o.branch===ui.branch&&!o.deletedAt&&(o.items?.length?o.items.some(i=>itemResponsibleEmployee(o,i)===employeeId):o.employee===employeeId)),period=employeeSalaryPeriod(employeeId,ui.branch),data=employeeSalesData(employeeId,ui.branch,period.from,period.to);
  return {orders:orders.length,sales:data.ordersCount,salesAmount:data.salesAmount,profit:data.profitBase,operations:S.tx.filter(t=>(t.actorEmployee||t.employee)===employeeId&&t.branch===ui.branch&&isOperationalTx(t)).length,overdue:orders.filter(o=>orderState(o)==='overdue').length};
}
function employeeCurrentEarnings(employeeId=ui.employee,branchId=ui.branch,at=new Date()){
  const day=localDateKey(at),period={from:day,to:day},result=calculateSalaryResult(employeeId,day,day,branchId,{part:'percent'});
  return {period,result,lines:result.lines,total:result.total};
}
function employeeEarningsMarkup(){
  if(!S.employees.some(employee=>employee.id===ui.employee))return '';
  try{
    const earnings=employeeCurrentEarnings();
    return `<div class="employee-earnings" aria-label="Моя заработная плата"><span class="employee-earnings-label">Заработано сейчас</span><strong class="num">${money(earnings.total)}</strong></div>`;
  }catch{return ''}
}
function refreshDailyEarnings(){
  if(!sessionAuthenticated)return;
  const badge=$('.employee-earnings');if(badge)badge.outerHTML=employeeEarningsMarkup();
  const label=$('.date-top');if(label)label.textContent=currentDayLabel();
}
function currentDayLabel(at=new Date()){return new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(at).replace(/^./,c=>c.toUpperCase())}
function scheduleDailyEarningsRefresh(){
  const current=new Date(),next=new Date(current);next.setHours(24,0,0,0);
  setTimeout(()=>{refreshDailyEarnings();scheduleDailyEarningsRefresh()},Math.max(1,next-current));
}
function openEmployeeOrders(employeeId){ui.page='orders';ui.type='';ui.filter={employee:employeeId};ui.activeFilterId='';ui.query='';ui.orderFilterMenu=null;ui.pageNum=1;render()}
function employeesPage(){
  const employees=S.employees.filter(e=>!e.archived),active=employees.length,working=employees.filter(e=>employeeWorkingNow(e.id)).length,overdue=employees.reduce((total,e)=>total+employeeStats(e.id).overdue,0),accrued=S.salaryRuns.reduce((total,r)=>total+Math.max(0,numericValue(r.total)-numericValue(r.paid)),0);
  return `<div class="employee-summary-grid"><article class="card employee-summary-card"><small>Активные сотрудники</small><strong>${active}</strong><span>В доступных филиалах</span></article><article class="card employee-summary-card"><small>В смене сейчас</small><strong>${working}</strong><span>По текущему филиалу</span></article><article class="card employee-summary-card"><small>Просроченные действия</small><strong>${overdue}</strong><span>Требуют внимания</span></article><article class="card employee-summary-card"><small>К выплате зарплаты</small><strong class="num">${money(accrued)}</strong><span>По утверждённым листам</span></article></div><div class="card employee-directory-card"><div class="settings-toolbar"><div><h2>Сотрудники</h2><small>Права, график, показатели и быстрые переходы</small></div><div class="flex gap6 wrap"><span class="tag blue">${active} сотрудников</span><button class="btn primary" data-action="newSetting">${ico('plus')} Добавить</button></div></div><div class="employee-directory-list">${employees.map((e,i)=>{const stats=employeeStats(e.id),schedule=scheduleFor(e.id),scale=normalizeProgressiveScale(e),branches=e.allBranches===true?'Все филиалы':(e.branches||[]).map(id=>branch(id).name).filter(Boolean).join(', '),days=normalizeWeekSchedule(schedule).filter(day=>day.enabled).length;return `<article class="employee-directory-row"><span class="avatar blue employee-directory-avatar">${esc((e.name||'').split(/\s+/).map(n=>n[0]).slice(0,2).join(''))}</span><div class="employee-directory-main"><div class="employee-directory-title"><h3>${esc(e.name)}</h3><span class="tag ${e.role==='Администратор'?'blue':'gray'}">${esc(e.role)}</span></div><small>${esc(branches||'Филиал не назначен')} · график ${days} дн. · ${scale.enabled?'прогрессивная шкала включена':'шкала выключена'}</small><div class="employee-directory-metrics"><span><strong>${stats.orders}</strong> заказов</span><span><strong>${stats.sales}</strong> продаж</span><span><strong>${money(stats.profit)}</strong> чистая прибыль</span><span><strong>${stats.operations}</strong> операций</span></div></div><div class="employee-directory-actions"><button class="btn small" data-employee-orders="${e.id}">Заказы</button><button class="btn small" data-salary-edit="${e.id}">Зарплата</button><button class="iconbtn" data-edit-setting="${S.employees.indexOf(e)}" title="Редактировать сотрудника" aria-label="Редактировать сотрудника">${ico('edit')}</button><button class="iconbtn" data-archive-setting="${S.employees.indexOf(e)}" title="Архивировать сотрудника" aria-label="Архивировать сотрудника">${ico('box')}</button><button class="iconbtn danger" data-delete-setting="${S.employees.indexOf(e)}" title="Удалить сотрудника" aria-label="Удалить сотрудника">${ico('trash')}</button></div></article>`}).join('')||'<div class="empty">Нет активных сотрудников.</div>'}</div></div>`;
}
const rulesCatalog=[
  {id:'order-training',title:'Создание заказов',summary:'Видеоурок · 4 мин 53 с',icon:'play',keywords:'обучение видео ролик новый заказ скупка товар клиент оценка Мирка выплата возврат',intro:'На примере телефона показано, как оценить товар с Миркой, заполнить карточку заказа, провести выплату и оформить частичный возврат.',details:'<video class="order-lesson" controls playsinline preload="metadata" aria-label="Видеоурок по созданию заказов" src="order-training.php">Ваш браузер не поддерживает воспроизведение видео.</video>'},
  {id:'commission',title:'Комиссия',summary:'Тарифы, начисления, сроки и продление',icon:'clock',keywords:'комиссия тариф начисления срок продление',details:'<h3>Как рассчитывается комиссия</h3><p>Тариф считается за каждые начатые 24 часа. Начисление продолжается до выдачи клиенту, продажи или другого завершающего действия.</p><ul><li>Изменение тарифа действует со следующих начатых суток.</li><li>Прошлые начисления сохраняются.</li><li>Просроченная комиссия появляется в заказах и аналитике.</li></ul>'},
  {id:'salary',title:'Зарплата',summary:'Оклад, смены, операции и прогрессивная шкала',icon:'user',keywords:'зарплата оклад смена процент прибыль шкала',details:'<h3>Как рассчитывается зарплата</h3><p>Схема сотрудника может включать оклад, оплату за смену, почасовую оплату, оплату за операцию и проценты.</p><ul><li>Прогрессивный процент считается от прибыли по операциям сотрудника за выбранный период.</li><li>Уровень ставки выбирается по заданным порогам.</li><li>Утверждённый расчётный лист сохраняется как снимок периода.</li></ul>'},
  {id:'sales',title:'Продажи',summary:'Фактическая выручка, клиентская доля и результат',icon:'chart',keywords:'продажа выручка прибыль клиент доля реализация',details:'<h3>Как считается результат продажи</h3><p>Фактическая сумма продажи фиксируется отдельной операцией. Чистый доход заказа учитывает все поступления, расходы, возвраты и невыплаченную долю клиента.</p><p>Для реализации процент клиента и процент сотрудника хранятся отдельно.</p>'},
  {id:'cash',title:'Касса',summary:'Баланс, способы оплаты, счета и операции',icon:'wallet',keywords:'касса баланс наличные карта банк счёт операция',details:'<h3>Как работает касса</h3><p>Касса хранит каждое движение денег с датой, сотрудником, заказом, способом оплаты и расчётным счётом.</p><ul><li>Поступления увеличивают баланс.</li><li>Расходы и выплаты уменьшают баланс.</li><li>Отменённые операции не входят в итоговые суммы.</li></ul>'},
  {id:'orders',title:'Заказы',summary:'Статусы, ответственный сотрудник и товары',icon:'orders',keywords:'заказ статус сотрудник товар карточка',details:'<h3>Как работает заказ</h3><p>Заказ объединяет клиента, товары, операции, документы и историю действий.</p><ul><li>Ответственный сотрудник привязывается к заказу.</li><li>Номер заказа сохраняется за карточкой.</li><li>При переносе в другой филиал создаётся новый заказ с новым номером.</li></ul>'},
  {id:'returns',title:'Возвраты и списания',summary:'Корректировка товара и финансового результата',icon:'refresh',keywords:'возврат списание отмена перерасчёт',details:'<h3>Как работают возвраты</h3><p>Возврат создаёт отдельную операцию и пересчитывает состояние товара и чистый результат заказа.</p><p>После возврата пересчитайте неоплаченный лист за тот же период и утвердите новую сумму.</p>'},
  {id:'employees',title:'Сотрудники и график',summary:'Права, филиалы, смены и рабочие дни',icon:'user',keywords:'сотрудник график права филиал смена',details:'<h3>Как настроить сотрудника</h3><p>В карточке сотрудника задаются роль, филиалы, права доступа, график и зарплатная схема.</p><p>Текущий статус работы рассчитывается по расписанию и фактическому дню недели.</p>'},
  {id:'documents',title:'Документы',summary:'Шаблоны, переменные, печать и PDF',icon:'doc',keywords:'документ шаблон печать word pdf переменная',details:'<h3>Как формируются документы</h3><p>Шаблон хранит оформление и переменные. При формировании документа переменные заменяются данными заказа, клиента, товара и филиала.</p><p>На печать выводится только готовый документ без элементов интерфейса CRM.</p>'},
  {id:'analytics',title:'Аналитика',summary:'Периоды, показатели, графики и сотрудники',icon:'chart',keywords:'аналитика отчёт график продажи прибыль сотрудник',details:'<h3>Как читать аналитику</h3><p>Фильтры периода, филиала и сотрудника обновляют KPI, графики, воронку и детализацию.</p><p>Денежные показатели строятся по операциям, а показатели заказов — по заказам выбранного периода.</p>'}
];
function ruleInstructionModal(id){
  const card=rulesCatalog.find(item=>item.id===id);if(!card)return;
  modal(card.title,`<div class="rule-modal-content">${card.details}${card.intro?`<p>${esc(card.intro)}</p>`:''}</div>`,
    '<button class="btn" id="closeRuleInstruction">Закрыть</button>',
    ()=>{$('#closeRuleInstruction').onclick=closeModal},card.id==='order-training'?'wide':'');
}
function rulesPage(){
  return `<div class="pagehead rules-toolbar">
    <div><h1>Инструкции</h1><p class="subtitle">Видеоурок и справка по разделам CRM</p></div>
    <label class="rules-search"><span class="field-label">Поиск по инструкциям</span>
      <input type="search" id="rulesSearch" value="${esc(ui.rulesQuery||'')}" placeholder="Например, комиссия" aria-label="Поиск по инструкциям">
    </label>
  </div><div class="rules-grid">${instructionCards()}</div>`;
}
function instructionCards(){
  const query=String(ui.rulesQuery||'').trim().toLocaleLowerCase('ru-RU'),visible=rulesCatalog.filter(card=>!query||(card.title+' '+card.summary+' '+(card.intro||'')+' '+card.keywords+' '+card.details.replace(/<[^>]+>/g,' ')).toLocaleLowerCase('ru-RU').includes(query));
  return `${visible.map(card=>`<article class="rule-card"><div class="rule-card-head"><span class="rule-card-icon">${ico(card.icon)}</span><div><h3>${esc(card.title)}</h3><small>${esc(card.summary)}</small></div></div><p>${esc(card.intro||card.details.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,140)+'…')}</p><button type="button" class="btn small" data-rule-card="${card.id}">${card.id==='order-training'?'Смотреть видео':'Открыть инструкцию'}</button></article>`).join('')||'<div class="empty rules-empty">По вашему запросу инструкции не найдены.</div>'}`;
}
function bindInstructions(){
  const input=$('#rulesSearch'),grid=$('.rules-grid');
  if(!input||!grid)return;
  input.oninput=()=>{ui.rulesQuery=input.value;grid.innerHTML=instructionCards()};
  grid.onclick=event=>{
    const button=event.target.closest('[data-rule-card]');
    if(button)ruleInstructionModal(button.dataset.ruleCard);
  };
}
function settingsPage(){
  let key=settingNames[ui.setting]?ui.setting:'branches',sortable=['tags','categories','tariffs','branches','storage','accounts','sources'].includes(key);
  return head('Настройки','Управление филиалами, сотрудниками и рабочими процессами','')+`<div class="settings-layout"><nav class="settings-nav">${Object.entries(settingNames).map(([k,t])=>`<button data-setting="${k}" class="${key===k?'active':''}">${t}</button>`).join('')}</nav><section class="settings-content">${key==='employees'?employeesPage():key==='schedule'?schedulePage():key==='salary'?salaryPage():key==='data'?backupPage():key==='aiModels'?aiModelPage():`<div class="card"><div class="settings-toolbar"><h2>${settingNames[key]}</h2><button class="btn primary" data-action="newSetting">${ico('plus')} Добавить</button></div>${key==='fields'?'<div class="notice">Добавленные поля появятся в выбранной форме и станут переменными документов. Используемые поля можно архивировать без потери старых значений.</div>':''}${sortable?'<div class="notice sort-hint">Перетаскивайте строки мышью или пальцем, чтобы изменить порядок.</div>':''}${(S[key]||[]).map((v,i)=>{
    const canDelete = key !== 'accounts' || !settingIsUsed(key, v);
    return `<div class="setting-row ${sortable?'sortable-setting-row':''}" ${sortable?`draggable="true" data-sort-key="${key}" data-sort-index="${i}"`:''} style="${v.archived?'opacity:.5':''}">${key==='employees'?`<span class="avatar blue">${esc(v.name[0])}</span>`:key==='tags'?`<span class="dot" style="color:${esc(v.color)}"></span>`:ico(key==='branches'?'branch':key==='fields'?'doc':'box')}<div class="grow"><h3>${esc(v.name)}</h3><small>${v.archived?'Архив · ':''}${settingMeta(key,v)}</small></div><div class="actions">
      <button class="iconbtn" data-edit-setting="${i}" title="Редактировать">${ico('edit')}</button>
      <button class="iconbtn" data-archive-setting="${i}" title="${v.archived?'Восстановить':'Архивировать'}">${ico(v.archived?'refresh':'box')}</button>
      ${canDelete ? `<button class="iconbtn danger" data-delete-setting="${i}" title="Удалить" aria-label="Удалить">${ico('trash')}</button>` : ''}
    </div></div>`;
  }).join('')||'<div class="empty">Пока нет записей. Добавьте первую.</div>'}</div>`}</section></div>`;
}
function settingIsUsed(k,x){
  if(k==='accounts')return S.tx.some(t=>t.parts?.some(p=>p.account===x.id));
  const orders=[...(S.orders||[]),...(S.deletedOrders||[])];
  if(k==='branches')return orders.some(o=>o.branch===x.id||o.items?.some(i=>i.branch===x.id))||S.tx.some(t=>t.branch===x.id)||S.employees.some(e=>e.branches?.includes(x.id))||S.storage.some(v=>v.branch===x.id)||S.accounts.some(v=>v.branch===x.id);
  if(k==='employees')return x.id==='admin'||orders.some(o=>o.employee===x.id||o.items?.some(i=>i.employee===x.id))||S.tx.some(t=>t.employee===x.id)||S.journal.some(j=>j.login===x.login)||S.shifts.some(v=>v.employee===x.id)||S.salaryRuns.some(v=>v.employee===x.id);
  if(k==='categories')return orders.some(o=>o.items?.some(i=>i.category===x.name));
  if(k==='tariffs')return orders.some(o=>o.tariff===x.value);
  if(k==='storage')return orders.some(o=>o.items?.some(i=>i.storage===x.name&&i.branch===x.branch));
  if(k==='tags')return orders.some(o=>o.tags?.includes(x.name))||S.clients.some(c=>c.tags?.includes(x.name));
  if(k==='sources')return S.clients.some(c=>c.source===x.name);
  if(k==='fields')return orders.some(o=>o.custom?.[x.id]!==undefined)||S.clients.some(c=>c.custom?.[x.id]!==undefined)||S.templates.some(t=>t.text?.includes(x.name));
  return false;
}
function deleteSetting(index){
  if(!isadmin())return toast('Настройки изменяет администратор');
  const k=ui.setting,x=S[k]?.[index];
  if(!x)return;
  if(k==='branches'&&S.branches.length<=1)return toast('Нельзя удалить последний филиал');
  if(k==='employees'&&x.id==='admin')return toast('Нельзя удалить администратора');
  if(settingIsUsed(k,x))return toast('Запись используется в истории. Архивируйте её вместо удаления.');
  confirmAction('Удалить запись','Запись будет удалена из настроек. Это действие нельзя отменить.','Удалить',()=>{
    if(settingIsUsed(k,x))return toast('Запись уже используется. Архивирование безопаснее удаления.');
    const wasCurrentBranch=k==='branches'&&x.id===ui.branch;
    const wasCurrentEmployee=k==='employees'&&x.id===ui.employee;
    S[k].splice(index,1);
    if(k==='branches'){
      S.employees.forEach(e=>{if(Array.isArray(e.branches))e.branches=e.branches.filter(id=>id!==x.id)});
      S.storage=S.storage.filter(v=>v.branch!==x.id);
      S.accounts=S.accounts.filter(v=>v.branch!==x.id);
      if(wasCurrentBranch)ui.branch=S.branches[0]?.id||'';
    }
    if(wasCurrentEmployee)ui.employee='admin';
    persist();render();toast('Запись удалена');
  });
}
function bindSortableSettings(){
  let dragged=null;
  $$('[data-sort-key]').forEach(row=>{
    row.addEventListener('dragstart',e=>{dragged={key:row.dataset.sortKey,index:Number(row.dataset.sortIndex)};row.classList.add('is-dragging');if(e.dataTransfer){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',row.dataset.sortIndex)}});
    row.addEventListener('dragend',()=>{dragged=null;row.classList.remove('is-dragging');$$('[data-sort-key]').forEach(x=>x.classList.remove('is-drag-over'))});
    row.addEventListener('dragover',e=>{if(!dragged||dragged.key!==row.dataset.sortKey)return;e.preventDefault();row.classList.add('is-drag-over');if(e.dataTransfer)e.dataTransfer.dropEffect='move'});
    row.addEventListener('dragleave',()=>row.classList.remove('is-drag-over'));
    row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('is-drag-over');if(!dragged||dragged.key!==row.dataset.sortKey)return;const target=Number(row.dataset.sortIndex);if(target===dragged.index)return;const list=S[dragged.key]||[],[moved]=list.splice(dragged.index,1);list.splice(target,0,moved);log('Изменён порядок '+({tags:'меток',categories:'категорий',tariffs:'тарифов',branches:'филиалов',storage:'мест хранения',accounts:'расчётных счетов',sources:'источников клиентов'}[dragged.key]||dragged.key));persist();render();toast('Порядок сохранён');dragged=null});
  });
}
function bindSettings(){
  if(globalThis.CRMServer?.isAdmin) window.MirkaPrompt?.mount(aiServerRequest);
  bindSortableSettings();$$('[data-schedule-exception]').forEach(b=>b.onclick=()=>scheduleExceptionModal(b.dataset.scheduleException));$$('[data-schedule-exception-edit]').forEach(b=>b.onclick=()=>scheduleExceptionModal('',b.dataset.scheduleExceptionEdit));$$('[data-schedule-exception-remove]').forEach(b=>b.onclick=()=>removeScheduleException(b.dataset.scheduleExceptionRemove)); if($('#aiExternalLinksForm'))$('#aiExternalLinksForm').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData($('#aiExternalLinksForm'))),links={max:String(data.externalMax||'').trim(),avito:String(data.externalAvito||'').trim(),telegram:String(data.externalTelegram||'').trim()};if(Object.values(links).some(url=>!/^https?:\/\//i.test(url)))return toast('Ссылки должны начинаться с http:// или https://');S.aiSettings.externalLinks=links;persist();render();toast('Ссылки внешних сервисов сохранены')}; $$('[data-ai-add-model]').forEach(b=>b.onclick=()=>aiModelModal());$$('[data-ai-edit]').forEach(b=>b.onclick=()=>aiModelModal(b.dataset.aiEdit));$$('[data-ai-toggle]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiToggle);if(!m)return;m.enabled=!m.enabled;if(!m.enabled&&m.isDefault){m.isDefault=false;const next=S.aiModels.find(x=>x.enabled);if(next)next.isDefault=true}persist();render()});$$('[data-ai-default]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiDefault);if(!m)return;S.aiModels.forEach(x=>x.isDefault=x.id===m.id);m.enabled=true;persist();render();toast('Модель по умолчанию: '+m.displayName)});$$('[data-ai-delete]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiDelete);if(!m)return;confirmAction('Удалить модель','Модель исчезнет из списка выбора. История сообщений останется.','Удалить',()=>{S.aiModels=S.aiModels.filter(x=>x.id!==m.id);if(!S.aiModels.some(x=>x.isDefault&&x.enabled)){const next=S.aiModels.find(x=>x.enabled);if(next)next.isDefault=true}persist();render();toast('Модель удалена')})});$$('[data-ai-emotion]').forEach(b=>b.onclick=()=>{const k=b.dataset.aiEmotion;globalThis.window.__skupkaAiRuntime.chatOpen?aiCloseChat():null;aiSetMood(k,false);aiSay(AI_EMOTIONS[k].line,3600)});$$('[data-ai-event]').forEach(b=>b.onclick=()=>{const e=aiEvent(b.dataset.aiEvent);if(e?.manual!==false)aiNotify(b.dataset.aiEvent)});$$('[data-ai-edit-event]').forEach(b=>b.onclick=()=>aiEventModal(b.dataset.aiEditEvent));$$('[data-setting]').forEach(b=>b.onclick=()=>{ui.setting=b.dataset.setting;render()});$$('[data-employee-orders]').forEach(b=>b.onclick=()=>openEmployeeOrders(b.dataset.employeeOrders));$$('[data-edit-setting]').forEach(b=>b.onclick=()=>settingEditor(+b.dataset.editSetting));$$('[data-archive-setting]').forEach(b=>b.onclick=()=>{let x=S[ui.setting][+b.dataset.archiveSetting];x.archived=!x.archived;log((x.archived?'Архивировано: ':'Восстановлено: ')+x.name);persist();render()});$$('[data-delete-setting]').forEach(b=>b.onclick=()=>deleteSetting(+b.dataset.deleteSetting));$$('[data-schedule-edit]').forEach(b=>b.onclick=()=>scheduleModal(b.dataset.scheduleEdit));$$('[data-salary-edit]').forEach(b=>b.onclick=()=>salaryScheme(b.dataset.salaryEdit));$$('[data-recalculate-salary]').forEach(b=>b.onclick=()=>salaryModal(b.dataset.recalculateSalary));$$('[data-pay-salary]').forEach(b=>b.onclick=()=>paySalary(b.dataset.paySalary));$$('[data-salary-page]').forEach(b=>b.onclick=()=>{ui.salaryPageNum=Number(b.dataset.salaryPage)||1;render()});if($('#backup'))$('#backup').onclick=exportBackup}
function employeeBranchFields(employee){
  return `<fieldset class="permission-group"><legend>Доступные филиалы</legend>
    <label class="checkbox"><input type="checkbox" id="employeeAllBranches" ${employee.allBranches===true?'checked':''}>Все филиалы, включая новые</label>
    <label>Отдельные филиалы<select id="employeeBranches" multiple size="3">${opt(S.branches.filter(activeBranch).map(b=>[b.id,b.name]),'')}</select></label></fieldset>`;
}
function bindEmployeeBranches(employee){
  const all=$('#employeeAllBranches'),list=$('#employeeBranches');
  const selected=employee.branches?.length?employee.branches:[ui.branch];
  $$('#employeeBranches option').forEach(option=>option.selected=selected.includes(option.value));
  const sync=()=>{list.disabled=all.checked};
  all.onchange=sync;sync();
}
function employeePasswordFields(employee,creating){
  const server=globalThis.CRMServer;
  if(server&&employee.id==='admin'&&server.employeeId!=='admin'){
    return '<small>Сменить пароль Admin можно только из его учётной записи.</small>';
  }
  const hint=creating?'':' placeholder="Оставьте пустым, чтобы не менять пароль"';
  const password=field(creating?'Пароль':'Новый пароль','password','','password',creating,'autocomplete="new-password"'+hint);
  if(!server||server.employeeId!==employee.id)return password;
  return password+'<div id="confirmCurrentPassword" hidden>'+field('Текущий пароль','currentPassword','','password',true,'autocomplete="current-password" disabled')+'<small>После смены пароля на других устройствах потребуется войти заново.</small></div>';
}
function bindEmployeePassword(form){
  const current=form.elements.currentPassword;
  if(!current)return;
  const toggle=()=>{
    const changing=!!form.elements.password.value;
    $('#confirmCurrentPassword').hidden=!changing;
    current.disabled=!changing;
    current.required=changing;
    if(!changing)current.value='';
  };
  form.elements.password.addEventListener('input',toggle);
  form.elements.password.addEventListener('change',toggle);
  toggle();
}
async function saveEmployeeWithPassword(index,employee,newPassword,currentPassword){
  const form=$('#settingForm'),button=$('#saveSetting');
  if(button.disabled||!storageWriteAllowed())return;
  const state=storageSnapshot();
  if(index===undefined)state.employees.push(employee);
  else state.employees[index]={...state.employees[index],...employee};
  state.journal.unshift(journalEntry('Установлен пароль для «'+employee.name+'»'));
  state.journal.length=Math.min(2500,state.journal.length);
  form.setAttribute('aria-busy','true');
  form.inert=true;
  button.disabled=true;
  button.textContent='Сохранение…';
  markFormDirty();
  try{
    await CRMServer.saveWithPassword(state,{id:employee.id,newPassword,currentPassword});
  }catch(error){
    form.removeAttribute('aria-busy');
    form.inert=false;
    button.disabled=false;
    button.textContent='Сохранить';
    const current=form.elements.currentPassword;
    if(current)current.value='';
    (current||form.elements.password).focus();
    toast(error.message||'Не удалось сохранить пароль.');
    return;
  }
  closeModal();
  if(!CRMServer.applySavedState())render();
  toast(index===undefined?'Сотрудник добавлен. Пароль установлен.':'Карточка сохранена. Пароль изменён.');
}
function settingEditor(index){if(!isadmin())return toast('Настройки изменяет администратор');let k=ui.setting,v=index===undefined?{}:S[k][index],body=field('Название','name',v.name,'text',true);if(k==='branches')body+=field('Адрес филиала','address',v.address)+field('Организация','org',v.org)+field('Директор','director',v.director)+field('Телефон','phone',v.phone)+field('ИНН','inn',v.inn)+field('КПП','kpp',v.kpp)+field('ОГРН','ogrn',v.ogrn)+field('Юридический адрес','legal',v.legal)+field('ОКПО','okpo',v.okpo)+field('Основание полномочий','authority',v.authority)+field('Город','city',v.city)+field('Регион','region',v.region);if(k==='employees')body+=field('Логин','login',v.login,'text',true,v.id==='admin'&&globalThis.CRMServer?'readonly':'')+employeePasswordFields(v,index===undefined)+field('Дата начала работы','startDate',v.startDate||'', 'date', index===undefined)+selectField('Роль','role',['Сотрудник','Администратор'],v.role||'Сотрудник')+employeeBranchFields(v)+`<h3 style="margin:15px 0 8px">Права</h3>${employeePermissionsMarkup(v,index===undefined)}`;if(k==='tags')body+=field('Цвет значка','color',v.color||'#3168ed','color');if(k==='fields')body+=selectField('Форма','scope',[['client','Клиент'],['order','Заказ'],...Object.entries(types)],v.scope||'order')+selectField('Тип поля','type',[['text','Текст'],['number','Число'],['date','Дата'],['time','Время'],['select','Список'],['section','Раздел формы']],v.type||'text')+field('Варианты списка через запятую','options',v.options)+`<label class="checkbox"><input type="checkbox" name="required" ${v.required?'checked':''}>Обязательное заполнение</label>`;if(k==='tariffs')body+=field('Ставка, ₽ / сутки','value',v.value??150,'number',true,'min="0"');if(['storage','accounts'].includes(k))body+=selectField('Филиал','branch',S.branches.map(b=>[b.id,b.name]),v.branch||ui.branch);modal(index===undefined?'Добавить запись':'Редактировать запись',`<form id="settingForm" class="stack" method="post">${body}</form>`,`<button class="btn primary" id="saveSetting">Сохранить</button>`,()=>{const form=$('#settingForm');
form.onsubmit=event=>{event.preventDefault();$('#saveSetting').click()};
if(k==='employees'){bindEmployeeBranches(v);bindEmployeePassword(form);$$('#settingForm [data-permissions]').forEach(button=>button.onclick=()=>{$$('#settingForm input[name=perm]:not(:disabled)').forEach(input=>input.checked=button.dataset.permissions==='all')})}$('#saveSetting').onclick=async()=>{if(!requirePermission('settings'))return;if(!$('#settingForm').reportValidity())return;let d=Object.fromEntries(new FormData($('#settingForm')));d.id=v.id||uid();if(k==='sources'){d.name=String(d.name||'').trim();if(S.sources.some(source=>source.name===d.name&&source.id!==d.id))return toast('Такой источник уже существует');}if(k==='fields')d.required=!!$('[name=required]').checked;if(k==='tariffs'){d.value=numericValue(d.value);if(!Number.isFinite(d.value)||d.value<0)return toast('Введите корректную ставку');}if(k==='employees'){d.permissions=d.role==='Администратор'?['all']:$$('[name=perm]:checked').map(e=>e.value);d.allBranches=$('#employeeAllBranches').checked;d.branches=[...$('#employeeBranches').selectedOptions].map(o=>o.value);if(!d.allBranches&&!d.branches.length)return toast('Выберите хотя бы один филиал');if(d.id==='admin')d.login='Admin';if(S.employees.some(e=>String(e.login).trim().toLocaleLowerCase('ru-RU')===String(d.login).trim().toLocaleLowerCase('ru-RU')&&e.id!==d.id))return toast('Логин уже используется');
  const rawPassword=String(d.password||''),currentPassword=d.currentPassword;
  delete d.password;
  delete d.currentPassword;
  d.salary=salaryComponents(v);
  d.permissionsVersion=2;
  if((index===undefined||rawPassword)&&!rawPassword.trim())return toast('Укажите пароль сотрудника');
  if(rawPassword){
    if(new TextEncoder().encode(rawPassword).length>256)return toast('Пароль слишком длинный. Максимум 256 байт.');
    if(globalThis.CRMServer)return saveEmployeeWithPassword(index,d,rawPassword,currentPassword);
    const hash=await passwordHash(rawPassword);
    if(!hash)return toast('Браузер не поддерживает безопасное хеширование пароля');
    d.passwordHash=hash;
  }
}if(!requirePermission('settings'))return;if(index!==undefined){if(k==='tags'&&v.name!==d.name){S.orders.forEach(o=>o.tags=o.tags.map(t=>t===v.name?d.name:t));S.clients.forEach(c=>c.tags=c.tags?.map(t=>t===v.name?d.name:t))}if(k==='sources'&&v.name!==d.name){S.clients.forEach(c=>{if(c.source===v.name)c.source=d.name});for(const f of [ui.filter,...S.savedOrderFilters.map(tab=>tab.filter)])if(f?.source===v.name)f.source=d.name;}S[k][index]={...v,...d}}else S[k].push(d);log('Сохранена настройка «'+d.name+'»');closeModal();render();toast('Настройка сохранена')}})}
function backupPage(){return `<section class="card" style="padding:24px"><h2>Данные и резервное копирование</h2><p class="muted">Скачайте текущие данные CRM: заказы, операции кассы, справочники и задачи. Фото товаров и файлы клиентов и задач включаются в ZIP; без файлов скачивается JSON.</p><button class="btn primary" id="backup">${ico('download')} Скачать резервную копию</button></section>`}
function schedulePage(){
  const employees=S.employees.filter(e=>!e.archived);
  return head('График сотрудников','Недельный график и изменения на конкретные даты',`<button class="btn" data-schedule-exception="">${ico('calendar')} Изменение на дату</button><button class="btn primary" data-action="schedule">${ico('plus')} Настроить график</button>`)+`<div class="notice">Часы и смены для зарплаты берутся из графика. Для выходного выберите оплату. Сокращённая смена при оплате «За смену» оплачивается полностью.</div><div class="schedule-grid">${employees.map(e=>{const g=scheduleFor(e.id),working=employeeWorkingNow(e.id),exceptions=(S.scheduleExceptions||[]).filter(row=>row.employee===e.id).sort((a,b)=>b.date.localeCompare(a.date));return `<article class="card schedule-card"><div class="schedule-card-head"><span class="avatar blue">${esc((e.name||'').slice(0,1))}</span><div class="grow"><h3>${esc(e.name)}</h3><small>${esc(branch(g.branch||e.branches?.[0]).name||'')}</small></div><span class="tag ${working?'green':'gray'}">${working?'Работает сейчас':'Не работает сейчас'}</span></div>${schedulePreviewMarkup({days:weeklyScheduleAt(e.id,today)})}<details class="schedule-history"><summary>История графика · ${scheduleHistory(g).length}</summary>${scheduleHistory(g).map(row=>`<small style="display:block">${row.effectiveFrom==='0001-01-01'?'Исходный график':'С '+date(row.effectiveFrom)} · ${row.days.filter(day=>day.enabled).map(day=>WEEK_DAYS[day.day-1]+' '+day.start+'–'+day.end).join(', ')||'Выходные'}</small>`).join('')}</details><div class="schedule-card-actions"><button class="btn small" data-schedule-exception="${e.id}">${ico('calendar')} Изменение на дату</button><button class="btn small" data-schedule-edit="${e.id}">${ico('edit')} Недельный график</button></div>${exceptions.length?`<details class="schedule-history" open><summary>Изменения по датам · ${exceptions.length}</summary>${exceptions.map(row=>`<div class="schedule-exception-row"><div><strong>${date(row.date)}</strong><small>${row.type==='off'?(row.paid?'Оплачиваемый выходной':'Неоплачиваемый выходной'):(row.type==='extra'?'Дополнительная смена':'Изменённая смена')+' · '+row.start+'–'+row.end}</small>${row.comment?`<small>${esc(row.comment)}</small>`:''}</div><button class="iconbtn" data-schedule-exception-edit="${row.id}" aria-label="Редактировать изменение">${ico('edit')}</button><button class="iconbtn danger" data-schedule-exception-remove="${row.id}" aria-label="Отменить изменение">${ico('trash')}</button></div>`).join('')}</details>`:''}</article>`}).join('')}</div>`;
}
function scheduleDaysMarkup(schedule){
  return normalizeWeekSchedule(schedule).map(day=>`<div class="schedule-editor-row"><label class="checkbox schedule-day-toggle"><input type="checkbox" name="day${day.day}_enabled" ${day.enabled?'checked':''}> <span>${day.name}</span></label><input type="time" name="day${day.day}_start" value="${esc(day.start)}" aria-label="${day.name}: начало"><span class="schedule-time-separator">до</span><input type="time" name="day${day.day}_end" value="${esc(day.end)}" aria-label="${day.name}: окончание"></div>`).join('');
}
function scheduleModal(employeeId=''){
  if(!isadmin())return toast('График изменяет администратор');
  const employees=S.employees.filter(e=>!e.archived),chosen=employeeId||employees[0]?.id;
  modal('Недельный график сотрудника',`<form id="scheduleForm" class="stack">${selectField('Сотрудник','employee',employees.map(e=>[e.id,e.name]),chosen,true)}${field('Действует с даты','scheduleEffective',today,'date',true)}<div class="schedule-editor" id="weeklyScheduleFields">${scheduleDaysMarkup({days:weeklyScheduleAt(chosen,today)})}</div><small class="muted">Предыдущие даты сохранят прежний график. Утверждённые расчёты обновляются только вручную.</small><div class="formerror" id="scheduleError"></div></form>`,`<button class="btn primary" id="saveSchedule">Сохранить график</button>`,()=>{
    const draw=()=>{$('#weeklyScheduleFields').innerHTML=scheduleDaysMarkup({days:weeklyScheduleAt($('[name=employee]').value,$('[name=scheduleEffective]').value||today)})};
    $('[name=employee]').onchange=draw;$('[name=scheduleEffective]').onchange=draw;
    $('#saveSchedule').onclick=()=>{try{if(!$('#scheduleForm').reportValidity())return;const days=Array.from({length:7},(_,i)=>({day:i+1,name:WEEK_DAYS[i],enabled:$('[name=day'+(i+1)+'_enabled]').checked,start:$('[name=day'+(i+1)+'_start]').value,end:$('[name=day'+(i+1)+'_end]').value}));saveWeeklySchedule($('[name=employee]').value,$('[name=scheduleEffective]').value,days);closeModal();render();toast('График сохранён')}catch(error){$('#scheduleError').textContent=error.message}};
  });
}
function scheduleExceptionModal(employeeId='',exceptionId=''){
  if(!isadmin())return toast('График изменяет администратор');
  const existing=(S.scheduleExceptions||[]).find(row=>row.id===exceptionId),employees=S.employees.filter(e=>!e.archived),chosen=existing?.employee||employeeId||employees[0]?.id;
  modal(existing?'Изменение графика':'Изменение на дату',`<form id="scheduleExceptionForm" class="stack">${selectField('Сотрудник','exceptionEmployee',employees.map(e=>[e.id,e.name]),chosen,true)}${field('Дата','exceptionDate',existing?.date||today,'date',true)}${selectField('Изменение','exceptionType',[['off','Выходной'],['changed','Изменённая смена'],['extra','Дополнительная смена']],existing?.type||'off',true)}<div id="exceptionPay">${selectField('Оплата выходного','exceptionPaid',[['no','Неоплачиваемый'],['yes','Оплачиваемый']],existing?.paid?'yes':'no',true)}</div><div class="formgrid" id="exceptionTimes">${field('Начало','exceptionStart',existing?.start||'10:00','time')}${field('Окончание','exceptionEnd',existing?.end||'18:00','time')}</div>${field('Комментарий','exceptionComment',existing?.comment||'')}<div class="notice">Оплачиваемый выходной сохраняет часы обычной смены. При почасовой оплате изменённая смена считается по её длительности, при оплате «За смену» — полностью.</div><div class="formerror" id="scheduleExceptionError"></div></form>`,`<button class="btn primary" id="saveScheduleException">Сохранить изменение</button>`,()=>{
    const sync=()=>{const off=$('[name=exceptionType]').value==='off';$('#exceptionPay').hidden=!off;$('#exceptionTimes').hidden=off};$('[name=exceptionType]').onchange=sync;sync();
    if(existing){$('[name=exceptionEmployee]').disabled=true;$('[name=exceptionDate]').disabled=true}
    $('#saveScheduleException').onclick=()=>{try{if(!$('#scheduleExceptionForm').reportValidity())return;saveScheduleException({employee:$('[name=exceptionEmployee]').value,date:$('[name=exceptionDate]').value,type:$('[name=exceptionType]').value,paid:$('[name=exceptionPaid]').value==='yes',start:$('[name=exceptionStart]').value,end:$('[name=exceptionEnd]').value,comment:$('[name=exceptionComment]').value});closeModal();render();toast('Изменение графика сохранено')}catch(error){$('#scheduleExceptionError').textContent=error.message}};
  });
}
function salaryScaleSummary(employee){
  const scale=normalizeProgressiveScale(employee);if(!scale.enabled)return 'Прогрессивная шкала выключена';
  return `Шкала: ${scale.tiers.map(t=>`${t.threshold}+ · ${t.rate}%`).join(' · ')} · база: ${progressiveBasisLabel(scale.basis).toLowerCase()}`;
}
function salaryPage(){
  const employees=S.employees.filter(e=>!e.archived),outstanding=S.salaryRuns.reduce((total,r)=>total+Math.max(0,numericValue(r.total)-numericValue(r.paid)),0),paid=S.salaryRuns.reduce((total,r)=>total+numericValue(r.paid),0),enabled=employees.filter(e=>normalizeProgressiveScale(e).enabled).length;
  const runs=S.salaryRuns.slice().sort((a,b)=>String(b.to).localeCompare(String(a.to))),pageSize=10,totalPages=Math.max(1,Math.ceil(runs.length/pageSize)),pageNum=Math.min(Math.max(1,Number(ui.salaryPageNum)||1),totalPages);ui.salaryPageNum=pageNum;
  const start=(pageNum-1)*pageSize,visibleRuns=runs.slice(start,start+pageSize),pager=totalPages>1?`<div class="pagination">${Array.from({length:totalPages},(_,i)=>`<button type="button" data-salary-page="${i+1}" class="${pageNum===i+1?'active':''}">${i+1}</button>`).join('')}</div>`:'';
  const runRows=visibleRuns.map(run=>{
    const remaining=Math.max(0,roundMoney(numericValue(run.total)-numericValue(run.paid)));
    const overpaid=Math.max(0,roundMoney(numericValue(run.paid)-numericValue(run.total))),canRecalculate=isadmin()&&run.branch===ui.branch;
    return `<div class="salary-run-row"><div class="grow"><strong>${esc(emp(run.employee).name)}</strong><small>${date(run.from)} – ${date(run.to)} · ${salaryPartLabels[salaryPart(run.part)]} · ${run.status==='paid'?'Выплачено':run.status==='partial'?'Частично выплачено':'Утверждено'}</small>${overpaid?`<small class="formerror">Переплата ${money(overpaid)} · выплачено ${money(run.paid)}, начислено ${money(run.total)}</small>`:''}</div><strong class="num salary-run-amount">${money(remaining)}</strong><div class="salary-run-actions">${canRecalculate?`<button class="btn small" data-recalculate-salary="${esc(run.id)}">Пересчитать</button>`:''}${remaining>0?`<button class="btn small" data-pay-salary="${esc(run.id)}">Выплатить</button>`:''}</div></div>`;
  }).join('');
  return `<div class="settings-toolbar"><div><h2>Зарплата сотрудников</h2><small class="muted">Оклад, смены, операции и процент с прибыли по операциям сотрудника</small></div><button class="btn primary" data-action="salary">Рассчитать зарплату</button></div><div class="salary-summary-grid"><article class="card salary-summary-card"><small>Сотрудники</small><strong>${employees.length}</strong><span>В зарплатной схеме</span></article><article class="card salary-summary-card"><small>Прогрессивная шкала</small><strong>${enabled}</strong><span>Сотрудников подключено</span></article><article class="card salary-summary-card"><small>Начислено</small><strong class="num">${money(S.salaryRuns.reduce((total,r)=>total+numericValue(r.total),0))}</strong><span>По утверждённым листам</span></article><article class="card salary-summary-card"><small>К выплате</small><strong class="num">${money(outstanding)}</strong><span>Выплачено ${money(paid)}</span></article></div><section class="card salary-schemes-card"><div class="settings-toolbar"><div><h2>Схемы сотрудников</h2><small>Нажмите «Настроить», чтобы изменить прогрессивные уровни</small></div></div>${employees.map(e=>{const stats=employeeStats(e.id),scale=normalizeProgressiveScale(e),components=salaryComponents(e).map(s=>salaryTypes[s.type]+': '+s.value+(['sale','profit'].includes(s.type)?'%':' ₽')+(s.type==='profit'&&scale.enabled?' (заменён шкалой)':'')).join(' + ');return `<div class="salary-employee-row"><span class="avatar blue">${esc((e.name||'').split(/\s+/).map(n=>n[0]).slice(0,2).join(''))}</span><div class="grow"><h3>${esc(e.name)}</h3><small>${esc(e.salaryConditionsCleared?'Схема зарплаты не задана':components)}</small>${e.salaryConditionsCleared?'':`<small class="salary-scale-summary">${esc(salaryScaleSummary(e))}</small>`}</div><div class="salary-employee-metrics"><span>${stats.sales} продаж</span><strong>${money(stats.profit)}</strong><small class="salary-employee-metric-label">база процента с прибыли за период</small></div><button class="btn small" data-salary-edit="${e.id}">Настроить</button></div>`}).join('')||'<div class="empty">Нет активных сотрудников.</div>'}</section><section class="card salary-runs-card"><div class="settings-toolbar"><div><h2>Расчётные листы</h2><small>Показано ${runs.length?start+1:0}–${Math.min(start+pageSize,runs.length)} из ${runs.length}</small></div></div><div class="salary-runs-list">${runRows||'<div class="empty">Пока нет расчётов</div>'}</div>${pager}</section>`;
}

function setSalaryConditions(employee,conditions){
  employee.salaryConditions=conditions;
  delete employee.salaryHistory;
  const latest=conditions.at(-1);
  employee.salary=latest?structuredClone(latest.salary):[];
  employee.progressiveScale=latest?structuredClone(latest.progressiveScale):defaultProgressiveScale();
  employee.salaryConditionsCleared=!latest;
  employee.salaryUpdated=now();
}
function salaryEmployeeForChange(id,actorId,expectedConditions){
  if(ui.employee!==actorId||!isadmin())throw Error('Изменять схему зарплаты может администратор.');
  const employee=S.employees.find(e=>e.id===id);
  if(!employee||JSON.stringify(normalizeSalaryHistory(employee))!==JSON.stringify(expectedConditions)){
    throw Error('Условия изменились. Откройте схему зарплаты заново.');
  }
  return employee;
}
function removeSalaryCondition(id,conditionId,actorId,expectedConditions){
  const employee=salaryEmployeeForChange(id,actorId,expectedConditions);
  const conditions=normalizeSalaryHistory(employee),index=conditions.findIndex(c=>c.id===conditionId);
  if(index<0)throw Error('Договорённость уже удалена.');
  const removed=conditions[index],next=conditions[index+1],before=beginOrderWrite();
  try{
    setSalaryConditions(employee,conditions.filter(condition=>condition.id!==conditionId));
    S.salaryRuns=S.salaryRuns.flatMap(run=>{
      if(run.employee!==id)return [run];
      const overlaps=run.to>=removed.effectiveFrom&&(!next||run.from<next.effectiveFrom);
      const used=(run.conditions||[]).some(c=>c.conditionId===removed.id||c.effectiveFrom===removed.effectiveFrom);
      // Older sheets could apply the first agreement before its effective date without recording its ID.
      const predatesFirst=index===0&&!Array.isArray(run.conditions)&&run.to<removed.effectiveFrom;
      if(!overlaps&&!used&&!predatesFirst)return [run];
      const result=calculateSalaryResult(id,run.from,run.to,run.branch,{part:run.part,usePlannedHours:run.usePlannedHours});
      const keepPayments=numericValue(run.paid)>0||S.tx.some(t=>t.kind==='salary'&&t.salaryRun===run.id);
      if(!result.conditions.length&&!keepPayments)return [];
      return [updatedSalaryRun(result,run)];
    });
    const since=removed.effectiveFrom==='0000-01-01'?' (начальная схема)':' от '+templateDate(removed.effectiveFrom);
    log('Удалена схема зарплаты '+employee.name+since);
    finishOrderWrite(before);
  }catch(error){cancelOrderWrite(before);throw error;}
}
function salaryScheme(id){if(!isadmin())return toast('Зарплату изменяет администратор');
  const employee=S.employees.find(e=>e.id===id),actorId=ui.employee;
  if(!employee)return;
  const conditions=salaryConditionList(employee);
  let rows=salaryComponents(employee),scale=structuredClone(normalizeProgressiveScale(employee));
  let conditionEffectiveFrom=conditions.at(-1)?.effectiveFrom||localDateKey(new Date()),conditionReason=conditions.at(-1)?.reason||'';
  const tierRows=()=>scale.tiers.map((tier,i)=>`<div class="progressive-tier-row"><span class="progressive-tier-index">${i+1}</span><label><span class="field-label">От значения</span><input type="number" min="0" step="0.01" data-progressive-threshold="${i}" ${numberInputAttrs(tier.threshold)}></label><label><span class="field-label">Ставка, %</span><input type="number" min="0" max="100" step="0.1" data-progressive-rate="${i}" ${numberInputAttrs(tier.rate)}></label>${scale.tiers.length>1?`<button class="iconbtn danger" type="button" data-delete-progressive="${i}" aria-label="Удалить уровень">${ico('trash')}</button>`:''}</div>`).join('');
  const componentRows=()=>rows.map((r,i)=>`<div class="payrow"><select data-salarytype="${i}" aria-label="Составляющая зарплаты ${i+1}">${opt(Object.entries(salaryComponentTypes),r.type)}</select><input type="number" data-salaryvalue="${i}" min="0" ${['sale','profit'].includes(r.type)?'max="100"':''} step="0.01" ${numberInputAttrs(r.value)} aria-label="Значение составляющей ${i+1}"><button class="iconbtn" type="button" data-delsalary="${i}" aria-label="Удалить составляющую">${ico('close')}</button></div>`).join('');
  const conditionRows=()=>conditions.map(condition=>{
    const dateLabel=condition.effectiveFrom==='0000-01-01'?'С начала':templateDate(condition.effectiveFrom);
    const name='Удалить схему · '+dateLabel;
    return `<div class="salary-condition-row"><strong>${esc(dateLabel)}</strong><span>${esc(condition.reason||'Условия зарплаты')}</span><small>${condition.salary.map(item=>salaryTypes[item.type]+': '+item.value+(['sale','profit'].includes(item.type)?'%':' ₽')).join(' + ')}</small><button type="button" class="iconbtn danger" data-delete-salary-condition="${esc(condition.id)}" title="${esc(name)}" aria-label="${esc(name)}">${ico('trash')}</button></div>`;
  }).join('')||'<small class="muted">Схема зарплаты не задана.</small>';
  const draw=()=>modal('Схема зарплаты · '+esc(employee.name),`<section class="salary-condition-history"><div class="settings-toolbar"><div><h3>История условий</h3><small>Новые условия начинают действовать с указанной даты</small></div></div><div class="formgrid">${field('Действует с','conditionEffectiveFrom',conditionEffectiveFrom==='0000-01-01'?'':conditionEffectiveFrom,'date',false)}${field('Причина изменения','conditionReason',conditionReason)}</div><div class="salary-condition-list">${conditionRows()}</div></section><section class="salary-component-editor"><div class="settings-toolbar"><div><h3>Основные составляющие</h3><small>Оклад, смены и дополнительные выплаты</small></div></div><div id="salaryRows">${componentRows()}</div><button class="link" type="button" id="addSalaryComponent">+ Добавить составляющую</button></section><section class="progressive-scale-editor"><div class="settings-toolbar"><div><h3>Прогрессивный процент с прибыли</h3><small>Процент сотрудника считается по продажам его товаров и корректировкам за период</small></div><label class="checkbox"><input type="checkbox" name="progressiveEnabled" ${scale.enabled?'checked':''}> Включить</label></div><fieldset id="progressiveSettings" class="progressive-settings" ${scale.enabled?'':'disabled'}>${selectField('Критерий повышения','progressiveBasis',Object.entries(progressiveBasisTypes),scale.basis)}<div class="notice">Период расчёта совпадает с выбранным зарплатным периодом. Достигнутая ставка применяется ко всей базе прибыли по операциям сотрудника за период.</div><div id="progressiveTiers" class="progressive-tier-list">${tierRows()}</div><button class="btn small" type="button" id="addProgressiveTier">${ico('plus')} Добавить уровень</button></fieldset></section><div class="notice">Включённая шкала автоматически добавляет процент в расчёт зарплаты и заменяет обычный «Процент с прибыли». После выключения снова действует сохранённый обычный процент. При изменении ставки утверждённые листы можно пересчитать вручную.</div>`,`<button class="btn primary" id="saveSalaryScheme">Сохранить схему</button>`,()=>{
    $$('#salaryRows input[type="number"],#progressiveSettings input[type="number"]').forEach(input=>input.addEventListener?.('wheel',event=>event.preventDefault(),{passive:false}));
    const readDraft=()=>{
      rows=rows.map((r,i)=>({type:$('[data-salarytype="'+i+'"]').value,value:readNumberInput($('[data-salaryvalue="'+i+'"]'))}));
      scale.enabled=$('[name=progressiveEnabled]').checked;scale.basis=$('[name=progressiveBasis]').value;
      scale.tiers=scale.tiers.map((tier,i)=>({threshold:readNumberInput($('[data-progressive-threshold="'+i+'"]')),rate:readNumberInput($('[data-progressive-rate="'+i+'"]'))}));
      conditionEffectiveFrom=$('[name=conditionEffectiveFrom]').value;conditionReason=$('[name=conditionReason]').value.trim();
    };
    $('[name=progressiveEnabled]').onchange=()=>{readDraft();$('#progressiveSettings').disabled=!scale.enabled};
    $$('[data-salarytype]').forEach(select=>select.onchange=()=>{readDraft();draw()});
    $('#addSalaryComponent').onclick=()=>{readDraft();rows.push({type:'hour',value:0});draw()};
    $$('[data-delsalary]').forEach(button=>button.onclick=()=>{readDraft();rows.splice(Number(button.dataset.delsalary),1);if(!rows.length)rows=[{type:'base',value:0}];draw()});
    $('#addProgressiveTier').onclick=()=>{readDraft();const last=scale.tiers.at(-1)||{threshold:0,rate:5},step=['sales','profit'].includes(scale.basis)?100000:10;scale.tiers.push({threshold:numericValue(last.threshold)+step,rate:last.rate});draw()};
    $$('[data-delete-progressive]').forEach(button=>button.onclick=()=>{readDraft();if(scale.tiers.length<=1)return;scale.tiers.splice(Number(button.dataset.deleteProgressive),1);draw()});
    $$('[data-delete-salary-condition]').forEach(button=>button.onclick=()=>{
      const index=conditions.findIndex(c=>c.id===button.dataset.deleteSalaryCondition),condition=conditions[index];
      if(!condition)return;
      const previous=conditions[index-1],since=condition.effectiveFrom==='0000-01-01'?'с начала работы':'с '+templateDate(condition.effectiveFrom);
      const end=conditions[index+1]?' до '+templateDate(conditions[index+1].effectiveFrom):'';
      const effect=previous?'Для этого периода будут действовать предыдущие условия.':'За дни без схемы начислений не будет.';
      confirmAction('Удалить схему зарплаты?',employee.name+' · '+since+end+'. '+effect+' Расчётные листы обновятся. Проведённые выплаты сохранятся.','Удалить схему',()=>{
        try{
          removeSalaryCondition(id,condition.id,actorId,conditions);
          render();salaryScheme(id);toast('Схема удалена. Расчёты обновлены.');
        }catch(error){toast(error.message);}
      });
    });
    $('#saveSalaryScheme').onclick=()=>{
      let before;
      try{
        const current=salaryEmployeeForChange(id,actorId,conditions);
        readDraft();
        const effectiveFrom=conditionEffectiveFrom||(conditions.at(-1)?.effectiveFrom==='0000-01-01'?'0000-01-01':'');
        if(effectiveFrom!=='0000-01-01'&&!validScheduleDate(effectiveFrom))throw Error('Укажите дату начала действия схемы.');
        const saved=validateSalaryScheme(rows,scale),snapshot={...saved,id:conditions.find(c=>c.effectiveFrom===effectiveFrom)?.id||uid(),effectiveFrom,reason:conditionReason};
        const changes=[...conditions.filter(c=>c.effectiveFrom!==effectiveFrom),snapshot].sort((a,b)=>a.effectiveFrom.localeCompare(b.effectiveFrom));
        before=beginOrderWrite();
        setSalaryConditions(current,changes);
        log('Изменена схема зарплаты '+current.name);
        finishOrderWrite(before);
        closeModal();render();toast('Схема зарплаты сохранена');
      }catch(error){if(before)cancelOrderWrite(before);toast(error.message);}
    };
  });
  draw();
}
function shiftHours(shift){
  const hours=(new Date(shift.date+'T'+shift.end)-new Date(shift.date+'T'+shift.start))/3600000;
  return Number.isFinite(hours)&&hours>0?hours:0;
}
function scheduledShiftHours(employeeId,from,to,branchId){return schedulePeriod(employeeId,from,to,branchId).workHours}
function salaryPlannedHours(employeeId,from,to,branchId){return schedulePeriod(employeeId,from,to,branchId).regularHours}
const salaryPartLabels={all:'Окладная часть и проценты',fixed:'Окладная часть',percent:'Проценты'};
function salaryPart(value){return value==='fixed'||value==='percent'?value:'all'}
function salaryPartIncludes(part,type){const percent=['sale','profit','progressive'].includes(type);return part==='all'||(part==='percent'?percent:!percent)}
function salaryPartsOverlap(a,b){a=salaryPart(a);b=salaryPart(b);return a==='all'||b==='all'||a===b}
function calculateSalaryResult(employeeId,from,to,branchId=ui.branch,{usePlannedHours=true,part='all'}={}){
  part=salaryPart(part);
  const employee=emp(employeeId),monthFrom=from.slice(0,8)+'01',monthDate=new Date(from.slice(0,7)+'-01T12:00:00');monthDate.setMonth(monthDate.getMonth()+1);monthDate.setDate(0);const monthTo=localDateKey(monthDate),plannedHours=salaryPlannedHours(employeeId,monthFrom,monthTo,branchId),segments=salarySegments(employeeId,from,to),lines=[],segmentSnapshots=[],progressiveDetails=[];
  for(const segment of segments){
    const condition=segment.condition,conditionEmployee={progressiveScale:condition.progressiveScale};
    const time=schedulePeriod(employeeId,segment.from,segment.to,branchId),scheduledHours=time.workHours,baseHours=time.paidHours,hourlyHours=time.paidHours;
    const tx=S.tx.filter(t=>(t.actorEmployee||t.employee)===employeeId&&t.branch===branchId&&localDateKey(t.date)>=segment.from&&localDateKey(t.date)<=segment.to&&isOperationalTx(t)),salesData=employeeSalesData(employeeId,branchId,segment.from,segment.to),scale=progressiveCommission(conditionEmployee,salesData),label=segments.length>1?' · '+date(segment.from)+' – '+date(segment.to):'';
    progressiveDetails.push(scale);
    for(const component of condition.salary){
      if(!salaryPartIncludes(part,component.type))continue;
      if(component.type==='profit'&&scale.scale.enabled)continue;
      const value=numericValue(component.value);
      const amount=component.type==='base'?value*(plannedHours?baseHours/plannedHours:0):component.type==='shift'?value*time.paidShifts:component.type==='hour'?value*hourlyHours:component.type==='sale'?value*salesData.salesAmount/100:component.type==='profit'?value*salesData.profitBase/100:component.type==='operation'?value*tx.filter(t=>t.order&&numericValue(t.amount)!==0).length:0;
      let note='';
      if(component.type==='base')note=plannedHours?`К оплате ${baseHours} из ${plannedHours} часов месячной нормы`:'Нет плановых смен за месяц — оклад пока не начислен';
      if(component.type==='hour')note=`К оплате ${hourlyHours} ч. по графику с изменениями`;
      if(component.type==='shift')note=`К оплате ${time.paidShifts} смен; сокращённая смена оплачивается полностью`;
      lines.push({name:salaryTypes[component.type]+label,type:component.type,amount:roundMoney(amount),...(note?{note:note+label}:{})});
    }
    if(scale.scale.enabled&&salaryPartIncludes(part,'progressive'))lines.push({name:salaryTypes.progressive+label,type:'progressive',amount:scale.amount});
    segmentSnapshots.push({from:segment.from,to:segment.to,conditionId:condition.id,effectiveFrom:condition.effectiveFrom,reason:condition.reason,salary:structuredClone(condition.salary),progressiveScale:structuredClone(condition.progressiveScale),hours:time.paidHours,scheduledHours,plannedHours,time:structuredClone(time),metrics:{sales:salesData.ordersCount,items:salesData.itemsCount,salesAmount:salesData.salesAmount,profit:salesData.profitBase,progressive:scale}});
  }
  const aggregate={sales:sum(segmentSnapshots.map(segment=>segment.metrics.sales)),items:sum(segmentSnapshots.map(segment=>segment.metrics.items)),salesAmount:sumMoney(segmentSnapshots.map(segment=>segment.metrics.salesAmount)),profit:sumMoney(segmentSnapshots.map(segment=>segment.metrics.profit))};
  const progressive=progressiveDetails.length===1?progressiveDetails[0]:{scale:{enabled:progressiveDetails.some(item=>item.scale.enabled)},metric:sum(progressiveDetails.map(item=>item.metric)),rate:null,base:sumMoney(progressiveDetails.map(item=>item.base)),amount:sumMoney(progressiveDetails.map(item=>item.amount)),segments:progressiveDetails};
  return {id:uid(),employee:employeeId,branch:branchId,from,to,part,total:roundMoney(sumMoney(lines.map(line=>line.amount))),lines,hours:sum(segmentSnapshots.map(segment=>segment.hours)),scheduledHours:sum(segmentSnapshots.map(segment=>segment.scheduledHours)),paidShifts:sum(segmentSnapshots.map(segment=>segment.time.paidShifts)),paidDaysOff:sum(segmentSnapshots.map(segment=>segment.time.paidDaysOff)),unpaidDaysOff:sum(segmentSnapshots.map(segment=>segment.time.unpaidDaysOff)),timeSource:'schedule',usePlannedHours:true,status:'approved',paid:0,conditions:segmentSnapshots,metrics:{...aggregate,progressive}};
}

function salaryRunHasPayment(run){
  return run.status==='paid'||run.status==='partial'||numericValue(run.paid)>0||
    S.tx.some(t=>t.kind==='salary'&&t.salaryRun===run.id&&t.amount<0&&isOperationalTx(t));
}
function salaryApprovalTarget(result){
  const overlapping=S.salaryRuns.filter(run=>run.employee===result.employee&&run.branch===result.branch&&run.from<=result.to&&run.to>=result.from&&salaryPartsOverlap(run.part,result.part));
  if(!overlapping.length)return null;
  const [run]=overlapping;
  if(overlapping.length!==1||run.from!==result.from||run.to!==result.to||salaryPart(run.part)!==salaryPart(result.part))throw Error('Период и часть зарплаты пересекаются с утверждённым листом. Пересчитайте существующий лист с его датами и выбранной частью.');
  return run;
}
function updatedSalaryRun(result,target){
  const paid=target.paid==null
    ?sumMoney(S.tx.filter(t=>t.kind==='salary'&&t.salaryRun===target.id&&t.amount<0&&isOperationalTx(t)).map(t=>-t.amount))
    :roundMoney(numericValue(target.paid));
  return {...target,...result,id:target.id,paid,status:paid>0?(paid>=result.total?'paid':'partial'):'approved',recalculations:[...(target.recalculations||[]),{date:now(),actor:ui.employee,total:target.total,paid,lines:structuredClone(target.lines||[]),metrics:structuredClone(target.metrics||{})}]};
}
function salaryPreviewMarkup(result){
  const progressive=result.metrics.progressive;
  const progressiveMarkup=salaryPart(result.part)!=='fixed'&&progressive.scale.enabled?`<div class="salary-progressive-preview"><strong>Прогрессивная шкала</strong><span>${progressive.rate===null?'Расчёт выполнен по сегментам':`Критерий: ${esc(progressiveBasisLabel(progressive.scale.basis))}`}</span>${progressive.rate===null?'':`<span>Показатель: ${progressive.scale.basis==='profit'||progressive.scale.basis==='sales'?money(progressive.metric):progressive.metric}</span><span>Ставка: ${progressive.rate}% · Комиссия: ${money(progressive.amount)}</span>`}</div>`:'';
  const rows=result.lines.map(line=>`<div class="setting-row"><span class="grow">${esc(line.name)}${line.note?`<small style="display:block">${esc(line.note)}</small>`:''}</span><strong>${money(line.amount)}</strong></div>`).join('');
  const timeMarkup=`По графику ${result.scheduledHours} ч. · К оплате ${result.hours} ч. / ${result.paidShifts||0} смен · Выходные: оплачиваемых ${result.paidDaysOff||0}, неоплачиваемых ${result.unpaidDaysOff||0}`;
  const percentMarkup=`Продажи ${money(result.metrics.salesAmount)} · Товары ${result.metrics.items} · База процента с прибыли ${money(result.metrics.profit)}`;
  return `<div class="notice"><strong>${salaryPartLabels[salaryPart(result.part)]}</strong><div>${[salaryPart(result.part)!=='percent'?timeMarkup:'',salaryPart(result.part)!=='fixed'?percentMarkup:''].filter(Boolean).join(' · ')}</div>${salaryPart(result.part)!=='fixed'?'<small style="display:block">Проценты по операциям сотрудника с учётом возвратов, доходов и расходов. Списание складского товара не уменьшает начисления сотруднику.</small>':''}</div>${progressiveMarkup}${rows}<div class="money-total"><span>Начислено</span><strong>${money(result.total)}</strong></div>`;
}
function salaryModal(runId=null){
  if(!isadmin())return toast('Зарплату рассчитывает администратор');
  const existing=runId?S.salaryRuns.find(run=>run.id===runId):null;
  if(runId&&(!existing||existing.branch!==ui.branch))return toast('Выберите филиал расчётного листа.');
  const actorId=ui.employee,branchId=ui.branch,day=localDateKey(new Date()),firstEmployee=existing?.employee||S.employees[0]?.id||'',monthStart=day.slice(0,8)+'01';
  const controls=`<div class="formgrid">${selectField('Сотрудник','salaryEmployee',S.employees.map(e=>[e.id,e.name]),firstEmployee)}${field('Начало периода','salaryFrom',existing?.from||monthStart,'date')}${field('Конец периода','salaryTo',existing?.to||day,'date')}${selectField('Часть зарплаты','salaryPart',Object.entries(salaryPartLabels),salaryPart(existing?.part))}</div><small class="muted">Окладная часть: оклад, часы, смены и фиксированная оплата операций. Проценты: с продаж, с прибыли и прогрессивная шкала.</small>`;
  modal('Расчёт зарплаты',`${controls}<div id="salaryResult" style="margin-top:20px"></div>`,`<button class="btn" id="calcSalary">Рассчитать</button><button class="btn primary" id="approveSalary" disabled>Утвердить расчёт</button>`,()=>{
    let result;
    const resultNode=$('#salaryResult'),approve=$('#approveSalary');
    if(existing)$('[name=salaryPart]').disabled=true;
    const calculate=()=>{
      if(!isadmin()||ui.employee!==actorId||ui.branch!==branchId)throw Error('Доступ или филиал изменился. Откройте расчёт заново.');
      const id=$('[name=salaryEmployee]').value,from=$('[name=salaryFrom]').value,to=$('[name=salaryTo]').value,part=salaryPart($('[name=salaryPart]').value||existing?.part);
      if(existing&&part!==salaryPart(existing.part))throw Error('Часть утверждённого листа нельзя изменить. Создайте отдельный расчёт.');
      if(!id)throw Error('Выберите сотрудника');
      if(!validScheduleDate(from)||!validScheduleDate(to)||from>to)throw Error('Проверьте период');
      if(from.slice(0,7)!==to.slice(0,7))throw Error('Для расчёта зарплаты выберите период в пределах одного месяца');
      const calculated=calculateSalaryResult(id,from,to,branchId,{part});
      if(!calculated.conditions.length)throw Error('На выбранный период нет действующей схемы зарплаты.');
      return calculated;
    };
    const draw=()=>{
      resultNode.innerHTML=salaryPreviewMarkup(result);
      approve.disabled=false;
      approve.textContent='Утвердить расчёт';
      try{
        const target=salaryApprovalTarget(result);
        if(target){
          approve.textContent='Обновить утверждённый расчёт';
          if(salaryRunHasPayment(target)){
            const difference=roundMoney(result.total-numericValue(target.paid));
            resultNode.insertAdjacentHTML('beforeend',`<div class="notice ${difference<0?'amber':''}">Уже выплачено ${money(target.paid)}. ${difference<0?'Переплата после пересчёта: '+money(-difference):'К доплате после пересчёта: '+money(difference)}. Проведённые выплаты сохранятся.</div>`);
          }
        }
      }catch(e){
        approve.disabled=true;
        resultNode.insertAdjacentHTML('beforeend',`<p class="formerror">${esc(e.message)}</p>`);
      }
    };
    $$('[name=salaryEmployee],[name=salaryFrom],[name=salaryTo],[name=salaryPart]').forEach(input=>input.onchange=()=>{result=null;resultNode.innerHTML='';approve.disabled=true});
    $('#calcSalary').onclick=()=>{
      try{result=calculate();draw();}catch(e){result=null;approve.disabled=true;resultNode.textContent=e.message;toast(e.message);}
    };
    approve.onclick=()=>{
      if(!result)return;
      let before;
      try{
        const fresh=calculate();
        if(JSON.stringify({...fresh,id:null})!==JSON.stringify({...result,id:null})){
          result=fresh;draw();return toast('Данные изменились. Проверьте обновлённый расчёт.');
        }
        const target=salaryApprovalTarget(result);
        before=beginOrderWrite();
        if(target)S.salaryRuns[S.salaryRuns.indexOf(target)]=updatedSalaryRun(result,target);
        else S.salaryRuns.push(result);
        log((target?'Обновлена утверждённая зарплата ':'Утверждена зарплата ')+emp(result.employee).name+': '+money(result.total));
        finishOrderWrite(before);
        closeModal();render();
      }catch(e){
        if(before)cancelOrderWrite(before);
        result=null;approve.disabled=true;resultNode.textContent=e.message;toast(e.message);
      }
    };
  });
}
function paySalary(id){
  if(!isadmin())return toast('Выплачивать зарплату может только администратор');
  const actorId=ui.employee,run=S.salaryRuns.find(run=>run.id===id);
  if(!run||run.branch!==ui.branch)return toast('Выберите филиал расчётного листа.');
  const remaining=roundMoney(numericValue(run.total)-numericValue(run.paid));
  if(remaining<=0)return toast('По этому листу нет суммы к выплате.');
  modal('Выплата зарплаты',`<p>${esc(emp(run.employee).name)} · ${salaryPartLabels[salaryPart(run.part)]}<br>${date(run.from)} – ${date(run.to)}. Остаток: ${money(remaining)}</p>${paymentsHTML(remaining,-1)}<div class="formerror" id="salaryError"></div>`,`<button class="btn primary" id="paySalary">Выплатить</button>`,()=>{
    bindPayments();
    $('#paySalary').onclick=()=>{
      let before;
      try{
        if(!isadmin()||ui.employee!==actorId)throw Error('Выплачивать зарплату может только администратор');
        if(!S.salaryRuns.includes(run)||ui.branch!==run.branch)return toast('Расчётный лист изменился. Откройте его заново.');
        const currentRemaining=roundMoney(numericValue(run.total)-numericValue(run.paid));
        const fresh=calculateSalaryResult(run.employee,run.from,run.to,run.branch,{usePlannedHours:Boolean(run.usePlannedHours),part:salaryPart(run.part)});
        if(fresh.total!==roundMoney(run.total)){
          throw Error('Начисление изменилось с '+money(run.total)+' до '+money(fresh.total)+'. Обновите расчётный лист перед выплатой.');
        }
        const amount=paymentTotal();
        if(amount<=0||amount>currentRemaining)throw Error('Сумма превышает остаток или не заполнена');
        const parts=readPayments(amount,-1);
        before=beginOrderWrite();
        addTx('Зарплата: '+emp(run.employee).name+' · '+salaryPartLabels[salaryPart(run.part)],'salary',-amount,parts,null,{employee:run.employee,salaryRun:run.id,salaryPart:salaryPart(run.part)});
        run.paid=roundMoney(numericValue(run.paid)+amount);
        run.status=run.paid>=run.total?'paid':'partial';
        finishOrderWrite(before);
        closeModal();render();
      }catch(e){
        if(before)cancelOrderWrite(before);
        $('#salaryError').textContent=e.message;
      }
    };
  });
}
function templateTextToHtml(text){return esc(String(text??'')).replace(/\r\n?/g,'\n').split('\n').map(line=>line||'<br>').join('<br>')}
function templatePlainText(html){const box=document.createElement('div');box.innerHTML=String(html??'');return (box.innerText||box.textContent||'').replace(/\u00a0/g,' ').trim()}
function templateFormatSource(html){
  const root=document.createElement('div');root.innerHTML=String(html??'');
  const blocks=new Set(['DIV','P','H1','H2','H3','H4','H5','H6','BLOCKQUOTE','PRE','UL','OL','LI','TABLE','CAPTION','COLGROUP','COL','THEAD','TBODY','TFOOT','TR','TD','TH','HR']);
  const format=(element,depth)=>{
    const indent='  '.repeat(depth),outer=element.outerHTML;
    // Preserve whitespace-sensitive content and mixed inline runs byte for byte.
    if(['PRE','CODE'].includes(element.tagName)||/^(pre|break-spaces)/.test(element.style.whiteSpace)||!element.childNodes.length)return indent+outer;
    const opening=element.cloneNode(false).outerHTML.replace(/<\/[^>]+>$/,'');
    const children=[...element.childNodes],structural=children.every(node=>node.nodeType===3?!node.textContent.trim():node.nodeType===1&&blocks.has(node.tagName));
    if(structural)return indent+opening+'\n'+children.filter(node=>node.nodeType===1).map(node=>format(node,depth+1)).join('\n')+'\n'+indent+'</'+element.tagName.toLowerCase()+'>';
    if(blocks.has(element.tagName)&&!element.querySelector('pre,code,[style*="white-space"]'))return indent+opening+'\n'+indent+'  '+element.innerHTML.replace(/^\n[ \t]*|\n[ \t]*$/g,'')+'\n'+indent+'</'+element.tagName.toLowerCase()+'>';
    return indent+outer;
  };
  const children=[...root.childNodes];
  // A fragment with top-level inline text must keep its significant separators.
  if(children.some(node=>node.nodeType===3&&node.textContent.trim()||node.nodeType===1&&!blocks.has(node.tagName)))return root.innerHTML;
  return children.filter(node=>node.nodeType===1).map(node=>format(node,0)).join('\n');
}
function templateSanitizeStyle(value){
  const allowed=['color','background-color','font-family','font-size','font-weight','font-style','text-align','text-decoration','line-height','margin','margin-top','margin-right','margin-bottom','margin-left','padding','padding-top','padding-right','padding-bottom','padding-left','border','border-top','border-right','border-bottom','border-left','border-collapse','border-width','border-style','border-color','table-layout','width','min-width','max-width','height','vertical-align','white-space','text-indent','letter-spacing','word-spacing','page-break-before','page-break-after','page-break-inside','break-before','break-after','break-inside'];
  return String(value||'').split(';').map(part=>{const index=part.indexOf(':');if(index<1)return '';const property=part.slice(0,index).trim().toLowerCase(),raw=part.slice(index+1).trim();if(!allowed.includes(property)||!raw||/[<>]/.test(raw)||/url\s*\(|expression\s*\(|@import/i.test(raw))return '';return property+':'+raw.replace(/["']/g,'');}).filter(Boolean).join('; ');
}
function templateSafeUrl(value,kind){
  const url=String(value||'').trim();
  if(!url||/^(?:javascript|vbscript|file):/i.test(url)||/^data:(?!image\/(?:png|jpe?g|gif|webp);)/i.test(url))return '';
  if(kind==='href')return /^(?:https?:|mailto:|tel:|#|\/|\.\/)/i.test(url)?url:'';
  return /^(?:data:image\/(?:png|jpe?g|gif|webp);|blob:|\/|\.\/)/i.test(url)?url:'';
}
function templateNormalizeTableCells(root){
  const blockTags='p,div,h1,h2,h3,h4,h5,h6,blockquote,pre,li';
  root.querySelectorAll('td,th').forEach(cell=>{
    const blocks=[...cell.querySelectorAll(blockTags)];
    const lines=blocks.length?blocks.filter(block=>!block.querySelector(blockTags)):[cell];
    lines.forEach(line=>{
      // Empty paragraphs copied from documents have no caret position in Chromium.
      // A line break keeps the cell editable without adding spaces to its value.
      if(!line.textContent.trim()&&!line.querySelector('br,img,hr,table'))line.appendChild(line.ownerDocument.createElement('br'));
    });
  });
}
function templateNormalizeTextMetrics(root){
  const blocks='p,div,h1,h2,h3,h4,h5,h6,li,blockquote,td,th';
  root.querySelectorAll(blocks).forEach(block=>{
    if(block.querySelector(blocks)||block.style.fontSize)return;
    const runs=[];
    const visit=node=>{
      if(node.nodeType===3&&node.textContent.trim()){
        let size='',family='';
        for(let parent=node.parentElement;parent&&parent!==block;parent=parent.parentElement){
          size||=parent.style.fontSize;family||=parent.style.fontFamily;
        }
        runs.push({size,family});
      }else if(node.nodeType===1)[...node.childNodes].forEach(visit);
    };
    [...block.childNodes].forEach(visit);
    // Word/browser pastes often size every span but leave the paragraph at the
    // editor's larger default. Its invisible line box must use the same metrics.
    const first=runs[0];
    if(first&&/^\d+(?:\.\d+)?(?:px|pt)$/.test(first.size)&&runs.every(run=>run.size===first.size)){
      block.style.fontSize=first.size;
      if(first.family&&!block.style.fontFamily&&runs.every(run=>run.family===first.family))block.style.fontFamily=first.family;
    }
  });
}
function templateSanitizeHtml(html){
  const raw=String(html??''),allowedTags=new Set(['p','br','strong','b','em','i','u','s','del','ul','ol','li','h1','h2','h3','h4','h5','h6','blockquote','pre','code','table','caption','colgroup','col','thead','tbody','tfoot','tr','th','td','span','div','a','img','hr','sub','sup']),allowedAttrs=new Set(['class','title','colspan','rowspan','span','scope','href','target','rel','src','alt','width','height','style']);
  if(typeof DOMParser==='undefined')return raw.replace(/<!--[\s\S]*?-->/g,'').replace(/<\/?(?:script|style|iframe|object|embed|link|meta|svg|math)[^>]*>/gi,'').replace(/\son[a-z-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/\s(?:srcdoc|formaction|xlink:href)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'').replace(/\s(?:href|src)\s*=\s*(?:"(?:javascript|vbscript|data:text)[^"]*"|'(?:javascript|vbscript|data:text)[^']*'|(?:javascript|vbscript|data:text)[^\s>]*)/gi,'').replace(/<\/?(?!\/?(?:p|br|strong|b|em|i|u|s|del|ul|ol|li|h[1-6]|blockquote|pre|code|table|thead|tbody|tfoot|tr|th|td|span|div|a|img|hr|sub|sup)(?:\s|\/?>))[^>]+>/gi,'');
  const doc=new DOMParser().parseFromString(`<div>${raw}</div>`,'text/html'),root=doc.body.firstElementChild||doc.body;
  root.querySelectorAll('script,style,iframe,object,embed,link,meta,svg,math,form,input,button,textarea,select').forEach(el=>el.remove());
  root.querySelectorAll('*').forEach(el=>{
    const tag=el.tagName.toLowerCase();
    if(!allowedTags.has(tag)){el.replaceWith(...el.childNodes);return;}
    [...el.attributes].forEach(attribute=>{
      const name=attribute.name.toLowerCase();
      if(!allowedAttrs.has(name)||/^on/i.test(name)||name==='srcdoc'||name==='formaction'||name==='xlink:href'){el.removeAttribute(attribute.name);return;}
      if(name==='style'){const style=templateSanitizeStyle(attribute.value);if(style)el.setAttribute('style',style);else el.removeAttribute('style');return;}
      if(name==='href'||name==='src'){const safe=templateSafeUrl(attribute.value,name);if(safe)el.setAttribute(name,safe);else el.removeAttribute(attribute.name);return;}
      if(name==='target'&&attribute.value!=='_blank'&&attribute.value!=='_self')el.removeAttribute(attribute.name);
    });
    if(tag==='a'&&el.getAttribute('target')==='_blank')el.setAttribute('rel','noopener noreferrer');
    if(tag==='img'&&!el.getAttribute('alt'))el.setAttribute('alt','');
  });
  templateNormalizeTableCells(root);
  templateNormalizeTextMetrics(root);
  return root.innerHTML;
}
const TEMPLATE_OPERATION_FIELDS=[
  ['дата-финансовой-операции','Дата финансовой операции'],
  ['время-финансовой-операции','Дата и время финансовой операции'],
  ['сумма-финансовой-операции','Сумма финансовой операции'],
  ['сумма-финансовой-операции-прописью','Сумма финансовой операции прописью'],
  ['вид-финансовой-операции','Вид финансовой операции'],
  ['основание-финансовой-операции','Название и основание операции'],
  ['способ-финансовой-операции','Способы оплаты и суммы'],
  ['сотрудник-финансовой-операции','Ответственный за финансовую операцию'],
  ['автор-финансовой-операции','Сотрудник, проводивший операцию'],
  ['филиал-финансовой-операции','Филиал финансовой операции']
];
const TEMPLATE_MANUAL_FIELDS=[
  {keys:['льготный-срок'],label:'Льготный срок, дней',type:'days',defaultValue:(o,b)=>b.graceDays},
  {keys:['окончание-льготного-срока'],label:'Окончание льготного срока',type:'date',defaultValue:(o,b)=>b.graceEnd},
  {keys:['сумма-процентов-в-день-льготный-срок','сумма-процентов-в-день-льготный-срок-размен'],label:'Плата за день в льготный срок, ₽',type:'money',defaultValue:(o,b)=>b.graceDaily},
  {keys:['сумма-продления','сумма-продления-размен'],label:'Сумма продления, ₽',type:'money',defaultValue:o=>o.extensionAmount}
];
function templateCatalog(){
  const groups=[
    ['Документ',[
      ['номер-заказа','Номер заказа','Номер карточки заказа.'],['номер-договора','Номер договора','Совпадает с номером заказа; отдельной нумерации договоров нет.'],['номер-документа','Номер документа','Совпадает с номером заказа.'],
      ['тип-заказа','Тип заказа','Скупка, комиссия или реализация.'],['дата-документа','Дата документа','Дата формирования печатной формы.'],['дата-заказа','Дата создания заказа','Дата из карточки заказа.'],
      ['сумма-заказа','Сумма заказа','Сумма выбранных товаров: для скупки и комиссии — сумма приёма, для реализации — цена на витрине. Фактическая продажа подставляется отдельной переменной.'],['сумма-заказа-прописью','Сумма заказа прописью','Та же сумма выбранных товаров, рубли словами и копейки цифрами.'],
      ['дата-операции','Дата заказа (старое имя)','Совместимость с прежними шаблонами: дата создания заказа.'],['сумма-операции','Сумма заказа (старое имя)','Совместимость с прежними шаблонами: то же значение, что {сумма-заказа}, без выбора операции.'],['сумма-операции-прописью','Сумма заказа прописью (старое имя)','Совместимость с прежними шаблонами: то же значение, что {сумма-заказа-прописью}.'],['основание-операции','Тип и номер заказа','Тип заказа и его номер; заполняется из карточки заказа.'],
      ['статус-заказа','Статус заказа','Текущее состояние заказа.'],['дата-закрытия-заказа','Дата закрытия заказа','Пусто для заказа в работе.'],
      ['комментарии-заказа','Комментарии к заказу','Сохранённые комментарии к карточке.'],['пометки-заказа','Пометки заказа','Список меток из карточки заказа.'],['цвет-заказа','Цвет заказа','Код цвета из карточки заказа.']
    ]],
    ['Компания',[
      ['название-организации','Название организации','Настройки → Филиалы → Организация.'],['директор-организации','Директор','Настройки филиала заказа.'],['юридический-адрес','Юридический адрес','Юридический адрес в настройках филиала.'],['инн','ИНН','Настройки филиала заказа.'],['кпп','КПП','Настройки филиала заказа.'],['огрн','ОГРН','Настройки филиала заказа.'],['окпо','ОКПО','Настройки филиала заказа.'],['основание-действия','Основание полномочий','Настройки филиала заказа.']
    ]],
    ['Филиал',[
      ['название-филиала','Название филиала','Филиал, которому принадлежит заказ.'],['адрес-филиала','Адрес филиала','Настройки филиала заказа.'],['телефон-филиала','Телефон филиала','Настройки филиала заказа.'],['город-филиала','Город филиала','Настройки филиала заказа.'],['регион-филиала','Регион филиала','Настройки филиала заказа.']
    ]],
    ['Клиент',[
      ['клиент-фио','ФИО клиента'],['телефон-клиента','Телефон клиента'],['клиент-дата-рождения','Дата рождения'],['адрес-клиента','Адрес регистрации'],['адрес-проживания-клиента','Адрес проживания'],
      ['тип-и-номер-личного-документа','Паспорт: тип, серия и номер'],['документ-клиента','Тип документа'],['номер-личного-документа','Серия и номер паспорта'],['серия-паспорта','Серия паспорта'],['номер-паспорта','Номер паспорта'],['почта-клиента','Электронная почта клиента','Электронная почта из дополнительного поля клиента.'],['дата-выдачи-личного-документа','Дата выдачи паспорта'],['личный-документ-выдан','Кем выдан паспорт'],['код-подразделения','Код подразделения'],
      ['организация-клиента','Организация клиента'],['инн-клиента','ИНН клиента'],['кпп-клиента','КПП клиента'],['огрн-клиента','ОГРН клиента'],['юридический-адрес-клиента','Юридический адрес клиента'],['почтовый-адрес-клиента','Почтовый адрес клиента'],['представитель-клиента','Представитель клиента'],['основание-полномочий-клиента','Основание полномочий клиента'],['расчетный-счет-клиента','Расчётный счёт клиента'],['банк-клиента','Банк / БИК / корсчёт клиента'],
      ['тип-клиента','Тип клиента'],['источник-клиента','Источник клиента'],['нет-телефона-клиента','Нет телефона','Да или нет по отметке в карточке.'],
      ['дополнительная-информация-клиента','Дополнительная информация'],['предупреждение-клиента','Предупреждение'],
      ['вложения-клиента','Вложения клиента','Названия прикреплённых файлов. Для вставки самих фотографий используйте {фотографии-клиента}.']
    ].map(([key,label,description])=>[key,label,description||'Паспорт, адрес или реквизиты в карточке клиента.'])],
    ['Устройство',[
      ['название-товара','Наименование товаров'],['категория-товара','Категория товаров'],['серийный-номер','Серийные номера'],['описание-товара','Описание и комплектация'],['характеристики-товара','Характеристики'],['место-хранения','Место хранения'],['состояние-товара','Статус товаров'],['цена-приёма','Сумма приёма','Сумма скупки или выплаты по комиссии выбранных товаров. Для реализации используется аванс.'],['цена-на-витрине','Цена на витрине','Сумма цен на витрине выбранных товаров.'],['цена-продажи-числом','Фактическая сумма продажи','Только проведённые продажи выбранных товаров, без возвращённых и сторнированных. Части комплекта без отдельной цены не распределяются.'],['цена-продажи-прописью','Сумма продажи прописью','Фактическая сумма продажи словами.'],
      ['ответственный-за-товар','Ответственный за товар'],['филиал-товара','Филиал товара'],['внутренний-комментарий-товара','Предупреждение товара'],
      ['количество-в-позиции','Количество в позиции, шт.'],['остаток-товара','Доступный остаток, шт.'],['продано-товара','Продано, шт.'],
      ['возвращено-покупателем-товара','Возвращено покупателем, шт.','Сумма проведённых возвратов от покупателя в штуках по выбранным позициям.'],
      ['выдано-клиенту-товара','Выдано клиенту, шт.'],['списано-товара','Списано, шт.'],
      ['цена-приёма-за-штуку','Сумма приёма за штуку'],['цена-на-витрине-за-штуку','Цена на витрине за штуку']
    ].map(([key,label,description])=>[key,label,description||'Из выбранных для документа товаров; несколько значений перечисляются через точку с запятой.'])],
    ['Реализация',[
      ['предварительная-выплата','Предварительная выплата (аванс)','Фактически выплаченные авансы за выбранные товары. Возврат аванса показан отдельно.'],['предварительная-выплата-прописью','Аванс прописью','Выплаченный аванс словами.'],['возвращенный-аванс','Возвращённый аванс','Проведённые возвраты аванса по выбранным товарам.'],['остаток-аванса','Остаток аванса','Выданные авансы минус их возвраты по выбранным товарам.'],
      ['вознаграждение-комиссионера','Условия вознаграждения','Процент от продажи либо фиксированная сумма за товар. При разных условиях перечисляются товары.'],['вознаграждение-комиссионера-процент','Вознаграждение, %','Число без знака %. Заполняется при одинаковом проценте у выбранных товаров.'],['вознаграждение-комиссионера-сумма','Фиксированное вознаграждение, ₽','Сумма фиксированных ставок выбранных товаров; при процентных или смешанных условиях — пусто.'],['тип-комиссии','Вид вознаграждения','Процент от продажи, фиксированная сумма или смешанные условия.'],
      ['цена-вознаграждения-числом','Фактическое вознаграждение, ₽','Сумма комиссии магазина из проведённых продаж выбранных товаров. До продажи — 0.'],['цена-вознаграждения-прописью','Вознаграждение прописью','Фактическое вознаграждение словами.'],['сумма-клиенту-за-реализацию','Доля клиента от продаж','Выручка выбранных товаров минус фактическое вознаграждение, до зачёта авансов.'],['остаток-выплаты-клиенту','Остаток к выплате по заказу','По всему заказу: доля клиента минус авансы и выплаты с учётом возврата переплаты.'],['выплачено-клиенту-за-реализацию','Выплачено после продажи','Проведённые выплаты клиенту за реализацию по всему заказу; авансы отдельно.'],['срок-реализации','Срок реализации, дней','Срок реализации выбранных товаров в днях.'],['дата-окончания-реализации','Окончание срока реализации','Дата приёма каждого выбранного товара плюс его срок реализации.']
    ]],
    ['Комиссия',[
      ['дата-займа','Начало комиссии','Дата начала из заказа типа «Комиссия».'],['дата-возврата-займа','Окончание комиссии','Дата окончания из заказа типа «Комиссия».'],['срок-займа','Срок комиссии, дней','Период между началом и окончанием; неполные сутки округляются вверх.'],['сумма-займа','Сумма выплаты при приёме','Сумма приёма выбранных товаров в заказе типа «Комиссия».'],['тариф-комиссии','Тариф, ₽ / сутки','Текущий тариф на весь заказ.'],['начислено-комиссии','Всего начислено','Начисления по всему заказу с учётом продлений и изменения тарифа.'],['оплачено-комиссии','Оплачено начислений','Зачтённые оплаты начислений по всему заказу.'],['остаток-комиссии','Начисления к оплате','Неоплаченные начисления по всему заказу.'],['сумма-выкупа','К оплате при выдаче','Остаток основной суммы выбранных товаров плюс все неоплаченные начисления заказа.'],
      ['остаток-тела-займа','Остаток тела займа','Сумма невозвращённого займа по выбранным товарам, без начислений.']
    ]],
    ['Финансы',[
      ['сумма-приёма-руб','Сумма приёма без знака валюты','Сумма выбранных товаров скупки или комиссии для строки с напечатанным словом «рублей».'],
      ['ставка-за-день-руб','Тариф за день без знака валюты','Тариф из условий комиссии. Для скупки без заданных условий строка останется пустой.'],
      ['сумма-скупки','Сумма скупки','Сумма приёма выбранных товаров в заказе типа «Скупка».'],['сумма-скупки-прописью','Сумма скупки прописью','Сумма скупки словами.'],['сумма-расхода-числом','Расходы по заказу','Сумма проведённых операций «Расход» по всему заказу. Выплаты за товар, авансы и возвраты сюда не входят.'],['сумма-расхода-прописью','Расходы по заказу прописью','Те же операции «Расход», рубли словами и копейки цифрами.'],
      ['сумма-дохода-числом','Дополнительный доход по заказу','Сумма проведённых операций «Доход» по всему заказу.'],
      ['сумма-дохода-прописью','Дополнительный доход прописью','Проведённый дополнительный доход в рублях и копейках.'],
      ['сумма-возврата-покупателю','Возвращено покупателям','Общая сумма возвратов покупателям по заказу.'],
      ['валюта1','Валюта','Рубли (руб.).']
    ]],
    ['Финансовая операция',TEMPLATE_OPERATION_FIELDS.map(([key,label])=>[key,label,'Выберите операцию при формировании документа.'])],
    ['Таблицы',[
      ['таблица-товаров','Таблица товаров','Выбранные товары, серийные номера и суммы.'],
      ['количество-товаров','Общее количество, шт.','Сумма единиц во всех выбранных позициях.'],
      ['количество-позиций','Количество позиций','Число выбранных строк товаров, независимо от размера партии.'],
      ['список-товаров','Список товаров','Наименования выбранных товаров.']
    ]],
    ['Сотрудник',[
      ['сотрудник','Ответственный сотрудник','Ответственный из заказа.'],['сотрудник-фио','ФИО сотрудника','Полное имя ответственного из заказа.'],['сотрудник-коротко','Фамилия и инициалы','Фамилия и инициалы ответственного.']
    ]],
    ['Фото',[
      ['фото-товара','Первое фото товара','Первое прикреплённое фото среди выбранных товаров.'],['изображения-товаров','Все фото товаров','Прикреплённые фотографии выбранных товаров.'],
      ['фотографии-клиента','Фотографии клиента','Прикреплённые изображения из карточки клиента.']
    ]]
  ];
  const custom=S.fields.filter(f=>f.type!=='section'&&!f.archived).map(f=>['поле-'+f.id,f.label||f.name,'Пользовательское поле: '+(f.scope==='client'?'клиент':f.scope==='order'?'заказ':'товар')+'.']);
  if(custom.length)groups.push(['Поля CRM',custom]);
  return groups;
}
const TEMPLATE_LEGACY_KEYS=['номер-договора-реализации','номер-договора-скупки','процент-комиссии','сумма-комиссии','сумма-выкупа-размен','сумма-займа-размен','сумма-расхода-числом-размен','серия-билета','серия-договора-скупки','ИНН','КПП','ОГРН','штрихкод'];
function templateVariableGroupsHtml(){return templateCatalog().map(([name,items],i)=>`<details class="template-variable-group" ${i===0||name==='Реализация'?'open':''}><summary>${esc(name)}<span class="muted">${items.length}</span></summary><div class="template-variable-list">${items.map(([key,label,description])=>`<button type="button" class="template-variable-btn" data-template-variable="${esc(key)}" title="${esc(description)}" aria-label="${esc(label)} {${esc(key)}}"><span>${esc(label)}</span><code>{${esc(key)}}</code><small>${esc(description||'')}</small></button>`).join('')}</div></details>`).join('')}

const TEMPLATE_FONT_SIZES=[8,10,12,16,18,20,24];
function templateToolbarHtml(){const cmd=(command,label,value='',title=label)=>`<button type="button" class="template-tool" data-editor-command="${command}" ${value?`data-editor-value="${esc(value)}"`:''} title="${esc(title)}" aria-label="${esc(title)}">${label}</button>`;return `<div class="template-toolbar" role="toolbar" aria-label="Форматирование шаблона"><div class="template-tool-group">${cmd('undo','↶','', 'Отменить')}${cmd('redo','↷','', 'Повторить')}</div><div class="template-tool-group"><select data-editor-command="fontName" title="Шрифт" aria-label="Шрифт"><option value="Arial">Arial</option><option value="Times New Roman">Times New Roman</option><option value="Georgia">Georgia</option><option value="Verdana">Verdana</option></select><select data-editor-command="fontSize" title="Размер" aria-label="Размер">${TEMPLATE_FONT_SIZES.map(px=>`<option value="${px}" ${px===16?'selected':''}>${px} px</option>`).join('')}</select><select data-editor-command="formatBlock" title="Стиль текста" aria-label="Стиль текста"><option value="p">Обычный</option><option value="h1">Заголовок 1</option><option value="h2">Заголовок 2</option><option value="h3">Заголовок 3</option><option value="blockquote">Цитата</option></select><select data-editor-lineheight title="Межстрочный интервал" aria-label="Межстрочный интервал"><option value="1">1.0</option><option value="1.15" selected>1.15</option><option value="1.5">1.5</option><option value="2">2.0</option></select></div><div class="template-tool-group">${cmd('justifyLeft',ico('alignLeft'),'', 'По левому краю')}${cmd('justifyCenter',ico('alignCenter'),'', 'По центру')}${cmd('justifyRight',ico('alignRight'),'', 'По правому краю')}${cmd('justifyFull',ico('alignJustify'),'', 'По ширине')}</div><div class="template-tool-group">${cmd('bold','B','', 'Жирный')}${cmd('italic','I','', 'Курсив')}${cmd('underline','U','', 'Подчёркивание')}${cmd('strikeThrough','S','', 'Зачёркивание')}${cmd('superscript','x²','', 'Верхний индекс')}${cmd('subscript','x₂','', 'Нижний индекс')}</div><div class="template-tool-group">${cmd('insertUnorderedList','•','', 'Маркированный список')}${cmd('insertOrderedList','1.','', 'Нумерованный список')}${cmd('outdent','←','', 'Уменьшить отступ')}${cmd('indent','→','', 'Увеличить отступ')}${cmd('insertHorizontalRule','―','', 'Горизонтальная линия')}${cmd('removeFormat','×','', 'Очистить форматирование')}</div><div class="template-tool-group"><label class="template-color" title="Цвет текста"><span>A</span><input type="color" data-editor-color="foreColor" value="#182438" aria-label="Цвет текста"></label><label class="template-color" title="Цвет фона"><span>▰</span><input type="color" data-editor-color="hiliteColor" value="#ffff00" aria-label="Цвет фона"></label><button type="button" class="template-tool" data-editor-insert="table" title="Вставить таблицу" aria-label="Вставить таблицу">▦</button><button type="button" class="template-tool" data-editor-insert="image" title="Вставить изображение" aria-label="Вставить изображение">▧</button><button type="button" class="template-tool" data-editor-insert="link" title="Вставить ссылку" aria-label="Вставить ссылку">↗</button><button type="button" class="template-tool" id="templateSourceButton" title="Исходный код" aria-label="Исходный код">&lt;/&gt; Исходный код</button></div></div>`}
function templateListRow(t,index){
  const reorder=can('templateEdit')&&S.templates.length>1;
  const step=(up,disabled)=>`<button type="button" class="iconbtn template-step ${up?'up':'down'}" data-template-step="${up?-1:1}" title="${up?'Поднять выше':'Опустить ниже'}" aria-label="${esc((up?'Поднять выше':'Опустить ниже')+' — '+t.name)}" ${disabled?'disabled':''}>${ico('chevron')}</button>`;
  return `<div class="template-list-row" data-template-row="${index}" ${reorder?'draggable="true"':''}>
    ${reorder?`<div class="template-order-controls">${step(true,index===0)}<span class="template-drag-grip" title="Перетащите шаблон" aria-hidden="true">⠿</span>${step(false,index===S.templates.length-1)}</div>`:''}
    <button type="button" class="templatebtn ${index===ui.template?'active':''}" data-template="${index}" aria-pressed="${index===ui.template}">${ico('doc')}<strong>${esc(t.name)}</strong><small>${types[t.type]||'Назначение вручную'}</small></button>
    ${can('templateDelete')?`<button type="button" class="iconbtn danger template-delete" data-delete-template="${index}" title="Удалить шаблон" aria-label="Удалить шаблон">${ico('trash')}</button>`:''}</div>`;
}
function templatesPage(){let t=S.templates[ui.template];return head('Печатные формы','Шаблоны документов с форматированием и переменными',can('templateEdit')?`<button class="btn primary" data-action="newTemplate">${ico('plus')} Добавить шаблон</button>`:'')+`<div class="templates-layout"><div class="card template-list-card" style="padding:0;height:fit-content">${S.templates.map(templateListRow).join('')}</div><div>${t?`<div class="settings-toolbar"><div><h2>${esc(t.name)}</h2><small>${types[t.type]||'Назначение вручную'}</small></div>${can('templateEdit')?`<button class="btn" id="editTemplate">${ico('edit')} Редактировать</button>`:''}</div><div class="paper template-preview">${t.html?templateSanitizeHtml(t.html):templateTextToHtml(t.text)}</div>`:'<div class="empty">Добавьте первый шаблон</div>'}</div></div>`}
function moveTemplate(template,target,after){
  if(!sessionAuthenticated||!requirePermission('templateEdit'))return false;
  const list=S.templates,from=list.indexOf(template),targetIndex=list.indexOf(target);
  if(from<0||targetIndex<0||from===targetIndex)return false;
  const to=targetIndex+(after?1:0)-(from<targetIndex?1:0);
  if(from===to)return false;
  const selected=list[ui.template];
  let before;
  try{
    before=beginOrderWrite();
    list.splice(from,1);list.splice(to,0,template);
    log('Шаблон «'+template.name+'» перемещён на место '+(to+1));
    finishOrderWrite(before);
  }catch(error){if(before)cancelOrderWrite(before);toast(error.message,true);return false;}
  ui.template=Math.max(0,list.indexOf(selected));render();
  toast('Шаблон на месте '+(to+1)+' из '+list.length);
  return true;
}
function bindTemplateOrdering(){
  const rows=$$('[data-template-row][draggable="true"]');
  if(rows.length<2)return;
  const records=S.templates.slice(),list=rows[0].parentElement;
  const record=row=>records[Number(row.dataset.templateRow)];
  let dragged=null,marked=null,after=false;
  function mark(row,y){
    marked?.classList.remove('drop-before','drop-after');marked=null;
    if(!row||row===dragged||row.parentElement!==list)return;
    const bounds=row.getBoundingClientRect();
    after=y>=bounds.top+bounds.height/2;marked=row;
    row.classList.add(after?'drop-after':'drop-before');
  }
  function finish(commit){
    const source=dragged,destination=marked,below=after;
    dragged?.classList.remove('is-dragging');dragged=null;mark(null,0);
    if(commit&&source&&destination)moveTemplate(record(source),record(destination),below);
  }
  rows.forEach((row,index)=>{
    let pointer=null;
    row.ondragstart=e=>{
      if(pointer!==null||e.target.closest('.template-step,.template-delete')){e.preventDefault();return;}
      dragged=row;row.classList.add('is-dragging');
      if(e.dataTransfer){e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(index));}
    };
    row.ondragover=e=>{if(dragged){e.preventDefault();if(e.dataTransfer)e.dataTransfer.dropEffect='move';mark(row,e.clientY);}};
    row.ondrop=e=>{if(dragged){e.preventDefault();mark(row,e.clientY);finish(true);}};
    row.ondragend=()=>finish(false);
    row.querySelectorAll('[data-template-step]').forEach(button=>button.onclick=()=>{
      const step=Number(button.dataset.templateStep),next=index+step;
      if(moveTemplate(records[index],records[next],step>0)){
        const updated=$$('[data-template-row]')[next];
        const nextButton=updated?.querySelector('[data-template-step="'+step+'"]:not(:disabled)')||updated?.querySelector('[data-template-step]:not(:disabled)');
        nextButton?.focus();
      }
    });
    const grip=row.querySelector('.template-drag-grip');
    grip.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      e.preventDefault();pointer=e.pointerId;grip.setPointerCapture(pointer);
      dragged=row;row.classList.add('is-dragging');
    };
    const pointerTarget=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-template-row]');
    grip.onpointermove=e=>{
      if(pointer!==e.pointerId)return;
      const bounds=list.getBoundingClientRect();
      if(list.scrollHeight>list.clientHeight){
        if(e.clientY<bounds.top+28)list.scrollTop-=14;
        if(e.clientY>bounds.bottom-28)list.scrollTop+=14;
      }
      mark(pointerTarget(e),e.clientY);
    };
    grip.onpointerup=e=>{
      if(pointer!==e.pointerId)return;
      pointer=null;mark(pointerTarget(e),e.clientY);finish(true);
    };
    grip.onlostpointercapture=grip.onpointercancel=()=>{if(pointer!==null){pointer=null;finish(false);}};
  });
}
function deleteTemplate(index){
  if(!requirePermission('templateDelete'))return;
  const template=S.templates[index];if(!template)return;
  confirmAction('Удалить шаблон','Шаблон «'+template.name+'» будет удалён.','Удалить',()=>{if(!requirePermission('templateDelete')||S.templates[index]!==template)return;S.templates.splice(index,1);ui.template=Math.max(0,Math.min(ui.template,S.templates.length-1));log('Удалён шаблон «'+template.name+'»');persist();render();toast('Шаблон удалён')});
}
function bindTemplates(){bindTemplateOrdering();$$('[data-template]').forEach(b=>b.onclick=()=>{ui.template=+b.dataset.template;render()});$$('[data-delete-template]').forEach(b=>b.onclick=e=>{e.stopPropagation();deleteTemplate(+b.dataset.deleteTemplate)});if($('#editTemplate'))$('#editTemplate').onclick=()=>addTemplate(ui.template)}
function templateEditorNormalizeFonts(root){
  const sizes=Object.fromEntries(TEMPLATE_FONT_SIZES.map((px,i)=>[i+1,px+'px']));
  root.querySelectorAll('font').forEach(font=>{
    const span=document.createElement('span');
    const face=font.getAttribute('face'),size=font.getAttribute('size'),color=font.getAttribute('color'),bg=font.getAttribute('bgcolor');
    span.style.cssText=templateSanitizeStyle(font.getAttribute('style'));
    if(face)span.style.fontFamily=face;
    if(size)span.style.fontSize=sizes[size]||size;
    if(color)span.style.color=color;
    if(bg)span.style.backgroundColor=bg;
    span.append(...font.childNodes);
    font.replaceWith(span);
  });
}
function templateEditorHtml(editor){
  const copy=editor.cloneNode(true);
  templateEditorNormalizeFonts(copy);
  return templateSanitizeHtml(copy.innerHTML);
}

function addTemplate(index){if(!requirePermission('templateEdit'))return;let isNew=index===undefined,t=isNew?{name:'Новый документ',type:'buy',text:'ДОКУМЕНТ № {номер-заказа}\nДата: {дата-операции}\nКлиент: {клиент-фио}\nТелефон: {телефон-клиента}\n\n{таблица-товаров}\n\nСотрудник: {сотрудник}\nПодпись: __________________'}:S.templates[index],initialHtml=templateSanitizeHtml(t.html||templateTextToHtml(t.text));modal(isNew?'Добавить шаблон':'Редактор шаблона',`<div class="template-builder-head"><div class="formgrid"><label><span class="field-label">Название шаблона <span class="required">*</span></span><input name="templateName" value="${esc(t.name)}" required></label>${selectField('Операция','templateType',[...Object.entries(types),['manual','Назначение вручную']],t.type)}</div><small class="muted">Вставляйте материалы из Word или браузера, форматирование и таблицы сохранятся. Переменная вставляется в позицию курсора.</small></div>${templateToolbarHtml()}<div class="template-editor-layout"><div class="template-editor-main"><div id="templateEditor" class="template-editor-canvas paper" contenteditable="true" role="textbox" aria-label="Содержимое шаблона" spellcheck="true">${initialHtml}</div><input id="templateImageInput" class="file-input" type="file" accept="image/*"></div><aside class="template-variable-panel"><div class="template-variable-head"><strong>Переменные</strong><small>Выберите поле, чтобы вставить его в документ</small><input id="templateVariableSearch" placeholder="Поиск переменной" aria-label="Поиск переменной"></div><div id="templateVariableGroups">${templateVariableGroupsHtml()}</div><div class="template-image-drop"><strong>Изображения</strong><small>Добавьте логотип или фото в документ</small></div></aside></div>`,`<button class="btn" id="previewTemplate">${ico('eye')} Предпросмотр</button><button class="btn primary" id="saveTemplate">Сохранить шаблон</button>`,()=>{const editor=$('#templateEditor'),imageInput=$('#templateImageInput');let savedRange=null;
const saveRange=()=>{const sel=window.getSelection?.();if(sel&&sel.rangeCount&&editor.contains(sel.anchorNode))savedRange=sel.getRangeAt(0).cloneRange()};
const syncToolbarState=()=>{if(typeof getComputedStyle!=='function')return;const sel=window.getSelection?.(),node=sel?.anchorNode;if(!node||!editor.contains(node))return;const element=node.nodeType===1?node:node.parentElement,style=getComputedStyle(element),fontName=$('[data-editor-command="fontName"]'),fontSize=$('[data-editor-command="fontSize"]'),formatBlock=$('[data-editor-command="formatBlock"]'),lineHeight=$('[data-editor-lineheight]');const alignment={start:'left',end:'right'}[style.textAlign]||style.textAlign||'left';for(const [command,value] of Object.entries({justifyLeft:'left',justifyCenter:'center',justifyRight:'right',justifyFull:'justify'})){const button=$('[data-editor-command="'+command+'"]');if(button){button.classList.toggle('active',alignment===value);button.setAttribute('aria-pressed',String(alignment===value));}}if(fontName){const family=String(style.fontFamily||'').split(',')[0].trim().replace(/["']/g,'').toLowerCase();const option=[...fontName.options].find(item=>item.value.toLowerCase()===family);if(option)fontName.value=option.value}if(fontSize){const px=Number.parseFloat(style.fontSize),sizes=TEMPLATE_FONT_SIZES,nearest=sizes.reduce((best,value)=>Math.abs(value-px)<Math.abs(best-px)?value:best,sizes[0]),value=String(nearest);if([...fontSize.options].some(item=>item.value===value))fontSize.value=value}if(formatBlock){const heading=element?.closest?.('h1,h2,h3,blockquote');formatBlock.value=heading?heading.tagName.toLowerCase():'p'}if(lineHeight){const line=style.lineHeight==='normal'?1.15:Number.parseFloat(style.lineHeight),size=Number.parseFloat(style.fontSize)||16,ratio=line>3?line/size:line,nearest=[1,1.15,1.5,2].reduce((best,value)=>Math.abs(value-ratio)<Math.abs(best-ratio)?value:best,1.15);lineHeight.value=String(nearest)}};
const rememberSelection=()=>{if(document.activeElement===editor||editor.contains(document.activeElement)){saveRange();syncToolbarState()}};
const restoreRange=()=>{const range=savedRange?.cloneRange();editor.focus({preventScroll:true});if(range&&editor.contains(range.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);savedRange=range.cloneRange()}};
const focusEditorStart=()=>{editor.focus();const range=document.createRange();range.selectNodeContents(editor);range.collapse(true);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);saveRange();syncToolbarState()};
const dispatchEditorInput=()=>editor.dispatchEvent(new Event('input',{bubbles:true}));
let editorHistory=[],historyIndex=-1,restoringHistory=false;
const editorSelection=()=>{
  const selection=window.getSelection();if(!selection?.rangeCount||!editor.contains(selection.anchorNode)||!editor.contains(selection.focusNode))return null;
  const range=selection.getRangeAt(0),path=node=>{const parts=[];while(node!==editor){const parent=node.parentNode;if(!parent)return null;parts.unshift([...parent.childNodes].indexOf(node));node=parent;}return parts;};
  return {start:path(range.startContainer),end:path(range.endContainer),startOffset:range.startOffset,endOffset:range.endOffset};
};
const historyButtons=()=>{const undo=$('[data-editor-command="undo"]'),redo=$('[data-editor-command="redo"]');if(undo)undo.disabled=historyIndex<=0;if(redo)redo.disabled=historyIndex>=editorHistory.length-1;};
const recordEditorHistory=()=>{
  if(restoringHistory)return;
  const snapshot={html:editor.innerHTML,selection:editorSelection()};
  if(editorHistory[historyIndex]?.html===snapshot.html){if(snapshot.selection)editorHistory[historyIndex].selection=snapshot.selection;return;}
  editorHistory=editorHistory.slice(0,historyIndex+1);editorHistory.push(snapshot);
  let historySize=editorHistory.reduce((total,state)=>total+state.html.length,0);
  while(editorHistory.length>2&&(editorHistory.length>50||historySize>8*1024*1024))historySize-=editorHistory.shift().html.length;
  historyIndex=editorHistory.length-1;historyButtons();
};
const restoreEditorHistory=step=>{
  const next=historyIndex+step,snapshot=editorHistory[next];if(!snapshot)return;
  restoringHistory=true;historyIndex=next;editor.innerHTML=snapshot.html;editor.focus({preventScroll:true});
  const nodeAt=path=>(path||[]).reduce((node,index)=>node?.childNodes[index],editor)||editor;
  const limit=node=>node.nodeType===3?node.textContent.length:node.childNodes.length;
  const range=document.createRange();
  if(snapshot.selection){const start=nodeAt(snapshot.selection.start),end=nodeAt(snapshot.selection.end);range.setStart(start,Math.min(snapshot.selection.startOffset,limit(start)));range.setEnd(end,Math.min(snapshot.selection.endOffset,limit(end)));}else{range.selectNodeContents(editor);range.collapse(false);}
  const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);saveRange();dispatchEditorInput();
  restoringHistory=false;historyButtons();
};
const runCommand=control=>{
  // Capture the user's choice before focus/selection events synchronize the toolbar.
  const command=control.dataset.editorCommand||control.value,value=control.dataset.editorValue||control.value||null;
  if(command==='undo'||command==='redo')return restoreEditorHistory(command==='undo'?-1:1);
  restoreRange();
  if(command==='fontSize'){
    const index=TEMPLATE_FONT_SIZES.indexOf(Number(value));if(index<0)return;
    // Native font tags preserve editing history; scoped CSS gives them exact pixel sizes.
    document.execCommand('styleWithCSS',false,false);
    document.execCommand('fontSize',false,String(index+1));
  }else{
    document.execCommand('styleWithCSS',false,true);
    document.execCommand(command,false,value);
  }
  saveRange();dispatchEditorInput();
};
editor.addEventListener('keyup',rememberSelection);editor.addEventListener('mouseup',rememberSelection);editor.addEventListener('click',syncToolbarState);editor.addEventListener('input',rememberSelection);editor.addEventListener('focus',rememberSelection);editor.addEventListener('blur',saveRange);document.addEventListener('selectionchange',rememberSelection);syncToolbarState();
focusEditorStart();
recordEditorHistory();
editor.addEventListener('input',recordEditorHistory);
editor.addEventListener('keyup',recordEditorHistory);
editor.addEventListener('mouseup',recordEditorHistory);
editor.addEventListener('keydown',event=>{if(!(event.ctrlKey||event.metaKey)||event.altKey)return;const key=event.key.toLowerCase();if(key==='z'||key==='y'){event.preventDefault();restoreEditorHistory(key==='y'||event.shiftKey?1:-1);}});
$('#templateSourceButton').onclick=()=>{
  saveRange();
  modal('Исходный код',`<label class="template-source-label" for="templateSourceHtml">HTML шаблона</label><p class="muted">Изменения появятся в редакторе после применения. Переменные в фигурных скобках сохраняются.</p><textarea id="templateSourceHtml" class="template-source-editor" aria-label="HTML шаблона" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(templateFormatSource(templateEditorHtml(editor)))}</textarea>`,`<button type="button" class="btn primary" id="applyTemplateSource">Применить</button><button type="button" class="btn" id="copyTemplateSource">Скопировать</button><button type="button" class="btn" id="cancelTemplateSource">Отменить</button>`,()=>{
    const source=$('#templateSourceHtml');
    const cancel=()=>{performBackModal();restoreRange();};
    $('#cancelTemplateSource').onclick=cancel;$('#closeModal').onclick=cancel;
    source.closest('[role=dialog]').addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();cancel();}});
    $('#copyTemplateSource').onclick=async()=>{try{await navigator.clipboard.writeText(source.value);toast('HTML скопирован');}catch{source.select();if(document.execCommand('copy'))toast('HTML скопирован');else toast('Выделите код и скопируйте его вручную');}};
    $('#applyTemplateSource').onclick=()=>{
      const html=templateSanitizeHtml(source.value);
      performBackModal();editor.innerHTML=html||'<p><br></p>';focusEditorStart();dispatchEditorInput();
    };
    source.focus();
  },'wide','template-source');
};
editor.addEventListener('input',markFormDirty);
$('[name=templateName]').addEventListener('input',markFormDirty);
$('[name=templateType]').addEventListener('change',markFormDirty);
editor.addEventListener('paste',e=>{const html=e.clipboardData?.getData('text/html'),text=e.clipboardData?.getData('text/plain');if(!html&&!text)return;e.preventDefault();restoreRange();document.execCommand(html?'insertHTML':'insertText',false,html?templateSanitizeHtml(html):text);saveRange();dispatchEditorInput()});
$$('[data-editor-command]').forEach(control=>{control.addEventListener('mousedown',e=>{saveRange();if(control.tagName==='BUTTON')e.preventDefault()});control.addEventListener('change',()=>{if(control.tagName==='SELECT')runCommand(control)});control.addEventListener('click',()=>{if(control.tagName==='BUTTON')runCommand(control)})});
$$('[data-editor-color]').forEach(input=>{input.addEventListener('mousedown',saveRange);input.oninput=()=>{const value=input.value;restoreRange();document.execCommand('styleWithCSS',false,true);document.execCommand(input.dataset.editorColor,false,value);saveRange();dispatchEditorInput()}});
$$('[data-editor-lineheight]').forEach(control=>{control.onchange=()=>{const value=control.value;restoreRange();const node=window.getSelection?.()?.anchorNode,block=node?.nodeType===1?node:node?.parentElement,el=block?.closest?.('p,h1,h2,h3,h4,h5,h6,blockquote,li,div')||editor;el.style.lineHeight=value;saveRange();dispatchEditorInput()}});
$$('[data-template-variable]').forEach(button=>{button.addEventListener('mousedown',e=>e.preventDefault());button.addEventListener('click',()=>{restoreRange();document.execCommand('insertText',false,'{'+button.dataset.templateVariable+'}');saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))})});$('#templateVariableSearch').oninput=e=>{const q=e.target.value.trim().toLowerCase();$$('.template-variable-group').forEach(group=>{let visible=0;group.querySelectorAll('[data-template-variable]').forEach(btn=>{const show=!q||(btn.textContent+' '+btn.dataset.templateVariable).toLowerCase().includes(q);btn.hidden=!show;if(show)visible++});group.hidden=Boolean(q&&!visible);if(q&&visible)group.open=true})};$$('[data-editor-insert]').forEach(button=>{button.addEventListener('mousedown',e=>e.preventDefault());button.onclick=()=>{restoreRange();const kind=button.dataset.editorInsert;if(kind==='table')document.execCommand('insertHTML',false,'<table><tbody><tr><td>Заголовок</td><td>Значение</td></tr><tr><td><br></td><td><br></td></tr></tbody></table><p><br></p>');if(kind==='link'){const url=window.prompt('Ссылка','https://');if(url)document.execCommand('createLink',false,url)}if(kind==='image')imageInput.click();saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))}});imageInput.onchange=()=>{const file=imageInput.files?.[0];if(!file)return;if(file.size>3*1024*1024){toast('Изображение больше 3 МБ. Выберите файл меньше.');imageInput.value='';return}const reader=new FileReader();reader.onload=()=>{restoreRange();document.execCommand('insertHTML',false,`<img src="${String(reader.result).replace(/"/g,'&quot;')}" alt="${esc(file.name)}">`);saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))};reader.readAsDataURL(file)};$('#previewTemplate').onclick=()=>showPrint({name:$('[name=templateName]').value||'Предпросмотр шаблона',html:blankTemplateHtml(templateEditorHtml(editor)),date:now(),actor:emp(ui.employee).name});$('#saveTemplate').onclick=()=>{if(!requirePermission('templateEdit'))return;if(!isNew&&S.templates[index]!==t)return toast('Шаблон изменён. Откройте его снова.');const name=$('[name=templateName]').value.trim(),html=templateEditorHtml(editor),text=templatePlainText(html);if(!name||!text.trim())return toast('Заполните название и текст');const d={id:t.id||uid(),name,type:$('[name=templateType]').value,html,text};if(isNew){S.templates.push(d);ui.template=S.templates.length-1}else S.templates[index]=d;log('Сохранён шаблон «'+name+'»');closeModal();render()}} ,'wide')}
function templateMoneyWords(value){
  if(value===null||value===undefined||value==='')return '';
  if(!Number.isFinite(Number(typeof value==='string'?moneyInputValue(value):value)))return '';
  const cents=moneyCents(value);if(!Number.isSafeInteger(cents))return '';
  const plural=(n,forms)=>forms[n%100>=11&&n%100<=14?2:n%10===1?0:n%10>=2&&n%10<=4?1:2];
  const ones=['','один','два','три','четыре','пять','шесть','семь','восемь','девять'];
  const teens=['десять','одиннадцать','двенадцать','тринадцать','четырнадцать','пятнадцать','шестнадцать','семнадцать','восемнадцать','девятнадцать'];
  const tens=['','','двадцать','тридцать','сорок','пятьдесят','шестьдесят','семьдесят','восемьдесят','девяносто'];
  const hundreds=['','сто','двести','триста','четыреста','пятьсот','шестьсот','семьсот','восемьсот','девятьсот'];
  const scales=[null,['тысяча','тысячи','тысяч'],['миллион','миллиона','миллионов'],['миллиард','миллиарда','миллиардов'],['триллион','триллиона','триллионов']];
  const whole=Math.floor(Math.abs(cents)/100),kopecks=Math.abs(cents)%100,parts=[];
  let remaining=whole,scale=0;
  do{
    const n=remaining%1000;remaining=Math.floor(remaining/1000);
    if(n){const words=[hundreds[Math.floor(n/100)]],last=n%100;
      if(last>=10&&last<20)words.push(teens[last-10]);else{words.push(tens[Math.floor(last/10)]);words.push(scale===1&&last%10===1?'одна':scale===1&&last%10===2?'две':ones[last%10]);}
      if(scale)words.push(plural(n,scales[scale]));parts.unshift(words.filter(Boolean).join(' '));
    }scale++;
  }while(remaining&&scale<scales.length);
  const result=(cents<0?'минус ':'')+(parts.join(' ')||'ноль')+' '+plural(whole,['рубль','рубля','рублей'])+' '+String(kopecks).padStart(2,'0')+' '+plural(kopecks,['копейка','копейки','копеек']);
  return result.charAt(0).toUpperCase()+result.slice(1);
}
function templateDate(value){
  // Birthdays and issue dates are calendar dates, with no time zone.
  const calendar=typeof value==='string'&&value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(calendar){
    const [,year,month,day]=calendar,date=new Date(value+'T00:00:00Z');
    return Number.isFinite(+date)&&date.toISOString().slice(0,10)===value?`${day}.${month}.${year}`:'';
  }
  const date=value?new Date(value):null;
  return date&&Number.isFinite(+date)?date.toLocaleDateString('ru-RU'):'';
}
function templateFirstItem(items){return (items||[])[0]||{}}
function templateSaleValues(o,items,settlement){
  if(settlement){
    const byItem=new Map(items.map(item=>[item.id,numericValue(settlement.lines.get(item.id)?.sale)]));
    return {total:sumMoney([...byItem.values()]),byItem};
  }
  const byItem=new Map(items.map(item=>[item.id,0]));
  const lots=outstandingSaleLots(o);
  const bundled=new Map();
  let total=0;
  for(const lot of lots){
    if(lot.quantity<=0)continue;
    if(lot.bundle){
      const group=bundled.get(lot.tx.id)||[];
      group.push(lot);
      bundled.set(lot.tx.id,group);
    }else if(byItem.has(lot.itemId)){
      total=sumMoney([total,lot.sale]);
      byItem.set(lot.itemId,sumMoney([byItem.get(lot.itemId),lot.sale]));
    }
  }
  let incomplete=false;
  for(const group of bundled.values()){
    const selected=group.filter(lot=>byItem.has(lot.itemId));
    if(!selected.length)continue;
    selected.forEach(lot=>byItem.set(lot.itemId,null));
    if(selected.length===group.length)total=sumMoney([total,...group.map(lot=>lot.sale)]);
    else incomplete=true;
  }
  for(const item of items){
    if(itemSoldQuantity(item)>0&&!lots.some(lot=>lot.itemId===item.id&&lot.quantity>0)){
      incomplete=true;
      byItem.set(item.id,null);
    }
  }
  return {total:incomplete?null:total,byItem};
}

function templateAdvanceTotal(o,items,txs,kind){
  const ids=new Set(items.map(i=>i.id));let total=0;
  for(const tx of txs.filter(t=>t.kind===kind)){
    if(tx.advanceLines?.length)total+=sumMoney(tx.advanceLines.filter(l=>ids.has(l.itemId)).map(l=>l.amount));
    else if(items.length===o.items.length||(tx.itemIds?.length&&tx.itemIds.every(id=>ids.has(id))))total+=Math.abs(numericValue(tx.amount));
    else return null;
  }
  return roundMoney(total);
}
function docValues(o,items,operation=null,manual={}){
  const c=client(o.client),b=branch(o.branch),list=items||o.items||[],first=templateFirstItem(list),employee=emp(o.employee).name||'';
  const txs=S.tx.filter(t=>t.order===o.id&&isOperationalTx(t));
  const selectedOperation=operation?txs.find(tx=>tx.id===operation.id):null;
  const refunds=txs.filter(tx=>tx.kind==='refund'&&tx.direction!=='purchase_reversal'&&numericValue(tx.amount)<0);
  const consign=o.type==='consign',pledge=o.type==='pledge',buy=o.type==='buy';
  const settlement=consign?consignSettlement(o):null,sales=templateSaleValues(o,list,settlement);
  const cost=sumMoney(list.map(item=>itemTotalCost(item))),expenses=sumMoney(txs.filter(t=>t.kind==='cost').map(t=>Math.max(0,-numericValue(t.amount))));
  const orderAmount=consign?sumMoney(list.map(item=>itemTotalPrice(item))):cost;
  const advance=consign?templateAdvanceTotal(o,list,txs,'consignAdvance'):null,advanceReturned=consign?templateAdvanceTotal(o,list,txs,'consignAdvanceReturn'):null;
  const terms=list.map(i=>{const line=settlement?.lines.get(i.id);return {name:i.name,rate:numericValue(line?.rate??i.commission),percent:line?.percent??(i.commissionType==='percent')};});
  const uniform=terms.length&&terms.every(t=>t.percent===terms[0].percent&&t.rate===terms[0].rate);
  const allPercent=terms.length&&terms.every(t=>t.percent),allFixed=terms.length&&terms.every(t=>!t.percent);
  const termText=t=>t.percent?t.rate+' % от продажи':money(t.rate)+' за товар';
  const commission=consign?sumMoney(list.map(i=>settlement.lines.get(i.id)?.storeFee||0)):null;
  const principal=pledge?sumMoney(list.map(item=>remainingPrincipal(item,itemAvailableQuantity(item),o))):null;
  const payable=pledge?sumMoney([principal,fee(o)]):null;
  const income=sumMoney(txs.filter(tx=>tx.kind==='income').map(tx=>tx.amount));
  const refunded=sumMoney(refunds.map(tx=>Math.abs(numericValue(tx.amount))));
  const deadlineText=byDate=>{
    if(!consign||!list.length)return '';
    const values=list.map(item=>{const end=consignItemDeadline(o,item);return end?(byDate?templateDate(end):String(consignTermDays(o,item))):''});
    return values.every(value=>value===values[0])?values[0]:list.map((item,index)=>item.name+' — '+(values[index]||'Без срока')).join(', ');
  };
  const days=pledge&&o.start&&o.end?Math.ceil((Date.parse(o.end)-Date.parse(o.start))/86400000):null;
  const moneyOrBlank=n=>n===null||n===undefined?'':money(n),kopecks=n=>n===null||n===undefined?'':String(Math.abs(moneyCents(n))%100).padStart(2,'0');
  const join=(key,transform=v=>v??'')=>list.map(i=>transform(i[key])).filter(v=>v!==''&&v!==null&&v!==undefined).join('; ');
  const itemList=project=>list.map(item=>project(item)??'').join('; ');
  const processed=(item,key,states)=>item[key]>0?item[key]:states.includes(item.state)?itemQuantity(item):0;
  const legalClient=c.type==='Юридическое лицо';
  const passport=legalClient?null:String(c.passport||'').trim().match(/^(?:паспорт\s*)?(?:серия\s*)?(\d{2})[\s-]?(\d{2})[\s,/-]*(?:№|номер|N)?\s*(\d{6})$/iu);
  const emailField=S.fields.find(f=>f.scope==='client'&&!f.archived&&/^(e[-‐‑]?mail|электронная почта|эл\.?\s*почта)$/iu.test(String(f.name||'').trim()));
  const rubles=value=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(roundMoney(value));
  const v=Object.assign(Object.create(null),{
    'номер-заказа':o.no,'номер-договора-реализации':o.no,'номер-договора-скупки':o.no,'номер-договора':o.no,'номер-документа':o.no,'тип-заказа':types[o.type]||'',
    'дата-документа':templateDate(now()),'дата-заказа':templateDate(o.created),'дата-операции':templateDate(o.created),
    'статус-заказа':({active:'В работе',closed:'Завершён',draft:'Черновик',overdue:'Просрочен'})[orderState(o)]||'',
    'дата-закрытия-заказа':o.status==='closed'?templateDate(o.closedAt):'',
    'комментарии-заказа':(o.comments||[]).map(comment=>comment.text).filter(Boolean).join('; '),
    'пометки-заказа':(o.tags||[]).join('; '),'цвет-заказа':o.color||'',
    'сумма-заказа':money(orderAmount),'сумма-заказа-прописью':templateMoneyWords(orderAmount),'сумма-операции':money(orderAmount),'сумма-операции-прописью':templateMoneyWords(orderAmount),'основание-операции':(types[o.type]||'Заказ')+' · заказ #'+o.no,
    'серия-паспорта':passport?passport[1]+passport[2]:'','номер-паспорта':passport?.[3]||'',
    'почта-клиента':c.email||(emailField?c.custom?.[emailField.id]:'')||'',
    'сумма-приёма-руб':buy||pledge?rubles(cost):'','ставка-за-день-руб':pledge&&o.tariff!=null?rubles(o.tariff):'',
    'клиент-фио':c.name||'','телефон-клиента':c.phone||'','клиент-дата-рождения':templateDate(c.birthday),'адрес-клиента':c.address||'','адрес-проживания-клиента':c.living||'',
    'тип-клиента':c.type||'','источник-клиента':c.source||'','нет-телефона-клиента':c.id?(c.noPhone?'Да':'Нет'):'',
    'дополнительная-информация-клиента':c.info||'','предупреждение-клиента':c.warning||'',
    'вложения-клиента':(c.files||[]).map(file=>file.name||'Файл').join('; '),
    'тип-и-номер-личного-документа':!legalClient&&c.passport?'Паспорт '+c.passport:'','документ-клиента':!legalClient&&c.passport?'Паспорт':'','номер-личного-документа':legalClient?'':c.passport||'','дата-выдачи-личного-документа':legalClient?'':templateDate(c.issuedDate),'личный-документ-выдан':legalClient?'':c.issued||'','код-подразделения':legalClient?'':c.code||'',
    'организация-клиента':legalClient?c.company||'':'','инн-клиента':legalClient?c.inn||'':'','кпп-клиента':legalClient?c.kpp||'':'','огрн-клиента':legalClient?c.ogrn||'':'','юридический-адрес-клиента':legalClient?c.legal||'':'','почтовый-адрес-клиента':legalClient?c.post||'':'','представитель-клиента':legalClient?c.representative||'':'','основание-полномочий-клиента':legalClient?c.authority||'':'','расчетный-счет-клиента':legalClient?c.account||'':'','банк-клиента':legalClient?c.bank||'':'',
    'название-организации':b.org||'','директор-организации':b.director||'','юридический-адрес':b.legal||'','инн':b.inn||'','кпп':b.kpp||'','огрн':b.ogrn||'','окпо':b.okpo||'','основание-действия':b.authority||'',
    'телефон-филиала':b.phone||'','адрес-филиала':b.address||'','название-филиала':b.name||'','город-филиала':b.city||'','регион-филиала':b.region||'',
    'сотрудник':employee,'сотрудник-фио':employee,'сотрудник-коротко':employee.split(/\s+/).map((part,index)=>index?part.charAt(0)+'.':part).join(' '),
    'название-товара':join('name'),'список-товаров':join('name'),'описание-товара':join('description'),'характеристики-товара':join('specs'),'категория-товара':join('category'),'серийный-номер':join('serial'),'место-хранения':join('storage'),'состояние-товара':join('state',value=>({available:'В наличии',sold:'Продан',returned:'Выдан клиенту',refunded:'Возвращён клиенту',written:'Списан',transit:'В пути',inspection:'Требует проверки'})[value]||value||''),'количество-товаров':String(sum(list.map(item=>itemQuantity(item)))),'количество-позиций':String(list.length),
    'ответственный-за-товар':itemList(item=>S.employees.find(employee=>employee.id===itemResponsibleEmployee(o,item))?.name),
    'филиал-товара':itemList(item=>branch(item.branch||o.branch).name),
    'внутренний-комментарий-товара':itemList(item=>item.comment),
    'количество-в-позиции':itemList(itemQuantity),'остаток-товара':itemList(itemAvailableQuantity),'продано-товара':itemList(itemSoldQuantity),
    'возвращено-покупателем-товара':itemList(item=>sum(refunds.map(tx=>transactionItemQuantity(tx,item.id)))),
    'выдано-клиенту-товара':itemList(item=>processed(item,'returnedQuantity',['returned','refunded'])),
    'списано-товара':itemList(item=>processed(item,'writtenQuantity',['written'])),
    'цена-приёма-за-штуку':itemList(item=>{
      if(!consign)return money(itemUnitCost(item));
      const paid=templateAdvanceTotal(o,[item],txs,'consignAdvance');
      return moneyOrBlank(paid===null?null:roundMoney(paid/itemQuantity(item)));
    }),
    'цена-на-витрине-за-штуку':pledge?'':itemList(item=>money(itemUnitPrice(item))),
    'цена-приёма':moneyOrBlank(consign?advance:cost),'цена-на-витрине':money(sumMoney(list.map(item=>itemTotalPrice(item)))),'цена-продажи-числом':moneyOrBlank(sales.total),'цена-продажи-прописью':templateMoneyWords(sales.total),
    'предварительная-выплата':moneyOrBlank(advance),'предварительная-выплата-прописью':templateMoneyWords(advance),'возвращенный-аванс':moneyOrBlank(advanceReturned),'остаток-аванса':moneyOrBlank(advance===null||advanceReturned===null?null:roundMoney(advance-advanceReturned)),
    'вознаграждение-комиссионера':consign?(uniform?termText(terms[0]):terms.map(t=>t.name+': '+termText(t)).join('; ')):'',
    'вознаграждение-комиссионера-процент':consign&&uniform&&allPercent?String(terms[0].rate):'','вознаграждение-комиссионера-сумма':consign&&allFixed?money(sumMoney(terms.map(t=>t.rate))):'',
    'процент-комиссии':consign&&uniform&&allPercent?terms[0].rate+'%':'','тип-комиссии':consign?(allPercent?'Процент от продажи':allFixed?'Фиксированная сумма':'Смешанные условия'):'',
    'цена-вознаграждения-числом':moneyOrBlank(commission),'цена-вознаграждения-прописью':templateMoneyWords(commission),'сумма-комиссии':moneyOrBlank(pledge?fee(o):commission),
    'сумма-клиенту-за-реализацию':consign?money(sumMoney(list.map(i=>settlement.lines.get(i.id)?.ownerDue||0))):'','остаток-выплаты-клиенту':consign?money(Math.max(0,settlement.remaining)):'','выплачено-клиенту-за-реализацию':consign?money(settlement.paid):'',
    'срок-реализации':deadlineText(false),'дата-окончания-реализации':deadlineText(true),
    'дата-займа':pledge?templateDate(o.start):'','дата-возврата-займа':pledge?templateDate(o.end):'','срок-займа':Number.isFinite(days)&&days>0?String(days):'',
    'сумма-займа':pledge?money(cost):'','сумма-займа-размен':pledge?kopecks(cost):'','сумма-скупки':buy?money(cost):'','сумма-скупки-прописью':buy?templateMoneyWords(cost):'',
    'тариф-комиссии':pledge?money(o.tariff):'','начислено-комиссии':pledge?money(sumMoney([o.previousCommissionAccrued,commissionAccrued(o,Date.now())])):'',
    'оплачено-комиссии':pledge?money(sumMoney([o.feePaid,...txs.filter(t=>t.kind==='charges'&&t.commissionPayment).map(t=>t.amount)])):'','остаток-комиссии':pledge?money(fee(o)):'',
    'сумма-выкупа':moneyOrBlank(payable),'сумма-выкупа-размен':kopecks(payable),'сумма-расхода-числом':money(expenses),'сумма-расхода-прописью':templateMoneyWords(expenses),'сумма-расхода-числом-размен':kopecks(expenses),'валюта1':'руб.',
    'серия-билета':o.series||'','серия-договора-скупки':o.series||'','ИНН':b.inn||'','КПП':b.kpp||'','ОГРН':b.ogrn||'','штрихкод':first.barcode||'',
    'остаток-тела-займа':moneyOrBlank(principal),
    'сумма-дохода-числом':money(income),'сумма-дохода-прописью':templateMoneyWords(income),
    'сумма-возврата-покупателю':money(refunded),
    'фото-товара':'','изображения-товаров':'','фотографии-клиента':'','таблица-товаров':''
  });
  Object.assign(v,templateOperationValues(selectedOperation),templateManualValues(o,b,manual));
  for(const field of S.fields.filter(f=>f.type!=='section')){
    const itemScope=['item','buy','pledge','consign'].includes(field.scope);
    const value=field.scope==='client'?c.custom?.[field.id]:field.scope==='order'?o.custom?.[field.id]:itemScope&&(field.scope==='item'||field.scope===o.type)?list.map(i=>i.custom?.[field.id]).filter(x=>x!==undefined&&x!=='').join('; '):'';
    v['поле-'+field.id]=value??'';
    // Existing names remain aliases, but cannot overwrite built-in fields or each other.
    if(!Object.prototype.hasOwnProperty.call(v,field.name)&&S.fields.filter(f=>f.name===field.name).length===1)v[field.name]=value??'';
  }
  return v;
}
function templateOperationValues(operation){
  if(!operation)return Object.fromEntries(TEMPLATE_OPERATION_FIELDS.map(([key])=>[key,'']));
  const date=templateDate(operation.date);
  const time=date&&!/^\d{4}-\d{2}-\d{2}$/.test(operation.date)?new Date(operation.date).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'}):'';
  return {
    'дата-финансовой-операции':date,
    'время-финансовой-операции':[date,time].filter(Boolean).join(' '),
    'сумма-финансовой-операции':money(operation.amount),
    'сумма-финансовой-операции-прописью':templateMoneyWords(operation.amount),
    'вид-финансовой-операции':operationTypeName(operation.kind),
    'основание-финансовой-операции':operation.label||'',
    'способ-финансовой-операции':(operation.parts||[]).map(part=>paymentMethodName(part)+' · '+money(Math.abs(numericValue(part.amount)))).join('; '),
    'сотрудник-финансовой-операции':S.employees.find(employee=>employee.id===operation.employee)?.name||'',
    'автор-финансовой-операции':operation.actor||'',
    'филиал-финансовой-операции':branch(operation.branch).name||''
  };
}
function templateManualValue(field,value){
  const raw=String(value??'').trim();
  if(field.type==='date'){
    const display=raw.match(/^(\d{2})\.(\d{2})\.(\d{4})$/);
    return templateDate(display?`${display[3]}-${display[2]}-${display[1]}`:/^\d{4}-\d{2}-\d{2}$/.test(raw)?raw:'');
  }
  if(field.type==='days')return /^\d+$/.test(raw)&&Number.isSafeInteger(Number(raw))?String(Number(raw)):'';
  const numeric=raw.replace(/\s/g,'').replace(',','.');
  if(!/^\d+(?:\.\d{1,2})?$/.test(numeric)||!Number.isFinite(Number(numeric))||!Number.isSafeInteger(moneyCents(numeric)))return '';
  return numeric;
}
function templateManualValues(o,branchRecord,manual){
  const values={};
  for(const field of TEMPLATE_MANUAL_FIELDS){
    const [key,kopecks]=field.keys;
    const value=templateManualValue(field,manual[key]??field.defaultValue(o,branchRecord));
    if(kopecks){
      const cents=value===''?null:moneyCents(value);
      values[key]=cents===null?'':String(Math.floor(cents/100));
      values[kopecks]=cents===null?'':String(cents%100).padStart(2,'0');
    }else values[key]=value;
  }
  return values;
}
function templateDocumentImages(items,clientRecord={}){
  const photos=items.flatMap(i=>(i.photos||[]).map(src=>({src:templateSafeUrl(cardAttachmentUrl(src),'src'),name:i.name||'Фото товара'}))).filter(p=>p.src);
  const clientPhotos=[...(clientRecord.photos||[]),...(clientRecord.files||[])].filter(cardAttachmentIsImage)
    .map(file=>({src:templateSafeUrl(cardAttachmentUrl(file),'src'),name:file.name||'Фото клиента'})).filter(photo=>photo.src);
  const image=p=>`<img src="${esc(p.src)}" alt="${esc(p.name)}" style="max-width:100%;height:auto">`;
  return {'фото-товара':photos.length?image(photos[0]):'','изображения-товаров':photos.map(image).join('<br>'),'фотографии-клиента':clientPhotos.map(image).join('<br>')};
}
function templateVariables(html){return [...new Set([...String(html??'').matchAll(/\{\{\s*([^{}]+?)\s*\}\}|\{\s*([^{}]+?)\s*\}/g)].map(m=>String(m[1]||m[2]).trim()))]}
// Underlines immediately following a variable are the paper fallback for a missing value.
function templateResolveHtml(html,v,table,images={},blankForm=false){
  // A fixed value intended for a paper form must never override actual order terms.
  const source=String(html??'').replace(/<span class="blank-form-only">([^<>]*)<\/span>/g,(_,text)=>blankForm?text:'');
  return source.replace(/(?:\{\{\s*([^{}]+?)\s*\}\}|\{\s*([^{}]+?)\s*\})(_{2,}(?:[ ]+_{2,})*)?/g,(match,doubleKey,singleKey,blank='')=>{
    const key=String(doubleKey||singleKey).trim();
    if(key==='таблица-товаров')return table||blank;
    if(['фото-товара','изображения-товаров','фотографии-клиента'].includes(key))return images[key]||blank;
    if(!Object.hasOwn(v,key))return match;
    return String(v[key]??'').trim()?esc(v[key]):blank;
  });
}
function blankTemplateHtml(raw){const safe=templateSanitizeHtml(raw),values=Object.fromEntries(templateVariables(safe).map(key=>[key,'']));return templateSanitizeHtml(templateResolveHtml(safe,values,'',{},true))}

function documentModal(id){
  const o=order(id);
  if(!o||!authorize('viewOrder',{orderId:id})||!requirePermission('templates'))return;
  let templates=S.templates.filter(t=>t.type===o.type||t.type==='manual');
  if(!templates.length)templates=S.templates;
  const availableOperations=()=>S.tx.filter(tx=>tx.order===o.id&&isOperationalTx(tx)&&
    (isadmin()||!tx.branch||employeeHasBranch(emp(ui.employee),tx.branch)));
  const itemCards=o.items.map(item=>`<label class="document-item-card"><input name="docItem" type="checkbox" value="${esc(item.id)}" checked><span class="document-item-card-body"><strong>${esc(item.name)}</strong><small>${esc(item.category||'Товар')}${item.serial?' · '+esc(item.serial):''}</small>${itemIsBatch(item)?`<small class="document-item-quantity">${esc(itemQuantityLabel(item))}</small>`:''}<span class="document-item-price">${money(o.type==='consign'?itemUnitPrice(item):itemUnitCost(item))}${itemIsBatch(item)?' / шт.':''}</span></span></label>`).join('');
  const body=`<div class="document-picker">
    <label class="document-template-picker"><span class="field-label">Шаблон</span><select id="docTemplate" aria-label="Шаблон">${opt(templates.map(t=>[t.id,t.name]),'')}</select></label>
    <div id="docExtraFields" class="stack hidden"></div>
    <div class="document-items-head"><h3>Товары в документе</h3><small>Выберите позиции, которые попадут в печатную форму</small></div>
    <div class="document-item-grid">${itemCards||'<div class="empty">В заказе нет товаров</div>'}</div>
  </div>`;
  modal('Документы · заказ #'+o.no,body,`<button class="btn primary" id="makeDoc">${ico('print')} Сформировать документ</button>`,()=>{
    const templateSelect=$('#docTemplate');
    const extraFields=$('#docExtraFields');
    const readTemplate=()=>{
      const template=templates.find(entry=>entry.id===templateSelect.value);
      const raw=template?.html||templateTextToHtml(template?.text||'');
      const keys=templateVariables(raw);
      return {
        template,raw,keys,
        needsOperation:TEMPLATE_OPERATION_FIELDS.some(([key])=>keys.includes(key)),
        manualFields:TEMPLATE_MANUAL_FIELDS.filter(field=>field.keys.some(key=>keys.includes(key)))
      };
    };
    const updateFields=()=>{
      const {needsOperation,manualFields}=readTemplate();
      const options=availableOperations().map(tx=>[tx.id,[templateDate(tx.date),tx.label||operationTypeName(tx.kind),money(tx.amount)].filter(Boolean).join(' · ')]);
      const operationField=needsOperation?selectField('Финансовая операция','docFinancialOperation',[['','Выберите операцию'],...options],'',true):'';
      const noOperation=needsOperation&&!options.length?'<p class="notice">По этому заказу нет проведённых финансовых операций.</p>':'';
      const branchRecord=branch(o.branch);
      const manualMarkup=manualFields.map(manual=>{
        const raw=manual.defaultValue(o,branchRecord)??'';
        const value=manual.type==='date'&&templateManualValue(manual,raw)?templateManualValue(manual,raw).split('.').reverse().join('-'):raw;
        return field(manual.label,'doc-manual-'+manual.keys[0],value,manual.type==='date'?'date':'number',true,
          manual.type==='days'?'step="1"':'' );
      }).join('');
      extraFields.className=needsOperation||manualFields.length?'stack':'stack hidden';
      extraFields.innerHTML=operationField+noOperation+(manualMarkup?'<div class="notice">Укажите условия из договора. Эти поля печатаются только в этом документе.</div>'+manualMarkup:'');
    };
    templateSelect.onchange=updateFields;
    updateFields();
    $('#makeDoc').onclick=()=>{
      const {template,raw,keys,needsOperation,manualFields}=readTemplate();
      const items=o.items.filter(item=>$$('[name=docItem]:checked').some(input=>input.value===item.id));
      if(!template)return toast('Выберите шаблон');
      if(!items.length)return toast('Выберите товары');
      const operation=needsOperation?availableOperations().find(tx=>tx.id===$('[name=docFinancialOperation]').value):null;
      if(needsOperation&&!operation)return toast('Выберите проведённую финансовую операцию');
      const manual={};
      for(const field of manualFields){
        const key=field.keys[0];
        const value=readNumberInput($('[name="doc-manual-'+key+'"]'));
        if(templateManualValue(field,value)==='')return toast('Проверьте поле «'+field.label+'»');
        manual[key]=value;
      }
      const values=docValues(o,items,operation,manual);
      const unknown=keys.filter(key=>!Object.hasOwn(values,key));
      if(unknown.length)return toast('Исправьте неизвестные переменные в шаблоне: '+unknown.map(key=>'{'+key+'}').join(', '));
      const table=`<table style="width:100%;border-collapse:collapse"><thead><tr><th>№</th><th>Наименование и серийный номер</th><th>Количество, шт.</th><th>${o.type==='consign'?'Цена на витрине, ₽ за 1 шт.':'Сумма приёма за 1 шт., ₽'}</th><th>${o.type==='consign'?'Всего, ₽':'Сумма приёма, ₽'}</th></tr></thead><tbody>${items.map((i,n)=>{const total=o.type==='consign'?itemTotalPrice(i):itemTotalCost(i),unit=o.type==='consign'?itemUnitPrice(i):itemUnitCost(i);return `<tr><td>${n+1}</td><td>${esc(i.name)}<br>${esc(i.serial||'')}</td><td>${itemQuantity(i)}</td><td>${money(unit)}</td><td>${money(total)}</td></tr>`}).join('')}</tbody></table>`;
      const images=templateDocumentImages(items,client(o.client));
      const html=templateSanitizeHtml(templateResolveHtml(templateSanitizeHtml(raw),values,table,images));
      const snapshot={name:template.name,html,date:now(),actor:emp(ui.employee).name};
      if(order(id)!==o)return toast('Заказ изменился. Откройте карточку заново.');
      if(o.status==='closed')return showPrint(snapshot);
      if(!storageWriteAllowed())return;
      o.docs.push(snapshot);
      if(persist()===false){o.docs.pop();return;}
      log('Сформирован документ '+template.name,id);showPrint(snapshot);
    };
  },'medium');
}

function showPrint(d,logOrderId=selected){
  printDoc=d;
  const body=`<div class="paper print-document" id="printPaper">${templateSanitizeHtml(d.html)}</div>`;
  const footer=`<button type="button" class="btn primary" id="printNow">${ico('print')} Печать / сохранить PDF</button>`;
  modal(esc(d.name),body,footer,()=>{
    $('#printNow').onclick=()=>{
      window.print();
      log('Печать документа '+d.name,logOrderId);
    };
  },'wide document-print-preview');
}
function blankDocumentsModal(){
  if(!can('templates'))return toast('Нет права на документы');
  const templates=S.templates||[];
  modal('Документы',`<div class="document-picker"><label class="document-template-picker"><span class="field-label">Шаблон</span><select id="blankDocTemplate" aria-label="Шаблон">${opt(templates.map(t=>[t.id,t.name]),'')}</select></label><div class="notice">Документ откроется без данных заказа.</div>${templates.length?'':'<div class="empty">Шаблоны ещё не добавлены</div>'}</div>`,`<button class="btn primary" id="printBlankDocument" ${templates.length?'':'disabled'}>${ico('print')} Открыть документ</button>`,()=>{$('#printBlankDocument').onclick=()=>{const template=S.templates.find(t=>t.id===$('#blankDocTemplate').value);if(!template)return toast('Выберите шаблон');const raw=template.html||templateTextToHtml(template.text||'');showPrint({name:template.name+' · пустой документ',html:blankTemplateHtml(raw),date:now(),actor:emp(ui.employee).name},null)}});
}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusOrderSearch()}if(e.key==='Escape'){
  if($('#actionConfirm')){e.preventDefault();$('#cancelConfirm').click();}
  else if($('#overlay [role=dialog]')){e.preventDefault();requestDiscard(closeModal);}
  else if(ui.orderFilterMenu){e.preventDefault();closeOrderFilterPanel(true);}
  else if(dismissMoneyFlowTip){e.preventDefault();dismissMoneyFlowTip();}
}if(e.key==='Tab'&&($('#actionConfirm')||$('#overlay [role=dialog]'))){let focus=[...($('#actionConfirm')||$('#overlay')).querySelectorAll('button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')].filter(e=>e.offsetParent!==null),first=focus[0],last=focus.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(b&&!globalThis.CRMServer&&!b.hasAttribute('data-journal-page')&&!b.closest('#cashSummary')&&b.textContent.trim())log('Нажатие: '+b.textContent.trim().slice(0,120),$('#overlay [role=dialog]')?selected:null)},true);
document.addEventListener('click',event=>{
  if(!ui.orderFilterMenu)return;
  const inside=event.composedPath().some(node=>node instanceof Element&&node.matches('#orderFilterPanel,[data-action=filters],#actionConfirm'));
  if(!inside)closeOrderFilterPanel();
});
window.addEventListener('resize',positionOrderFilterPanel);
window.addEventListener('beforeunload',e=>{if(formDirty){e.preventDefault();e.returnValue=''}});
scheduleDailyEarningsRefresh();
window.addEventListener('focus',refreshDailyEarnings);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refreshDailyEarnings()});
if(typeof setInterval==='function'){let workSlot='';setInterval(()=>{refreshDailyEarnings();if(ui.page!=='orders'||ui.orderFilterMenu||$('#overlay .overlay'))return;const d=new Date(),slot=d.toLocaleDateString('ru-RU')+' '+d.getHours()+':'+d.getMinutes();if(slot!==workSlot){workSlot=slot;if(sessionAuthenticated)render()}},60000)}if(refundSignMigrated)persist();if (globalThis.CRMServer && document.documentElement.dataset.crmBackend === 'php') {
  const employee=S.employees.find(row=>row.id===globalThis.CRMServer.employeeId);
  if(!employee)throw Error('Карточка сотрудника недоступна. Войдите в CRM повторно.');
  enterEmployeeSession(employee);
}
render();persist();
if(globalThis.CRMServer)CRMServer.bindView({ready:canRefreshCrmView,apply:refreshCrmView,reconcile:reconcileRejectedSave});
if(globalThis.CRMServer?.isAdmin!==false)void migrateLegacyCardFiles();
