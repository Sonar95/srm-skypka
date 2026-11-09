'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={orders:'M5 4h14v16H5z M9 8h6 M9 12h6 M9 16h4',box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7 4l10 5',wallet:'M4 5h15v15H4z M4 5V3h13 M15 11h6v5h-6z M17 13h1',chart:'M4 3v17h17 M8 15v-4 M13 15V7 M18 15V4',history:'M4 7a9 9 0 1 1-1 7 M3 3v5h5 M12 7v6l4 2',doc:'M6 2h9l4 4v16H6z M14 2v5h5 M9 11h7 M9 15h7 M9 19h4',settings:'M9 3h6l1 4 4 2v6l-4 2-1 4H9l-1-4-4-2V9l4-2z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',search:'M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0',plus:'M12 4v16 M4 12h16',chevron:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',close:'M5 5l14 14 M19 5L5 19',filter:'M3 4h18l-7 8v7l-4 2v-9z',columns:'M3 4h18v16H3z M9 4v16 M15 4v16',download:'M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5',branch:'M3 9l9-6 9 6 M5 9v12h14V9 M9 21v-7h6v7',user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 21v-3a8 8 0 0 1 16 0v3',phone:'M7 2h10v20H7z M10 18h4',laptop:'M5 4h14v12H5z M2 20h20l-3-4H5z',watch:'M9 2h6l1 5 M9 22h6l1-5 M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0 M12 8v4l2 1',camera:'M3 6h5l2-3h4l2 3h5v15H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',check:'M5 12l4 4L20 5',arrow:'M4 12h16 M14 6l6 6-6 6',calendar:'M4 5h16v16H4z M8 2v6 M16 2v6 M4 10h16',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 6v6l4 2',edit:'M4 17v4h4L21 8l-4-4z M14 7l4 4',trash:'M3 6h18 M8 6V3h8v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',print:'M7 8V2h10v6 M6 17H3V8h18v9h-3 M7 14h10v8H7z',menu:'M3 6h18 M3 12h18 M3 18h18',send:'M3 3l19 9-19 9 4-9z M7 12h15',swap:'M3 7h17l-4-4 M21 17H4l4 4',logout:'M9 3H3v18h6 M8 12h13l-5-5 M21 12l-5 5',shield:'M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6z M8 12l3 3 5-6',info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 10v7 M12 6v1',tag:'M3 3h8l10 10-8 8L3 11z M7 7h.01',refresh:'M20 4v6h-6 M4 20v-6h6 M4 9a8 8 0 0 1 14-5l2 6 M4 14l2 6a8 8 0 0 0 14-5',image:'M3 3h18v18H3z M3 16l5-5 4 4 4-6 5 7 M7 7h.01'};
function ico(n){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]||icons.box}"/></svg>`}
const workspaceServices=[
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
function sidebarIsCollapsed(){try{return localStorage.getItem('skupka-sidebar-collapsed')==='1'}catch{return false}}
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
  try{localStorage.setItem('skupka-sidebar-collapsed',next?'1':'0')}catch{}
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
function aiNormalizeEvents(){let changed=false;S.aiEvents=S.aiEvents||[];for(const preset of AI_EVENT_DEFAULTS)if(!S.aiEvents.some(event=>event.id===preset.id)){S.aiEvents.push(structuredClone(preset));changed=true}for(const event of S.aiEvents){const action=event.action||AI_EVENT_ACTION_DEFAULTS[event.id]||'manual';if(event.action!==action){event.action=action;changed=true}const phrases=Array.isArray(event.phrases)?event.phrases.map(v=>String(v??'').trim()).filter(Boolean).slice(0,50):[];if(!phrases.length&&String(event.phrase||'').trim())phrases.push(String(event.phrase).trim());if(!phrases.length)phrases.push('');if(JSON.stringify(event.phrases||[])!==JSON.stringify(phrases)){event.phrases=phrases;changed=true}if(event.phrase!==phrases[0]){event.phrase=phrases[0];changed=true}}return changed}

const numericValue=n=>{if(typeof n==='string')n=n.trim().replace(/\s/g,'').replace(',','.');const v=Number(n);return Number.isFinite(v)?v:0};
// Keep the exact text entered in money fields. Arithmetic converts it only when needed.
const moneyInputValue=n=>{if(typeof n==='string')return n.trim().replace(/\s/g,'').replace(',','.');return Number.isFinite(Number(n))?String(n):''};
function moneyCents(n){let s=typeof n==='number'&&Number.isFinite(n)?n.toFixed(12):String(n??'').trim().replace(/\s/g,'').replace(',','.');if(!s||!Number.isFinite(Number(s)))return 0;let sign=s.startsWith('-')?-1:1;if(sign<0)s=s.slice(1);let [whole='',fraction='']=s.split('.');whole=whole.replace(/\D/g,'')||'0';fraction=fraction.replace(/\D/g,'');let cents=Number(whole)*100+Number((fraction+'00').slice(0,2));if(fraction[2]&&fraction[2]>='5')cents+=1;return sign*cents}
const roundMoney=n=>moneyCents(n)/100, money=n=>new Intl.NumberFormat('ru-RU',{maximumFractionDigits:2}).format(roundMoney(n))+' ₽', sum=a=>a.reduce((s,n)=>s+numericValue(n),0), sumMoney=a=>roundMoney(sum(a)), uid=()=>Math.random().toString(36).slice(2,10), localDateKey=value=>{if(typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value))return value;const d=value instanceof Date?value:new Date(value??Date.now());if(!Number.isFinite(d.getTime()))return String(value??'').slice(0,10);const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return y+'-'+m+'-'+day}, today=localDateKey(new Date()), todayLabel=new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(new Date(today+'T12:00')).replace(/^./,c=>c.toUpperCase()), tariffValue=t=>{const v=numericValue(t?.value);return Number.isFinite(v)?v:0}, now=()=>new Date().toISOString(), date=d=>new Date(d||now()).toLocaleDateString('ru-RU',{day:'numeric',month:'short'}), dt=d=>new Date(d).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}), types={buy:'Скупка',pledge:'Комиссия',consign:'Реализация'}, typeColor={buy:'blue',pledge:'amber',consign:'purple'};
const categories=['Ювелирные изделия','Телефоны','Для автомобиля','Компьютеры','Ноутбуки и нетбуки','Товары для компьютера','Планшеты и электронные книги','Аудиотехника','ТВ и видеотехника','Фототехника','Техника для дома','Техника для кухни','Инструмент','Антиквариат и коллекционирование','Спорт, туризм и отдых','Часы','Одежда, изделия из кожи и меха','Музыкальные инструменты','Нарды, шахматы, настольные игры','Для детей','Автотранспорт'];
const salaryTypes={base:'Оклад',shift:'За смену',hour:'Почасовая',sale:'Процент с продаж',profit:'Процент с прибыли',progressive:'Прогрессивный процент с прибыли',operation:'За операцию'};
const progressiveBasisTypes={orders:'Количество заказов',items:'Количество товаров',sales:'Сумма продаж',profit:'Сумма чистой прибыли'};
function defaultProgressiveScale(){return {enabled:false,basis:'profit',period:'salary',mode:'period',tiers:[{threshold:0,rate:5},{threshold:200000,rate:7},{threshold:300000,rate:10},{threshold:400000,rate:12}]};}
function normalizeProgressiveScale(employee){
  const fallback=defaultProgressiveScale(),source=employee?.progressiveScale||{};
  const scale={...fallback,...source,tiers:Array.isArray(source.tiers)?source.tiers.map(t=>({threshold:Math.max(0,numericValue(t.threshold)),rate:Math.max(0,Math.min(100,numericValue(t.rate)))})):fallback.tiers};
  if(!scale.tiers.length)scale.tiers=fallback.tiers;
  scale.tiers.sort((a,b)=>a.threshold-b.threshold);
  if(scale.tiers[0].threshold!==0)scale.tiers.unshift({threshold:0,rate:scale.tiers[0].rate});
  return scale;
}
function progressiveBasisLabel(basis){return progressiveBasisTypes[basis]||progressiveBasisTypes.orders}
function progressiveScaleRate(scale,metric){
  const tiers=normalizeProgressiveScale({progressiveScale:scale}).tiers,value=numericValue(metric);
  return tiers.reduce((rate,tier)=>tier.threshold<=value?tier.rate:rate,tiers[0]?.rate||0);
}
function employeeSalesData(employeeId,branchId,from='0000-01-01',to='9999-12-31'){
  const sales=S.tx.filter(t=>t.branch===branchId&&!t.cancelled&&t.kind==='sell'&&t.amount>0&&t.order&&order(t.order)?.employee===employeeId&&localDateKey(t.date)>=from&&localDateKey(t.date)<=to);
  const orders=[...new Map(sales.map(t=>[t.order,order(t.order)])).values()].filter(Boolean);
  return {sales,orders,ordersCount:orders.length,itemsCount:sum(sales.map(t=>Array.isArray(t.itemIds)&&t.itemIds.length?t.itemIds.length:1)),salesAmount:sumMoney(sales.map(t=>t.saleTotal||t.amount)),profitBase:sumMoney(orders.map(o=>orderNetIncome(o)))};
}
function progressiveCommission(employee,data){
  const scale=normalizeProgressiveScale(employee);if(!scale.enabled)return {scale,metric:0,rate:0,base:Math.max(0,numericValue(data.profitBase)),amount:0};
  const metric=scale.basis==='items'?data.itemsCount:scale.basis==='sales'?data.salesAmount:scale.basis==='profit'?data.profitBase:data.ordersCount;
  const rate=progressiveScaleRate(scale,metric),base=Math.max(0,numericValue(data.profitBase));
  return {scale,metric,rate,base,amount:roundMoney(base*rate/100)};
}
const purchasePaymentLabel='Выплата за товар';
const sources=['Вывеска','2Gis / Яндекс Карты','Сарафанное радио','Свой сайт','Реклама на асфальте','Реклама в лифте','Расклейка объявлений','Раздача листовок','Реклама на транспорте','Группа Вконтакте','resold'];
function seed(){const mainBankId=uid();let clients=['Михаил Соколов','Анна Волкова','Дмитрий Орлов','Елена Морозова','Алексей Крылов','Мария Лебедева','Игорь Белов','Ольга Новикова'].map((name,i)=>({id:'c'+i,name,phone:'+7 (000) 000-00-0'+i,type:'Физическое лицо',source:sources[i%4],tags:i===0?['Постоянный клиент']:[],birthday:'1990-04-12',address:'Демонстрационный адрес',passport:'0000 000000',issued:'Демонстрационный отдел',issuedDate:'2010-05-15',code:'000-000',files:[],photos:[],custom:{}}));
let rows=[['Apple iPhone 14 Pro','Телефоны',32000,44900,'buy',0,'Согласовано',0],['MacBook Air M1 256 GB','Ноутбуки и нетбуки',28000,39900,'pledge',1,'Связаться с клиентом',1],['Sony PlayStation 5','ТВ и видеотехника',22000,34900,'consign',2,'На витрине',0],['Dyson V11 Absolute','Техника для дома',14000,22900,'buy',3,'Проверить комплект',1],['Samsung Galaxy S23','Телефоны',19000,29900,'pledge',4,'Согласовано',0],['Canon EOS 80D','Фототехника',18000,27900,'consign',5,'На витрине',1],['Apple Watch Series 8','Часы',10500,15900,'buy',6,'Согласовано',0],['DeWalt DCD791','Инструмент',6500,10900,'buy',7,'Проверить комплект',1],['iPad Air 5 64 GB','Планшеты и электронные книги',21000,31900,'pledge',0,'Связаться с клиентом',0],['JBL Charge 5','Аудиотехника',5000,8900,'buy',2,'На витрине',1],['Фарфоровая ваза','Антиквариат и коллекционирование',8000,14900,'consign',3,'На витрине',0],['Часы настольные','Антиквариат и коллекционирование',4500,7900,'buy',6,'Согласовано',1]];
let orders=rows.map((r,i)=>({id:'o'+i,no:rows.length-i,type:r[4],client:clients[r[5]].id,employee:'e'+r[7],branch:i>9?'b1':'b0',created:`2026-10-${String(26-Math.floor(i/2)).padStart(2,'0')}T10:20:00`,start:i===1?'2026-10-11T10:00':'2026-10-22T10:00',end:i===1?'2026-10-25T10:00':'2026-11-05T10:00',tariff:150,feePaid:0,tags:[r[6]],color:'',status:'active',custom:{},comments:i===1?[{text:'Клиент планирует забрать ноутбук завтра. Позвонить после 14:00.',actor:'Алексей Смирнов',time:'2026-10-25T16:30:00'}]:[],docs:[],items:[{id:uid(),name:r[0],category:r[1],cost:r[2],price:r[3],serial:'DEMO-'+(84012+i),description:'В хорошем состоянии. Зарядное устройство в комплекте.',specs:'Проверен при приёме',comment:'',photos:[],branch:i>9?'b1':'b0',storage:'Склад',state:'available',commission:15,commissionType:'percent',repaid:0,custom:{}}]}));
let tx=[{id:uid(),date:'2026-10-20T09:00:00',branch:'b0',kind:'fund',label:'Пополнение кассы',amount:1000000,parts:[{method:'cash',amount:700000},{method:'card',amount:200000},{method:'bank',amount:100000,account:mainBankId,accountName:'Основной счёт'}],actor:'Александр',order:null},{id:uid(),date:'2026-10-20T09:00:00',branch:'b1',kind:'fund',label:'Пополнение кассы',amount:150000,parts:[{method:'cash',amount:150000}],actor:'Александр'}];orders.filter(o=>o.type!=='consign').forEach(o=>tx.push({id:uid(),date:o.created,branch:o.branch,order:o.id,kind:o.type==='buy'?'purchase':'loan',label:o.type==='buy'?purchasePaymentLabel:'Выдача займа',amount:-o.items[0].cost,parts:[{method:'cash',amount:-o.items[0].cost}],actor:'Алексей Смирнов'}));
return {clients,orders,tx,branches:[{id:'b0',name:'Центральный',address:'ул. Примерная, 12',org:'Демо Скупка',director:'Александр',phone:'+7 (000) 000-00-00'},{id:'b1',name:'Антиквариат',address:'ул. Образцовая, 8',org:'Демо Скупка',director:'Александр',phone:'+7 (000) 000-00-01'}],employees:[{id:'admin',name:'Александр',role:'Администратор',login:'admin',password:'admin123',permissions:['all'],branches:['b0','b1'],salary:[{type:'hour',value:300},{type:'sale',value:2}]},{id:'e0',name:'Алексей Смирнов',role:'Сотрудник',login:'alexey',password:'alexey123',permissions:['orders','cash','templates','reopen','return','transfer'],branches:['b0'],salary:[{type:'hour',value:300},{type:'sale',value:2}]},{id:'e1',name:'Дарья Кузнецова',role:'Сотрудник',login:'daria',password:'daria123',permissions:['orders','cash','templates'],branches:['b0','b1'],salary:[{type:'shift',value:2500}]}],tags:[{name:'Согласовано',color:'#3168ed'},{name:'Связаться с клиентом',color:'#9a671e'},{name:'На витрине',color:'#22825d'},{name:'Проверить комплект',color:'#8650ac'},{name:'Постоянный клиент',color:'#3168ed'}],categories:categories.map(name=>({id:uid(),name})),tariffs:[150,500,600].map(v=>({id:uid(),name:v+' ₽ / день',value:v})),storage:[{id:uid(),name:'Склад',branch:'b0'},{id:uid(),name:'Сейф',branch:'b0'},{id:uid(),name:'Витрина',branch:'b1'}],accounts:[{id:mainBankId,name:'Основной счёт',branch:'b0'},{id:uid(),name:'Основной счёт',branch:'b1'}],fields:[],templates:JSON.parse(JSON.stringify(window.CONTRACTS||[])),journal:[{id:uid(),time:now(),actor:'Александр',login:'admin',ip:'192.0.2.10',branch:'b0',action:'Вход в демонстрационную CRM',order:null}],shifts:[],salaryRuns:[],transfers:[],schedules:[],rules:{hours:24,minimum:1,overdue:true},aiModels:structuredClone(AI_MODEL_DEFAULTS),aiEvents:structuredClone(AI_EVENT_DEFAULTS),aiMessages:[],aiSelectedModels:{admin:'mirka'},aiSettings:{assistantName:'Мирка',enabled:true,hidden:false,externalLinks:{max:'https://web.max.ru/',avito:'https://www.avito.ru/',telegram:'https://web.telegram.org/'}},version:1};}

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
function employeeWorkingNow(employeeId,at=new Date()){
  const schedule=scheduleFor(employeeId),day=at.getDay()===0?7:at.getDay(),entry=normalizeWeekSchedule(schedule).find(d=>d.day===day);
  if(!entry?.enabled)return false;
  const minutes=at.getHours()*60+at.getMinutes(),start=Number(entry.start?.slice(0,2)||0)*60+Number(entry.start?.slice(3,5)||0),end=Number(entry.end?.slice(0,2)||0)*60+Number(entry.end?.slice(3,5)||0);
  return end>start?minutes>=start&&minutes<end:false;
}
function workingEmployeesForBranch(branchId,at=new Date()){return (S.employees||[]).filter(employee=>!employee.archived&&(employee.branches||[]).includes(branchId)&&employeeWorkingNow(employee.id,at))}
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
let S;try{S=JSON.parse(localStorage.getItem('skupka-demo-v1'))}catch{}if(!S||S.version!==1)S=seed();if(!Array.isArray(S.savedOrderFilters))S.savedOrderFilters=[];if(!Array.isArray(S.deletedOrders))S.deletedOrders=[];if(!Array.isArray(S.schedules))S.schedules=[];if(!Array.isArray(S.shifts))S.shifts=[];if(!Array.isArray(S.salaryRuns))S.salaryRuns=[];for(const employee of S.employees||[])if(!employee.progressiveScale)employee.progressiveScale=defaultProgressiveScale();if(!Array.isArray(S.transfers))S.transfers=[];if(!Array.isArray(S.accounts))S.accounts=[];if(!Array.isArray(S.aiModels))S.aiModels=structuredClone(AI_MODEL_DEFAULTS);if(!Array.isArray(S.aiEvents))S.aiEvents=structuredClone(AI_EVENT_DEFAULTS);if(aiNormalizeEvents())persist();if(!Array.isArray(S.aiMessages))S.aiMessages=[];S.aiMessages=S.aiMessages.filter(m=>{const text=String(m.text||'');return !/^Привет! Я Мирка, ваш ИИ-помощник по CRM\./.test(text)&&!['Знаешь, почему ноутбук не пошёл на работу? Потому что у него села батарейка! 😄','Привет! Я готов помогать с заказами, товарами и расчётами CRM.','Всегда пожалуйста!','Я понял запрос. Сейчас это демо'+'нстрационный ответ, а структура API уже подготовлена для подключения реальной модели.'].includes(text)});if(!S.aiSelectedModels)S.aiSelectedModels={};if(!S.aiSettings)S.aiSettings={assistantName:'Мирка',enabled:true,hidden:false};if(!S.aiSettings.externalLinks)S.aiSettings.externalLinks={};if(S.aiSettings.externalLinks.max===undefined)S.aiSettings.externalLinks.max='https://web.max.ru/';if(S.aiSettings.externalLinks.avito===undefined)S.aiSettings.externalLinks.avito='https://www.avito.ru/';if(S.aiSettings.externalLinks.telegram===undefined)S.aiSettings.externalLinks.telegram='https://web.telegram.org/';if(S.aiSettings.hidden===undefined)S.aiSettings.hidden=false;delete S.aiSettings.quiet;for(const model of S.aiModels){if(model.apiKey&&model.apiKeyConfigured===undefined)model.apiKeyConfigured=true;if(model.apiKeyConfigured===undefined)model.apiKeyConfigured=false;if(model.apiKeyMasked===undefined)model.apiKeyMasked='';if(model.secretRef===undefined)model.secretRef=''}let aiKeysMigrated=false;for(const model of S.aiModels){try{const key=sessionStorage.getItem('skupka-ai-key-'+model.id)||'';if(key&&!model.apiKey){model.apiKey=key;model.apiKeyConfigured=true;model.apiKeyMasked='••••••••'+key.slice(-4);aiKeysMigrated=true}}catch{}}if(aiKeysMigrated)persist();if(!S.aiModels.some(m=>m.isDefault&&m.enabled)){const first=S.aiModels.find(m=>m.enabled);if(first)first.isDefault=true;}if(!S.schedules.length&&Array.isArray(S.shifts)&&S.shifts.length){const grouped={};for(const shift of S.shifts){(grouped[shift.employee]??=[]).push(shift)}for(const [employee,items] of Object.entries(grouped)){const times=[...new Set(items.map(v=>v.start&&v.end?v.start+'–'+v.end:'время не указано'))];S.schedules.push({id:uid(),employee,text:'Ранее заданные смены: '+times.join(', '),updatedAt:now()})}}if(S.schedules.length>1){const merged={};for(const schedule of S.schedules){const current=merged[schedule.employee];if(!current)merged[schedule.employee]={...schedule};else if(schedule.text&&schedule.text!==current.text)current.text+='; '+schedule.text}S.schedules=Object.values(merged)}const demoPasswords={admin:'admin123',alexey:'alexey123',daria:'daria123'};for(const employee of S.employees||[])if(!employee.password&&demoPasswords[employee.login])employee.password=demoPasswords[employee.login];for(const tariff of S.tariffs||[])if(!Number.isFinite(Number(tariff.value)))tariff.value=0;
// A refund after a sale is a cash outflow. Convert old positive sale refunds once.
let refundSignMigrated=false;
for(const t of S.tx||[]){
  if(t.kind==='refund'&&!t.refundSignFixed){
    if(Number(t.amount)>0){
      t.amount=-Math.abs(Number(t.amount));
      if(Array.isArray(t.parts))t.parts=t.parts.map(p=>({...p,amount:-Math.abs(Number(p.amount)||0)}));
    }
    t.refundSignFixed=true;
    refundSignMigrated=true;
  }
}
for(const orderRecord of S.orders||[])if(orderRecord.type==='consign')for(const item of orderRecord.items||[])item.cost=0;
function orderNumberRecords(){return [...new Map([...(S.orders||[]),...(S.deletedOrders||[])].map(o=>[o.id,o])).values()]}
function ensureOrderNumbering(){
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
  const highest=Math.max(0,...records.map(o=>Number.isSafeInteger(Number(o.no))?Number(o.no):0));
  if(!Number.isSafeInteger(S.orderNumberSequence)||S.orderNumberSequence<highest){S.orderNumberSequence=highest;changed=true;}
  return changed;
}
function nextOrderNumber(){return Math.max(0,numericValue(S.orderNumberSequence),...orderNumberRecords().map(o=>Number.isSafeInteger(Number(o.no))?Number(o.no):0))+1}
function reserveOrderNumber(){const no=nextOrderNumber();S.orderNumberSequence=no;return no}
function readColumnSession(){
  try{
    const saved=JSON.parse(sessionStorage.getItem('skupka-column-session-v1')||'{}'),keys=['no','item','client','type','amount','tags','employee','date'],filters={};
    for(const key of keys)if(typeof saved.filters?.[key]==='string'&&saved.filters[key])filters[key]=saved.filters[key];
    const sort=saved.sort&&[...keys,'status'].includes(saved.sort.key)&&['asc','desc'].includes(saved.sort.dir)?{key:saved.sort.key,dir:saved.sort.dir}:{};
    return {filters,sort};
  }catch{return {filters:{},sort:{}}}
}
const columnSession=readColumnSession();
let ui={page:'orders',type:'',branch:'b0',employee:'admin',tag:'',query:'',filters:false,filter:{},filterDraft:{},filterName:'',activeFilterId:'',cashFilters:false,cashBankAccounts:{},cashFilter:{},cashFilterDraft:{},setting:'branches',template:0,periodFrom:'',periodTo:'',cashPageNum:1,journalPageNum:1,hidden:[],pageNum:1,columnWidths:(()=>{try{return JSON.parse(localStorage.getItem('skupka-column-widths')||'{}')}catch{return {}}})(),columnFilters:columnSession.filters,columnFilterDraft:{},columnMenu:'',columnSort:columnSession.sort}, draft=null, selected=null, formDirty=false, op=null, printDoc=null;
globalThis.window.__skupkaAiRuntime={emotion:'happy',chatOpen:false,hidden:Boolean(S.aiSettings?.hidden),lastActivity:Date.now(),nextIdleAt:Date.now()+60000,lastHiddenAt:0,importantUntil:0,eventTimer:null,idleTimer:null,bound:false};
function persist(){try{localStorage.setItem('skupka-demo-v1',JSON.stringify(S))}catch{toast('Хранилище браузера заполнено. Удалите лишние фотографии или экспортируйте данные.',true)}}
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
function aiSelectedModelId(){let id='';try{id=sessionStorage.getItem('skupka-ai-model-'+ui.employee)||''}catch{}id=id||S.aiSelectedModels?.[ui.employee];const enabled=(S.aiModels||[]).filter(m=>m.enabled).sort((a,b)=>(a.order||0)-(b.order||0));return enabled.some(m=>m.id===id)?id:(enabled.find(m=>m.isDefault)||enabled[0])?.id||''}
function aiSetSelectedModel(id){try{sessionStorage.setItem('skupka-ai-model-'+ui.employee,id)}catch{};S.aiSelectedModels={...(S.aiSelectedModels||{}),[ui.employee]:id};persist()}
function aiTouch(){globalThis.window.__skupkaAiRuntime.lastActivity=Date.now();globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000;if(globalThis.window.__skupkaAiRuntime.emotion==='sleep'&&!globalThis.window.__skupkaAiRuntime.chatOpen)aiSetMood('happy',false)}
function aiShouldMuteRandom(){return globalThis.window.__skupkaAiRuntime.chatOpen||Date.now()<globalThis.window.__skupkaAiRuntime.importantUntil||Boolean($('#overlay .overlay'))||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)}
function aiSetMood(name,announce=false){const runtime=aiRuntimeEnsure(),mood=AI_EMOTIONS[name]||AI_EMOTIONS.happy;runtime.emotion=name;if(!S.aiSettings?.enabled)return;const root=$('#aiDock');if(root){root.dataset.emotion=name;const image=$('#aiMascotImage'),chatImage=$('#aiChatMascotImage');if(image){image.src=mood.image;image.alt='Мирка: '+mood.label}if(chatImage){chatImage.src=mood.image;chatImage.alt='Мирка: '+mood.label}if($('#aiEmotionLabel'))$('#aiEmotionLabel').textContent=mood.label;if($('#aiChatState'))$('#aiChatState').textContent=aiChatStatusLabel();if($('#aiSpeechText')&&announce)aiSay(mood.line)}if(root&&announce){root.classList.remove('ai-bounce','ai-shake','ai-think','ai-pray','ai-cry','ai-sleep','ai-talk');root.classList.add('ai-'+name);clearTimeout(globalThis.window.__skupkaAiRuntime.emotionTimer);globalThis.window.__skupkaAiRuntime.emotionTimer=setTimeout(()=>{root.classList.remove('ai-bounce','ai-shake','ai-think','ai-pray','ai-cry','ai-sleep','ai-talk')},Math.max(900,aiEventForMood(name)?.duration||1800))}}
function aiEventForMood(name){return (S.aiEvents||[]).find(e=>e.emotion===name)}
function aiSay(text,duration=5000){if(!text||globalThis.window.__skupkaAiRuntime.chatOpen)return;const el=$('#aiSpeech');if(!el)return;$('#aiSpeechText').textContent=text;el.classList.add('show');clearTimeout(globalThis.window.__skupkaAiRuntime.speechTimer);globalThis.window.__skupkaAiRuntime.speechTimer=setTimeout(()=>el.classList.remove('show'),duration)}
function aiTriggerEvent(eventId,detail='',actionId=''){aiRuntimeEnsure();if(!S.aiSettings?.enabled)return;const event=aiEvent(eventId);if(!event)return;if(actionId&&event.action&&event.action!==actionId)return;if(globalThis.window.__skupkaAiRuntime.chatOpen&&eventId!=='processing')return;const nowMs=Date.now();globalThis.window.__skupkaAiRuntime.lastEventAt=globalThis.window.__skupkaAiRuntime.lastEventAt||{};const previous=globalThis.window.__skupkaAiRuntime.lastEventAt[eventId]||0;if(previous&&nowMs-previous<(Number(event.cooldown)||0)*1000)return;globalThis.window.__skupkaAiRuntime.lastEventAt[eventId]=nowMs;globalThis.window.__skupkaAiRuntime.lastActivity=nowMs;if(event.priority>=70)globalThis.window.__skupkaAiRuntime.importantUntil=nowMs+(Number(event.duration)||3000);if(eventId==='processing'){aiSetMood('thinking',false);if(globalThis.window.__skupkaAiRuntime.chatOpen)aiRenderAssistantState();return}const phrases=(event.phrases||[event.phrase]).map(v=>String(v||'').trim()).filter(Boolean),last=globalThis.window.__skupkaAiRuntime.lastPhrase?.[eventId];let phrase=phrases[Math.floor(Math.random()*phrases.length)]||event.phrase||'';if(phrases.length>1&&phrase===last)phrase=phrases[(phrases.indexOf(phrase)+1)%phrases.length];globalThis.window.__skupkaAiRuntime.lastPhrase={...(globalThis.window.__skupkaAiRuntime.lastPhrase||{}),[eventId]:phrase};aiSetMood(event.emotion,false);if(!globalThis.window.__skupkaAiRuntime.chatOpen&&(event.priority>=60||!aiShouldMuteRandom()))aiSay(phrase+(detail?' · '+detail:''),Number(event.duration)||3200)}
function aiNotify(eventId,detail=''){return aiTriggerEvent(eventId,detail)}
function aiNotifyAction(actionId,detail=''){for(const event of S.aiEvents||[])if(event.action===actionId)aiTriggerEvent(event.id,detail,actionId)}

function aiInlineMarkup(raw){const tokens=[],stash=html=>{const key=`\u0000${tokens.length}\u0000`;tokens.push(html);return key};let value=String(raw??'');value=value.replace(/`([^`\n]+)`/g,(_,code)=>stash(`<code>${esc(code)}</code>`));value=value.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/gi,(_,label,url)=>stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>`));value=value.replace(/https?:\/\/[^\s<]+/gi,part=>{let url=part,tail='';while(/[.,!?;:)]$/.test(url)){tail=url.slice(-1)+tail;url=url.slice(0,-1)}return stash(`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(url)}</a>`)+esc(tail)});let html=esc(value);html=html.replace(/\*\*([^*\n]+)\*\*/g,'<strong>$1</strong>').replace(/__([^_\n]+)__/g,'<strong>$1</strong>').replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,'<em>$1</em>').replace(/(?<!_)_([^_\n]+)_(?!_)/g,'<em>$1</em>').replace(/\*/g,'');return html.replace(/\u0000(\d+)\u0000/g,(_,index)=>tokens[Number(index)]||'')}
function aiMessageMarkup(raw){const lines=String(raw??'').replace(/\r\n?/g,'\n').split('\n'),blocks=[],paragraph=[],listItems=[];let listType=null,quoteLines=[],codeLines=null;const flushParagraph=()=>{if(paragraph.length){blocks.push(`<p class="md-p">${paragraph.map(aiInlineMarkup).join('<br>')}</p>`);paragraph.length=0}};const flushList=()=>{if(listType){blocks.push(`<${listType}>${listItems.map(item=>`<li>${item}</li>`).join('')}</${listType}>`);listType=null;listItems.length=0}};const flushQuote=()=>{if(quoteLines.length){blocks.push(`<blockquote>${quoteLines.map(aiInlineMarkup).join('<br>')}</blockquote>`);quoteLines.length=0}};const flushFlow=()=>{flushParagraph();flushList();flushQuote()};for(const line of lines){if(codeLines!==null){if(/^```/.test(line.trim())){blocks.push(`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);codeLines=null}else codeLines.push(line);continue}if(/^```(?:[a-z0-9_-]+)?\s*$/i.test(line.trim())){flushFlow();codeLines=[];continue}if(!line.trim()){flushFlow();continue}let match=line.match(/^(#{1,3})\s+(.+)$/);if(match){flushFlow();const level=Math.min(5,match[1].length+2);blocks.push(`<h${level}>${aiInlineMarkup(match[2])}</h${level}>`);continue}if(/^[-*_]{3,}\s*$/.test(line.trim())){flushFlow();blocks.push('<hr>');continue}match=line.match(/^\s*([-*•])\s+(.+)$/);if(match){flushParagraph();flushQuote();if(listType!=='ul'){flushList();listType='ul'}listItems.push(aiInlineMarkup(match[2]));continue}match=line.match(/^\s*\d+[.)]\s+(.+)$/);if(match){flushParagraph();flushQuote();if(listType!=='ol'){flushList();listType='ol'}listItems.push(aiInlineMarkup(match[1]));continue}match=line.match(/^\s*>\s?(.*)$/);if(match){flushParagraph();flushList();quoteLines.push(match[1]);continue}flushList();flushQuote();paragraph.push(line)}if(codeLines!==null)blocks.push(`<pre><code>${esc(codeLines.join('\n'))}</code></pre>`);flushFlow();return blocks.join('')||aiInlineMarkup(raw)}
function aiRenderMessages(){const box=$('#aiMessages');if(!box)return;const messages=(S.aiMessages||[]).slice(-100);box.innerHTML='<div class="ai-chat-day">ИСТОРИЯ ДИАЛОГА</div>'+messages.map((m,index)=>{const sourcePrompt=m.role==='bot'?[...messages.slice(0,index)].reverse().find(item=>item.role==='user')?.text||'':'';return `<div class="ai-msg ${m.role==='user'?'user':'bot'}">${aiMessageMarkup(m.text)}${aiMessageFilesMarkup(m,sourcePrompt)}<small>${dt(m.time||now())}</small></div>`}).join('');box.scrollTop=box.scrollHeight}
function aiAppendMessage(role,text,meta={}){S.aiMessages=[...(S.aiMessages||[]),{id:uid(),role,text,time:now(),...meta}].slice(-100);persist();aiRenderMessages()}
function aiClearChat(){if(!(S.aiMessages||[]).length){toast('Чат уже пуст');return}confirmAction('Очистить чат','Все сообщения этого чата будут удалены.','Очистить',()=>{S.aiMessages=[];persist();aiRenderMessages();toast('Чат очищен')})}
function aiDocumentText(raw){return String(raw??'').replace(/\r\n?/g,'\n').replace(/```[^\n]*\n?([\s\S]*?)```/g,'$1').replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/gi,'$1 ($2)').replace(/^#{1,6}[ \t]+/gm,'').replace(/^[ \t]*[-*•][ \t]+/gm,'• ').replace(/^[ \t]*\d+[.)][ \t]+/gm,'').replace(/`([^`]+)`/g,'$1').replace(/\*\*([^*]+)\*\*/g,'$1').replace(/__([^_]+)__/g,'$1').replace(/\*/g,'')}
function aiWordDocxBlob(raw){const paragraphs=aiDocumentText(raw).split('\n').map(line=>`<w:p><w:r><w:t xml:space="preserve">${esc(line||' ')}</w:t></w:r></w:p>`).join(''),files={'[Content_Types].xml':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>','_rels/.rels':'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>','word/document.xml':`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paragraphs}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440"/></w:sectPr></w:body></w:document>`};return new Blob([zipFiles(files)],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})}
function aiRequestedFileType(value){const text=String(value??'').toLowerCase(),intent=/(созд|напиш|состав|сформир|подготов|сдела|сгенер|пришл|отправ|сохран|оформ|выгруз|прикреп|скача|нужен|нужно)/i.test(text);if(!intent)return '';const wordIndex=text.search(/word|ворд|docx?|документ(?:а|ом|е)?/i),txtIndex=text.search(/txt|тхт|текстов(?:ый|ом)?\s+файл/i);if(wordIndex<0&&txtIndex<0)return '';if(wordIndex>=0&&txtIndex>=0)return wordIndex<txtIndex?'docx':'txt';return wordIndex>=0?'docx':'txt'}
function aiMessageFilesMarkup(message,sourcePrompt=''){let type=message.attachment?.type||aiRequestedFileType(sourcePrompt);if(message.role!=='bot'||!message.id||!['docx','txt'].includes(type)||/^\s*(ошибка api|введите api-ключ|выберите включённую модель)/i.test(String(message.text||'')))return '';const label=type==='txt'?'TXT':'Word';return `<div class="ai-message-files" role="group" aria-label="Файл ответа"><button type="button" class="ai-file-chip" data-ai-file="${type}" data-ai-message="${esc(message.id)}" title="Скачать ответ в формате ${label}">${ico('doc')} ${label}-файл</button></div>`}
function aiDownloadMessageFile(id,type){const message=(S.aiMessages||[]).find(m=>m.id===id&&m.role==='bot');if(!message)return;const date=String(message.time||now()).slice(0,10),base='ответ-мирки-'+date;try{if(type==='txt'){downloadBlob(new Blob(['\ufeff'+aiDocumentText(message.text)],{type:'text/plain;charset=utf-8'}),base+'.txt');toast('TXT-файл подготовлен')}else{downloadBlob(aiWordDocxBlob(message.text),base+'.docx');toast('Word-файл подготовлен')}}catch(error){toast('Не удалось подготовить файл: '+(error?.message||'ошибка'))}}
function aiRuntimeKey(modelId){const runtime=aiRuntimeEnsure();if(runtime.apiKeys?.[modelId])return runtime.apiKeys[modelId];const saved=typeof S!=='undefined'?aiModel(modelId):null;if(saved?.apiKey)return saved.apiKey;try{return sessionStorage.getItem('skupka-ai-key-'+modelId)||''}catch{return ''}}
function aiSetRuntimeKey(modelId,key){const runtime=aiRuntimeEnsure();runtime.apiKeys=runtime.apiKeys||{};if(key){runtime.apiKeys[modelId]=key;try{sessionStorage.setItem('skupka-ai-key-'+modelId,key)}catch{}}else{delete runtime.apiKeys[modelId];try{sessionStorage.removeItem('skupka-ai-key-'+modelId)}catch{}}}
function aiApiBase(model){return String(model?.baseUrl||'').trim().replace(/\/+$/,'')}
function aiIsAnthropic(model){return /anthropic|claude/i.test(String(model?.provider||'')+' '+String(model?.modelId||''))}
function aiExtraParams(model){try{const value=JSON.parse(String(model?.extraParams||'{}'));return value&&typeof value==='object'&&!Array.isArray(value)?value:{} }catch{return {}}}
function aiApiError(response){if(response.status===401||response.status===403)return new Error('API-ключ некорректен (HTTP '+response.status+')');return new Error('API вернул ошибку HTTP '+response.status)}
function aiReadableError(error){if(error instanceof TypeError||/Failed to fetch|NetworkError/i.test(String(error?.message||'')))return 'Не удалось подключиться к API. Проверьте Base URL и разрешение запросов из браузера (CORS).';return error?.message||'Не удалось выполнить запрос к API.'}
async function aiApiRequest(model,key,payload={}){const base=aiApiBase(model);if(!key)throw new Error('Введите API-ключ в настройках модели');if(!/^https?:\/\//i.test(base))throw new Error('Укажите корректный API Base URL');const anthropic=aiIsAnthropic(model),headers={'Content-Type':'application/json'};let url,body;if(anthropic){url=base+'/messages';headers['x-api-key']=key;headers['anthropic-version']='2023-06-01';body={...aiExtraParams(model),model:model.modelId,max_tokens:1024,messages:payload.messages||[{role:'user',content:'Проверка подключения'}]};}else{url=base+(payload.check?'/models':'/chat/completions');headers.Authorization='Bearer '+key;if(payload.check){const response=await fetch(url,{headers});if(!response.ok)throw aiApiError(response);return true}body={...aiExtraParams(model),model:model.modelId,messages:payload.messages||[]};}const response=await fetch(url,{method:'POST',headers,body:JSON.stringify(body)});if(!response.ok)throw aiApiError(response);if(payload.check)return true;const data=await response.json();const text=anthropic?data?.content?.map(x=>x?.text||'').join('').trim():data?.choices?.[0]?.message?.content;if(!text)throw new Error('API не вернул текст ответа');return text}
async function aiCheckConnection(model,key){return aiApiRequest(model,key,{check:true,messages:[{role:'user',content:'Проверка подключения'}]})}
async function aiRequestResponse(model,key,value){const messages=(S.aiMessages||[]).filter(m=>m.role==='user'||m.role==='bot').slice(-100).map(m=>({role:m.role==='bot'?'assistant':'user',content:String(m.text||'')}));return aiApiRequest(model,key,{messages})}

function aiOpenChat(){
  const chat=$('#aiChat');if(!chat)return;const runtime=aiRuntimeEnsure();
  if(!runtime.chatOpen)runtime.chatPreviousEmotion=runtime.emotion||'happy';
  runtime.chatOpen=true;chat.classList.add('open');chat.setAttribute('aria-hidden','false');$('#aiMascotBtn')?.setAttribute('aria-expanded','true');$('#aiDock')?.classList.add('chat-open');$('#aiSpeech')?.classList.remove('show');
  if(runtime.processing)aiSetMood('thinking',false);else if(runtime.replying)aiSetMood('speaking',false);
  aiRenderAssistantState();setTimeout(()=>$('#aiChatInput')?.focus(),120);
}
function aiCloseChat(){const chat=$('#aiChat');if(!chat)return;const restore=globalThis.window.__skupkaAiRuntime.chatPreviousEmotion||globalThis.window.__skupkaAiRuntime.emotion||'happy';globalThis.window.__skupkaAiRuntime.chatOpen=false;chat.classList.remove('open');chat.setAttribute('aria-hidden','true');$('#aiMascotBtn')?.setAttribute('aria-expanded','false');$('#aiDock')?.classList.remove('chat-open');globalThis.window.__skupkaAiRuntime.chatPreviousEmotion=null;aiSetMood(restore,false);aiRenderAssistantState()}
function aiChatStatusLabel(){const runtime=aiRuntimeEnsure();return runtime.processing?'Думает':runtime.replying?'Говорит':'На связи'}
function aiRenderAssistantState(){
  const root=$('#aiDock');if(!root)return;const runtime=aiRuntimeEnsure(),busy=Boolean(runtime.processing||runtime.replying);
  root.dataset.emotion=runtime.emotion;const mood=AI_EMOTIONS[runtime.emotion]||AI_EMOTIONS.happy;
  if($('#aiEmotionLabel'))$('#aiEmotionLabel').textContent=mood.label;
  if($('#aiChatState'))$('#aiChatState').textContent=aiChatStatusLabel();
  const select=$('#aiModelSelect');if(select){select.value=aiSelectedModelId();select.disabled=busy;}
  const send=$('#aiChatForm button[type=submit]');if(send)send.disabled=busy;
  aiRenderMessages();
}
function aiSendMessage(raw){
  const value=String(raw||'').trim(),runtime=aiRuntimeEnsure();if(!value||runtime.processing||runtime.replying)return;
  const model=aiModel(aiSelectedModelId()),key=model?aiRuntimeKey(model.id):'';
  aiAppendMessage('user',value);if($('#aiChatInput'))$('#aiChatInput').value='';
  if(!model){aiAppendMessage('bot','Выберите включённую модель в настройках ИИ-помощника.');return}
  if(!key){aiAppendMessage('bot','Введите API-ключ в настройках выбранной модели и проверьте подключение.');return}
  runtime.processing=true;aiNotifyAction('processing');aiRenderAssistantState();const wait=$('#aiTyping');if(wait)wait.hidden=false;
  aiRequestResponse(model,key,value).then(response=>{if(wait)wait.hidden=true;runtime.processing=false;runtime.replying=true;aiSetMood('speaking',false);const attachmentType=aiRequestedFileType(value);aiAppendMessage('bot',response,attachmentType?{attachment:{type:attachmentType}}:{});runtime.replying=false;const restore=runtime.chatPreviousEmotion||'happy';aiSetMood(restore==='speaking'?'happy':restore,false);aiRenderAssistantState()}).catch(error=>{if(wait)wait.hidden=true;runtime.processing=false;runtime.replying=false;aiSetMood('happy',false);aiAppendMessage('bot','Ошибка API: '+aiReadableError(error));aiRenderAssistantState()});
}

function aiStartIdleTimer(){if(globalThis.window.__skupkaAiRuntime.idleTimer)return;globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000;globalThis.window.__skupkaAiRuntime.idleTimer=setInterval(()=>{if(document.hidden||!S.aiSettings?.enabled)return;const idle=Date.now()-globalThis.window.__skupkaAiRuntime.lastActivity;if(idle>=180000&&!globalThis.window.__skupkaAiRuntime.chatOpen&&globalThis.window.__skupkaAiRuntime.emotion!=='sleep'&&!aiShouldMuteRandom()){aiNotifyAction('inactive');globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+240000;return}if(Date.now()>=globalThis.window.__skupkaAiRuntime.nextIdleAt&&idle>=40000&&!aiShouldMuteRandom()){aiNotifyAction('idle');globalThis.window.__skupkaAiRuntime.nextIdleAt=Date.now()+40000+Math.random()*80000}},5000)}
function aiRenderAssistantVisibility(){const root=$('#aiDock');if(!root)return;const hidden=Boolean(globalThis.window.__skupkaAiRuntime.hidden);root.classList.toggle('ai-hidden',hidden);const button=$('#aiHideBtn');if(button){button.innerHTML=hidden?ico('refresh'):ico('close');button.setAttribute('aria-label',hidden?'Показать Мирку':'Скрыть Мирку');button.title=hidden?'Показать Мирку':'Скрыть Мирку'}const chat=$('#aiChat');if(hidden&&chat){chat.classList.remove('open');chat.setAttribute('aria-hidden','true')}if(hidden)$('#aiSpeech')?.classList.remove('show')}
function aiToggleHidden(){const runtime=aiRuntimeEnsure();runtime.hidden=!runtime.hidden;S.aiSettings.hidden=runtime.hidden;if(runtime.hidden&&runtime.chatOpen)aiCloseChat();persist();aiRenderAssistantVisibility();toast(runtime.hidden?'Мирка скрыта':'Мирка снова отображается')}
function aiBindAssistant(){if(globalThis.window.__skupkaAiRuntime.bound)return;globalThis.window.__skupkaAiRuntime.bound=true;$('#aiMascotBtn')?.addEventListener('click',()=>globalThis.window.__skupkaAiRuntime.chatOpen?aiCloseChat():aiOpenChat());$('#aiChatClose')?.addEventListener('click',aiCloseChat);$('#aiClearChat')?.addEventListener('click',aiClearChat);$('#aiMessages')?.addEventListener('click',e=>{const button=e.target.closest('[data-ai-file]');if(button)aiDownloadMessageFile(button.dataset.aiMessage,button.dataset.aiFile)});$('#aiSpeechClose')?.addEventListener('click',()=>$('#aiSpeech')?.classList.remove('show'));$('#aiHideBtn')?.addEventListener('click',aiToggleHidden);$('#aiChatForm')?.addEventListener('submit',e=>{e.preventDefault();aiSendMessage($('#aiChatInput')?.value||'')});$('#aiChatInput')?.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();aiSendMessage(e.target.value)}});$('#aiModelSelect')?.addEventListener('change',e=>{aiSetSelectedModel(e.target.value);toast('Модель для этой сессии: '+(aiModel(e.target.value)?.displayName||e.target.value))});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#aiDock'))aiTouch()},{passive:true});document.addEventListener('keydown',e=>{if(!e.target.closest('#aiDock'))aiTouch()},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){globalThis.window.__skupkaAiRuntime.lastHiddenAt=Date.now();$('#aiSpeech')?.classList.remove('show')}else if(globalThis.window.__skupkaAiRuntime.lastHiddenAt&&Date.now()-globalThis.window.__skupkaAiRuntime.lastHiddenAt>60000)aiNotifyAction('return_to_crm')});aiStartIdleTimer();}
function renderAiDock(){if(!S.aiSettings?.enabled)return;let root=$('#aiDock');if(!root){root=document.createElement('div');root.id='aiDock';root.className='ai-dock';root.innerHTML=`<button class="ai-hide-btn" id="aiHideBtn" type="button" aria-label="Скрыть Мирку" title="Скрыть Мирку">${ico('close')}</button><div class="ai-speech" id="aiSpeech" role="status" aria-live="polite"><button class="ai-speech-close" id="aiSpeechClose" aria-label="Закрыть реплику">×</button><small>Мирка говорит</small><span id="aiSpeechText"></span></div><button class="ai-mascot-btn" id="aiMascotBtn" aria-label="Открыть чат с ИИ-помощником" aria-expanded="false"><img id="aiMascotImage" src="mascot.png" alt="Мирка, ИИ-помощник" draggable="false"></button><div class="ai-mascot-label"><span class="ai-online-dot"></span><strong>Мирка</strong></div><aside class="ai-chat" id="aiChat" role="dialog" aria-modal="false" aria-label="Чат с ИИ-помощником" aria-hidden="true"><header class="ai-chat-header"><div class="ai-chat-title"><div class="ai-chat-photo"><img id="aiChatMascotImage" src="mascot.png" alt="Мирка"></div><div><strong>Мирка · ИИ-помощник</strong><small><span class="ai-chat-status-dot"></span> <span id="aiChatState" role="status">На связи</span></small></div></div><select id="aiModelSelect" aria-label="Модель" title="Выбрать модель"></select><button class="iconbtn" id="aiChatClose" type="button" aria-label="Закрыть чат">${ico('close')}</button></header><div class="ai-chat-messages" id="aiMessages" aria-live="polite"></div><form class="ai-chat-compose" id="aiChatForm"><textarea id="aiChatInput" rows="2" autocomplete="off" placeholder="Введите сообщение..." aria-label="Введите сообщение"></textarea><div class="ai-compose-actions"><button type="button" class="btn ai-chat-clear" id="aiClearChat">Очистить чат</button><button class="btn primary" type="submit">${ico('send')} Отправить</button></div></form><div class="ai-typing" id="aiTyping" hidden>Мирка думает…</div></aside></div>`;document.body.appendChild(root);aiBindAssistant()}const enabled=(S.aiModels||[]).filter(m=>m.enabled).sort((a,b)=>(a.order||0)-(b.order||0));const select=$('#aiModelSelect');if(select){const chosen=aiSelectedModelId();select.innerHTML=enabled.map(m=>`<option value="${esc(m.id)}">${esc(m.displayName)}</option>`).join('');select.value=chosen}aiRenderAssistantState();aiRenderAssistantVisibility();}
function aiExternalLinksCard(){
  const links=S.aiSettings?.externalLinks||{};
  return `<section class="card ai-external-links-card"><div class="settings-toolbar"><div><h2>Внешние сервисы</h2><small>Ссылки отображаются в боковом меню CRM.</small></div></div><form id="aiExternalLinksForm" class="stack"><div class="formgrid">${field('MAX','externalMax',links.max||'https://web.max.ru/','url',true)}${field('Авито','externalAvito',links.avito||'https://www.avito.ru/','url',true)}${field('Telegram','externalTelegram',links.telegram||'https://web.telegram.org/','url',true)}</div><button class="btn primary" type="submit" id="saveAiExternalLinks">Сохранить ссылки</button></form></section>`;
}
function aiModelPage(){const models=[...(S.aiModels||[])].sort((a,b)=>(a.order||0)-(b.order||0));return head('ИИ-помощник','Модели, ключи и реакции персонажа CRM',`<button class="btn primary" data-ai-add-model>${ico('plus')} Добавить модель</button>`)+`<div class="ai-settings-grid"><section class="card"><div class="settings-toolbar"><h2>Модели API</h2><span class="tag gray">${models.filter(m=>m.enabled).length} включено</span></div>${models.map((m,i)=>`<div class="ai-model-row"><div class="ai-model-icon">${m.displayName.slice(0,1)}</div><div class="grow"><strong>${esc(m.displayName)}${m.isDefault?` <span class="tag blue">По умолчанию</span>`:''}</strong><small>${esc(m.provider)} · ${esc(m.modelId)} · ${m.apiKeyConfigured?esc(m.apiKeyMasked||'Ключ настроен'):'Ключ не задан'}</small></div><span class="tag ${m.enabled?'green':'gray'}">${m.enabled?'Включена':'Выключена'}</span><div class="actions"><button class="iconbtn" data-ai-edit="${esc(m.id)}" title="Редактировать">${ico('edit')}</button><button class="iconbtn" data-ai-default="${esc(m.id)}" title="Сделать моделью по умолчанию">${ico('check')}</button><button class="iconbtn" data-ai-toggle="${esc(m.id)}" title="${m.enabled?'Отключить':'Включить'}">${ico(m.enabled?'box':'refresh')}</button><button class="iconbtn danger" data-ai-delete="${esc(m.id)}" title="Удалить">${ico('trash')}</button></div></div>`).join('')}</section><section class="card"><div class="settings-toolbar"><h2>События и эмоции</h2><span class="tag purple">${AI_EMOTION_ORDER.length} состояний</span></div><div class="ai-emotion-grid">${AI_EMOTION_ORDER.map(k=>`<button type="button" class="ai-emotion-test" data-ai-emotion="${k}"><img src="${AI_EMOTIONS[k].image}" alt=""><span>${AI_EMOTIONS[k].label}</span></button>`).join('')}</div><div class="ai-events-list">${(S.aiEvents||[]).map(e=>`<div class="ai-event-row"><div class="grow"><strong>${esc(e.name)}</strong><small>${esc(AI_EMOTIONS[e.emotion]?.label||e.emotion)} · ${esc(AI_ACTIONS.find(a=>a[0]===e.action)?.[1]||'Ручной запуск')} · ${e.phrases?.length||1} фраз · пауза ${e.cooldown} с</small></div><button class="btn small" data-ai-event="${esc(e.id)}">Запустить</button><button class="iconbtn" data-ai-edit-event="${esc(e.id)}" title="Настроить событие">${ico('edit')}</button></div>`).join('')}</div></section>${aiExternalLinksCard()}</div>`}
function aiModelModal(id){const current=id?structuredClone(aiModel(id)):structuredClone({...AI_MODEL_DEFAULTS[0],id:uid(),internalName:'new-model',displayName:'Новая модель',isDefault:false,order:(S.aiModels?.length||0)+1,apiKeyConfigured:false,apiKeyMasked:''});modal(id?'Редактировать модель':'Добавить модель',`<form id="aiModelForm" class="stack"><div class="formgrid">${field('Внутреннее имя','internalName',current.internalName,'text',true)}${field('Отображаемое имя','displayName',current.displayName,'text',true)}${field('Провайдер','provider',current.provider)}${field('Идентификатор модели','modelId',current.modelId,'text',true)}${field('API Base URL','baseUrl',current.baseUrl,'url')}${field('Порядок отображения','order',current.order,'number',true,'min="0"')}${field('API Key','apiKey','','password',false,'autocomplete="new-password" placeholder="Введите API-ключ"')}</div><div class="inline-checks"><label class="checkbox"><input type="checkbox" name="enabled" ${current.enabled?'checked':''}> Включена</label><label class="checkbox"><input type="checkbox" name="isDefault" ${current.isDefault?'checked':''}> Модель по умолчанию</label></div><label><span class="ai-field-label-row"><span class="field-label">Дополнительные параметры API</span><button type="button" class="help-tip" data-ai-help aria-expanded="false" aria-label="Что такое дополнительные параметры API?" title="Показать пояснение">?</button><span class="help-tip-text" role="tooltip" aria-hidden="true">Сюда можно указать дополнительные параметры API в формате JSON, например temperature или max_tokens. Если параметры уже заданы в пресете провайдера, поле можно оставить пустым.</span></span><textarea name="extraParams" rows="4" placeholder='{"temperature":0.4}'>${esc(current.extraParams||'')}</textarea></label><div class="notice" id="aiConnectionStatus">${current.apiKeyConfigured?(current.apiKey?'Ключ сохранён в CRM: '+esc(current.apiKeyMasked||'настроен'):aiRuntimeKey(current.id)?'Ключ введён в этой сессии: '+esc(current.apiKeyMasked||'готов к проверке'):'Ключ сохранён. Для проверки введите его снова.'):'Ключ не настроен. Введите API-ключ для проверки подключения.'}</div></form>`,`<button class="btn" type="button" id="aiCheckConnection">Проверить подключение</button><button class="btn primary" type="button" id="aiSaveModel">Сохранить модель</button>`,()=>{$$('[data-ai-help]').forEach(button=>button.onclick=()=>{const row=button.closest('.ai-field-label-row'),tip=row?.querySelector('.help-tip-text'),open=row?.dataset.helpOpen==='true';if(row)row.dataset.helpOpen=String(!open);if(tip)tip.setAttribute('aria-hidden',String(open));button.setAttribute('aria-expanded',String(!open))});$('#aiCheckConnection').onclick=async()=>{const button=$('#aiCheckConnection'),status=$('#aiConnectionStatus'),key=String($('[name=apiKey]')?.value||'').trim()||aiRuntimeKey(current.id),model={...current,provider:String($('[name=provider]')?.value||current.provider).trim(),modelId:String($('[name=modelId]')?.value||current.modelId).trim(),baseUrl:String($('[name=baseUrl]')?.value||current.baseUrl).trim()};if(!key){status.className='notice error';status.textContent='Введите API-ключ и повторите проверку.';return}button.disabled=true;status.className='notice';status.textContent='Проверяю подключение…';try{await aiCheckConnection(model,key);aiSetRuntimeKey(current.id,key);status.className='notice positive';status.textContent='Подключение корректно. API-ключ принят.'}catch(error){status.className='notice error';status.textContent=aiReadableError(error)}finally{button.disabled=false}};$('#aiSaveModel').onclick=()=>{if(!$('#aiModelForm').reportValidity())return;const d=Object.fromEntries(new FormData($('#aiModelForm'))),key=String(d.apiKey||'').trim();let saved={...current,internalName:String(d.internalName).trim(),displayName:String(d.displayName).trim(),provider:String(d.provider||'').trim(),modelId:String(d.modelId).trim(),baseUrl:String(d.baseUrl||'').trim(),order:Math.max(0,Number(d.order)||0),enabled:d.enabled==='on',isDefault:d.isDefault==='on',extraParams:String(d.extraParams||'').trim()};if(!saved.internalName||!saved.displayName||!saved.modelId)return toast('Заполните обязательные поля');if(key){aiSetRuntimeKey(current.id,key);saved.apiKey=key;saved.apiKeyConfigured=true;saved.apiKeyMasked='••••••••'+key.slice(-4);saved.secretRef=saved.secretRef||('AI_'+saved.internalName.toUpperCase().replace(/[^A-Z0-9]+/g,'_')+'_API_KEY')}if(saved.isDefault){S.aiModels.forEach(m=>m.isDefault=false)}if(id){const index=S.aiModels.findIndex(m=>m.id===id);if(index>=0)S.aiModels[index]=saved}else S.aiModels.push(saved);if(!S.aiModels.some(m=>m.enabled)){saved.enabled=true}if(!S.aiModels.some(m=>m.isDefault&&m.enabled)){(S.aiModels.find(m=>m.enabled)||saved).isDefault=true}log('Сохранена модель '+saved.displayName);persist();closeModal();render()}})}
function aiEventModal(id){const current=structuredClone(aiEvent(id));current.phrases=Array.isArray(current.phrases)&&current.phrases.length?current.phrases:[current.phrase||''];current.action=current.action||AI_EVENT_ACTION_DEFAULTS[id]||'manual';const phraseRows=()=>current.phrases.map((phrase,i)=>`<div class="ai-phrase-row"><textarea class="ai-phrase-input" data-ai-phrase="${i}" rows="2" required aria-label="Фраза ${i+1}">${esc(phrase)}</textarea>${current.phrases.length>1?`<button type="button" class="iconbtn danger" data-ai-remove-phrase="${i}" title="Удалить фразу" aria-label="Удалить фразу">${ico('trash')}</button>`:''}</div>`).join('');modal('Настройка события',`<form id="aiEventForm" class="stack"><div class="formgrid">${field('Название события','name',current.name,'text',true)}${selectField('Действие','action',AI_ACTIONS,current.action,true)}${selectField('Состояние персонажа','emotion',AI_EMOTION_ORDER.map(k=>[k,AI_EMOTIONS[k].label]),current.emotion,true)}${field('Длительность показа, мс','duration',current.duration,'number',true,'min="500"')}${field('Приоритет','priority',current.priority,'number',true,'min="0"')}${field('Пауза между срабатываниями, с','cooldown',current.cooldown,'number',true,'min="0"')}</div><div class="notice">Выберите действие CRM. При каждом срабатывании одна фраза выбирается случайно. Можно добавить до 50 фраз, а пауза ограничивает частоту повторения.</div><div class="flex between"><div><h3>Фразы события</h3><small class="muted">До 50 вариантов для одной эмоции</small></div><button type="button" class="btn small" id="addAiPhrase">+ Добавить фразу</button></div><div id="aiPhraseRows" class="ai-phrase-rows">${phraseRows()}</div><label class="checkbox"><input type="checkbox" name="manual" ${current.manual!==false?'checked':''}> Разрешить ручной запуск</label></form>`,`<button class="btn primary" id="aiSaveEvent">Сохранить событие</button>`,()=>{const draw=()=>{$('#aiPhraseRows').innerHTML=phraseRows();$$('[data-ai-remove-phrase]').forEach(button=>button.onclick=()=>{current.phrases.splice(Number(button.dataset.aiRemovePhrase),1);draw()})};$('#addAiPhrase').onclick=()=>{if(current.phrases.length>=50)return toast('Можно добавить максимум 50 фраз');current.phrases.push('');draw();$('#aiPhraseRows textarea:last-child')?.focus()};$('#aiSaveEvent').onclick=()=>{if(!$('#aiEventForm').reportValidity())return;current.phrases=$$('[data-ai-phrase]').map(input=>input.value.trim()).filter(Boolean).slice(0,50);if(!current.phrases.length)return toast('Добавьте хотя бы одну фразу');const d=Object.fromEntries(new FormData($('#aiEventForm')));Object.assign(current,{name:String(d.name).trim(),action:d.action,emotion:d.emotion,phrase:current.phrases[0],phrases:current.phrases,duration:Math.max(500,Number(d.duration)||1000),priority:Math.max(0,Number(d.priority)||0),cooldown:Math.max(0,Number(d.cooldown)||0),manual:d.manual==='on'});const idx=S.aiEvents.findIndex(e=>e.id===id);if(idx>=0)S.aiEvents[idx]=current;persist();log('Изменено событие '+current.name);closeModal();render()}})}

const emp=id=>S.employees.find(e=>e.id===id)||S.employees[0], client=id=>S.clients.find(c=>c.id===id)||{}, branch=id=>S.branches.find(b=>b.id===id)||{}, order=id=>S.orders.find(o=>o.id===id)||(S.deletedOrders||[]).find(o=>o.id===id), can=p=>emp(ui.employee).permissions.includes('all')||emp(ui.employee).permissions.includes(p), isadmin=()=>can('all');
function log(action,id=null){S.journal.unshift({id:uid(),time:now(),actor:emp(ui.employee).name,login:emp(ui.employee).login,ip:'192.0.2.10',branch:ui.branch,action,order:id});if(S.journal.length>2500)S.journal.length=2500;persist()}
function toast(t){$('#toast').innerHTML=`<div class="toast">${esc(t)}</div>`;clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').innerHTML='',4200)}
function tag(t){const c=S.tags.find(x=>x.name===t)?.color||'#637086';return `<span class="tag" style="background:${esc(c)}12;color:${esc(c)}"><i class="dot"></i>${esc(t)}</span>`}
function statusPickerMarkup(tags=[]){return `<div class="status-picker" id="orderStatusPicker"><button type="button" class="status-picker-trigger" id="orderStatusTrigger" aria-haspopup="listbox" aria-expanded="false"><span id="orderStatusValue">${tags.length?tags.map(tag).join(''):'<span class="status-placeholder">Выбрать статус</span>'}</span>${ico('down')}</button><div class="status-picker-menu hidden" id="orderStatusMenu" role="listbox">${S.tags.filter(t=>!t.archived).map(t=>`<label class="status-option"><input type="checkbox" data-order-tag value="${esc(t.name)}" ${tags.includes(t.name)?'checked':''}><span>${tag(t.name)}</span></label>`).join('')||'<small class="muted">Статусы добавляются в настройках</small>'}</div></div>`}
const opt=(values,value)=>values.map(v=>{const [id,title]=Array.isArray(v)?v:[v,v];return `<option value="${esc(id)}" ${String(value)===String(id)?'selected':''}>${esc(title)}</option>`}).join('');
function field(label,key,value='',type='text',required=false,extra=''){const numeric=type==='number',inputType=numeric?'text':type,inputExtra=numeric?' inputmode="decimal" autocomplete="off"':'';return `<label><span class="field-label">${label}${required?' <span class="required" aria-hidden="true">*</span>':''}</span><input name="${key}" type="${inputType}" value="${esc(value)}" ${required?'required':''} ${extra}${inputExtra}></label>`}
function selectField(label,key,values,value,required=false){return `<label><span class="field-label">${label}${required?' <span class="required" aria-hidden="true">*</span>':''}</span><select name="${key}" ${required?'required':''}>${opt(values,value)}</select></label>`}
const activeItems=o=>o.items.filter(i=>i.state==='available'), outstanding=o=>sum(o.items.map(i=>Math.max(0,i.cost-(i.repaid||0)))), costs=i=>sum(S.tx.filter(t=>!t.cancelled&&t.kind==='cost'&&t.item===i.id).map(t=>-t.amount));
function bankPartAccount(part,branchId){
  if(!['bank','card'].includes(part.method))return '';
  if(part.account)return part.account;
  if(part.method!=='bank')return '';
  const accounts=S.accounts.filter(a=>a.branch===branchId);return accounts.length===1?accounts[0].id:'';
}
function ensureBankAccountReferences(){
  let changed=false;
  const mainAccounts=S.accounts.filter(a=>a.branch==='b0'&&a.name==='Основной счёт');
  for(const tx of S.tx||[])for(const part of tx.parts||[])if(part.method==='bank'||part.method==='card'){
    // Legacy bank and card movements can be attached automatically when the branch has one account.
    const branchAccounts=S.accounts.filter(a=>a.branch===tx.branch&&!a.archived);
    const openingDeposit=part.method==='bank'&&tx.branch==='b0'&&tx.kind==='fund'&&tx.date==='2026-10-20T09:00:00'
      &&tx.label==='Пополнение кассы'&&tx.amount===1000000&&part.amount===100000;
    const named=openingDeposit&&mainAccounts.length===1?mainAccounts[0]:part.method==='card'&&branchAccounts.length===1?branchAccounts[0]:null;
    const id=part.account||named?.id||bankPartAccount(part,tx.branch),account=S.accounts.find(a=>a.id===id);
    if(id&&!part.account){part.account=id;changed=true;}
    if(account&&!part.accountName){part.accountName=account.name;changed=true;}
  }
  return changed;
}
function balance(b=ui.branch,m,accountId=null,excludeTxId=null){
  return sumMoney(S.tx.filter(t=>!t.cancelled&&t.branch===b&&t.id!==excludeTxId).flatMap(t=>(t.parts||[]).filter(p=>(!m||p.method===m)&&(!accountId||bankPartAccount(p,b)===accountId))).map(p=>p.amount));
}
function commissionAccrued(o,at){
  const start=Date.parse(o.commissionBillingStart||o.start);
  const end=o.closedAt?Math.min(at,Date.parse(o.closedAt)):at;
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<start)return 0;
  const day=86400000,days=Math.max(1,Math.ceil((end-start)/day)),changes=o.tariffChanges||[];
  const initial=changes[0]?.old??o.tariff;
  let total=0;
  for(let d=0;d<days;d++){
    const boundary=start+d*day;
    let rate=initial;
    for(const change of changes)if(Date.parse(change.time)<=boundary)rate=change.value;
    total+=numericValue(rate);
  }
  return roundMoney(total);
}
function fee(o,at=Date.now()){
  const payments=S.tx.filter(t=>t.order===o.id&&t.kind==='charges'&&t.commissionPayment&&!t.cancelled&&Date.parse(t.date)<=at);
  return Math.max(0,roundMoney(numericValue(o.previousCommissionAccrued)+commissionAccrued(o,at)-numericValue(o.feePaid)-sum(payments.map(t=>t.amount))));
}
function amount(o){return sum(o.items.map(i=>i.cost))}
function badgeType(t){return `<span class="tag ${typeColor[t]}">${types[t]}</span>`}function deviceIcon(i){return i?.category?.includes('Ноутбуки')?'laptop':i?.category==='Часы'?'watch':i?.category==='Телефоны'?'phone':i?.category==='Фототехника'?'camera':'box'}
function saveColumnSession(){try{sessionStorage.setItem('skupka-column-session-v1',JSON.stringify({filters:ui.columnFilters,sort:ui.columnSort}))}catch{}}
function orderColumnIsActive(key){return Boolean(ui.columnFilters?.[key]||ui.columnSort?.key===key||(key==='no'&&ui.columnSort?.key==='status'))}
function orderColumnFilterValue(o,k){let i=o.items?.[0]||{};switch(k){case'no':return String(o.no);case'item':return String(i.name||'');case'client':return String(client(o.client).name||'');case'type':return String(o.type||'');case'amount':return String(amount(o));case'tags':return String(o.tags?.[0]||'');case'employee':return String(o.employee||'');case'date':return String(o.created||'').slice(0,10);default:return''}}
function orderColumnSortValue(o,k){if(k==='status')return o.status==='active'?0:o.status==='closed'?1:2;const v=orderColumnFilterValue(o,k);if(k==='no'||k==='amount')return Number(v)||0;if(k==='date')return new Date(v+'T00:00:00').getTime()||0;return v.toLocaleLowerCase? v.toLocaleLowerCase('ru-RU'):String(v).toLowerCase()}
function orderColumnLabelValue(o,k){const v=orderColumnFilterValue(o,k);if(k==='no')return '#'+v;if(k==='type')return types[v]||v;if(k==='employee')return emp(v).name||v;if(k==='date')return v?new Date(v+'T12:00:00').toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit',year:'numeric'}):'Без даты';if(k==='amount')return money(v);return v||'Не указано'}
function orderColumnOptions(k){const rows=S.orders.filter(o=>(o.branch===ui.branch||o.items.some(i=>i.branch===ui.branch))&&(!ui.type||o.type===ui.type));const seen=new Set();return rows.map(o=>{const value=orderColumnFilterValue(o,k);if(seen.has(value))return null;seen.add(value);return [value,orderColumnLabelValue(o,k)]}).filter(Boolean).sort((a,b)=>a[1].localeCompare(b[1],'ru'))}
function orderColumnMenu(k,label){
  const sort=ui.columnSort?.key===k?ui.columnSort.dir:'';
  const statusSort=ui.columnSort?.key==='status'?ui.columnSort.dir:'';
  const statusActions=k==='no'?'<div class="column-menu-caption">Состояние</div><div class="column-status-actions"><button type="button" class="column-sort-btn '+(statusSort==='asc'?'active':'')+'" data-col-sort="status" data-dir="asc">В работе</button><button type="button" class="column-sort-btn '+(statusSort==='desc'?'active':'')+'" data-col-sort="status" data-dir="desc">Завершён</button></div>':'';
  return '<div class="column-filter-menu" data-column-menu="'+esc(k)+'" role="dialog" aria-label="Фильтр колонки '+esc(label)+'"><div class="column-menu-title">'+esc(label)+'</div><div class="column-menu-caption">Сортировка</div><div class="column-sort-actions"><button type="button" class="column-sort-btn '+(sort==='asc'?'active':'')+'" data-col-sort="'+esc(k)+'" data-dir="asc">↑ Возрастанию</button><button type="button" class="column-sort-btn '+(sort==='desc'?'active':'')+'" data-col-sort="'+esc(k)+'" data-dir="desc">↓ Убыванию</button></div>'+statusActions+(orderColumnIsActive(k)?'<button type="button" class="btn small column-reset" data-col-filter-reset="'+esc(k)+'">Сбросить</button>':'')+'</div>';
}
function dataOrders(filter=ui.filter,query=ui.query){const at=Date.now();let rows=S.orders.filter(o=>(o.branch===ui.branch||o.items.some(i=>i.branch===ui.branch))&&(!ui.type||o.type===ui.type)&&(!filter.tag||o.tags.includes(filter.tag))&&(!filter.employee||o.employee===filter.employee)&&(!filter.type||o.type===filter.type)&&(!filter.category||o.items.some(i=>i.category===filter.category))&&(!filter.state||orderState(o,at)===filter.state)&&(!filter.from||o.created.slice(0,10)>=filter.from)&&(!filter.to||o.created.slice(0,10)<=filter.to)&&(!query||[o.no,client(o.client).name,client(o.client).phone,...o.items.map(i=>i.name)].join(' ').toLowerCase().includes(query.toLowerCase())));for(const [key,value] of Object.entries(ui.columnFilters||{}))if(value)rows=rows.filter(o=>orderColumnFilterValue(o,key)===String(value));const sort=ui.columnSort?.key;if(sort){const direction=ui.columnSort.dir==='asc'?1:-1;rows.sort((a,b)=>{const av=orderColumnSortValue(a,sort),bv=orderColumnSortValue(b,sort);return av<bv?-direction:av>bv?direction:0})}return rows}
function render(){let nav=[['orders','orders','Заказы'],['catalog','box','Каталог'],['cash','wallet','Касса'],['analytics','chart','Аналитика'],['journal','history','Журнал'],['templates','doc','Шаблоны документов'],['settings','settings','Настройки']];$('#app').innerHTML=`<aside class="sidebar" id="sidebar"><div class="brand"><span class="brandmark">${ico('box')}</span><span class="brand-name">скупка</span><button type="button" class="sidebar-toggle" data-action="menu" aria-label="Свернуть меню" title="Свернуть меню">${ico('menu')}</button></div><nav class="nav">${nav.filter(([p])=>can(p==='catalog'?'orders':p)).map(([p,i,t])=>`<button class="navbutton ${ui.page===p?'active':''}" data-nav="${p}">${ico(i)}<span class="nav-label">${t}</span>${p==='orders'?`<span class="counter">${S.orders.filter(o=>o.branch===ui.branch&&o.status==='active').length}</span>`:''}</button>${p==='catalog'&&ui.page==='catalog'?`<div class="subnav">${Object.entries(types).map(([k,v])=>`<button data-type="${k}" class="${ui.type===k?'active':''}">${v}</button>`).join('')}</div>`:''}`).join('')}</nav><div class="sidefoot">${serviceLinks()}<div class="account glass-account"><div class="avatar blue">${esc(emp(ui.employee).name.slice(0,1))}</div><div class="grow account-copy"><strong>${esc(emp(ui.employee).name)}</strong><small>${esc(emp(ui.employee).role)}</small></div><button class="account-action" title="Сменить аккаунт" aria-label="Сменить аккаунт" data-action="switchUser">${ico('logout')}</button></div></div></aside><div class="main"><header class="topbar"><button class="iconbtn mobilemenu" data-action="menu" aria-label="Меню">${ico('menu')}</button><div class="global-search">${ico('search')}<input id="globalSearch" placeholder="Найти клиента по имени или телефону" aria-label="Поиск клиента"><div id="globalResults"></div></div><span class="muted date-top" style="font-size:12px">${todayLabel}</span>${workingStaffMarkup()}<div class="branchbox">${ico('branch')}<select id="branchSelect" aria-label="Филиал">${opt(S.branches.filter(b=>!b.archived&&(isadmin()||emp(ui.employee).branches.includes(b.id))).map(b=>[b.id,b.name]),ui.branch)}</select></div></header><main class="content" id="content">${page()}</main></div>`;applySidebarState();bindMain();renderAiDock()}
function page(){switch(ui.page){case'cash':return cashPage();case'analytics':return analyticsPage();case'journal':return journalPage();case'templates':return templatesPage();case'settings':return settingsPage();default:return ordersPage()}}
function head(title,sub,actions=''){return `<div class="pagehead"><div><h1>${title}</h1><p class="subtitle">${sub}</p></div><div class="flex gap6 wrap">${actions}</div></div>`}
function hasOrderFilter(filter=ui.filter,query=ui.query){return Object.values(filter).some(Boolean)||!!query.trim()}
const orderFilterStates=[['active','В работе'],['closed','Завершённые'],['overdue','Просроченные']];
function orderState(o,at=Date.now()){
  return o.status==='active'&&o.type==='pledge'&&Date.parse(o.end)<at?'overdue':o.status;
}
function orderFilterPanel(){const f=ui.filterDraft||{},limit=S.savedOrderFilters.length>=5;return `<div class="filters order-filters">
${selectField('Операция','f_type',[['','Все операции'],...Object.entries(types)],f.type)}
${selectField('Статус заказа','f_tag',[['','Все статусы'],...S.tags.filter(t=>!t.archived).map(t=>t.name)],f.tag)}
${selectField('Сотрудник','f_employee',[['','Все сотрудники'],...S.employees.map(e=>[e.id,e.name])],f.employee)}
${selectField('Состояние','f_state',[['','Все состояния'],...orderFilterStates],f.state)}
${selectField('Категория товара','f_category',[['','Все категории'],...S.categories.map(c=>[c.name,c.archived?'Архивная категория · '+c.name:c.name])],f.category)}
${field('С даты','f_from',f.from,'date')}${field('По дату','f_to',f.to,'date')}
<div class="filter-save-row">${field('Название вкладки','savedFilterName',ui.filterName||'','text',false,'maxlength="40" placeholder="Например: Связаться с клиентом"')}<span class="muted">${S.savedOrderFilters.length} из 5 вкладок</span></div>
<div class="filter-controls"><button class="btn primary" data-action="applyOrderFilters">Применить</button><button class="btn" data-action="saveOrderFilter" ${limit?'disabled':''}>${ico('plus')} Сохранить вкладку</button><button class="link" data-action="clearFilterDraft">Сбросить условия</button><span class="muted">${limit?'Достигнут лимит. Удалите одну из вкладок, чтобы сохранить новую.':'«Применить» фильтрует список без создания вкладки.'}</span></div><div class="formerror" id="filterError" role="alert"></div></div>`}
function orderFilterTabs(){return `<div class="tabs order-filter-tabs" aria-label="Фильтры заказов"><button data-order-filter="" class="${!ui.activeFilterId&&!hasOrderFilter()?'active':''}" aria-pressed="${!ui.activeFilterId&&!hasOrderFilter()}">Все заказы <span class="count">${dataOrders({},'').length}</span></button>${S.savedOrderFilters.map(f=>`<div class="saved-filter-tab ${ui.activeFilterId===f.id?'active':''}"><button data-order-filter="${esc(f.id)}" aria-pressed="${ui.activeFilterId===f.id}" title="${esc(f.name)}">${esc(f.name)} <span class="count">${dataOrders(f.filter,f.query).length}</span></button><button class="delete-filter" data-delete-filter="${esc(f.id)}" aria-label="Удалить фильтр ${esc(f.name)}" title="Удалить фильтр">${ico('close')}</button></div>`).join('')}</div>${!ui.activeFilterId&&hasOrderFilter()?`<div class="temporary-filter"><span>${ico('filter')} Фильтр без сохранения · Найдено заказов: ${dataOrders().length}</span><button class="link" data-action="clearFilters">Сбросить</button></div>`:''}`}
function applyOrderFilter(save=false){
  const filter=Object.fromEntries(['type','tag','employee','state','category','from','to'].map(k=>[k,ui.filterDraft?.[k]||'']));
  if(!orderFilterStates.some(([state])=>state===filter.state))filter.state='';
  const fail=text=>{if($('#filterError'))$('#filterError').textContent=text;else toast(text);return false};
  if(filter.from&&filter.to&&filter.from>filter.to)return fail('Дата начала должна быть не позже даты окончания.');
  if(save){
    if(S.savedOrderFilters.length>=5)return fail('Можно сохранить до 5 фильтров. Удалите одну из вкладок.');
    let name=(ui.filterName||'').trim();
    if(!name){let n=1;while(S.savedOrderFilters.some(f=>f.name==='Фильтр '+n))n++;name='Фильтр '+n}
    if(name.length>40)return fail('Название вкладки должно быть не длиннее 40 символов.');
    if(S.savedOrderFilters.some(f=>f.name.toLocaleLowerCase()===name.toLocaleLowerCase()))return fail('Вкладка с таким названием уже существует. Укажите другое.');
    const saved={id:uid(),name,filter:{...filter},query:ui.query};
    S.savedOrderFilters.push(saved);ui.activeFilterId=saved.id;
    log('Сохранён фильтр заказов «'+name+'»');persist();
  }else ui.activeFilterId='';
  ui.filter=filter;ui.filterDraft={...filter};ui.pageNum=1;ui.filters=false;ui.filterName='';render();
  if(save)toast('Фильтр сохранён вкладкой');return true;
}
function selectOrderFilter(id){
  const f=S.savedOrderFilters.find(f=>f.id===id);
  ui.filter=f?{...f.filter}:{};ui.query=f?.query||'';ui.activeFilterId=f?.id||'';
  ui.filterDraft={...ui.filter};ui.filterName='';ui.filters=false;ui.pageNum=1;render();
}
function deleteOrderFilter(id){
  const f=S.savedOrderFilters.find(f=>f.id===id);if(!f)return;
  S.savedOrderFilters=S.savedOrderFilters.filter(f=>f.id!==id);
  log('Удалён фильтр заказов «'+f.name+'»');persist();
  if(ui.activeFilterId===id)selectOrderFilter('');else render();
  toast('Вкладка удалена');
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
      e.preventDefault();e.stopPropagation();
      const index=columns.findIndex(col=>col.dataset.col===handle.dataset.colResizer),startX=e.clientX;
      const widths=columns.map(col=>table.querySelector(`th[data-col-key="${col.dataset.col}"]`).getBoundingClientRect().width);
      const move=ev=>{
        const next=[...widths];next[index]=Math.max(90,Math.round(widths[index]+ev.clientX-startX));
        ui.columnWidths=Object.fromEntries(columns.map((col,i)=>[col.dataset.col,next[i]]));
        applyWidths(next);
      };
      const up=()=>{
        document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
        try{localStorage.setItem('skupka-column-widths',JSON.stringify(ui.columnWidths))}catch{}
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
  if(!window.__skupkaColumnMenuOutside){
    document.addEventListener('click',e=>{
      if(ui.columnMenu&&!e.target.closest('.column-filter-wrap')&&!e.target.closest('[data-column-menu]')){ui.columnMenu='';ui.columnFilterDraft={};clearColumnMenuDom();render()}
    });
    window.__skupkaColumnMenuOutside=true;
  }
}
function remainingPrincipal(item){return Math.max(0,numericValue(item.cost)-numericValue(item.repaid))}
function operationItemCards(kind,items,orderType,refundValue,groupedRefundIds=new Set()){
  const pledge=orderType==='pledge';
  const value=i=>kind==='sell'?(pledge?remainingPrincipal(i):i.price):kind==='refund'?(refundValue?refundValue(i):i.state==='sold'?i.sale||0:i.cost||0):pledge?remainingPrincipal(i):i.cost-(i.repaid||0);
  const hint=kind==='sell'?(pledge?'Сумма выдачи':'Рекомендованная цена'):kind==='refund'?'Сумма возврата':'Стоимость позиции';
  return '<div class="sale-item-grid operation-item-grid" aria-label="Товары операции">'+(items.map(i=>{const bundle=kind==='refund'&&(groupedRefundIds.has(i.id)||orderType!=='consign'&&i.state==='sold'&&!i.sale);return '<label class="sale-item-card"><input type="checkbox" name="op_item" value="'+i.id+'" checked><span class="sale-item-name">'+esc(i.name)+'</span><span class="sale-item-price">'+(bundle?'Продано общей суммой':money(value(i)))+'</span><small>'+(bundle?'Сумма указана в операции':hint)+'</small>'+(kind==='sell'&&orderType==='consign'?'<small class="sale-item-commission">Комиссия магазина<strong>'+esc(consignTerms(i.commission,i.commissionType==='percent'))+(i.commissionType==='percent'?'':' за товар')+'</strong></small>':'')+'</label>'}).join('')||'<div class="notice">Нет доступных товаров для этой операции.</div>')+'</div>';
}

function ordersPage(){const rows=dataOrders(),all=S.orders.filter(o=>o.branch===ui.branch),over=all.filter(o=>orderState(o)==='overdue'),cols=[['no','Заказ'],['item','Товар'],['client','Клиент'],['type','Операция'],['amount','Сумма'],['tags','Пометки'],['employee','Сотрудник'],['date','Дата']];return head(ui.page==='catalog'?types[ui.type]||'Каталог':'Заказы','Все сделки филиала в одном месте',`<button class="btn" data-action="export">${ico('download')} Экспорт</button><div class="menuanchor"><button class="btn primary" data-action="createMenu">${ico('plus')} Создать заказ ${ico('down')}</button><div id="createMenu" class="dropdown hidden">${Object.entries(types).map(([k,v])=>`<button data-create="${k}">${ico(k==='pledge'?'clock':'box')}${v}</button>`).join('')}</div></div>`)+`<div class="summary-strip"><div class="summary-item"><span class="summary-icon">${ico('orders')}</span><div><small>Активные заказы</small><strong>${all.filter(o=>o.status==='active').length}</strong></div></div><div class="summary-item"><span class="summary-icon" style="color:#a97629;background:#fff5e4">${ico('clock')}</span><div><small>Просроченные комиссии</small><strong>${over.length}</strong></div></div><div class="summary-item"><span class="summary-icon" style="color:#26815c;background:#ebf7ef">${ico('wallet')}</span><div><small>Баланс филиала</small><strong class="num">${money(balance())}</strong></div></div></div><div class="toolbar"><div class="search">${ico('search')}<input id="orderSearch" value="${esc(ui.query)}" placeholder="Заказ, товар или клиент" aria-label="Поиск заказов"></div><div class="grow"></div><button class="btn" data-action="filters">${ico('filter')} Фильтры ${Object.values(ui.filter).some(Boolean)?'<i class="dot" style="color:var(--blue)"></i>':''}</button>${isadmin()?'<button class="btn" data-action="deletedOrders">Удалённые</button>':''}<button class="btn" data-action="columns">${ico('columns')} Колонки</button></div>${ui.filters?orderFilterPanel():''}${orderFilterTabs()}<div style="height:18px"></div><div class="tablebox resizable-tablebox"><div class="resizable-table-scroll"><table class="resizable-table"><colgroup>${cols.filter(([k])=>!ui.hidden.includes(k)).map(([k])=>`<col data-col="${k}">`).join('')}<col data-col="actions" style="width:48px"></colgroup><thead><tr>${cols.filter(([k])=>!ui.hidden.includes(k)).map(([k,t])=>`<th data-col-key="${k}" ${k==='amount'?'class="right"':''}><div class="column-head"><span>${t}</span><span class="column-filter-wrap"><button type="button" class="column-filter-trigger ${orderColumnIsActive(k)?'active':''}" data-col-menu="${k}" aria-label="Фильтр и сортировка: ${t}" title="Фильтр и сортировка">${ico('filter')}</button>${ui.columnMenu===k?orderColumnMenu(k,t):''}</span></div><span class="column-resizer" data-col-resizer="${k}" aria-hidden="true"></span></th>`).join('')}<th></th></tr></thead><tbody>${rows.slice((ui.pageNum-1)*30,ui.pageNum*30).map(o=>{let c=client(o.client),i=o.items[0]||{name:'Нет товаров',category:'',serial:''};let data={no:`<div class="order-cell"><span class="order-number">#${o.no}</span><span class="order-status ${o.status==='closed'?'is-closed':'is-active'}">${o.status==='draft'?'Черновик':o.status==='closed'?'Завершён':orderState(o)==='overdue'?'<span class="negative">Просрочен</span>':'В работе'}</span></div>`,item:`<div class="device"><div class="deviceicon">${ico(deviceIcon(i))}</div><div><strong>${esc(i.name||'Новый товар')}</strong><small>${esc(i.category)}${o.items.length>1?' · ещё '+(o.items.length-1):''}</small></div></div>`,client:`<button class="link" data-client="${c.id}">${esc(c.name||'Не выбран')}</button><small>${esc(c.phone)}</small>`,type:badgeType(o.type),amount:`<strong class="num">${money(amount(o))}</strong><small>${o.type==='pledge'?o.tariff+' ₽ / день':o.type==='consign'?'на витрине '+money(i.price):'стоимость приёма'}</small>`,tags:`<div class="badge-list">${o.tags.map(tag).join('')}</div>`,employee:employeeCellMarkup(o.employee),date:`${date(o.created)}<small>${new Date(o.created).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</small>`};return `<tr class="clickable" data-order="${o.id}" style="${o.color?'background:'+esc(o.color)+'12':''}">${cols.filter(([k])=>!ui.hidden.includes(k)).map(([k])=>`<td data-cell-col="${k}" class="${k==='amount'?'right':''}">${data[k]}</td>`).join('')}<td style="color:#9da9ba">${ico('chevron')}</td></tr>`}).join('')||`<tr><td colspan="${cols.filter(([k])=>!ui.hidden.includes(k)).length+1}"><div class="empty"><h3>Заказов пока нет</h3>Измените фильтры или создайте первый заказ.</div></td></tr>`}</tbody></table></div><div class="tablefoot"><span>Показано ${Math.min(30,rows.length)} из ${rows.length} заказов</span><div class="pagination">${Array.from({length:Math.max(1,Math.ceil(rows.length/30))},(_,i)=>`<button data-pagenum="${i+1}" class="${ui.pageNum===i+1?'active':''}">${i+1}</button>`).join('')}</div></div></div><div class="footnote"><span>Нажмите на заказ, чтобы открыть карточку</span><span>Демонстрационные данные · Сохранение в браузере</span></div>`}
function bindMain(){bindServiceLinks(); $$('[data-nav]').forEach(b=>b.onclick=()=>{requestDiscard(()=>{closeModal();ui.page=b.dataset.nav;ui.type=ui.page==='catalog'?'buy':'';ui.tag='';ui.query='';ui.activeFilterId='';ui.pageNum=1;log('Переход в раздел «'+b.textContent.trim()+'»');render()})});$$('[data-type]').forEach(b=>b.onclick=()=>{ui.type=b.dataset.type;render()});$('#branchSelect').onchange=e=>{const value=e.target.value;e.target.value=ui.branch;requestDiscard(()=>{closeModal();ui.branch=value;ui.pageNum=1;ui.journalPageNum=1;log('Переключение филиала');render()})};if($('#globalSearch'))$('#globalSearch').oninput=e=>{let q=e.target.value.toLowerCase();$('#globalResults').innerHTML=q?`<div class="search-results">${S.clients.filter(c=>Object.values(c).join(' ').toLowerCase().includes(q)).slice(0,6).map(c=>`<button data-client="${c.id}"><strong>${esc(c.name)}</strong><small style="display:block">${esc(c.phone)}</small></button>`).join('')||'<div style="padding:12px">Клиент не найден</div>'}</div>`:'';bindClients()};if($('#orderSearch'))$('#orderSearch').oninput=e=>{ui.query=e.target.value;ui.activeFilterId='';ui.pageNum=1;let pos=e.target.selectionStart;render();$('#orderSearch').focus();$('#orderSearch').setSelectionRange(pos,pos)};$$('[data-order]').forEach(b=>b.onclick=e=>{if(e.target.closest('[data-client]'))return;openOrder(b.dataset.order,true)});bindClients();$$('[data-create]').forEach(b=>b.onclick=()=>newOrder(b.dataset.create));$$('[data-order-filter]').forEach(b=>b.onclick=()=>selectOrderFilter(b.dataset.orderFilter));$$('[data-delete-filter]').forEach(b=>b.onclick=()=>deleteOrderFilter(b.dataset.deleteFilter));if($('[name=savedFilterName]'))$('[name=savedFilterName]').oninput=e=>{ui.filterName=e.target.value};$$('[data-pagenum]').forEach(b=>b.onclick=()=>{ui.pageNum=+b.dataset.pagenum;render()});$$('[name^=f_]').forEach(i=>i.onchange=()=>{ui.filterDraft[i.name.slice(2)]=i.value;if($('#filterError'))$('#filterError').textContent=''});$$('[data-action]').forEach(b=>b.onclick=()=>action(b.dataset.action));bindColumnResizers();bindColumnMenus();bindPage()}
function bindClients(){$$('[data-client]').forEach(b=>b.onclick=e=>{e.stopPropagation();openClient(b.dataset.client)})}
function action(a){if(a==='transferLog')return transferLogModal();if(a==='clearJournal')return clearJournal();if(a==='deletedOrders')return deletedOrdersModal();if(a==='menu')return toggleSidebar();if(a==='createMenu')return $('#createMenu').classList.toggle('hidden');if(a==='filters'){ui.filters=!ui.filters;if(ui.filters){ui.filterDraft={...ui.filter};ui.filterName=''}return render()}if(a==='clearFilters')return selectOrderFilter('');if(a==='clearFilterDraft'){ui.filterDraft={};return render()}if(a==='applyOrderFilters')return applyOrderFilter();if(a==='saveOrderFilter')return applyOrderFilter(true);if(a==='cashFilters'){ui.cashFilters=!ui.cashFilters;if(ui.cashFilters)ui.cashFilterDraft={...ui.cashFilter};return render()}if(a==='clearCashFilters'){delete ui.cashBankAccounts[ui.branch];ui.cashFilter={};ui.cashFilterDraft={};ui.cashQuickFilter='all';ui.cashPageNum=1;ui.cashFilters=false;return render()}if(a==='resetAnalyticsFilters'){ui.periodFrom='';ui.periodTo='';ui.reportBranch=ui.branch;ui.reportEmployee='';return render()}if(a==='applyCashFilters'){ui.cashFilter={...(ui.cashFilterDraft||{})};ui.cashPageNum=1;ui.cashFilters=false;return render()}if(a==='columns')return modal('Колонки списка',`<div class="stack">${[['no','Номер'],['item','Товар'],['client','Клиент'],['type','Операция'],['amount','Сумма'],['tags','Пометки'],['employee','Сотрудник'],['date','Дата']].map(([k,t])=>`<label class="checkbox"><input type="checkbox" data-col="${k}" ${!ui.hidden.includes(k)?'checked':''}>${t}</label>`).join('')}</div>`,`<button class="btn primary" id="saveColumns">Применить</button>`,()=>{$('#saveColumns').onclick=()=>{const choices=$$('#overlay input[data-col]');if(!choices.some(i=>i.checked))return toast('Оставьте хотя бы одну колонку');ui.hidden=choices.filter(i=>!i.checked).map(i=>i.dataset.col);ui.columnWidths={};try{localStorage.removeItem('skupka-column-widths')}catch{}closeModal();render()}});if(a==='export')return exportReport();if(a==='switchUser')return switchUser();if(a==='cashIn'||a==='cashOut')return cashOperation(a==='cashIn'?1:-1);if(a==='transfer')return transferModal();if(a==='newSetting')return ui.setting==='aiModels'?aiModelModal():settingEditor();if(a==='newTemplate')return addTemplate();if(a==='salary')return salaryModal();if(a==='schedule')return scheduleModal();}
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
function backButton() {
  return `<button class="btn small modal-back" type="button" id="backModal" aria-label="Вернуться назад"><span aria-hidden="true">←</span> Назад</button>`;
}
function finishModal() {
  currentModal.context = {draft, selected, op, formDirty, printDoc};
  $('#backModal').onclick = backModal;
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
  beginModal(key);
  $('#overlay').innerHTML=`<div class="overlay"><section role="dialog" aria-modal="true" aria-label="${esc(title)}" class="modal ${size}"><div class="modalhead">${backButton()}<h2>${title}</h2><button class="iconbtn" type="button" id="closeModal" aria-label="Закрыть">${ico('close')}</button></div><div class="modalbody">${body}</div>${foot?`<div class="modalfoot">${foot}</div>`:''}</section></div>`;
  $('#closeModal').onclick=()=>requestDiscard(closeModal);
  bind(); finishModal();
  setTimeout(()=>$('#overlay input:not([type=checkbox])')?.focus(),60);
}
function closeModal() {
  stopCamera(); $('#overlay').innerHTML=''; modalTrail=[]; currentModal=null;
  formDirty=false; draft=null; selected=null; op=null;
}
const clientSections = [
  ['Основные данные', [['name','Фамилия, имя и отчество'],['phone','Контактный телефон'],['type','Тип клиента'],['source','Откуда о нас узнали'],['birthday','Дата рождения','date']]],
  ['Паспорт и адреса', [['passport','Серия и номер паспорта'],['issued','Кем выдан'],['issuedDate','Дата выдачи','date'],['code','Код подразделения'],['address','Адрес регистрации'],['living','Адрес проживания']]],
  ['Дополнительная информация', [['info','Дополнительная информация'],['warning','Предупреждение']]],
  ['Реквизиты организации', [['company','Название организации'],['inn','ИНН'],['kpp','КПП'],['ogrn','ОГРН'],['legal','Юридический адрес'],['post','Почтовый адрес'],['representative','Представитель и должность'],['authority','Основание полномочий'],['account','Расчётный счёт'],['bank','Банк / БИК / корреспондентский счёт']]]
];
function clientWarningMarkup(c){
  const editable=can('orders'),warning=String(c.warning||'');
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
  return clientSections.filter(([title,rows],n)=>n!==3||c.type==='Юридическое лицо'||rows.some(([key])=>c[key])).map(([title,rows])=>`<section class="section"><h3>${title}</h3>${detailFields(rows,c)}</section>`).join('')+savedCustomFields('client',c.custom);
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
function attachments(files=[],photos=[]) {
  return `<section class="section"><h3>Фотографии и файлы</h3><div class="attachment-list">${[...photos.map((data,n)=>({data,name:'Фотография '+(n+1)})),...files].map(f=>{const data=typeof f==='string'?f:f.data,name=f.name||'Файл',short=shortFileName(name),isImage=/^data:image\//i.test(data||'');if(!/^data:(image\/(png|jpeg|jpg|webp|gif);|application\/|text\/plain;)/i.test(data||''))return `<div class="attachment"><span class="attachment-name" title="${esc(name)}">${esc(short)}</span></div>`;if(isImage)return `<div class="attachment photo-attachment"><a class="attachment-preview" href="${esc(data)}" target="_blank" rel="noopener noreferrer" aria-label="Открыть ${esc(name)} для просмотра"><img src="${esc(data)}" alt="${esc(name)}"></a><div class="attachment-meta"><span class="attachment-name" title="${esc(name)}">${esc(short)}</span><div class="attachment-actions"><a class="btn small" href="${esc(data)}" target="_blank" rel="noopener noreferrer">Открыть для просмотра</a><a class="btn small attachment-download" href="${esc(data)}" data-name="${esc(name)}" download="${esc(name)}" onclick="downloadAttachment(this);return false">Скачать файл</a></div></div></div>`;return `<a class="attachment attachment-download" href="${esc(data)}" data-name="${esc(name)}" download="${esc(name)}" onclick="downloadAttachment(this);return false">${ico('doc')}<span class="attachment-name" title="${esc(name)}">${esc(short)}</span>${ico('download')}</a>`}).join('')||'<small>Файлы не добавлены</small>'}</div></section>`;
}
function openClient(id) {
  const c=client(id),orders=S.orders.filter(o=>o.client===id&&(isadmin()||emp(ui.employee).branches.includes(o.branch)));
  modal('Карточка клиента',`<div class="client-hero-card"><div class="avatar blue">${esc(c.name?.[0])}</div><div><h2>${esc(c.name)}</h2><p class="muted">${esc(c.phone)} · ${esc(c.type)}</p></div></div>${clientDetails(c)}${attachments(c.files,c.photos)}<h3>Все заказы клиента <span class="muted">${orders.length}</span></h3>${orders.map(o=>`<button class="setting-row client-order-row" style="width:100%;text-align:left" data-corder="${o.id}"><span class="order-number">#${o.no}</span><span class="grow">${esc(o.items.map(i=>i.name).join(', '))}<small style="display:block">${esc(branch(o.branch).name)} · ${types[o.type]}</small></span><strong>${money(amount(o))}</strong><span class="order-status client-order-status ${o.status==='closed'?'is-closed':'is-active'}">${o.status==='closed'?'Закрыт':o.status==='draft'?'Черновик':'Открыт'}</span>${ico('chevron')}</button>`).join('')||'<p class="muted">Заказов пока нет</p>'}`,`<button class="btn primary" id="newForClient">${ico('plus')} Новый заказ</button>`,()=>{
    bindClientWarnings();$('#newForClient').onclick=()=>newOrder('buy',id);
    $$('[data-corder]').forEach(b=>b.onclick=()=>openOrder(b.dataset.corder));
  },'medium','client:'+id);
}
 function openItem(oid,iid) {
  const o=order(oid),i=o?.items.find(i=>i.id===iid);if(!i)return;
  const settlement=o.type==='consign'?consignSettlement(o):null;
  const saleLine=settlement?.lines.get(iid),advance=settlement?.advances.get(iid)||0;
  const saleGroup=consignSaleGroups(o,settlement).find(g=>g.id===saleLine?.saleId),bundle=saleGroup?.bundle;
  const states={available:'В наличии',sold:'Продан',returned:'Выдан клиенту',refunded:'Возвращён клиенту',written:'Списан',transit:'В пути',inspection:'Требует проверки'};
  const rows=[['category','Категория'],['serial','Серийный номер'],['stateText','Состояние'],['storage','Место хранения'],['branchText','Филиал']];
  if(o.type!=='consign')rows.push(['costText',o.type==='pledge'?'Сумма займа':'Сумма скупки']);
  if(o.type!=='pledge')rows.push(['priceText','Цена на витрине']);
  if(o.type==='consign')rows.push(['commissionText','Комиссия магазина']);
  if(advance>0)rows.push(['advanceText','Аванс клиенту']);
  if(saleLine&&!bundle)rows.push(['ownerDueText','Доля клиента'],['storeShareText','Доля магазина']);
  if(i.sale||i.state==='sold')rows.push(['saleText','Сумма продажи']);
  rows.push(['expenses','Расходы на товар'],['description','Описание и комплектация'],['specs','Характеристики'],['comment','Внутренний комментарий']);
  modal('Карточка товара',`<div class="flex"><span class="deviceicon">${ico(deviceIcon(i))}</span><div><h2>${esc(i.name)}</h2><small>Заказ #${o.no} · ${types[o.type]}</small></div></div>${detailFields(rows,{...i,stateText:states[i.state]||i.state,branchText:branch(i.branch||o.branch).name,costText:money(i.cost),priceText:money(i.price),commissionText:consignTerms(saleLine?.rate??i.commission,saleLine?.percent??(i.commissionType==='percent')),ownerDueText:saleLine?money(saleLine.ownerDue):'',advanceText:money(advance),storeShareText:saleLine?money(saleLine.storeFee):'',saleText:bundle?'В составе общей продажи':saleLine?money(saleLine.sale):i.sale?money(i.sale):'Общая сумма операции',expenses:money(costs(i))})}${bundle?consignSaleGroupMarkup(o,saleGroup):''}${savedCustomFields(o.type,i.custom)}${attachments([],i.photos)}`,`${o.status!=='closed'&&isadmin()?'<button class="btn danger" id="deleteItemCard">Удалить карточку товара</button>':''}${o.status!=='closed'&&can('orders')?`<button class="btn primary" id="editItem">${ico('edit')} Редактировать товар</button>`:''}`,()=>{
    if($('#deleteItemCard'))$('#deleteItemCard').onclick=()=>deleteItem(oid,iid);
    if($('#editItem'))$('#editItem').onclick=()=>{selected=oid;draft=structuredClone(o);draft.clientData=structuredClone(client(o.client));renderOrderForm();const block=$$('[data-item]').find(el=>el.dataset.item===iid);block?.scrollIntoView({block:'start'});block?.querySelector('input')?.focus({preventScroll:true})};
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
  if(!formDirty)return action();
  confirmAction('Несохранённые изменения','Изменения в карточке ещё не сохранены. Вы можете остаться и продолжить редактирование.','Выйти без сохранения',()=>{formDirty=false;action()});
}
function switchUser(){modal('Авторизация сотрудника',`<form id="loginForm" class="stack">${selectField('Сотрудник','loginEmployee',S.employees.filter(e=>!e.archived).map(e=>[e.id,e.name+' · '+e.login]),ui.employee,true)}${field('Пароль','loginPassword','','password',true,'autocomplete="current-password"')}<div class="notice">Пароль задаётся администратором в карточке сотрудника.</div><div class="formerror" id="loginError" role="alert"></div></form>`,`<button class="btn primary" id="loginSubmit">${ico('logout')} Войти</button>`,()=>{$('#loginSubmit').onclick=()=>{const id=$('[name=loginEmployee]').value,pwd=$('[name=loginPassword]').value,user=emp(id);if(!user||String(user.password||'')!==pwd){$('#loginError').textContent='Неверный пароль';return}ui.employee=id;ui.branch=user.branches[0]||S.branches[0].id;ui.page='orders';log('Вход в аккаунт сотрудника');closeModal();render()}})}
function phoneDigits(value){return String(value||'').replace(/\D/g,'')}
function phoneCanonical(value){let q=phoneDigits(value);if(q.length===11&&(q[0]==='7'||q[0]==='8'))q=q.slice(1);return q}
function findClientsByPhone(value){const q=phoneCanonical(value);if(q.length<4)return[];return S.clients.filter(c=>{const stored=phoneCanonical(c.phone);return stored===q||(q.length>=4&&stored.endsWith(q.slice(-4)))}).sort((a,b)=>{const as=phoneCanonical(a.phone)===q?0:1,bs=phoneCanonical(b.phone)===q?0:1;return as-bs})}
function findClientByPhone(value){return findClientsByPhone(value)[0]||null}
function clientPhoneField(c){
  return `<div class="phone-field"><div class="phone-label-row"><label class="field-label" for="clientPhone">Телефон клиента <span id="clientPhoneRequired" class="required${c.noPhone?' hidden':''}" aria-hidden="true" ${c.noPhone?'hidden':''}>*</span></label><label class="phone-optional"><input type="checkbox" name="c_noPhone" ${c.noPhone?'checked':''}> Нет телефона</label></div><input id="clientPhone" name="c_phone" type="tel" value="${esc(c.phone||'')}" ${c.noPhone?'':'required'} placeholder="+7 (___) ___-__-__"></div>`;
}
function bindClientPhoneOptional(){
  const phone=$('#orderForm [name=c_phone]'),checkbox=$('#orderForm [name=c_noPhone]');
  const sync=()=>{
    phone.required=!checkbox.checked;
    $('#clientPhoneRequired').hidden=checkbox.checked;
    $('#clientPhoneRequired').classList.toggle('hidden',checkbox.checked);
    draft.clientData.noPhone=checkbox.checked;
  };
  checkbox.onchange=()=>{readDraft();sync();markFormDirty();};
  sync();
}
function clientMatchMarkup(matches){const list=Array.isArray(matches)?matches.filter(Boolean):matches?[matches]:[];if(!list.length)return '<div id="clientMatch" class="hidden"></div>';if(list.length===1){const c=list[0];return '<div id="clientMatch" class="client-match full"><strong>Клиент найден в базе</strong><small>'+esc(c.name)+' · '+esc(c.phone)+'</small></div>'}return '<div id="clientMatch" class="client-match full"><strong>Найдено несколько клиентов</strong><small>Выберите нужную карточку</small><div class="client-match-options">'+list.map(c=>'<button type="button" class="client-match-option" data-client-match="'+c.id+'"><strong>'+esc(c.name)+'</strong><span>'+esc(c.phone)+'</span></button>').join('')+'</div></div>'}
function blankItem(){return {id:uid(),name:'',category:'Телефоны',cost:0,price:0,serial:'',description:'',specs:'',comment:'',photos:[],branch:ui.branch,storage:S.storage.find(s=>s.branch===ui.branch)?.name||'',state:'available',commission:15,commissionType:'percent',repaid:0,custom:{}}}
function canEnterConsignAdvance(o,item,previous=order(o.id)){
  const saved=previous?.items.find(i=>i.id===item.id);
  return !saved||previous.status==='draft'||saved.advancePending===true;
}
function consignIntakeFields(o,item,prefix){
  const commission=selectField('Комиссия магазина',prefix+'commissionType',[['percent','Процент от продажи'],['fixed','Фиксированная сумма, ₽']],item.commissionType)
    +field('Размер комиссии магазина',prefix+'commission',item.commission,'number',true,'min="0"');
  const advance=canEnterConsignAdvance(o,item)
    ?field('Предварительная выплата (аванс), ₽',prefix+'advance',item.advance||'','number',false,'placeholder="Без аванса"')
    :'';
  return commission+advance;
}
function validateConsignIntake(o){
  if(o.type!=='consign')return '';
  for(const item of o.items){
    if(item.state!=='available')continue;
    const rate=moneyInputValue(item.commission);
    if(rate===''||Number(rate)<0||item.commissionType==='percent'&&Number(rate)>100){
      return 'Укажите комиссию магазина от 0 до 100% или неотрицательную фиксированную сумму.';
    }
    if(!canEnterConsignAdvance(o,item))continue;
    const raw=String(item.advance??'').trim();
    const value=moneyInputValue(raw);
    if(raw&&(!value||Number(value)<0||roundMoney(value)!==Number(value)||!Number.isSafeInteger(moneyCents(value)))){
      return 'Укажите неотрицательный аванс с точностью до копеек.';
    }
  }
  return '';
}
function consignFundedItemIds(o){
  return new Set(S.tx.filter(t=>t.order===o.id&&!t.cancelled&&t.kind==='consignAdvance')
    .flatMap(t=>(t.advanceLines||[]).map(line=>line.itemId)));
}
function creationAdvanceLines(o,previous=order(o.id)){
  if(o.type!=='consign')return [];
  const paid=consignFundedItemIds(o);
  return o.items.filter(i=>i.state==='available'&&canEnterConsignAdvance(o,i,previous)&&!paid.has(i.id)&&roundMoney(i.advance)>0)
    .map(i=>({itemId:i.id,amount:roundMoney(i.advance)}));
}
function newOrder(type,cid){if(!can('orders'))return toast('Нет права создавать заказы');selected=null;const firstTariff=tariffValue(S.tariffs.find(t=>!t.archived))||150;draft={id:uid(),no:nextOrderNumber(),type,client:cid||'',clientData:cid?structuredClone(client(cid)):{name:'',phone:'',noPhone:false,type:'Физическое лицо',source:'',photos:[],files:[],custom:{}},employee:'',branch:ui.branch,created:now(),start:now().slice(0,16),end:new Date(Date.now()+14*86400000).toISOString().slice(0,16),tariff:firstTariff,status:'active',tags:[],items:[blankItem()],comments:[],docs:[],custom:{}};if(document.createElement)aiNotifyAction('order_created','Новый заказ');renderOrderForm()}
function customFields(scope,data={},prefix='x_'){return S.fields.filter(f=>f.scope===scope&&!f.archived).map(f=>f.type==='section'?`<h3 class="customsection">${esc(f.name)}</h3>`:f.type==='select'?selectField(esc(f.name),prefix+f.id,[['','Не выбрано'],...(f.options||'').split(',')],data[f.id],f.required):field(esc(f.name),prefix+f.id,data[f.id]||'',f.type==='number'?'number':f.type==='date'?'date':f.type==='time'?'time':'text',f.required)).join('')}
function itemOnlyModal(oid,iid=''){
  const o=order(oid);if(!o)return;
  if(o.deletedAt||o.status==='closed')return toast('Сначала верните заказ в работу.');
  const existing=iid?o.items.find(item=>item.id===iid):null;
  if(iid&&!existing)return;
  const isNew=!existing;
  const itemPaymentDraft={};
  let working=structuredClone(existing||blankItem());
  working.branch=working.branch||o.branch;
  const title=isNew?'Добавить товар в заказ #'+o.no:'Редактировать товар';
  const body=()=>`<form id="itemOnlyForm" class="stack"><div class="notice">Здесь настраивается только товар. Данные клиента и заказа остаются без изменений.</div><div class="formgrid">${field('Наименование товара','i_name',working.name,'text',true)}${selectField('Категория','i_category',S.categories.filter(x=>!x.archived||x.name===working.category).map(x=>[x.name,x.archived?'Архивная категория · '+x.name:x.name]),working.category)}${field('Серийный номер','i_serial',working.serial)}${o.type!=='consign'?field(o.type==='pledge'?'Сумма займа, ₽':'Сумма скупки, ₽','i_cost',working.cost,'number',true,'min="0" step="0.01"'):''}${o.type!=='pledge'?field('Цена на витрине, ₽','i_price',working.price,'number',true,'min="0" step="0.01"'):''}${o.type==='consign'?consignIntakeFields(o,working,'i_'):''}${['buy','pledge'].includes(o.type)?selectField('Способ выплаты','i_paymentMethod',[['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],working.paymentMethod||'cash'):''}${(S.storage.some(store=>store.branch===o.branch)||working.storage)?selectField('Место хранения','i_storage',S.storage.filter(store=>store.branch===o.branch&&(!store.archived||store.name===working.storage)).map(store=>[store.name,store.archived?'Архивное место · '+store.name:store.name]),working.storage):''}${field('Описание и комплектация','i_description',working.description)}${o.type!=='pledge'?field('Характеристики','i_specs',working.specs):''}${field('Внутренний комментарий','i_comment',working.comment)}${customFields(o.type,working.custom,'io_')}<label class="full file-upload-field">Фотографии товара<input id="itemOnlyPhotos" type="file" accept="image/*" multiple><small>${working.photos?.length?working.photos.length+' фото добавлено':'Можно прикрепить фото товара'}</small></label></div><div id="itemOnlyError" class="formerror" role="alert"></div></form>`;
  modal(title,body(),`<button class="btn primary" id="saveItemOnly">${ico('check')} ${isNew?'Добавить товар':'Сохранить товар'}</button>`,()=>{
    $('#itemOnlyPhotos').onchange=async e=>{for(const file of e.target.files||[]){if(file.type.startsWith('image/'))working.photos.push(await fileData(file))}e.target.value='';const note=$('#itemOnlyPhotos')?.parentElement?.querySelector('small');if(note)note.textContent=working.photos.length+' фото добавлено'};
    $('#saveItemOnly').onclick=()=>{
      if(order(oid)!==o||o.deletedAt||o.status==='closed'){
        $('#itemOnlyError').textContent='Заказ изменился. Откройте карточку заново.';return;
      }
      const form=$('#itemOnlyForm');if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form));working={...working,name:String(data.i_name||'').trim(),category:String(data.i_category||''),serial:String(data.i_serial||'').trim(),cost:o.type==='consign'?0:moneyInputValue(data.i_cost),price:moneyInputValue(data.i_price),commissionType:String(data.i_commissionType||working.commissionType||'percent'),commission:moneyInputValue(data.i_commission),advance:data.i_advance??working.advance,paymentMethod:String(data.i_paymentMethod||working.paymentMethod||'cash'),storage:String(data.i_storage||''),description:String(data.i_description||''),specs:String(data.i_specs||''),comment:String(data.i_comment||'')};working.custom=working.custom||{};for(const [key,value] of Object.entries(data))if(key.startsWith('io_'))working.custom[key.slice(3)]=value;
      const error=validateConsignIntake({...o,items:[working]});
      if(error){$('#itemOnlyError').textContent=error;return;}
      if(isNew){
        working.branch=o.branch;
        const next=structuredClone(o);
        working.purchasePending=['buy','pledge'].includes(o.type);
        const method=working.paymentMethod||'cash';
        delete working.paymentMethod;
        next.items.push(working);
        if(working.purchasePending)next.addedPayment={parts:[{method}]};
        if(o.status!=='draft'&&creationAdvanceLines(next).length){
          if(!can('cash')){$('#itemOnlyError').textContent='Для выплаты аванса нужен доступ к кассе.';return;}
          return creationPaymentModal(next,itemPaymentDraft);
        }
        return commitOrder(next,o.status==='draft');
      }
      delete working.paymentMethod;
      Object.assign(existing,working);
      persist();closeModal();render();openOrder(oid);toast('Товар сохранён');
    };
  },'medium','item-only:'+oid+':'+(iid||'new'));
}

function bindClientMatchChoices(){$$('[data-client-match]').forEach(b=>b.onclick=()=>{const match=client(b.dataset.clientMatch);if(!match)return;readDraft();draft.client=match.id;draft.clientData=structuredClone(match);markFormDirty();renderOrderForm()})}
function renderOrderForm(){const o=draft,c=o.clientData,wasDirty=formDirty;modal(`${selected?'Редактировать':'Новый заказ'} · ${types[o.type]}`,`<form id="orderForm"><div class="creation-layout"><div><div class="section"><div class="section-title">${ico('user')}<h3>Клиент</h3><span class="tag gray">1</span></div><div class="formgrid">${clientPhoneField(c)}${field('Фамилия, имя и отчество','c_name',c.name,'text',true)}${clientMatchMarkup(o.client?[client(o.client)]:findClientsByPhone(c.phone))}${selectField('Тип клиента','c_type',['Физическое лицо','Юридическое лицо'],c.type)}${field('Дата рождения','c_birthday',c.birthday,'date')}${selectField('Откуда о нас узнали','c_source',[['','Не выбрано'],...sources],c.source)}<div class="full"><details><summary style="cursor:pointer;color:var(--blue);font-size:12px">Паспорт, адрес и дополнительные данные</summary><div class="formgrid" style="margin-top:15px">${field('Серия и номер паспорта','c_passport',c.passport)}${field('Кем выдан','c_issued',c.issued)}${field('Дата выдачи','c_issuedDate',c.issuedDate,'date')}${field('Код подразделения','c_code',c.code)}${field('Адрес регистрации','c_address',c.address)}${field('Адрес проживания','c_living',c.living)}${field('Дополнительная информация','c_info',c.info)}${field('Предупреждение','c_warning',c.warning)}${field('Название организации','c_company',c.company)}${field('ИНН','c_inn',c.inn)}${field('КПП','c_kpp',c.kpp)}${field('ОГРН','c_ogrn',c.ogrn)}${field('Юридический адрес','c_legal',c.legal)}${field('Почтовый адрес','c_post',c.post)}${field('Представитель и должность','c_representative',c.representative)}${field('Основание полномочий','c_authority',c.authority)}${field('Расчётный счёт','c_account',c.account)}${field('Банк / БИК / корреспондентский счёт','c_bank',c.bank)}<label class="full file-upload-field">Фото клиента и файлы<input id="clientFiles" type="file" multiple accept="image/*,.pdf,.docx"><small>${(c.files||[]).map(f=>esc(f.name)).join(', ')}</small></label></div></details></div>${customFields('client',c.custom,'cx_')}</div></div><div class="section"><div class="section-title">${ico('box')}<h3>${o.type==='pledge'?'Товары на комиссии':'Товары'}</h3><span class="tag gray">2</span><span class="grow"></span><button type="button" class="btn small" id="addItem">${ico('plus')} Добавить товар</button></div>${o.items.map((i,n)=>`<div class="item-block" data-item="${i.id}"><div class="item-top"><h3>Товар ${n+1}</h3>${n?`<button type="button" data-remove-item="${n}" class="iconbtn" aria-label="Удалить товар">${ico('trash')}</button>`:''}</div><div class="formgrid">${field('Наименование товара','i'+n+'_name',i.name,'text',true)}${selectField('Категория','i'+n+'_category',S.categories.filter(x=>!x.archived||x.name===i.category).map(x=>[x.name,x.archived?'Архивный раздел · '+x.name:x.name]),i.category)}${field('Серийный номер','i'+n+'_serial',i.serial)}${o.type!=='consign'?field(o.type==='pledge'?'Сумма выплаты клиенту, ₽':'Сумма скупки, ₽','i'+n+'_cost',i.cost,'number',true,'min="0" step="0.01"'):''}${o.type!=='pledge'?field('Цена на витрине, ₽','i'+n+'_price',i.price,'number',true,'min="0" step="0.01"'):''}${o.type==='consign'?consignIntakeFields(o,i,'i'+n+'_'):''}${(S.storage.some(s=>s.branch===ui.branch)||i.storage)?selectField('Место хранения','i'+n+'_storage',S.storage.filter(s=>s.branch===ui.branch&&(!s.archived||s.name===i.storage)).map(s=>[s.name,s.archived?'Архивное место · '+s.name:s.name]),i.storage):''}${field('Описание и комплектация','i'+n+'_description',i.description)}${o.type!=='pledge'?field('Характеристики','i'+n+'_specs',i.specs):''}${field('Внутренний комментарий','i'+n+'_comment',i.comment)}${customFields(o.type,i.custom,'ix'+n+'_')}<div class="full"><label class="upload-zone" data-drop="${n}">${ico('image')} Добавить фотографии или перетащить сюда<input class="file-input" data-photos="${n}" type="file" accept="image/*" multiple></label><div class="photos">${i.photos.map((p,k)=>`<button type="button" data-delphoto="${n},${k}" title="Удалить фотографию"><img src="${p}" alt="Фото товара ${n+1}"></button>`).join('')}</div><button class="link" type="button" data-camera="${n}" style="margin-top:8px;font-size:11px">${ico('camera')} Сделать фото с камеры</button></div></div></div>`).join('')}</div>${o.type==='pledge'?`<div class="section"><div class="section-title">${ico('clock')}<h3>Условия комиссии</h3></div><div class="notice">Один тариф на весь заказ. Неполные сутки округляются вверх. Период 24 часа используется для расчёта.</div><div class="formgrid">${field('Начало комиссии','start',o.start,'datetime-local',true)}${field('Окончание комиссии','end',o.end,'datetime-local',true)}${selectField('Готовый тариф','tariffPreset',[['','Произвольно'],...S.tariffs.filter(t=>!t.archived||t.value===o.tariff).map(t=>[t.value,t.archived?'Архивный тариф · '+t.name:t.name])],o.tariff)}${field('Тариф на заказ, ₽ / сутки','tariff',o.tariff,'number',true,'min="0"')}</div></div>`:''}<div class="section"><div class="section-title">${ico('user')}<h3>Оформление заказа</h3></div><div class="formgrid">${selectField('Ответственный сотрудник','employee',[['','Выберите сотрудника'],...S.employees.filter(e=>!e.archived&&e.branches.includes(ui.branch)||e.id===o.employee).map(e=>[e.id,e.archived?'Архивный сотрудник · '+e.name:e.name])],o.employee,true)}${customFields('order',o.custom)}</div></div>${o.type==='consign'?'<div class="notice">При оформлении с авансом подтвердите способ выплаты. После продажи укажите фактическую сумму в окне «Продать».</div>':selected?'<div class="notice">Сохранение изменений карточки не проводит повторную выплату. Уже выданные деньги отражены в финансовых операциях заказа.</div>':''}<div id="formError" class="formerror"></div></div><aside class="creation-comments"><h3>Комментарии к заказу</h3><p class="muted" style="margin:12px 0">Информация для коллег о клиенте и приёме товара.</p><label>Комментарий<textarea name="comment" placeholder="Что важно знать по этому заказу">${esc(o.pendingComment||'')}</textarea></label><small style="display:block;margin-top:10px">Сохранится вместе с заказом, с автором и временем.</small></aside></div></form>`,`<span class="muted">№ ${o.no} · ${esc(branch(ui.branch).name)}</span>${selected&&isadmin()?'<button type="button" class="btn danger" id="deleteEditingOrder">Удалить карточку</button>':''}<button class="btn primary" id="saveOrder">${ico('check')} ${creationFundingRequired(o)?'Далее: выплата':selected?'Сохранить изменения':'Создать заказ'}</button>`,()=>{formDirty=wasDirty;$('#orderForm').oninput=markFormDirty;$('#orderForm').onchange=markFormDirty;$('#orderForm').onsubmit=e=>e.preventDefault();bindClientPhoneOptional();if($('#deleteEditingOrder'))$('#deleteEditingOrder').onclick=()=>deleteOrder(o.id);$('#addItem').onclick=()=>{readDraft();markFormDirty();draft.items.push(blankItem());renderOrderForm()};$$('[data-remove-item]').forEach(b=>b.onclick=()=>{readDraft();markFormDirty();draft.items.splice(+b.dataset.removeItem,1);renderOrderForm()});$('#orderForm [name=c_phone]').oninput=e=>{if(e.target.value.trim()){$('#orderForm [name=c_noPhone]').checked=false;e.target.required=true;$('#clientPhoneRequired').hidden=false;$('#clientPhoneRequired').classList.remove('hidden');}readDraft();markFormDirty();const matches=findClientsByPhone(e.target.value);if(matches.length===1){const match=matches[0];if(draft.client!==match.id){draft.client=match.id;draft.clientData={...structuredClone(match),noPhone:false};renderOrderForm();return}}else if(draft.client){draft.client='';draft.clientData={...draft.clientData,name:'',phone:e.target.value};}const box=$('#clientMatch');if(box){box.outerHTML=clientMatchMarkup(matches);bindClientMatchChoices()}};$('#clientFiles').onchange=async e=>{markFormDirty();for(let f of e.target.files)draft.clientData.files.push({name:f.name,data:await fileData(f)});toast('Файлы клиента добавлены')};const preset=$('#orderForm [name=tariffPreset]'),tariffInput=$('#orderForm [name=tariff]'),syncTariff=()=>{const custom=!preset||preset.value==='';if(tariffInput){tariffInput.readOnly=!custom;tariffInput.classList.toggle('readonly',!custom);tariffInput.title=custom?'Введите произвольную сумму':'Сумма готового тарифа'}};if(preset){preset.onchange=e=>{const value=tariffValue({value:e.target.value});if(!e.target.value){markFormDirty();syncTariff();return}if(Number.isFinite(value)&&value>=0){tariffInput.value=String(value);draft.tariff=value;markFormDirty();syncTariff()}};syncTariff()};$('#saveOrder').onclick=()=>saveOrder(false);$$('[data-photos]').forEach(el=>el.onchange=async()=>addPhotos(+el.dataset.photos,el.files));$$('[data-drop]').forEach(el=>{el.ondragover=e=>{e.preventDefault();el.style.background='#eaf1ff'};el.ondragleave=()=>el.style.background='';el.ondrop=e=>{e.preventDefault();addPhotos(+el.dataset.drop,e.dataTransfer.files)}});$$('[data-delphoto]').forEach(b=>b.onclick=()=>{readDraft();markFormDirty();let [n,k]=b.dataset.delphoto.split(',').map(Number);draft.items[n].photos.splice(k,1);renderOrderForm()});$$('[data-camera]').forEach(b=>b.onclick=()=>{readDraft();camera(+b.dataset.camera)})},'wide','edit-order:'+o.id)}
function readDraft(){let d=new FormData($('#orderForm'));for(let[k,v]of d){if(k.startsWith('cx_'))draft.clientData.custom[k.slice(3)]=v;else if(k.startsWith('c_'))draft.clientData[k.slice(2)]=v;else if(/^ix\d+_/.test(k)){let m=k.match(/^ix(\d+)_(.+)$/);draft.items[+m[1]].custom[m[2]]=v}else if(/^i\d+_/.test(k)){let m=k.match(/^i(\d+)_(.+)$/);draft.items[+m[1]][m[2]]=['cost','price','commission'].includes(m[2])?moneyInputValue(v):v}else if(k.startsWith('x_'))draft.custom[k.slice(2)]=v;else if(k!=='comment'&&k!=='tariffPreset'){if(k==='tariff'){const value=numericValue(moneyInputValue(v));draft[k]=Number.isFinite(value)?value:0}else draft[k]=v}}if(draft.type==='consign')draft.items.forEach(item=>{item.cost=0});draft.clientData.noPhone=d.get('c_noPhone')==='on';draft.pendingComment=d.get('comment')}
function fileData(f){return new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(f)})}
async function addPhotos(n,files){readDraft();markFormDirty();for(let f of files){if(f.type.startsWith('image/'))draft.items[n].photos.push(await fileData(f))}renderOrderForm()}
async function camera(n){let retained=draft,sel=selected;try{window.camStream=await navigator.mediaDevices.getUserMedia({video:true});modal('Фотография товара','<video class="camera" id="cam" autoplay playsinline></video>','<button class="btn primary" id="capture">Сделать снимок</button>',()=>{$('#cam').srcObject=window.camStream;$('#capture').onclick=()=>{let v=$('#cam'),c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);retained.items[n].photos.push(c.toDataURL('image/jpeg',.8));window.camStream.getTracks().forEach(t=>t.stop());draft=retained;selected=sel;markFormDirty();renderOrderForm()}})}catch{draft=retained;selected=sel;renderOrderForm();toast('Камера недоступна. Разрешите доступ или загрузите фотографию.')}}
function creationFundingRequired(o){
  const previous=order(o.id);
  return ['buy','pledge'].includes(o.type)&&(!previous||previous.status==='draft')&&!S.tx.some(t=>t.order===o.id&&!t.cancelled&&['purchase','loan'].includes(t.kind));
}
function saveOrder(asDraft){
  if(!draft)return;
  if(!asDraft&&!$('#orderForm').reportValidity()){if(document.createElement)aiNotifyAction('required_error');return;}
  readDraft();
  if(!asDraft){
    if(!String(draft.clientData.name||'').trim())return $('#formError').textContent='Укажите фамилию, имя и отчество клиента';
    if(!draft.clientData.noPhone&&!String(draft.clientData.phone||'').trim())return $('#formError').textContent='Укажите телефон клиента или отметьте «Нет телефона»';
  }
  if(draft.type==='consign')draft.items.forEach(item=>{item.cost=0});
  const o=structuredClone(draft),previous=order(o.id);
  if(previous?.deletedAt)return toast('Сначала восстановите карточку');
  if(previous&&o.type==='consign'){
    const ids=new Set(o.items.map(i=>i.id));
    if([...consignFundedItemIds(previous)].some(id=>!ids.has(id))){
      return $('#formError').textContent='Товар с выплаченным авансом нельзя удалить из заказа.';
    }
  }
  if(previous){for(const original of previous.items){if(original.state!=='available'){
    const idx=o.items.findIndex(i=>i.id===original.id);
    if(idx<0)return toast('Нельзя удалять товар с завершённой операцией');
    o.items[idx]=structuredClone(original);
  }}}
  if(!asDraft&&o.type==='pledge'&&new Date(o.end)<=new Date(o.start))return $('#formError').textContent='Дата окончания должна быть позже даты начала';
  const intakeError=!asDraft&&validateConsignIntake(o);
  if(intakeError)return $('#formError').textContent=intakeError;
  if(!asDraft&&['buy','pledge'].includes(o.type)&&o.items.some(i=>{const raw=String(i.cost??'').trim();const value=numericValue(raw);return !raw||!Number.isFinite(value)||value<0})){if(document.createElement)aiNotifyAction('required_error');return $('#formError').textContent='Укажите сумму приёма каждого товара';}
  if(!asDraft&&((creationFundingRequired(o)&&amount(o)>0)||creationAdvanceLines(o).length)){
    if(!can('cash'))return $('#formError').textContent='Для выплаты нужно право на кассу. Передайте карточку сотруднику с доступом к кассе.';
    return creationPaymentModal(o);
  }
  commitOrder(o,asDraft);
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
    $('#paymentRows').innerHTML=parts.map(p=>`<div class="payrow"><select class="pm" aria-label="Способ выплаты">${opt([['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],p.method||'cash')}</select><input class="pv" type="text" inputmode="decimal" autocomplete="off" value="${esc(p.amount)}" aria-label="Сумма части платежа"><button class="iconbtn delpay" type="button" aria-label="Удалить способ">${ico('close')}</button></div>`).join('');
    if(retained){$('#bankAccount').value=retained.account;$('[name=tender]').value=retained.total===total?retained.tender:total;}
    bindPayments();formDirty=true;
    $('#backCreation').onclick=back;
    $('#confirmCreation').onclick=()=>{
      if(submitted)return;
      try{
        if(!can('cash'))throw Error('Нет права на финансовые операции');
        if(advance){
          if(ui.branch!==o.branch||order(o.id)!==previous||previous?.deletedAt||previous?.status==='closed'||JSON.stringify(creationAdvanceLines(o))!==JSON.stringify(advanceLines)){
            throw Error('Заказ или филиал изменились. Откройте карточку заново.');
          }
        }else if(!creationFundingRequired(o))throw Error('Заказ уже оформлен. Закройте окно и откройте его снова.');
        const parts=readPayments(total,-1);
        submitted=true;$('#confirmCreation').disabled=true;
        commitOrder(o,false,{amount:total,parts,advanceLines});
      }catch(e){$('#creationPaymentError').textContent=e.message;}
    };
  },'medium','creation-payment:'+o.id);
  $('#backModal').onclick=back;
}
function commitOrder(o,asDraft,payment=null){
  const previous=order(o.id);
  const advanceLines=asDraft?[]:creationAdvanceLines(o,previous),advance=advanceLines.length>0;
  if(advance&&(!payment||previous?.deletedAt||previous?.status==='closed'||JSON.stringify(payment.advanceLines)!==JSON.stringify(advanceLines)))return;
  if(payment&&(asDraft||!can('cash')||(advance?ui.branch!==o.branch:!creationFundingRequired(o))))return;
  o.no=previous?previous.no:reserveOrderNumber();
  const c=o.clientData,addedPayment=o.addedPayment;
  delete o.addedPayment;
  if(!o.client){c.id=uid();o.client=c.id;S.clients.push(c);}
  else S.clients[S.clients.findIndex(x=>x.id===o.client)]={...client(o.client),...c};
  delete o.clientData;
  if(!asDraft)delete o.creationPayment;
  if(o.type==='consign'){
    for(const item of o.items){
      if(asDraft&&canEnterConsignAdvance(o,item,previous)){
        item.advancePending=true;
      }else if(!asDraft){
        delete item.advance;
        delete item.advancePending;
      }
    }
  }
  o.status=asDraft&&(!previous||previous.status==='draft')?'draft':'active';
  if(o.pendingComment)o.comments.push({text:o.pendingComment,actor:emp(ui.employee).name,time:now()});
  delete o.pendingComment;
  const idx=S.orders.findIndex(x=>x.id===o.id);
  if(idx>=0)S.orders[idx]=o;else S.orders.unshift(o);
  // Add the ledger entry before the first persistence of the newly created order.
  if(advance)addTx('Аванс клиенту за товар','consignAdvance',-payment.amount,payment.parts,o.id,{itemIds:advanceLines.map(line=>line.itemId),advanceLines,profit:0});
  else if(payment)addTx(o.type==='buy'?purchasePaymentLabel:'Выплата при приёме на комиссию',o.type==='buy'?'purchase':'loan',-payment.amount,payment.parts,o.id,{initialFunding:true,itemIds:o.items.map(i=>i.id),profit:0});
  if(!asDraft&&previous&&previous.status!=='draft'&&o.type==='buy'){
    const previousIds=new Set(previous.items.map(i=>i.id));
    const added=o.items.filter(i=>(i.purchasePending||!previousIds.has(i.id))&&roundMoney(i.cost)>0);
    if(added.length){
      const previousPurchase=S.tx.find(t=>t.order===o.id&&!t.cancelled&&t.kind==='purchase'),source=addedPayment?.parts?.find(p=>p.method)||previousPurchase?.parts?.find(p=>Math.abs(numericValue(p.amount))>0)||{method:'cash'};
      const total=sum(added.map(i=>i.cost)),parts=[{method:source.method,amount:-total,...(source.account?{account:source.account}:{})}];
      added.forEach(i=>delete i.purchasePending);
      addTx(purchasePaymentLabel,'purchase',-total,parts,o.id,{itemIds:added.map(i=>i.id),additionalPurchase:true,profit:0});
    }
  } else if(!asDraft&&previous&&previous.status!=='draft'&&o.type==='pledge'){
    const previousIds=new Set(previous.items.map(i=>i.id));
    const added=o.items.filter(i=>(i.purchasePending||!previousIds.has(i.id))&&roundMoney(i.cost)>0);
    if(added.length){
      const previousLoan=S.tx.find(t=>t.order===o.id&&!t.cancelled&&t.kind==='loan'),source=addedPayment?.parts?.find(p=>p.method)||previousLoan?.parts?.find(p=>Math.abs(numericValue(p.amount))>0)||{method:'cash'};
      const total=sum(added.map(i=>i.cost)),parts=[{method:source.method,amount:-total,...(source.account?{account:source.account}:{})}];
      added.forEach(i=>delete i.purchasePending);
      addTx('Выплата при приёме на комиссию','loan',-total,parts,o.id,{itemIds:added.map(i=>i.id),additionalLoan:true,profit:0});
    }
  } else if(asDraft&&previous&&previous.status!=='draft'&&o.type==='buy'){
    const previousIds=new Set(previous.items.map(i=>i.id));
    o.items.filter(i=>!previousIds.has(i.id)).forEach(i=>i.purchasePending=true);
  }
  if(previous)log('Редактирование заказа: '+previous.items.map(i=>i.name).join(', ')+' → '+o.items.map(i=>i.name).join(', '),o.id);
  log(asDraft?'Сохранён черновик':advance?'Заказ сохранён, аванс выплачен':payment?'Заказ создан, выплата проведена':'Заказ сохранён',o.id);if(!asDraft&&document.createElement)aiNotifyAction('operation_completed');
  formDirty=false;closeModal();render();openOrder(o.id);
  toast(advance?'Из кассы выплачен аванс '+money(payment.amount):payment?'Заказ создан. Из кассы списано '+money(payment.amount):asDraft?'Черновик сохранён':'Заказ сохранён');
}
function consignSaleTermsError(items){
  const first=items[0];
  if(!first)return '';
  const percent=first.commissionType==='percent',rate=numericValue(first.commission);
  return items.some(item=>(item.commissionType==='percent')!==percent||numericValue(item.commission)!==rate)
    ?'У выбранных товаров разные комиссии. Продавайте их отдельно или выберите товары с одинаковыми условиями.':'';
}
function consignSaleLines(items,total){
  const prices=items.map(i=>Math.max(0,numericValue(i.price)));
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
    const storeFee=sharedPercent?(cumulativeFee-allocatedFee)/100:roundMoney(percent?sale*rate/100:rate);
    allocatedFee=cumulativeFee;
    return {itemId:item.id,sale,storeFee,ownerDue:roundMoney(sale-storeFee),rate,percent};
  });
}
function consignSettlement(o,upgrade=false){
  const lines=new Map(),advances=new Map();
  let paid=0,recovered=0,changed=false;
  const txs=S.tx.filter(t=>t.order===o.id&&!t.cancelled).reverse();
  for(const tx of txs){
    if(tx.kind==='sell'){
      let saleLines=tx.consignLines;
      if(!saleLines){
        const ids=tx.itemIds?.length?tx.itemIds:o.items.filter(i=>i.saleTransactionId===tx.id).map(i=>i.id);
        const items=ids.map(id=>o.items.find(i=>i.id===id));
        if(!items.length||items.some(i=>!i))continue;
        saleLines=consignSaleLines(items,tx.saleTotal??tx.amount);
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
      for(const line of saleLines)lines.set(line.itemId,{...line,saleId:tx.id});
    }else if(tx.kind==='refund'){
      const refunded=(tx.itemIds||[]).map(id=>lines.get(id)).filter(Boolean);
      if(upgrade&&refunded.length){
        const profit=-sumMoney(refunded.map(l=>l.storeFee));
        if(tx.profit!==profit||!tx.consignRefund){tx.profit=profit;tx.consignRefund=true;changed=true;}
      }
      for(const line of refunded)lines.delete(line.itemId);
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
  const advance=sumMoney(o.items.filter(i=>lines.has(i.id)||['returned','written'].includes(i.state)).map(i=>advances.get(i.id)||0));
  return {lines,advances,due,storeFee,advance,paid:roundMoney(paid),recovered:roundMoney(recovered),
    remaining:roundMoney(due-paid-advance+recovered),changed};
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
  for(const line of settlement.lines.values()){
    let group=groups.get(line.saleId);
    if(!group){
      const tx=S.tx.find(t=>t.id===line.saleId),original=tx?.consignLines||[];
      const itemIds=tx?.itemIds?.length?tx.itemIds:original.map(l=>l.itemId);
      group={id:line.saleId,tx,original,itemIds,lines:[],bundle:tx?.saleMode==='bundle'||itemIds.length>1};
      groups.set(line.saleId,group);
    }
    group.lines.push(line);
  }
  return [...groups.values()];
}
function consignSaleGroupMarkup(o,group){
  const snapshot=group.original.length?group.original:group.lines;
  const total=group.tx?.saleTotal??group.tx?.amount??sumMoney(snapshot.map(l=>l.sale));
  const fee=sumMoney(snapshot.map(l=>l.storeFee)),due=sumMoney(snapshot.map(l=>l.ownerDue));
  const names=group.itemIds.map(id=>o.items.find(i=>i.id===id)?.name||'Товар').join(', ');
  const partial=group.lines.length<snapshot.length;
  return `<div class="notice sale-price-note consign-sale-group">
    <strong>${group.bundle?'Общая продажа · '+snapshot.length+' шт.':'Продажа товара'}</strong>
    <small class="consign-sale-names">${esc(names)}</small>
    <div class="consign-sale-totals">
      <span>${group.bundle?'Проданы за':'Продан за'} <strong>${money(total)}</strong></span>
      <span>Комиссия магазина <strong>${money(fee)}</strong></span>
      <span>Доля клиента <strong>${money(due)}</strong></span>
    </div>
    ${partial?'<small>Показана исходная общая продажа. Возврат по части товаров учтён в расчётах заказа.</small>':''}
  </div>`;
}
function consignSummaryMarkup(settlement,branchId){
  if(!settlement||(!settlement.lines.size&&!settlement.paid&&!settlement.advance&&!settlement.recovered))return '';
  const {due,storeFee,advance,paid,recovered,remaining}=settlement;
  const canSettle=branchId===ui.branch&&can('cash');
  return `<div class="notice consign-summary">
    <div><small>Комиссия магазина</small><strong>${money(storeFee)}</strong></div>
    <div><small>Доля клиента</small><strong>${money(due)}</strong></div>
    ${advance?`<div><small>Аванс в расчёте</small><strong>${money(advance)}</strong></div>`:''}
    <div><small>Выплачено после продажи</small><strong>${money(paid)}</strong></div>
    ${recovered?`<div><small>Возвращено клиентом</small><strong>${money(recovered)}</strong></div>`:''}
    <div><small>${remaining<0?'К возврату от клиента':'К выплате клиенту'}</small><strong class="${remaining<0?'negative':''}">${money(Math.abs(remaining))}</strong></div>
    ${canSettle&&remaining>0?'<button class="btn small" id="ownerPay">Выплатить клиенту</button>':''}
    ${canSettle&&remaining<0?'<button class="btn small" id="consignRecovery">Принять возврат</button>':''}
  </div>`;
}
function currentSaleTotal(o,settlement=o?.type==='consign'?consignSettlement(o):null){
  if(settlement)return sumMoney([...settlement.lines.values()].map(l=>l.sale));
  const items=o?.items||[], soldIds=new Set(items.filter(i=>i.state==='sold').map(i=>i.id));
  if(!soldIds.size)return 0;
  const sales=S.tx.filter(t=>t.order===o.id&&!t.cancelled&&t.kind==='sell');
  const idsFor=t=>{
    const ids=Array.isArray(t.itemIds)&&t.itemIds.length?t.itemIds:[];
    if(ids.length)return ids;
    return items.filter(i=>i.saleTransactionId===t.id).map(i=>i.id);
  };
  const latest=new Map();
  sales.forEach(t=>{
    idsFor(t).filter(id=>soldIds.has(id)).forEach(id=>{
      const prev=latest.get(id);
      if(!prev||String(t.date||'')>String(prev.date||''))latest.set(id,t);
    });
  });
  const selected=[...new Set(latest.values())];
  return roundMoney(sum(selected.map(t=>{
    const ids=idsFor(t),active=ids.filter(id=>soldIds.has(id)&&latest.get(id)===t);
    if(!active.length)return 0;
    const weights=ids.map(id=>Number(items.find(i=>i.id===id)?.price||items.find(i=>i.id===id)?.cost||0));
    const totalWeight=sum(weights)||ids.length;
    const activeWeight=sum(active.map(id=>{const n=ids.indexOf(id);return weights[n]||1}));
    return roundMoney(Number(t.saleTotal ?? t.amount ?? 0)*(activeWeight/totalWeight));
  })));
}
function itemCardClass(i){return ['written','returned','sold'].includes(i.state)?'is-'+i.state:''}
function openOrder(id,animate=false){selected=id;let o=order(id);if(!o)return;if(o.deletedAt)return openDeletedOrder(id);log('Открытие карточки #'+o.no,id);if(document.createElement)aiNotifyAction('order_opened','Заказ #'+o.no);if(o.status==='draft'){draft=structuredClone(o);draft.clientData=structuredClone(client(o.client));return renderOrderForm()}let c=client(o.client),paid=S.tx.filter(t=>!t.cancelled&&t.order===id&&['loan','purchase'].includes(t.kind)),need=Math.max(0,amount(o)+sum(paid.map(t=>t.amount))),closed=o.status==='closed',settlement=o.type==='consign'?consignSettlement(o):null,saleTotal=currentSaleTotal(o,settlement);const saleGroups=consignSaleGroups(o,settlement);const btn=(act,label,icon='box',primary=false)=>`<button class="btn ${primary?'primary':''}" data-op="${act}">${ico(icon)}${label}</button>`;
const actions=closed
  ?`${btn('reopen','Вернуть в работу','refresh',true)}${saleTotal?btn('refund','Возврат Д/С','refresh'):''}`
  :o.type==='pledge'
    ?`${btn('returnOwner','Выдать клиенту','box',true)}${need?btn('payout','Выдать деньги','wallet'):''}${btn('refund','Возврат Д/С','refresh')}${activeItems(o).length?btn('extend','Продлить комиссию','calendar'):''}${btn('writeoff','Списать','trash')}${btn('income','Доход','plus')}${btn('cost','Расход','wallet')}${btn('sell','Продать','arrow')}`
    :`${btn('sell','Продать','arrow',true)}${o.type!=='buy'?btn('returnOwner','Выдать клиенту','box'):''}${btn('refund','Возврат Д/С','refresh')}${btn('writeoff','Списать','trash')}${btn('income','Доход','plus')}${btn('cost','Расход','wallet')}`;
beginModal('order:'+id);$('#overlay').innerHTML=`<div class="overlay${animate?' order-opening':''}"><section class="modal wide" role="dialog" aria-modal="true" aria-label="Заказ ${o.no}"><div class="modalhead">${backButton()}<div class="flex wrap"><h2>Заказ <span class="order-number">#${o.no}</span></h2>${badgeType(o.type)}<span class="tag ${closed?'gray':'green'}">${closed?'Завершён':'В работе'}</span></div><div class="flex"><button class="btn small" id="orderPrint">${ico('print')} Документы</button><button class="iconbtn" id="editOrder" title="Редактировать" ${closed?'disabled':''}>${ico('edit')}</button><button class="iconbtn" id="closeOrderView" aria-label="Закрыть">${ico('close')}</button></div></div><div class="detail-layout"><div class="detail-main"><div class="detail-actions">${actions}</div>${closed?'<div class="notice">Заказ завершён. Чтобы добавить товар или финансовую операцию, верните его в работу.</div>':''}${o.type==='pledge'&&!closed?`<div class="notice ${orderState(o)==='overdue'?'amber':''}"><strong>${orderState(o)==='overdue'?'Срок комиссии истёк':'Комиссия'} с ${date(o.start)} до ${date(o.end)}</strong> · ${o.tariff} ₽ / сутки · начислено ${money(fee(o))}<small style="display:block">Расчёт периодами по 24 часа, неполные сутки округляются вверх.</small></div>`:''}<section class="section"><div class="section-title">${ico('user')}<h3>Клиент</h3><button class="link" id="clientOpen" style="margin-left:auto;font-size:12px">Карточка клиента ${ico('chevron')}</button></div><div class="client-summary-glass flex"><span class="avatar blue">${esc(c.name?.[0])}</span><div><strong>${esc(c.name)}</strong><small style="display:block">${esc(c.phone)} · ${esc(c.type)}</small></div></div>${clientWarningMarkup(c)}</section><section class="section"><div class="section-title">${ico('box')}<h3>Товары <span class="muted">${o.items.length}</span></h3>${!closed?'<button class="link" id="addExistingItem" style="margin-left:auto;font-size:12px">+ Добавить</button>':''}</div><div class="mini-items-grid">${o.items.map(i=>{const line=settlement?.lines.get(i.id),advance=settlement?.advances.get(i.id)||0,bundle=saleGroups.some(g=>g.bundle&&g.id===line?.saleId);return `<div class="mini-item ${itemCardClass(i)}"><span class="deviceicon">${ico(deviceIcon(i))}</span><div class="grow"><h3><button class="link item-open" data-open-item="${i.id}">${esc(i.name)} ${ico('chevron')}</button></h3><small>${esc(i.serial)} · ${esc(i.storage||i.category)}</small><small style="display:block">${({available:'В наличии',sold:'Продан',returned:'Выдан клиенту',refunded:'Возвращён клиенту',written:'Списан',transit:'В пути',inspection:'Требует проверки'})[i.state]}</small>${i.photos.length?`<div class="photos photos-collapsed"><img src="${i.photos[0]}" alt="${esc(i.name)}"><span class="photos-count">${i.photos.length} фото</span></div>`:''}</div><div class="right"><strong>${money(i.cost)}</strong><small style="display:block">${i.state==='sold'?(bundle?'Продан в общей продаже':line?`Продан за ${money(line.sale)}`:i.sale?`Продан за ${money(i.sale)}`:'Продан общей суммой операции'):(o.type==='consign'?'На витрине '+money(i.price):(i.state==='returned'?'Выдан клиенту':i.state==='written'?'Списан, товара нет':'На витрине '+money(i.price)))}</small>${line&&!bundle?`<small class="consign-item-due">Доля клиента ${money(line.ownerDue)}</small>`:''}${advance>0?`<small class="consign-item-due">Аванс клиенту ${money(advance)}</small>`:''}${costs(i)?`<small>Расходы ${money(costs(i))}</small>`:''}</div></div>`}).join('')}</div>${settlement?saleGroups.map(g=>consignSaleGroupMarkup(o,g)).join(''):saleTotal?`<div class="notice sale-price-note" style="margin-top:12px">Фактическая сумма продажи по операции: <strong>${money(saleTotal)}</strong></div>`:''}${consignSummaryMarkup(settlement,o.branch)}${orderIncomeMarkup(o,settlement)}</section><div class="info-grid"><div><small>Ответственный</small><strong>${esc(emp(o.employee).name)}</strong></div><div><small>Филиал</small><strong>${esc(branch(o.branch).name)}</strong></div><div><small>Создан</small><strong>${dt(o.created)}</strong></div></div><div class="section"><label>Информационные пометки заказа${statusPickerMarkup(o.tags)}</label><div class="flex" style="margin-top:10px"><label class="checkbox">Цвет строки <input type="color" id="orderColor" value="${o.color||'#ffffff'}"></label><button class="btn small" id="saveOrderTags">Сохранить пометки</button></div></div><section class="section"><div class="section-title">${ico('wallet')}<h3>Финансовые операции</h3></div>${S.tx.filter(t=>t.order===id).map(t=>`<div class="setting-row"><div class="grow"><strong style="font-size:12px">${esc(t.label)}</strong><small style="display:block">${dt(t.date)} · ${t.parts.map(p=>esc(paymentMethodName(p))).join(' + ')}${t.cancelled?' · Отменена':''}</small></div><strong class="num ${t.amount>0?'positive':'negative'}" style="${t.cancelled?'text-decoration:line-through':''}">${money(t.amount)}</strong></div>`).join('')||'<small>Проведённых платежей пока нет</small>'}</section>${o.docs?.length?`<section class="section"><h3>Сохранённые документы</h3>${o.docs.map((d,i)=>`<button class="setting-row link" data-snapshot="${i}">${ico('doc')}${esc(d.name)} · ${date(d.date)}</button>`).join('')}</section>`:''}<div class="flex wrap">${isadmin()?'<button type="button" class="btn danger" id="deleteOrder">Удалить карточку</button>':''}${!closed?'<button class="btn small" id="closeOrderBtn">Завершить заказ</button>':''}${!closed?'<button class="btn small" id="moveItems">Переместить товар</button>':''}</div></div><aside class="history"><h3>История заказа</h3><div class="timeline">${[...(o.comments||[]).map(c=>({...c,action:c.text})),...S.journal.filter(j=>j.order===id&&!j.action.startsWith('Открытие'))].sort((a,b)=>b.time.localeCompare(a.time)).map(j=>`<div class="event"><strong>${esc(j.actor)}</strong><p>${esc(j.action)}</p><small>${dt(j.time)}</small></div>`).join('')||'<small>Здесь появится история работы</small>'}</div><div class="commentform"><textarea id="newComment" placeholder="Комментарий по заказу…" aria-label="Комментарий"></textarea><button class="iconbtn" id="sendComment" title="Добавить комментарий">${ico('send')}</button></div></aside></div></section></div>`;finishModal();bindClientWarnings();$$('[data-open-item]').forEach(b=>b.onclick=()=>openItem(id,b.dataset.openItem));if($('#orderStatusTrigger'))$('#orderStatusTrigger').onclick=()=>{const menu=$('#orderStatusMenu'),open=menu.classList.toggle('hidden')===false;$('#orderStatusTrigger').setAttribute('aria-expanded',String(open))};const updateStatusPicker=()=>{const names=$$('[data-order-tag]:checked').map(x=>x.value);$('#orderStatusValue').innerHTML=names.length?names.map(tag).join(''):'<span class="status-placeholder">Выбрать статус</span>'};$$('[data-order-tag]').forEach(x=>x.onchange=updateStatusPicker);$('#closeOrderView').onclick=()=>requestDiscard(closeModal);if($('#deleteOrder'))$('#deleteOrder').onclick=()=>deleteOrder(id);$('#clientOpen').onclick=()=>openClient(c.id);$('#sendComment').onclick=()=>{let t=$('#newComment').value.trim();if(t){o.comments.push({text:t,actor:emp(ui.employee).name,time:now()});log('Добавлен комментарий',id);openOrder(id)}};$('#editOrder').onclick=()=>{draft=structuredClone(o);draft.clientData=structuredClone(c);renderOrderForm()};if($('#addExistingItem'))$('#addExistingItem').onclick=()=>itemOnlyModal(id);$$('#orderTags option').forEach(x=>x.selected=o.tags.includes(x.value));$('#saveOrderTags').onclick=()=>{let prev=o.tags.join(', ');o.tags=$$('[data-order-tag]:checked').map(x=>x.value);o.color=$('#orderColor').value;log('Пометки: '+prev+' → '+o.tags.join(', '),id);persist();render();openOrder(id)};$$('[data-op]').forEach(b=>b.onclick=()=>operation(id,b.dataset.op));$('#orderPrint').onclick=()=>documentModal(id);if($('#ownerPay'))$('#ownerPay').onclick=()=>operation(id,'ownerPay');if($('#consignRecovery'))$('#consignRecovery').onclick=()=>operation(id,'consignRecovery');if($('#moveItems'))$('#moveItems').onclick=()=>transferModal(id);if($('#closeOrderBtn'))$('#closeOrderBtn').onclick=()=>{if(activeItems(o).length)return toast('Сначала продайте, выдайте или спишите все товары');if(o.type==='consign'&&!consignCanClose(o))return toast('Сначала завершите расчёты с клиентом и операции с товарами');o.status='closed';o.closedAt=now();log('Заказ завершён',id);if(document.createElement)aiNotifyAction('order_closed','Заказ #'+o.no);render();openOrder(id)};$$('[data-snapshot]').forEach(b=>b.onclick=()=>showPrint(o.docs[+b.dataset.snapshot]))}
// Removing a card never removes its cash ledger or client record.
function deleteItem(oid,iid){
  if(!isadmin())return toast('Удалять карточки товаров может только администратор');
  const o=order(oid),index=o?.items.findIndex(i=>i.id===iid);if(!o||index<0)return;
  if(o.status==='closed')return toast('Сначала верните заказ в работу');
  const item=o.items[index],name=item.name||'Новый товар';
  if(item.state!=='available')return toast('Нельзя удалить товар с завершённой операцией');
  if(o.type==='consign'&&(consignSettlement(o).advances.get(iid)||0)>0)return toast('Сначала оформите возврат товара и аванса');
  const purchaseKind=o.type==='pledge'?'loan':'purchase',source=S.tx.find(t=>!t.cancelled&&t.order===oid&&t.kind===purchaseKind&&Array.isArray(t.itemIds)&&t.itemIds.includes(iid))||(o.items.length===1?S.tx.find(t=>!t.cancelled&&t.order===oid&&t.kind===purchaseKind):null),refundTotal=source?roundMoney(item.cost):0;
  confirmAction('Удалить карточку товара?','Товар «'+name+'» будет удалён из заказа. Сумма его выплаты вернётся в кассу отдельной финансовой операцией. История заказа сохранится.','Удалить товар',()=>{
    const live=order(oid),liveIndex=live?.items.findIndex(i=>i.id===iid);if(!live||liveIndex<0)return;
    live.items.splice(liveIndex,1);
    if(o.type!=='consign')S.tx.forEach(t=>{if(Array.isArray(t.itemIds))t.itemIds=t.itemIds.filter(id=>id!==iid)});
    if(refundTotal>0&&source){
      const sourceParts=(source.parts||[]).filter(p=>Math.abs(numericValue(p.amount))>0),sourceTotal=sum(sourceParts.map(p=>Math.abs(numericValue(p.amount))))||refundTotal;
      let left=refundTotal,parts=sourceParts.map((p,n)=>{const part=n===sourceParts.length-1?left:roundMoney(refundTotal*Math.abs(numericValue(p.amount))/sourceTotal);left=roundMoney(left-part);return {method:p.method,amount:part,...(p.account?{account:p.account}:{})}});
      if(!parts.length)parts=[{method:'cash',amount:refundTotal}];
      addTx('Возврат выплаты за удалённый товар','reversal',refundTotal,parts,oid,{itemIds:[iid],reversalOf:source.id,profit:0});
    }
    log('Удалена карточка товара: '+name+(refundTotal?' · возвращено в кассу '+money(refundTotal):''),oid);persist();closeModal();render();openOrder(oid);toast(refundTotal?'Карточка удалена. '+money(refundTotal)+' возвращено в кассу':'Карточка товара удалена');
  });
}
function deleteOrder(id){
  if(!isadmin())return toast('Удалять карточки может только администратор');
  const o=S.orders.find(o=>o.id===id);if(!o)return;
  if(S.transfers.some(t=>t.order===id&&t.status==='pending'))return toast('Сначала завершите перемещение товаров этого заказа');
  confirmAction('Удалить карточку #'+o.no+'?','Карточка исчезнет из списка заказов и каталога. Клиент, финансовые операции и история сохранятся, баланс кассы не изменится. Администратор сможет восстановить карточку в разделе «Удалённые».','Удалить карточку',()=>{
    if(!isadmin()||!S.orders.includes(o))return;
    o.deletedAt=now();o.deletedBy=ui.employee;(S.deletedOrders||=[]).unshift(o);
    S.orders=S.orders.filter(x=>x.id!==id);
    log('Удалена карточка #'+o.no+'. Финансовые операции сохранены',id);
    closeModal();ui.pageNum=1;render();toast('Карточка удалена');
  });
}
function restoreOrder(id){
  if(!isadmin())return toast('Восстановление доступно администратору');
  const o=(S.deletedOrders||[]).find(o=>o.id===id);if(!o)return;
  delete o.deletedAt;delete o.deletedBy;
  S.deletedOrders=S.deletedOrders.filter(x=>x.id!==id);S.orders.unshift(o);syncConsignStatus(o);
  log('Восстановлена карточка #'+o.no,id);closeModal();render();openOrder(id);toast('Карточка восстановлена');
}
function deletedOrdersModal(){
  if(!isadmin())return toast('Раздел доступен администратору');
  const rows=(S.deletedOrders||[]).filter(o=>o.branch===ui.branch);
  const list=rows.map(o=>`<button class="setting-row deleted-order-row" data-deleted-order="${o.id}"><span class="order-number">#${o.no}</span><span class="grow">${esc(o.items.map(i=>i.name||'Новый товар').join(', '))}<small>${types[o.type]} · ${esc(client(o.client).name||'Клиент не указан')} · ${dt(o.deletedAt)}</small></span>${ico('chevron')}</button>`).join('')||'<p class="muted">Удалённых карточек нет</p>';
  const body='<p class="notice">Карточки текущего филиала. Финансовые операции и история сохранены.</p>'+list;
  const footer='<button type="button" class="btn danger" id="clearDeletedOrders">Очистить</button>';
  modal('Удалённые карточки',body,footer,()=>{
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

function methodName(m){return ({cash:'Наличные',card:'Карта / СБП',bank:'Расчётный счёт'})[m]||m}
function paymentMethodName(part){if(part.method==='bank')return 'Расчётный счёт · '+(part.accountName||S.accounts.find(a=>a.id===part.account)?.name||'Счёт не указан');if(part.method==='card'&&part.account)return 'Карта / СБП · '+(part.accountName||S.accounts.find(a=>a.id===part.account)?.name||'Счёт не указан');return methodName(part.method)}
function paymentAccount(part,branchId=ui.branch){if(part.account)return part.account;if(part.method==='bank')return bankPartAccount(part,branchId);if(part.method==='card'){const accounts=S.accounts.filter(a=>a.branch===branchId&&!a.archived);return accounts.length===1?accounts[0].id:''}return ''}
function paymentRowHTML(method='cash',amount=0){return `<div class="payrow"><select class="pm" aria-label="Способ расчёта">${opt([['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],method)}</select><input class="pv" type="text" inputmode="decimal" autocomplete="off" value="${esc(roundMoney(Math.max(0,amount)))}" aria-label="Сумма части платежа"><button class="iconbtn delpay" type="button" aria-label="Удалить способ">${ico('close')}</button></div>`}
function paymentsHTML(amount,sign=1,showTender=true){return `<div class="section" style="margin-top:20px"><div class="flex between" style="margin-bottom:10px"><h3>Способ ${sign>0?'оплаты':'выплаты'}</h3><button class="link" type="button" id="addPayment">${sign>0?'+ Разделить оплату':'+ Разделить выплату'}</button></div><div id="paymentRows">${paymentRowHTML('cash',amount)}</div><label id="bankAccountField" class="hidden"><span class="field-label">Расчётный счёт</span><select id="bankAccount" aria-label="Расчётный счёт"><option value="">Выберите счёт</option>${opt(S.accounts.filter(a=>a.branch===ui.branch&&!a.archived).map(a=>[a.id,a.name]),'')}</select></label>${showTender?`<div class="formgrid payment-cash-details" style="margin-top:10px">${field(sign>0?'Получено наличными, ₽':'Передано наличными, ₽','tender',roundMoney(Math.max(0,amount)),'number',false,'min="0" step="0.01"')}<div><small>${sign>0?'Сдача клиенту':'Сдача от клиента'}</small><strong id="changeDue" style="display:block;font-size:22px">0 ₽</strong><small class="payment-hint">Расчёт сдачи только для ориентира, на операцию не влияет</small></div></div>`:''}</div>`}
function bindPayments(){
  const update=()=>{
    const rows=$$('.payrow'),vals=rows.map(r=>({method:r.querySelector('.pm').value,amount:numericValue(r.querySelector('.pv').value)}));
    const cash=sum(vals.filter(v=>v.method==='cash').map(v=>v.amount)),tender=numericValue($('[name=tender]')?.value||0),hasAccountMethod=vals.some(v=>v.method==='bank'||v.method==='card');
    $('#bankAccountField')?.classList.toggle('hidden',!hasAccountMethod);$('.payment-cash-details')?.classList.toggle('hidden',!vals.some(v=>v.method==='cash'));
    if($('#changeDue'))$('#changeDue').textContent=cash?(tender>=cash?money(tender-cash):'Не хватает '+money(cash-tender)):'Без сдачи';
    $$('.delpay').forEach(b=>b.onclick=()=>{if($$('.payrow').length>1)b.parentElement.remove();else b.parentElement.querySelector('.pv').value='0';update()});
  };
  if($('#addPayment'))$('#addPayment').onclick=()=>{const box=$('#paymentRows');box.insertAdjacentHTML('beforeend',paymentRowHTML('card',0));update()};
  if($('#paymentRows')){$('#paymentRows').oninput=update;$('#paymentRows').onchange=update;}
  if($('[name=tender]'))$('[name=tender]').oninput=update;update();
}
function validatePayments(amount,sign,parts,tender,branchId=ui.branch,excludeTxId=null){
  const validMoney=n=>Number.isFinite(n)&&n>=0;
  if(!validMoney(amount)||![-1,1].includes(sign))throw Error('Введите корректную сумму');
  const partsTotal=sum(parts.map(p=>p.amount));
  if(parts.some(p=>!validMoney(p.amount))||Math.abs(partsTotal-amount)>0.000001)throw Error('Сумма способов оплаты должна совпадать с суммой операции');
  const used=parts.filter(p=>p.amount>0);
  if(used.some(p=>!['cash','card','bank'].includes(p.method)))throw Error('Выберите способ выплаты или оплаты');
if(used.some(p=>(p.method==='bank'||p.method==='card')&&!S.accounts.some(a=>a.id===paymentAccount(p,branchId)&&a.branch===branchId&&!a.archived)))throw Error('Выберите действующий расчётный счёт филиала для карты / СБП');
  if(sign<0)for(const method of new Set(used.map(p=>p.method))){
    if(method==='bank'||method==='card'){
      for(const account of new Set(used.filter(p=>p.method===method).map(p=>paymentAccount(p,branchId)))){
        const total=sum(used.filter(p=>p.method===method&&paymentAccount(p,branchId)===account).map(p=>p.amount));
        if(total>balance(branchId,method,account,excludeTxId)+0.000001)throw Error('Недостаточно средств на счёте «'+S.accounts.find(a=>a.id===account).name+'»');
      }
    }else if(sum(used.filter(p=>p.method===method).map(p=>p.amount))>balance(branchId,method,null,excludeTxId)+0.000001)throw Error('Недостаточно средств: '+methodName(method));
  }
  return used.map(p=>{const account=paymentAccount(p,branchId);return {method:p.method,amount:sign*p.amount,...(p.method==='bank'||p.method==='card'?{account,accountName:S.accounts.find(a=>a.id===account)?.name||''}:{})}});
}
function paymentParts(){return $$('.payrow').map(r=>({method:r.querySelector('.pm').value,amount:numericValue(r.querySelector('.pv').value),account:$('#bankAccount')?.value}))}
function paymentTotal(){return sum(paymentParts().map(p=>p.amount))}
function readPayments(amount,sign){return validatePayments(amount,sign,paymentParts(),+($('[name=tender]')?.value||0));}
function addTx(label,kind,amount,parts,oid=null,extras={}){parts=(parts||[]).map(p=>['bank','card'].includes(p.method)?{...p,accountName:p.accountName||S.accounts.find(a=>a.id===p.account)?.name||''}:p);let t={id:uid(),date:now(),branch:ui.branch,actor:emp(ui.employee).name,employee:order(oid)?.employee||ui.employee,order:oid,label,kind,amount,parts,...extras};S.tx.unshift(t);log(label+': '+money(amount),oid);return t}
function deleteTx(id){
  if(!isadmin())return toast('Удаление операций доступно администратору');
  const index=S.tx.findIndex(t=>t.id===id),t=S.tx[index];
  if(index<0||!t)return;
  if(t.kind==='consignAdvance'&&S.tx.some(tx=>tx.order===t.order&&!tx.cancelled&&tx.kind==='consignAdvanceReturn'&&
    tx.advanceLines?.some(line=>t.advanceLines?.some(advance=>advance.itemId===line.itemId)))){
    return toast('Сначала удалите связанную операцию возврата аванса');
  }
  confirmAction('Удалить финансовую операцию','Операция будет удалена из кассы и баланса без переноса в архив.','Удалить',()=>{
    if(t.kind==='sell'&&t.order&&Array.isArray(t.itemIds)){
      const o=order(t.order),restored=[];
      if(o)o.items.filter(i=>t.itemIds.includes(i.id)&&i.state==='sold'&&(!i.saleTransactionId||i.saleTransactionId===t.id)).forEach(i=>{i.state='available';i.sale=0;delete i.saleDate;delete i.saleMargin;delete i.saleTransactionId;restored.push(i.name)});
      if(o&&restored.length&&o.status==='closed'){o.status='active';delete o.closedAt;}
      if(restored.length)log('Товар возвращён в продажу после удаления операции: '+restored.join(', '),t.order);
    }
    S.tx.splice(index,1);
    syncConsignStatus(order(t.order),true);
    log('Удалена финансовая операция: '+t.label,t.order);
    persist();render();toast('Финансовая операция удалена');
  });
}
function localDateTimeValue(value){
  const two=n=>String(n).padStart(2,'0');
  return localDateKey(value)+'T'+two(value.getHours())+':'+two(value.getMinutes());
}
function extensionPeriodFields(o){
  const current=new Date(),nextWeek=new Date(current);
  nextWeek.setDate(nextWeek.getDate()+7);
  const start=localDateTimeValue(current);
  const end=localDateTimeValue(!o.closedAt&&Date.parse(o.end)>+current?new Date(o.end):nextWeek);
  return '<div class="formgrid">'+field('Новая дата начала','newStart',start,'datetime-local',true,`min="${localDateKey(current)}T00:00"`)+field('Новая дата окончания','newEnd',end,'datetime-local',true,`min="${start}"`)+'</div>';
}
function readExtensionPeriod(){
  const start=$('[name=newStart]').value,end=$('[name=newEnd]').value,today=localDateKey(new Date());
  const startTime=Date.parse(start),endTime=Date.parse(end);
  if(!Number.isFinite(startTime)||localDateKey(new Date(startTime))<today)throw Error('Укажите дату начала не раньше сегодняшнего дня');
  if(!Number.isFinite(endTime)||endTime<=startTime)throw Error('Дата окончания должна быть позже даты начала');
  return {start,end,startTime};
}
function renewCommission(o,period,rate,at=Date.now()){
  const oldStart=o.start,oldEnd=o.end,oldRate=o.tariff;
  const billingStart=o.commissionBillingStart||o.start;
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
  const sync=()=>{const fixed=preset.value!=='';if(fixed)input.value=moneyInputValue(preset.value);input.readOnly=fixed;input.classList.toggle('readonly',fixed);input.title=fixed?'Сумма готового тарифа':'Введите произвольную сумму'};
  preset.onchange=sync;sync();
}
function readExtensionTariff(){
  const raw=moneyInputValue($('[name=extendTariffPreset]')?.value||$('[name=newTariff]')?.value),value=Number(raw);
  if(!raw||!Number.isFinite(value)||value<0)throw Error('Укажите корректную ставку');
  return value;
}
function operation(id,kind){let o=order(id);if(kind==='payout'&&o.type==='buy')return toast('Поступление от покупателя оформляется через «Продать»');if(kind==='reopen'){if(!can('reopen'))return toast('Право на повторное открытие выдаёт администратор');return modal('Вернуть заказ в работу',field('Причина','reason','','text',true),'<button class="btn primary" id="confirmReopen">Вернуть в работу</button>',()=>{$('#confirmReopen').onclick=()=>{let r=$('[name=reason]').value.trim();if(!r)return toast('Укажите причину');o.status='active';log('Возврат в работу: '+r,id);render();openOrder(id)}})}if(o.status==='closed'&&!['refund','ownerPay'].includes(kind))return toast('Сначала верните заказ в работу');if(kind==='extend'&&o.type==='pledge'&&!activeItems(o).length)return toast('Нельзя продлить комиссию без товара');if(!can('cash')&&!['writeoff','extend'].includes(kind))return toast('Нет права на финансовые операции');if(['ownerPay','consignRecovery'].includes(kind)&&o.branch!==ui.branch)return toast('Выберите филиал заказа');if(kind==='refund'&&!can('return'))return toast('Право на возврат выдаёт администратор');if(kind==='sell'&&o.type==='pledge'&&amount(o)+sum(S.tx.filter(t=>t.order===id&&!t.cancelled&&['loan','purchase'].includes(t.kind)).map(t=>t.amount))>.01)return toast('Сначала проведите выплату клиенту');const refundablePurchase=['buy','pledge'].includes(o.type)&&S.tx.some(t=>t.order===id&&!t.cancelled&&['purchase','loan'].includes(t.kind));const saleTxs=S.tx.filter(t=>t.order===id&&!t.cancelled&&t.kind==='sell');const settlement=o.type==='consign'?consignSettlement(o):null;const refundValue=i=>i.state==='sold'?(settlement?.lines.get(i.id)?.sale??i.sale??0):i.cost||0;let items=o.items.filter(i=>i.branch===ui.branch&&(kind==='refund'?(i.state==='sold'||(refundablePurchase&&i.state==='available'&&!i.refunded)):i.state==='available'));const selectedSaleTotal=list=>{if(settlement)return sumMoney(list.map(refundValue));const ids=new Set(list.map(i=>i.id)),group=saleTxs.filter(t=>Array.isArray(t.itemIds)&&t.itemIds.length===list.length&&t.itemIds.every(x=>ids.has(x)));return group.length?sum(group.map(t=>t.amount)):sum(list.map(i=>refundValue(i)))};
const groupedRefundIds=new Set(consignSaleGroups(o,settlement).filter(g=>g.bundle).flatMap(g=>g.lines.map(l=>l.itemId)));
const hasPayments=!['writeoff','extend'].includes(kind),pledgeReturn=kind==='returnOwner'&&o.type==='pledge';
const pledgeIncome=kind==='income'&&o.type==='pledge'&&o.branch===ui.branch;
const consignReturn=kind==='returnOwner'&&Boolean(settlement);
const advanceReturnLines=(chosen,current=settlement)=>chosen
  .map(i=>({itemId:i.id,amount:current.advances.get(i.id)||0})).filter(line=>line.amount>0);
const advanceReturnTotal=lines=>sumMoney(lines.map(line=>line.amount));
const quoteReturn=chosen=>{
  const principal=sumMoney(chosen.map(remainingPrincipal)),charges=fee(o);
  return {principal,charges,total:chosen.length?sumMoney([principal,charges]):0};
};
const initialReturn=pledgeReturn?quoteReturn(items):null;
let amount0=kind==='sell'?sum(items.map(i=>o.type==='pledge'?remainingPrincipal(i):i.price)):kind==='payout'?Math.max(0,amount(o)+sum(S.tx.filter(t=>t.order===id&&!t.cancelled&&['loan','purchase'].includes(t.kind)).map(t=>t.amount))):pledgeReturn?initialReturn.total:consignReturn?advanceReturnTotal(advanceReturnLines(items)):kind==='refund'?selectedSaleTotal(items):kind==='ownerPay'?Math.max(0,settlement?.remaining||0):kind==='consignRecovery'?Math.max(0,-(settlement?.remaining||0)):0;if(['ownerPay','consignRecovery'].includes(kind)&&!amount0)return toast('По этому заказу нет остатка для расчёта');let sign=['payout','ownerPay','cost'].includes(kind)|| (kind==='refund'&&saleTxs.length)?-1:1;const titles={sell:'Продажа товара',payout:'Выдать деньги клиенту',returnOwner:'Выдача товара клиенту',extend:'Продлить комиссию',income:'Дополнительный доход',cost:'Расход',writeoff:'Списание товара',refund:'Возврат покупателя',ownerPay:'Выплата клиенту за реализацию',consignRecovery:'Возврат переплаты клиентом'};let selectable=['sell','returnOwner','writeoff','refund'].includes(kind);op={id,kind};modal(titles[kind],`<div class="flex between"><span class="order-number">Заказ #${o.no}</span>${badgeType(o.type)}</div>${selectable?operationItemCards(kind,items,o.type,refundValue,groupedRefundIds):''}${kind==='sell'&&settlement?`<div class="notice amber" id="consignTermsError" role="status" ${consignSaleTermsError(items)?'':'hidden'}>${consignSaleTermsError(items)}</div>`:''}${kind==='ownerPay'||kind==='consignRecovery'?`<div class="notice">${kind==='ownerPay'?'Остаток к выплате клиенту':'Остаток к возврату от клиента'} <strong>${money(amount0)}</strong></div>`:''}${consignReturn?`<div class="notice">Возврат аванса от клиента <strong id="advanceReturnTotal" aria-live="polite">${money(amount0)}</strong></div>`:''}${o.type==='pledge'&&kind==='sell'?`<div class="notice amber">Выручка минус непогашенный основной долг и расходы. Решение о продаже и закрытии обязательств фиксируется вручную.</div>`:''}${kind==='extend'?`${extensionPeriodFields(o)}${extensionTariffFields(o)}<div class="notice" style="margin-top:12px">Новая ставка применяется к расчётным суткам с выбранной даты начала. К оплате сейчас ${money(fee(o))}.</div>`:''}${kind==='sell'?`${field('Рекомендованная цена продажи, ₽','opRecommended',amount0,'text',false,'readonly class="readonly"')}<div class="notice sale-price-note">Цена на витрине подставлена как рекомендация. Фактическая сумма продажи определяется строками способов оплаты ниже.</div>`:''}${pledgeReturn?`<div class="formgrid" style="margin-top:12px">${field('Начисления, ₽','charges',initialReturn.charges,'text',false,'readonly class="readonly"')}${field('Тариф оставшихся товаров, ₽ / день','remainingTariff',o.tariff,'number',true,'min="0"')}</div><div class="notice" style="margin-top:12px">К оплате <strong id="ownerReturnTotal" aria-live="polite">${money(initialReturn.total)}</strong></div>`:''}${kind==='sell'&&o.type==='pledge'?field('Решение по оставшемуся долгу и начислениям','settlement','','text',true,'placeholder="Например: закрыть выбранные обязательства"'):''}${['refund','extend'].includes(kind)?'':field(['income','cost'].includes(kind)?'Основание / название':'Комментарий / причина','reason','','text',['writeoff','cost','income'].includes(kind))}${kind==='sell'?'<div class="notice sale-price-note">Фактическая цена продажи равна общей сумме в способах оплаты. Она может отличаться от рекомендованной цены.</div>':''}${pledgeIncome?`<label class="checkbox" style="margin-top:12px"><input type="checkbox" id="commissionPayment"> Зачесть в оплату начислений комиссии</label><small>К оплате по комиссии ${money(fee(o))}</small>`:''}${hasPayments?paymentsHTML(amount0,sign):''}<div class="formerror" id="operationError"></div>`,`<button class="btn" id="backToOrder">Назад к заказу</button><button class="btn primary" id="confirmOp">${ico('check')} Подтвердить</button>`,()=>{if(hasPayments)bindPayments();if(kind==='extend'){bindExtensionTariff();const start=$('[name=newStart]'),end=$('[name=newEnd]');start.oninput=()=>{end.min=start.value;};}
const selectedItems=()=>items.filter(i=>$$('[name=op_item]:checked').some(input=>input.value===i.id));
const showReturnQuote=({charges,total})=>{
  $('[name=charges]').value=charges;
  $('#ownerReturnTotal').textContent=money(total);
};
$$('[name=op_item]').forEach(el=>el.onchange=()=>{
  if(!['sell','refund','returnOwner'].includes(kind))return;
  const chosen=selectedItems(),quote=pledgeReturn?quoteReturn(chosen):null;
  const value=kind==='sell'?sum(chosen.map(i=>o.type==='pledge'?remainingPrincipal(i):i.price)):kind==='refund'?selectedSaleTotal(chosen):consignReturn?advanceReturnTotal(advanceReturnLines(chosen)):quote?.total??0;
  if(kind==='sell'){
    $('[name=opRecommended]').value=money(value);
    if(settlement){
      const note=$('#consignTermsError'),error=consignSaleTermsError(chosen);
      note.textContent=error;note.hidden=!error;
    }
  }
  if(quote)showReturnQuote(quote);
  if(consignReturn)$('#advanceReturnTotal').textContent=money(value);
  if($$('.payrow').length===1){
    $('.pv').value=value;$('[name=tender]').value=value;$('#paymentRows').oninput();
  }
});
$('#backToOrder').onclick=backModal;$('#confirmOp').onclick=()=>{try{const chosen=selectable?selectedItems():kind==='cost'?[]:items;if(selectable&&!chosen.length)throw Error('Выберите хотя бы один товар');const a=hasPayments?paymentTotal():0,r=$('[name=reason]')?.value.trim()||'';if(!Number.isFinite(a)||a<0)throw Error('Введите корректную сумму');if(['writeoff','cost','income'].includes(kind)&&!r)throw Error('Укажите причину или основание');if(['sell','payout','ownerPay','consignRecovery'].includes(kind)&&a<=0)throw Error('Сумма должна быть больше нуля');if(kind==='payout'&&a>amount0+.01)throw Error('Выплата превышает остаток');if(['ownerPay','consignRecovery'].includes(kind)){
  const remaining=consignSettlement(o).remaining;
  if(Math.abs(a-roundMoney(a))>0.000001||a>(kind==='ownerPay'?remaining:-remaining)+0.000001){
    throw Error('Укажите сумму в рублях и копейках в пределах остатка по расчёту');
  }
}
const termsError=kind==='sell'&&settlement?consignSaleTermsError(chosen):'';if(termsError)throw Error(termsError);
const consignLines=kind==='sell'&&settlement?consignSaleLines(chosen,a):null;if(consignLines?.some(l=>l.rate<0||(l.percent&&l.rate>100)||l.storeFee>l.sale))throw Error('Комиссия магазина должна быть от нуля до суммы продажи товара');const newPeriod=kind==='extend'?readExtensionPeriod():null;const newRate=newPeriod?readExtensionTariff():null;if(kind==='refund'&&Math.abs(a-selectedSaleTotal(chosen))>.01)throw Error('Сумма возврата должна совпадать с суммой выбранных операций');if(o.type==='pledge'&&kind==='sell'&&!$('[name=settlement]').value.trim())throw Error('Укажите решение по обязательствам');
const commissionPayment=pledgeIncome&&$('#commissionPayment').checked;
if(commissionPayment&&(!(a>0)||Math.abs(a-roundMoney(a))>0.000001||a>fee(o)+0.000001)){
  throw Error('Укажите сумму оплаты в рублях и копейках в пределах начислений по комиссии');
}
const quote=pledgeReturn?quoteReturn(chosen):null;
if(quote&&Math.abs(a-quote.total)>0.000001){
  showReturnQuote(quote);
  throw Error('Сумма способов оплаты должна совпадать с суммой к оплате '+money(quote.total));
}
const returnedAdvances=consignReturn?advanceReturnLines(chosen,consignSettlement(o)):null;
const returnAmount=returnedAdvances?advanceReturnTotal(returnedAdvances):null;
if(returnAmount!==null&&Math.abs(a-returnAmount)>0.000001){
  $('#advanceReturnTotal').textContent=money(returnAmount);
  throw Error('Сумма оплаты должна совпадать с авансом к возврату '+money(returnAmount));
}
const parts=hasPayments?readPayments(quote?.total??returnAmount??a,sign):[];
$('#confirmOp').disabled=true;
if(kind==='sell'){
  const costTotal=sum(chosen.map(i=>i.cost-(i.repaid||0)));
  const profit=consignLines?sumMoney(consignLines.map(l=>l.storeFee)):a-costTotal;
  chosen.forEach(i=>{delete i.sale;i.saleDate=now();delete i.saleMargin;i.state='sold'});
  const saleTx=addTx(titles[kind],kind,a,parts,id,{itemIds:chosen.map(i=>i.id),profit,saleTotal:a,saleMode:chosen.length>1?'bundle':'single',...(consignLines?{consignLines}:{})});
  if(consignLines){
    chosen.forEach((i,index)=>{const line=consignLines[index];i.sale=line.sale;i.saleTransactionId=saleTx.id;i.saleMargin=line.storeFee;});
  }else if(chosen.length===1){
    chosen[0].sale=a;chosen[0].saleTransactionId=saleTx.id;chosen[0].saleMargin=profit;
  }
  if(o.type==='pledge')log('Решение по обязательствам: '+$('[name=settlement]').value,id)
}
else if(kind==='returnOwner'){
  chosen.forEach(i=>{i.state='returned';if(pledgeReturn)i.repaid=i.cost;});
  if(quote){
    o.feePaid=sumMoney([o.feePaid,quote.charges]);
    if(activeItems(o).length){
      const next=numericValue($('[name=remainingTariff]').value);
      if(next!==o.tariff){(o.tariffChanges||=[]).push({time:now(),old:o.tariff,value:next});o.tariff=next;}
    }
  }
  const total=quote?.total??a;
  if(returnAmount){
    addTx('Возврат аванса за товар','consignAdvanceReturn',returnAmount,parts,id,{
      advanceLines:returnedAdvances,itemIds:returnedAdvances.map(line=>line.itemId),profit:0
    });
  }else if(!consignReturn&&total){
    addTx(pledgeReturn?commissionRepaymentLabel:'Выдача клиенту',kind,total,parts,id,{principal:quote?.principal??0,profit:quote?.charges??0});
  }
  log('Товары выданы клиенту: '+chosen.map(i=>i.name).join(', '),id);
}
else if(kind==='extend'){
  log(renewCommission(o,newPeriod,newRate),id);
}
else if(commissionPayment){
  addTx('Оплата начислений: '+r,'charges',roundMoney(a),parts,id,{profit:roundMoney(a),commissionPayment:true});
}
else if(kind==='writeoff'){chosen.forEach(i=>i.state='written');log('Списание: '+chosen.map(i=>i.name).join(', ')+'. '+r,id)}
else if(kind==='refund'){let oldSales=chosen.map(i=>({id:i.id,sale:refundValue(i),sold:i.state==='sold'})),saleIds=new Set(chosen.map(i=>i.id)),matchedSales=saleTxs.filter(t=>Array.isArray(t.itemIds)&&t.itemIds.length===chosen.length&&t.itemIds.every(x=>saleIds.has(x))),refundProfit=settlement?sumMoney(chosen.map(i=>{const l=settlement.lines.get(i.id);return l?.storeFee??0})):matchedSales.length?sum(matchedSales.map(t=>t.profit||0)):sum(chosen.map(i=>i.state==='sold'?(i.saleMargin||((i.sale||0)-i.cost)):0));chosen.forEach(i=>{let wasSold=i.state==='sold';i.state='available';i.refunded=(i.refunded||0)+refundValue(i);if(wasSold){i.sale=0;delete i.saleDate;delete i.saleMargin;delete i.saleTransactionId}});if(o.status==='closed'){o.status='active';delete o.closedAt;}addTx('Возврат: '+(r||'отказ клиента'),kind,sign*a,parts,id,{itemIds:chosen.map(i=>i.id),profit:-refundProfit,adjustment:true,refundSignFixed:true,...(settlement?{consignRefund:true}:{}),direction:sign<0?'customer_refund':'purchase_reversal'});log('Пересчитать комиссию и зарплату по возврату: '+oldSales.map(i=>money(i.sale)).join(', '),id)}
else if(kind==='cost'){if(chosen.length){const per=a/chosen.length;chosen.forEach(i=>addTx('Расход: '+r,kind,-per,parts.map(p=>({...p,amount:p.amount/chosen.length})),id,{item:i.id,profit:-per}))}else addTx('Расход: '+r,kind,-a,parts,id,{profit:-a,orderLevel:true});}
else addTx((kind==='income'?'Доход: '+r:titles[kind]),kind==='payout'?(o.type==='pledge'?'loan':'purchase'):kind,sign*a,parts,id,{profit:kind==='income'?a:0});
if(o.type==='consign'){
  if(['sell','returnOwner','writeoff','ownerPay','consignRecovery'].includes(kind))syncConsignStatus(o,true);
}else if(!activeItems(o).length&&['sell','returnOwner','writeoff'].includes(kind)){
  o.status='closed';o.closedAt=now();
}
persist();if(document.createElement)aiNotifyAction(kind==='refund'?'operation_cancelled':'operation_completed');render();openOrder(id);toast('Операция сохранена')}catch(e){$('#operationError').textContent=e.message;if(document.createElement)aiNotifyAction('operation_error',e.message);$('#confirmOp').disabled=false}}},'medium')}
const cashKindNames={fund:'Пополнение',purchase:'Скупка',loan:'Комиссия',sell:'Продажа',income:'Доход',cost:'Расход',withdraw:'Вывод',charges:'Начисления',returnOwner:commissionRepaymentLabel,refund:'Возврат Д/С',salary:'Зарплата',ownerPay:'Выплата клиенту за реализацию',consignAdvance:'Аванс клиенту за товар',consignAdvanceReturn:'Возврат аванса за товар',consignRecovery:'Возврат переплаты клиентом',transfer:'Перемещение'};
function selectedCashBankAccount(){
  const selected=ui.cashBankAccounts?.[ui.branch]||'';
  return S.accounts.some(a=>a.id===selected&&a.branch===ui.branch&&!a.archived)?selected:'';
}
function cashBankSummary(){
  const selected=selectedCashBankAccount(),accounts=S.accounts.filter(a=>a.branch===ui.branch&&!a.archived);
  const choices=[['','Все счета'],...accounts.map(a=>[a.id,a.name])];
  return `<div class="cash-account-selector"><label for="cashBankAccount"><span class="field-label">Счёт для операций</span><select id="cashBankAccount" aria-label="Счёт в кассе">${opt(choices,selected)}</select></label><small>Выберите счёт, чтобы отфильтровать операции</small></div>`;
}
function canEditTxPayments(t){return isadmin()&&!t.cancelled&&t.parts?.length>0&&!['transfer','salary'].includes(t.kind)}
function editTxPayments(id){
  const tx=S.tx.find(t=>t.id===id&&t.branch===ui.branch);if(!tx||!canEditTxPayments(tx))return toast('Нет доступа к изменению способа расчёта');
  const original=JSON.stringify(tx.parts),total=Math.abs(numericValue(tx.amount)),sign=tx.amount<0?-1:1;
  modal('Изменить способ расчёта',`<div class="notice"><strong>${esc(tx.label)} · ${money(total)}</strong><small style="display:block">Изменится только способ расчёта. Сумма операции и связь с заказом сохранятся.</small></div>${paymentsHTML(total,sign,false)}<div class="formerror" id="paymentEditError"></div>`,`<button class="btn primary" id="saveTxPayments">Сохранить способ расчёта</button>`,()=>{
    $('#paymentRows').innerHTML=tx.parts.map(p=>paymentRowHTML(p.method,Math.abs(p.amount))).join('');
    const bank=tx.parts.find(p=>p.method==='bank'||p.method==='card');if(bank)$('#bankAccount').value=bankPartAccount(bank,tx.branch);
    bindPayments();
    $('#saveTxPayments').onclick=()=>{
      try{
        if(JSON.stringify(tx.parts)!==original)throw Error('Операция уже изменена. Откройте её снова.');
        const parts=validatePayments(total,sign,paymentParts(),0,tx.branch,tx.id);
        if(JSON.stringify(parts)===original){closeModal();return;}
        const before=structuredClone(tx.parts);tx.parts=parts;
        (tx.paymentChanges||=[]).push({time:now(),actor:emp(ui.employee).name,before,after:structuredClone(parts)});
        log('Изменён способ расчёта: '+parts.map(p=>paymentMethodName(p)).join(' + '),tx.order);persist();closeModal();render();toast('Способ расчёта обновлён');
      }catch(error){$('#paymentEditError').textContent=error.message;}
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
function cashRows(options={}){
  const f=ui.cashFilter||{},account=selectedCashBankAccount(),quick=options.ignoreQuick?'':(ui.cashQuickFilter||'');
  return S.tx.filter(t=>t.branch===ui.branch&&(!account||(t.parts||[]).some(p=>bankPartAccount(p,t.branch)===account))&&(!f.kind||t.kind===f.kind)&&(!f.order||String(t.order||'')===String(f.order))&&(!f.employee||t.employee===f.employee)&&(!f.method||t.parts.some(p=>p.method===f.method))&&(!f.from||localDateKey(t.date)>=f.from)&&(!f.to||localDateKey(t.date)<=f.to)&&(!f.min||Math.abs(t.amount)>=numericValue(f.min))&&(!f.max||Math.abs(t.amount)<=numericValue(f.max))&&cashQuickFilterMatches(t,quick)).sort((a,b)=>Date.parse(b.date||0)-Date.parse(a.date||0));
}
function cashAccountParts(accountId){
  const f=ui.cashFilter||{};
  return S.tx.filter(t=>!t.cancelled&&t.branch===ui.branch&&(!f.from||localDateKey(t.date)>=f.from)&&(!f.to||localDateKey(t.date)<=f.to)).flatMap(t=>(t.parts||[]).filter(p=>p.method==='bank'&&bankPartAccount(p,t.branch)===accountId).map(p=>({tx:t,amount:p.amount})));
}
function cashCardActions(id,method){
  const account=method==='bank'?id:'';
  const incoming=method==='cash'?`<button type="button" class="btn small" data-cash-card-action="in" data-cash-card-method="${method}" data-cash-card-account="${esc(account)}">${ico('download')} Внесение</button>`:'';
  return `<div class="cash-card-actions"><button type="button" class="btn small primary" data-cash-card-action="out" data-cash-card-method="${method}" data-cash-card-account="${esc(account)}">${ico('arrow')} Выдача</button>${incoming}<button type="button" class="btn small" data-cash-card-action="transfer" data-cash-card-method="${method}" data-cash-card-account="${esc(account)}">${ico('swap')} Перевод</button></div>`;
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
function cashQuickFilters(){
  const base=cashRows({ignoreQuick:true}),current=ui.cashQuickFilter||'all',items=[['all','Все операции',base.length],['income','Поступления',base.filter(t=>!t.cancelled&&t.amount>0).length],['expense','Расходы',base.filter(t=>!t.cancelled&&t.amount<0).length],['bank','Расчётные счета',base.filter(t=>(t.parts||[]).some(p=>p.method==='bank')).length],['unlinked','Без заказа',base.filter(t=>!t.order).length],['cancelled','Отменённые',base.filter(t=>t.cancelled).length]];
  return `<div class="cash-quick-filters" role="toolbar" aria-label="Быстрые фильтры кассы">${items.map(([id,label,count])=>`<button type="button" class="cash-quick-filter ${current===id?'active':''}" data-cash-quick="${id}" aria-pressed="${current===id}">${label}<span>${count}</span></button>`).join('')}</div>`;
}
function cashFlowSeries(tx){
  const filter=ui.cashFilter||{},endKey=filter.to||today,end=new Date(endKey+'T12:00:00');if(!Number.isFinite(end.getTime()))return [];
  const start=filter.from?new Date(filter.from+'T12:00:00'):new Date(end);if(!filter.from)start.setDate(start.getDate()-13);if(!Number.isFinite(start.getTime()))return [];
  const days=[];for(let cursor=new Date(start);cursor<=end;cursor.setDate(cursor.getDate()+1)){const key=localDateKey(cursor),items=tx.filter(t=>!t.cancelled&&localDateKey(t.date)===key),income=sumMoney(items.filter(t=>t.amount>0).map(t=>t.amount)),expense=-sumMoney(items.filter(t=>t.amount<0).map(t=>t.amount));days.push({key,income,expense,net:roundMoney(income-expense),label:cursor.toLocaleDateString('ru-RU',{day:'2-digit',month:'2-digit'})})}return days.slice(-14);
}
function cashFlowChartMarkup(tx){
  const series=cashFlowSeries(tx),max=Math.max(1,...series.flatMap(d=>[d.income,d.expense,Math.abs(d.net)]));
  const bars=series.map(d=>`<div class="cash-flow-day"><div class="cash-flow-bars"><i class="income" style="height:${Math.max(3,d.income/max*100)}%" title="Поступления ${money(d.income)}"></i><i class="expense" style="height:${Math.max(3,d.expense/max*100)}%" title="Расходы ${money(d.expense)}"></i><i class="net ${d.net<0?'negative':''}" style="height:${Math.max(3,Math.abs(d.net)/max*100)}%" title="Результат ${money(d.net)}"></i></div><small>${d.label}</small></div>`).join('');
  return `<div class="cash-flow-legend"><span><i class="income"></i>Поступления</span><span><i class="expense"></i>Расходы</span><span><i class="net"></i>Результат</span></div><div class="cash-flow-chart" role="img" aria-label="Движение денег по дням">${bars||'<div class="empty">Нет операций за выбранный период</div>'}</div><p class="cash-flow-note">Показаны последние ${series.length} дней текущего периода. Точные суммы доступны в таблице операций.</p>`;
}
function cashPaymentMarkup(t){return (t.parts||[]).map(p=>`<span class="cash-payment"><i class="cash-payment-dot ${esc(p.method)}"></i><span>${esc(paymentMethodName(p))}</span><strong class="num">${money(Math.abs(p.amount))}</strong></span>`).join('')||'<span class="muted">Способ не указан</span>'}
function cashOperationTag(t){if(t.cancelled)return '<span class="tag red">Отменена</span>';const label=cashKindNames[t.kind]||'Операция',tone=t.amount>0?'green':t.amount<0?'red':'gray';return `<span class="tag ${tone}">${esc(label)}</span>`}
function cashFilterPanel(){const f=ui.cashFilterDraft||{};return `<div class="filters cash-filters">${selectField('Операция','cf_kind',[['','Все операции'],...Object.entries(cashKindNames)],f.kind)}${selectField('Сотрудник','cf_employee',[['','Все сотрудники'],...S.employees.map(e=>[e.id,e.name])],f.employee)}${selectField('Способ расчёта','cf_method',[['','Все способы'],['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],f.method)}${field('С даты','cf_from',f.from,'date')}${field('По дату','cf_to',f.to,'date')}${field('Сумма от','cf_min',f.min,'number',false,'min="0" step="0.01"')}${field('Сумма до','cf_max',f.max,'number',false,'min="0" step="0.01"')}<div class="filter-controls"><button class="btn primary" data-action="applyCashFilters">Применить</button><button class="btn" data-action="clearCashFilters">Сбросить</button></div></div>`}
function cashPage(){
  const tx=cashRows(),stats=cashSummaryStats(tx),pageSize=20,totalPages=Math.max(1,Math.ceil(tx.length/pageSize)),pageNum=Math.min(Math.max(1,Number(ui.cashPageNum)||1),totalPages);ui.cashPageNum=pageNum;const start=(pageNum-1)*pageSize,visible=tx.slice(start,start+pageSize),has=Object.values(ui.cashFilter||{}).some(Boolean)||Boolean(ui.cashQuickFilter&&ui.cashQuickFilter!=='all'),pager=totalPages>1?`<div class="pagination">${Array.from({length:totalPages},(_,i)=>`<button data-cash-page="${i+1}" class="${pageNum===i+1?'active':''}">${i+1}</button>`).join('')}</div>`:'';
  const summaryCards=[['wallet','Баланс филиала',balance(ui.branch),'Текущий остаток','blue'],['download','Поступления',stats.inflow,'По текущему фильтру','green'],['swap','Расходы',stats.outflow,'По текущему фильтру','red'],['chart','Чистое движение',stats.net,'Поступления минус расходы',stats.net>=0?'purple':'red']];
  return head('Касса','Операционный журнал денег и контроль счетов филиала',`<button class="btn" data-action="cashOut">Вывести</button><button class="btn primary" data-action="cashIn">${ico('plus')} Внести деньги</button>`)+`<section class="cash-kpi-grid">${summaryCards.map(([icon,label,value,hint,accent])=>`<article class="card cash-kpi-card accent-${accent}"><span class="cash-kpi-icon">${ico(icon)}</span><div><small>${label}</small><strong class="num">${money(value)}</strong><span class="cash-kpi-hint">${hint}</span></div></article>`).join('')}</section>${cashAccountCards()}<section class="cash-flow-layout"><article class="card cash-flow-card"><div class="cash-section-head"><div><h2>Движение денег</h2><small>Поступления, расходы и результат по дням</small></div><span class="tag gray">${stats.count} операций</span></div>${cashFlowChartMarkup(tx)}</article><article class="card cash-attention-card"><div class="cash-section-head"><div><h2>Требует внимания</h2><small>Операции, которые стоит проверить</small></div></div><div class="cash-attention-list"><div><span class="cash-attention-icon amber">${ico('search')}</span><span><strong>Без заказа</strong><small>${cashRows({ignoreQuick:true}).filter(t=>!t.order&&!t.cancelled).length} операций без связанного заказа</small></span></div><div><span class="cash-attention-icon red">${ico('wallet')}</span><span><strong>Без счёта</strong><small>${cashRows({ignoreQuick:true}).filter(t=>!t.cancelled&&(t.parts||[]).some(p=>(p.method==='bank'||p.method==='card')&&!paymentAccount(p,t.branch))).length} операций требуют выбора счёта</small></span></div><div><span class="cash-attention-icon gray">${ico('close')}</span><span><strong>Отменённые</strong><small>${stats.cancelled} операций скрыты из итоговых сумм</small></span></div></div></article></section><div class="toolbar cash-toolbar"><div class="tabs grow"><button class="active">Операции <span class="count">${tx.length}</span></button></div><button class="btn" data-action="cashFilters">${ico('filter')} Подробные фильтры ${has?'<i class="dot" style="color:var(--blue)"></i>':''}</button></div>${cashQuickFilters()}${ui.cashFilters?cashFilterPanel():''}<div class="tablebox table-scroll cash-tablebox"><table class="cash-table"><thead><tr><th>Операция</th><th>Заказ</th><th>Сотрудник</th><th>Способ и счёт</th><th>Дата</th><th class="right">Сумма</th><th></th></tr></thead><tbody>${visible.map(t=>`<tr class="cash-row ${t.cancelled?'is-cancelled':''}"><td><div class="cash-operation-cell"><strong>${esc(t.label)}</strong>${cashOperationTag(t)}<small>${t.cancelled?'Причина: '+esc(t.cancelReason||'Операция отменена'):t.kind==='fund'?'Пополнение собственными средствами':''}</small></div></td><td>${t.order?`<button class="link" data-cashorder="${t.order}">#${order(t.order)?.no}</button>`:'<span class="muted">Без заказа</span>'}</td><td><span class="employee-cell">${esc(t.actor)}</span></td><td><div class="cash-payment-list">${cashPaymentMarkup(t)}</div></td><td class="cash-date">${dt(t.date)}</td><td class="right num ${t.amount>0?'positive':'negative'}">${t.amount>0?'+':''}${money(t.amount)}</td><td><div class="cash-tx-actions">${canEditTxPayments(t)?`<button class="iconbtn" data-edit-tx-payments="${t.id}" title="Изменить способ расчёта" aria-label="Изменить способ расчёта">${ico('edit')}</button>`:''}${!t.cancelled&&isadmin()?`<button class="iconbtn" data-delete-tx="${t.id}" title="Удалить операцию" aria-label="Удалить операцию">${ico('trash')}</button>`:''}</div></td></tr>`).join('')||`<tr><td colspan="7"><div class="empty"><h3>Операций не найдено</h3>Измените условия фильтра.</div></td></tr>`}</tbody></table><div class="tablefoot cash-pagination"><span>Показано ${tx.length?start+1:0}–${Math.min(start+pageSize,tx.length)} из ${tx.length} операций</span>${pager}</div></div><div class="footnote"><span>На странице не более ${pageSize} операций</span><span>Изменения и удаление операций записываются в журнал действий</span></div>`;
}
function cashOperation(sign){
  const preset=ui.cashOperationPreset||{};ui.cashOperationPreset=null;
  modal(sign>0?'Внести деньги':'Вывести деньги',`${selectField('Основание','cashKind',sign>0?[['fund','Пополнение собственными средствами'],['income','Дополнительный доход'],['orderPayment','Оплата по заказу']]:[['withdraw','Изъятие средств'],['cost','Расход филиала']],sign>0?'fund':'withdraw')}${field('Название / комментарий','cashReason','','text',true)}${field('Номер заказа','cashOrderSearch','','text',false,'inputmode="numeric" placeholder="Например: 1052" autocomplete="off"')}<input type="hidden" name="cashOrder" value=""><div id="cashOrderLookup" class="cash-order-lookup"></div>${paymentsHTML(0,sign,false)}<div class="notice" style="margin-top:12px">Сумма операции указывается один раз в строке выбранного способа расчёта.</div><div class="formerror" id="cashError"></div>`,`<button class="btn primary" id="confirmCash">Провести операцию</button>`,()=>{
    bindPayments();
    if(preset.method){const row=$('#paymentRows .payrow');if(row){row.querySelector('.pm').value=preset.method;row.querySelector('.pm').dispatchEvent(new Event('change',{bubbles:true}));}if(['bank','card'].includes(preset.method)&&$('#bankAccount'))$('#bankAccount').value=preset.account||'';$('#paymentRows').dispatchEvent(new Event('input',{bubbles:true}));}
    const search=$('[name=cashOrderSearch]'),hidden=$('[name=cashOrder]'),list=$('#cashOrderLookup');
    const lookup=()=>{
      const q=search.value.trim().replace(/\D/g,'');
      hidden.value='';
      if(!q){list.innerHTML='';return;}
      const matches=S.orders.filter(o=>o.branch===ui.branch&&o.status==='active'&&String(o.no).includes(q)).slice(0,8);
      list.innerHTML=matches.length?`<div class="clientlist">${matches.map(o=>`<button type="button" data-pick-cash-order="${o.id}"><strong>#${o.no}</strong><small>${esc(client(o.client).name)} · ${esc(o.items.map(i=>i.name).join(', '))}</small></button>`).join('')}</div>`:'<small class="muted">Заказ не найден</small>';
      $$('[data-pick-cash-order]').forEach(b=>b.onclick=()=>{const o=order(b.dataset.pickCashOrder);hidden.value=o.id;search.value='#'+o.no;list.innerHTML=`<small class="positive">Выбран заказ #${o.no}</small>`});
    };
    search.oninput=lookup;
    $('#confirmCash').onclick=()=>{try{
      let a=sum($$('.payrow').map(r=>numericValue(r.querySelector('.pv').value))),r=$('[name=cashReason]').value.trim(),k=$('[name=cashKind]').value,oid=$('[name=cashOrder]').value||null;
      if(!(a>0)||!r)throw Error('Введите сумму в строке способа расчёта и основание');
      if(search.value.trim()&&!oid)throw Error('Выберите найденный заказ из списка');
      if(k==='orderPayment')throw Error('Оплату существующей операции проведите из карточки заказа, чтобы не задвоить выручку');
      let parts=readPayments(a,sign);addTx(r,k,sign*a,parts,oid,{profit:k==='income'?a:k==='cost'?-a:0});closeModal();render();toast('Операция проведена')
    }catch(e){$('#cashError').textContent=e.message}}
  });
}
function transferItemCards(items){return `<div class="sale-item-grid transfer-item-grid" aria-label="Товары для перемещения">${items.map(i=>`<label class="sale-item-card"><input type="checkbox" name="move_item" value="${i.id}" checked><span class="sale-item-name">${esc(i.name)}</span><span class="sale-item-price">${money(i.price||i.cost)}</span><small>${esc(i.storage||'Склад')} · ${esc(i.category||'Товар')}</small></label>`).join('')||'<div class="notice">Нет доступных товаров для перемещения.</div>'}</div>`}
function ensureTransferTarget(t){
  let target=order(t.targetOrder);
  const source=order(t.order);if(!source)return target||null;
  const sourceItems=(source.items||[]).filter(i=>(t.items||[]).includes(i.id));if(!sourceItems.length)return target||null;
  let targetClientId=t.targetClient||source.client;
  if(!target){
    const sourceClient=client(source.client),clone=structuredClone(sourceClient);clone.id=uid();S.clients.push(clone);targetClientId=clone.id;
    const employee=S.employees.find(e=>!e.archived&&e.branches?.includes(t.to))?.id||'admin';
    target=structuredClone(source);target.id=uid();target.no=reserveOrderNumber();target.client=targetClientId;target.branch=t.to;target.employee=employee;target.created=now();target.status='active';delete target.closedAt;delete target.deletedAt;delete target.deletedBy;delete target.legacyNo;delete target.transferId;delete target.transferredTo;target.sourceOrder=source.id;target.sourceTransfer=t.id;target.items=[];target.comments=[{text:'Товар перемещён из филиала '+branch(t.from).name+' · исходный заказ #'+source.no,actor:emp(ui.employee).name,time:now()}];target.docs=[];S.orders.unshift(target);
  }
  const storage=S.storage.find(v=>v.branch===t.to&&!v.archived)?.name||'';
  const targetItems=[];
  sourceItems.forEach(i=>{
    const existing=target.items.find(x=>x.transferSourceId===i.id&&x.transferId===t.id);
    if(existing){targetItems.push(existing);return}
    const copy=structuredClone(i);copy.id=uid();copy.transferId=t.id;copy.transferSourceId=i.id;copy.branch=t.to;copy.storage=storage||copy.storage;copy.state='transit';delete copy.sale;delete copy.saleDate;delete copy.saleMargin;delete copy.saleTransactionId;target.items.push(copy);targetItems.push(copy);
    i.state='transit';
  });
  t.targetOrder=target.id;t.targetClient=targetClientId;t.targetItems=targetItems.map(i=>i.id);t.itemNames=sourceItems.map(i=>i.name).join(', ');return target;
}
function receiveItemTransfer(t){
  const source=order(t.order);if(!source)return order(t.targetOrder)||null;
  const target=ensureTransferTarget(t);if(!target)return null;
  const moving=(source.items||[]).filter(i=>t.items.includes(i.id));
  if(!moving.length)return target;
  const targetIds=new Set(t.targetItems||[]);
  target.items.filter(i=>targetIds.has(i.id)).forEach(i=>{i.state='available'});
  source.items=source.items.filter(i=>!t.items.includes(i.id));
  if(!source.items.length){const archived=structuredClone(source);archived.deletedAt=now();archived.deletedBy=ui.employee;archived.transferId=t.id;archived.transferredTo=t.to;(S.deletedOrders||=[]).unshift(archived);S.orders=S.orders.filter(x=>x.id!==source.id)}
  t.targetOrder=target.id;t.targetClient=target.client;t.itemNames=moving.map(i=>i.name).join(', ');return target;
}
function transferModal(oid){
  if(!can('transfer'))return toast('Право на перемещение выдаёт администратор');
  const preset=ui.cashTransferPreset||{};ui.cashTransferPreset=null;
  const o=order(oid),isItems=!!o,destinations=S.branches.filter(b=>b.id!==ui.branch),sourceAccounts=S.accounts.filter(a=>a.branch===ui.branch&&!a.archived),internalDestinations=[['cash','Касса · Наличные'],['card','Касса · Карта / СБП'],...sourceAccounts.map(a=>['bank:'+a.id,'Расчётный счёт · '+a.name])];
  const moneyFields=isItems?transferItemCards(o.items.filter(i=>i.state==='available'&&i.branch===ui.branch)):`<div class="formgrid"><label><span class="field-label">Откуда</span><select name="transferMethod" aria-label="Откуда">${opt([['cash','Наличные'],['card','Карта / СБП'],['bank','Расчётный счёт']],preset.method||'cash')}</select></label><label><span class="field-label">Куда</span><select name="destination" aria-label="Куда">${opt(internalDestinations,'')}</select></label><label id="transferAccountField"><span class="field-label">Счёт отправителя</span><select name="transferAccount" aria-label="Счёт отправителя"><option value="">Выберите счёт</option>${opt(sourceAccounts.map(a=>[a.id,a.name]),preset.account||'')}</select></label></div>${field('Сумма, ₽','transferAmount',0,'number',true,'min="0"')}`;
  modal(o?'Переместить товары':'Переместить деньги',`${isItems?selectField('Куда','destination',destinations.map(b=>[b.id,b.name]),''):''}${moneyFields}${field('Комментарий','moveReason','')}<div class="notice">${isItems?'В филиале назначения будет создан отдельный заказ с новым номером и карточкой клиента. Товар исчезнет из исходного филиала.':'Перевод выполняется внутри текущего филиала. Выберите источник и счёт или кассу назначения. Баланс источника проверяется перед отправкой.'}</div>`,`<button class="btn primary" id="saveTransfer">${isItems?'Перенести':'Отправить'}</button>`,()=>{
    if(isItems){
      $('#saveTransfer').onclick=()=>{let to=$('[name=destination]').value;if(!to)return toast('Выберите филиал назначения');let t={id:uid(),from:ui.branch,to,kind:'items',status:'received',date:now(),order:oid};let ids=$$('[name=move_item]:checked').map(e=>e.value);if(!ids.length)return toast('Выберите товары');if(o.type==='consign'){const advances=consignSettlement(o).advances;if(ids.some(id=>(advances.get(id)||0)>0))return toast('Товар с выданным авансом можно переместить после расчёта с клиентом')}t.items=ids;t.itemNames=o.items.filter(i=>ids.includes(i.id)).map(i=>i.name).join(', ');const target=ensureTransferTarget(t);if(!target)return toast('Не удалось создать карточку филиала назначения');if(!receiveItemTransfer(t))return toast('Не удалось завершить перемещение');t.received=now();S.transfers.push(t);log('Товар перемещён в '+branch(to).name,oid);persist();closeModal();render();toast('Товар перенесён. Создан заказ #'+order(t.targetOrder).no+' в филиале назначения')};return;
    }
    const method=$('[name=transferMethod]'),source=$('[name=transferAccount]'),accountField=$('#transferAccountField'),destination=$('[name=destination]');
    const sync=()=>{const selectedMethod=method.value,accountNeeded=selectedMethod==='bank',sourceKey=selectedMethod==='bank'?'bank:'+(source.value||''):selectedMethod;accountField.classList.toggle('hidden',!accountNeeded);Array.from(destination.options).forEach(option=>{option.disabled=option.value===sourceKey});if(destination.value===sourceKey){const next=Array.from(destination.options).find(option=>!option.disabled);if(next)destination.value=next.value;}};
    method.onchange=sync;source.onchange=sync;sync();
    $('#saveTransfer').onclick=()=>{const destinationValue=destination.value,a=numericValue($('[name=transferAmount]').value),m=method.value,account=source.value||'',targetMethod=destinationValue.startsWith('bank:')?'bank':destinationValue,targetAccount=targetMethod==='bank'?destinationValue.slice(5):'';if(!destinationValue)return toast('Выберите, куда перемещаются деньги');if(!['cash','card','bank'].includes(targetMethod))return toast('Выберите корректный счёт назначения');if(m===targetMethod&&(!['bank'].includes(m)||account===targetAccount))return toast('Выберите другой источник или счёт назначения');if(!(a>0))return toast('Введите сумму перемещения');if(m==='bank'&&!account)return toast('Выберите счёт отправителя');if(targetMethod==='bank'&&!targetAccount)return toast('Выберите счёт назначения');if(a>balance(ui.branch,m,m==='bank'||m==='card'?account:null))return toast('Проверьте доступный остаток источника');const t={id:uid(),from:ui.branch,to:ui.branch,kind:'money',status:'received',date:now(),order:null,amount:a,method:m,account,toAccount:targetAccount,destinationMethod:targetMethod};const parts=[{method:m,amount:-a,...(m==='bank'||m==='card'?{account}: {})},{method:targetMethod,amount:a,...(targetMethod==='bank'?{account:targetAccount}: {})}];addTx('Перевод внутри филиала','transfer',0,parts,null,{transfer:t.id,toAccount:targetAccount,destinationMethod:targetMethod});S.transfers.push(t);log('Перевод внутри филиала');persist();closeModal();render();toast('Перевод внутри филиала выполнен')};
  },'medium');
}
function analyticsTxForBounds(from,to){
  const branchId=ui.reportBranch&&ui.reportBranch!=='all'?ui.reportBranch:ui.reportBranch==='all'?'all':ui.branch;
  return S.tx.filter(t=>{
    const day=localDateKey(t.date);
    return !t.cancelled&&(branchId==='all'||t.branch===branchId)&&day>=from&&day<=to&&(!ui.reportEmployee||t.employee===ui.reportEmployee);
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
function analyticsStats(transactions){
  const activity=transactions.filter(t=>!['fund','transfer'].includes(t.kind));
  const inflow=sum(activity.filter(t=>t.amount>0).map(t=>t.amount));
  const outflow=-sum(activity.filter(t=>t.amount<0).map(t=>t.amount));
  const sales=activity.filter(t=>t.kind==='sell'&&t.amount>0).length;
  const clients=new Set(activity.map(t=>t.order?order(t.order)?.client:null).filter(Boolean)).size;
  const returns=sum(activity.filter(t=>['refund','returnOwner','consignAdvanceReturn','consignRecovery'].includes(t.kind)&&t.amount<0).map(t=>-t.amount));
  return {activity,inflow,outflow,net:inflow-outflow,profit:sum(activity.map(t=>t.profit||0)),sales,clients,avg:sales?inflow/sales:0,returns};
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
function analyticsMetricCard(icon,label,value,hint,trend,accent='blue'){
  return `<article class="card analytics-kpi-card accent-${accent}"><div class="analytics-kpi-head"><span class="analytics-kpi-icon">${ico(icon)}</span><small>${label}</small></div><strong class="analytics-kpi-value">${value}</strong><div class="analytics-kpi-foot"><span>${hint}</span>${trend}</div></article>`;
}
function analyticsChartDays(){
  const endKey=ui.periodTo||today;
  const end=new Date(endKey+'T12:00:00');
  if(!Number.isFinite(end.getTime()))return [];
  const start=ui.periodFrom?new Date(ui.periodFrom+'T12:00:00'):new Date(end);
  if(!ui.periodFrom)start.setDate(start.getDate()-29);
  if(!Number.isFinite(start.getTime()))return [];
  const days=[];const cursor=new Date(start);
  while(cursor<=end&&days.length<92){days.push(localDateKey(cursor));cursor.setDate(cursor.getDate()+1)}
  return days.length?days.slice(-31):[endKey];
}
function analyticsSeries(transactions){
  return analyticsChartDays().map(key=>{
    const day=transactions.filter(t=>localDateKey(t.date)===key&&!['fund','transfer'].includes(t.kind));
    const income=sum(day.filter(t=>t.amount>0).map(t=>t.amount));
    const expense=-sum(day.filter(t=>t.amount<0).map(t=>t.amount));
    return {key,income,expense,net:income-expense};
  });
}
function analyticsChartMarkup(series){
  const max=Math.max(1,...series.flatMap(item=>[item.income,item.expense,Math.abs(item.net)]));
  const label=series.length?`${series[0].key} - ${series.at(-1).key}`:'Нет данных';
  const bars=series.map(item=>{
    const labelDate=new Date(item.key+'T12:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
    const height=value=>value?Math.max(4,Math.round(Math.abs(value)/max*100)):2;
    return `<div class="analytics-day-column" title="${esc(labelDate)}"><div class="analytics-bars"><span class="analytics-bar income" style="height:${height(item.income)}%" title="Поступления: ${money(item.income)}"></span><span class="analytics-bar expense" style="height:${height(item.expense)}%" title="Расходы: ${money(item.expense)}"></span><span class="analytics-bar net ${item.net<0?'is-negative':''}" style="height:${height(item.net)}%" title="Результат: ${money(item.net)}"></span></div><small>${esc(labelDate)}</small></div>`;
  }).join('');
  return `<div class="analytics-chart" role="img" aria-label="Движение денег по дням за ${esc(label)}"><div class="analytics-chart-plot">${bars||'<div class="empty">Нет операций за выбранный период</div>'}</div><p class="analytics-chart-summary">Период ${esc(label)}. Сумма поступлений, расходов и чистого результата показана по дням.</p></div>`;
}
function analyticsOrdersForPeriod(){
  const branchId=ui.reportBranch||ui.branch,from=ui.periodFrom||'0000-01-01',to=ui.periodTo||'9999-12-31';
  return S.orders.filter(o=>(branchId==='all'||o.branch===branchId)&&localDateKey(o.created)>=from&&localDateKey(o.created)<=to&&(!ui.reportEmployee||o.employee===ui.reportEmployee));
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
    return `<tr class="analytics-detail-row" ${o?`data-cashorder="${o.id}"`:''}><td class="num">${dt(t.date)}</td><td><strong>${esc(t.label)}</strong><small>${o?`#${o.no} · ${esc(c?.name||'Клиент')}`:'Без заказа'}</small></td><td>${o?badgeType(o.type):`<span class="tag gray">${esc(t.kind||'Операция')}</span>`}</td><td class="right num ${t.amount>=0?'positive':'negative'}">${t.amount>=0?'+':''}${money(t.amount)}</td><td class="right num ${result>=0?'positive':'negative'}">${result>=0?'+':''}${money(result)}</td><td>${esc(emp(t.employee).name||t.actor||'')}</td><td>${o?esc(branch(o.branch).name):''}</td></tr>`;
  }).join('')||'<tr><td colspan="7"><div class="empty"><h3>Операций нет</h3>В выбранном периоде движения не найдены.</div></td></tr>';
  const pager=totalPages>1?`<div class="tablefoot analytics-detail-foot"><span>Показано ${start+1}–${Math.min(page*size,detail.length)} из ${detail.length}</span><div class="pagination">${Array.from({length:totalPages},(_,i)=>`<button type="button" data-analytics-page="${i+1}" class="${page===i+1?'active':''}">${i+1}</button>`).join('')}</div></div>`:'';
  return `<tbody>${body}</tbody>${pager}`;
}
function analyticsPage(){
  const transactions=rangeTx(),stats=analyticsStats(transactions),previous=analyticsPreviousTransactions(),previousStats=previous.length?analyticsStats(previous):null,orders=analyticsOrdersForPeriod(),series=analyticsSeries(transactions),detail=stats.activity.slice().sort((a,b)=>Math.abs(b.amount)-Math.abs(a.amount)),active=orders.filter(o=>o.status==='active').length,overdue=orders.filter(o=>orderState(o)==='overdue').length,top=detail.slice(0,5);
  const trend=(key,reverse=false)=>analyticsTrend(stats[key],previousStats?.[key],reverse);
  const topRows=top.map(t=>{const o=t.order?order(t.order):null;return `<div class="analytics-top-row"><div class="grow"><strong>${esc(t.label)}</strong><small>${o?`#${o.no} · ${esc(client(o.client).name)}`:'Без заказа'}</small></div><strong class="num ${t.amount>=0?'positive':'negative'}">${t.amount>=0?'+':''}${money(t.amount)}</strong></div>`}).join('')||'<div class="empty">Нет операций</div>';
  return head('Аналитика','Показатели работы и отчёты за выбранный период',`<button class="btn primary" data-action="export">${ico('download')} Скачать Excel</button>`)+`<section class="filters analytics-filters"><div class="analytics-filter-title"><span class="analytics-filter-icon">${ico('filter')}</span><div><strong>Параметры отчёта</strong><small>Фильтры обновляют все показатели и детализацию</small></div></div>${field('Начало периода','reportFrom',ui.periodFrom,'date')}${field('Конец периода','reportTo',ui.periodTo,'date')}${selectField('Филиал','reportBranch',[...S.branches.map(b=>[b.id,b.name]),...(isadmin()?[['all','Все филиалы']]:[])],ui.reportBranch||ui.branch)}${selectField('Сотрудник','reportEmployee',[['','Все сотрудники'],...S.employees.map(e=>[e.id,e.name])],ui.reportEmployee||'')}<div class="analytics-filter-actions"><button class="btn small" data-period="1">День</button><button class="btn small" data-period="7">Неделя</button><button class="btn small" data-period="30">Месяц</button><button class="btn small" data-action="resetAnalyticsFilters">Сбросить фильтры</button></div></section><section class="analytics-kpi-grid">${analyticsMetricCard('wallet','Поступления',money(stats.inflow),'Все входящие операции',trend('inflow'),'blue')}${analyticsMetricCard('download','Расходы',money(stats.outflow),'Все списания и выплаты',trend('outflow',true),'amber')}${analyticsMetricCard('chart','Чистый результат',money(stats.net),'Поступления минус расходы',trend('net'),'green')}${analyticsMetricCard('orders','Продажи',String(stats.sales),'Подтверждённые продажи',trend('sales'),'purple')}</section><section class="analytics-layout"><article class="card analytics-chart-card"><div class="analytics-section-head"><div><h3>Движение денег</h3><small>Поступления, расходы и результат по дням</small></div><span class="tag gray">${series.length} дней</span></div><div class="analytics-chart-legend"><span><i class="analytics-legend-dot income"></i>Поступления</span><span><i class="analytics-legend-dot expense"></i>Расходы</span><span><i class="analytics-legend-dot net"></i>Результат</span></div>${analyticsChartMarkup(series)}</article><article class="card analytics-funnel-card"><div class="analytics-section-head"><div><h3>Заказы по операциям</h3><small>Распределение за выбранный период</small></div><strong class="analytics-section-total">${orders.length}</strong></div><div class="analytics-funnel">${analyticsFunnelMarkup(orders)}</div></article></section><section class="analytics-summary-grid"><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('clock')}</span><div><small>Просроченные комиссии</small><strong>${overdue}</strong><span>Требуют внимания</span></div></article><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('orders')}</span><div><small>Активные заказы</small><strong>${active}</strong><span>В выбранном периоде</span></div></article><article class="card analytics-alert-card"><span class="analytics-alert-icon">${ico('wallet')}</span><div><small>Средний чек</small><strong class="num">${money(stats.avg)}</strong><span>По подтверждённым продажам</span></div></article><article class="card analytics-top-card"><div class="analytics-section-head"><div><div class="analytics-title-row"><h3>Крупные операции</h3><span class="analytics-help-wrap"><button type="button" class="help-tip" aria-label="Что такое крупные операции?" title="Показать пояснение">?</button><span class="help-tip-text" role="tooltip">Показываются операции с наибольшей абсолютной суммой за выбранный период. В список попадают как поступления, так и расходы.</span></span></div><small>По абсолютной сумме</small></div></div><div class="analytics-top-list">${topRows}</div></article></section><section class="card analytics-table-card"><div class="analytics-section-head"><div><h3>Детализация операций</h3><small>До 30 строк на странице, нажмите на заказ для открытия карточки</small></div><span class="tag gray">${detail.length} операций</span></div><div class="table-scroll"><table class="analytics-table"><thead><tr><th>Дата</th><th>Операция</th><th>Тип</th><th class="right">Сумма</th><th class="right">Результат</th><th>Сотрудник</th><th>Филиал</th></tr></thead>${analyticsDetailMarkup(detail)}</table></div></section>`;
}
function clearTransfers(){
  if(!isadmin())return toast('Очищать перемещения может только администратор');
  confirmAction('Очистить перемещения','Все записи о перемещениях товаров и денег будут удалены. Журнал действий и операции кассы не изменятся.','Очистить',()=>{
    S.transfers=[];persist();closeModal();render();toast('Перемещения очищены')
  });
}
function transferPlaceLabel(method,accountId){if(method==='bank')return 'Расчётный счёт · '+(S.accounts.find(a=>a.id===accountId)?.name||'Счёт');return methodName(method)}
function confirmTransferReceipt(id){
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
  log('Перемещение получено'+(t.kind==='items'?' · создана карточка в филиале '+branch(t.to).name:''),t.targetOrder||t.order);
  persist();
  render();
  transferLogModal();
}
function transferLogModal(){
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
function clearJournal(){
  if(!isadmin())return toast('Очищать журнал может только администратор');
  confirmAction('Очистить журнал','Служебная история действий будет очищена для экономии памяти. Заказы, клиенты, товары и финансовые операции не изменятся.','Очистить',()=>{
    S.journal=[];persist();render();toast('Журнал очищен')
  });
}
function journalPage(){
  const query=(ui.journalQuery||'').toLowerCase();
  const rows=S.journal.filter(j=>j.branch===ui.branch&&[j.action,j.actor,j.login,j.ip].join(' ').toLowerCase().includes(query));
  const pageSize=30,totalPages=Math.max(1,Math.ceil(rows.length/pageSize));
  const page=Math.min(totalPages,Math.max(1,ui.journalPageNum||1));
  ui.journalPageNum=page;
  const start=(page-1)*pageSize,visible=rows.slice(start,start+pageSize);
  const body=visible.map(j=>`<tr><td class="num">${dt(j.time)}</td><td><strong>${esc(j.actor)}</strong><small>${esc(j.login)}</small></td><td>${esc(j.action)}</td><td>${j.order?`<button class="link" data-cashorder="${j.order}">#${order(j.order)?.no||''}</button>`:''}</td><td class="num">${esc(j.ip)}</td></tr>`).join('')
    ||'<tr><td colspan="5"><div class="empty"><h3>Действий не найдено</h3></div></td></tr>';
  const pager=totalPages>1?`<nav class="pagination" aria-label="Страницы журнала">
    <button type="button" data-journal-page="${page-1}" ${page===1?'disabled':''}>Назад</button>
    <span>Страница ${page} из ${totalPages}</span>
    <button type="button" data-journal-page="${page+1}" ${page===totalPages?'disabled':''}>Далее</button>
  </nav>`:'';
  return head('Журнал действий','История сотрудников, операций и изменений',`<button class="btn" data-action="transferLog">${ico('swap')} Перемещения</button>${isadmin()?'<button class="btn danger" data-action="clearJournal">Очистить журнал</button>':''}`)
    +`<div class="toolbar"><div class="search">${ico('search')}<input id="journalSearch" value="${esc(ui.journalQuery||'')}" placeholder="Сотрудник, действие или IP"></div></div>
    <div class="tablebox table-scroll"><table><thead><tr><th>Время</th><th>Сотрудник</th><th>Действие</th><th>Заказ</th><th>IP входа</th></tr></thead><tbody>${body}</tbody></table>
    <div class="tablefoot journal-pagination"><span>Показано ${rows.length?start+1:0}–${start+visible.length} из ${rows.length} операций</span>${pager}</div></div>`;
}
function bindPage(){$$('[data-cash-card-action]').forEach(b=>b.onclick=()=>{const action=b.dataset.cashCardAction,method=b.dataset.cashCardMethod,account=b.dataset.cashCardAccount||'';if(action==='out'||action==='in'){ui.cashOperationPreset={method,account};return cashOperation(action==='in'?1:-1)}if(action==='transfer'){ui.cashTransferPreset={method,account};return transferModal()}});$$('[data-edit-tx-payments]').forEach(b=>b.onclick=()=>editTxPayments(b.dataset.editTxPayments));if($('#cashBankAccount'))$('#cashBankAccount').onchange=e=>{ui.cashBankAccounts[ui.branch]=e.target.value;ui.cashPageNum=1;render()};$$('[data-cash-quick]').forEach(b=>b.onclick=()=>{ui.cashQuickFilter=b.dataset.cashQuick||'all';ui.cashPageNum=1;render()});$$('[data-cash-account]').forEach(b=>b.onclick=()=>{ui.cashBankAccounts[ui.branch]=b.dataset.cashAccount||'';ui.cashPageNum=1;render()}); $$('[data-analytics-page]').forEach(b=>b.onclick=()=>{ui.analyticsPageNum=+b.dataset.analyticsPage;render()});$$('[data-cash-page]').forEach(b=>b.onclick=()=>{ui.cashPageNum=+b.dataset.cashPage;render()});$$('[data-cashorder]').forEach(b=>b.onclick=()=>b.dataset.cashorder&&openOrder(b.dataset.cashorder));$$('[data-delete-tx]').forEach(b=>b.onclick=()=>deleteTx(b.dataset.deleteTx));$$('[name^=cf_]').forEach(i=>i.onchange=()=>{ui.cashFilterDraft[i.name.slice(3)]=i.value});['reportFrom','reportTo','reportBranch','reportEmployee'].forEach(k=>{let e=$('[name='+k+']');if(e)e.onchange=()=>{ui[k==='reportFrom'?'periodFrom':k==='reportTo'?'periodTo':k]=e.value;render()}});$$('[data-period]').forEach(b=>b.onclick=()=>{let end=new Date(today+'T12:00'),start=new Date(end);start.setDate(start.getDate()-+b.dataset.period+1);ui.periodTo=today;ui.periodFrom=start.toISOString().slice(0,10);render()});$$('[data-journal-page]').forEach(b=>b.onclick=()=>{ui.journalPageNum=Number(b.dataset.journalPage);render()});if($('#journalSearch'))$('#journalSearch').oninput=e=>{ui.journalQuery=e.target.value;ui.journalPageNum=1;let pos=e.target.selectionStart;render();$('#journalSearch').focus();$('#journalSearch').setSelectionRange(pos,pos)};bindSettings();bindTemplates()}
// Minimal standards-compliant XLSX, stored ZIP with XML sheets. No external runtime dependencies.
function zipFiles(files){const enc=new TextEncoder(),chunks=[],central=[];let offset=0;function crc(data){let c=0xffffffff;for(let b of data){c^=b;for(let k=0;k<8;k++)c=c>>>1^(c&1?0xedb88320:0)}return (c^0xffffffff)>>>0}function hdr(size,fn){let a=new Uint8Array(size),d=new DataView(a.buffer);fn(d);return a}for(let [name,content]of Object.entries(files)){let n=enc.encode(name),b=enc.encode(content),c=crc(b),h=hdr(30,d=>{d.setUint32(0,0x04034b50,true);d.setUint16(4,20,true);d.setUint32(14,c,true);d.setUint32(18,b.length,true);d.setUint32(22,b.length,true);d.setUint16(26,n.length,true)});chunks.push(h,n,b);let ch=hdr(46,d=>{d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint32(16,c,true);d.setUint32(20,b.length,true);d.setUint32(24,b.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true)});central.push(ch,n);offset+=h.length+n.length+b.length}let size=central.reduce((s,a)=>s+a.length,0),end=hdr(22,d=>{d.setUint32(0,0x06054b50,true);d.setUint16(8,Object.keys(files).length,true);d.setUint16(10,Object.keys(files).length,true);d.setUint32(12,size,true);d.setUint32(16,offset,true)});return new Blob([...chunks,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function exportReport(){try{let ts=rangeTx(),os=ui.page==='analytics'?analyticsOrdersForPeriod():dataOrders();let summary=[['Отчёт CRM','Скупка'],['Период',!ui.periodFrom&&!ui.periodTo?'Все даты':(ui.periodFrom||'Без ограничения')+' - '+(ui.periodTo||'Без ограничения')],['Филиал',ui.reportBranch==='all'?'Все филиалы':branch(ui.reportBranch||ui.branch).name],['Заказов',os.length],['Приход',sum(ts.filter(t=>t.amount>0).map(t=>t.amount))],['Расход',-sum(ts.filter(t=>t.amount<0).map(t=>t.amount))],['Результат',sum(ts.map(t=>t.profit||0))]];let rows=[['Дата','Операция','Заказ','Сотрудник','Сумма','Методы','Результат'],...ts.map(t=>[dt(t.date),t.label,t.order?order(t.order)?.no:'',t.actor,t.amount,t.parts.map(p=>paymentMethodName(p)+': '+p.amount).join('; '),t.profit||0])];let orders=[['Номер','Клиент','Тип','Товары','Сумма','Состояние'],...os.map(o=>[o.no,client(o.client).name,types[o.type],o.items.map(i=>i.name).join('; '),amount(o),o.status])];function sheet(data){return '<?xml version="1.0" encoding="UTF-8"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="8" width="26" customWidth="1"/></cols><sheetData>'+data.map((r,i)=>'<row r="'+(i+1)+'">'+r.map((v,j)=>typeof v==='number'?'<c r="'+String.fromCharCode(65+j)+(i+1)+'"><v>'+v+'</v></c>':'<c r="'+String.fromCharCode(65+j)+(i+1)+'" t="inlineStr"><is><t>'+esc(v)+'</t></is></c>').join('')+'</row>').join('')+'</sheetData></worksheet>'}let f={'[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+[1,2,3].map(n=>'<Override PartName="/xl/worksheets/sheet'+n+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('')+'</Types>','_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>','xl/workbook.xml':'<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+['Итоги','Операции','Заказы'].map((n,i)=>'<sheet name="'+n+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>').join('')+'</sheets></workbook>','xl/_rels/workbook.xml.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+[1,2,3].map(n=>'<Relationship Id="rId'+n+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+n+'.xml"/>').join('')+'</Relationships>','xl/worksheets/sheet1.xml':sheet(summary),'xl/worksheets/sheet2.xml':sheet(rows),'xl/worksheets/sheet3.xml':sheet(orders)};downloadBlob(zipFiles(f),'CRM-report.xlsx');log('Экспорт отчёта Excel');toast('Excel сформирован: итоги, операции и заказы')}catch(e){console.error(e);toast('Ошибка экспорта: '+(e?.message||'неизвестная ошибка'))}}
function downloadBlob(blob,name){
  if(window.navigator?.msSaveOrOpenBlob)return window.navigator.msSaveOrOpenBlob(blob,name);
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=name;a.setAttribute('download',name);a.rel='noopener';
  a.style.position='fixed';a.style.left='-9999px';
  document.body.appendChild(a);
  try{a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}))}catch{a.click()}
  a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
}
const settingNames={branches:'Филиалы',employees:'Сотрудники и права',tags:'Пометки и цвета',categories:'Категории товаров',tariffs:'Тарифы комиссии',storage:'Места хранения',accounts:'Расчётные счета',schedule:'График сотрудников',salary:'Расчёт зарплаты',aiModels:'ИИ-помощник',rules:'Инструкции'};
function settingMeta(key,v){
  if(key==='employees')return esc(v.login)+' · '+esc(v.role);
  if(key==='branches')return esc(v.address||'');
  if(key==='fields')return esc(({client:'Клиент',order:'Заказ',...types})[v.scope]||'')+' · '+(v.required?'Обязательное':'Необязательное')+(v.type==='section'?' · Раздел':'');
  if(key==='tariffs')return 'На весь заказ, за сутки';
  if(key==='storage'||key==='accounts')return esc(branch(v.branch).name||'');
  return '';
}
function employeeStats(employeeId){
  const orders=S.orders.filter(o=>o.employee===employeeId&&o.branch===ui.branch&&!o.deletedAt),sales=S.tx.filter(t=>t.branch===ui.branch&&!t.cancelled&&t.kind==='sell'&&t.amount>0&&t.order&&order(t.order)?.employee===employeeId),saleOrders=[...new Map(sales.map(t=>[t.order,order(t.order)])).values()].filter(Boolean);
  return {orders:orders.length,sales:saleOrders.length,salesAmount:sumMoney(sales.map(t=>t.saleTotal||t.amount)),profit:sumMoney(saleOrders.map(o=>orderNetIncome(o))),operations:S.tx.filter(t=>t.employee===employeeId&&t.branch===ui.branch&&!t.cancelled).length,overdue:orders.filter(o=>orderState(o)==='overdue').length};
}
function openEmployeeOrders(employeeId){ui.page='orders';ui.type='';ui.filter={employee:employeeId};ui.filterDraft={...ui.filter};ui.filterName='';ui.activeFilterId='';ui.query='';ui.filters=false;ui.pageNum=1;render()}
function employeesPage(){
  const employees=S.employees.filter(e=>!e.archived),active=employees.length,working=employees.filter(e=>employeeWorkingNow(e.id)).length,overdue=employees.reduce((total,e)=>total+employeeStats(e.id).overdue,0),accrued=S.salaryRuns.reduce((total,r)=>total+Math.max(0,numericValue(r.total)-numericValue(r.paid)),0);
  return `<div class="employee-summary-grid"><article class="card employee-summary-card"><small>Активные сотрудники</small><strong>${active}</strong><span>В доступных филиалах</span></article><article class="card employee-summary-card"><small>В смене сейчас</small><strong>${working}</strong><span>По текущему филиалу</span></article><article class="card employee-summary-card"><small>Просроченные действия</small><strong>${overdue}</strong><span>Требуют внимания</span></article><article class="card employee-summary-card"><small>К выплате зарплаты</small><strong class="num">${money(accrued)}</strong><span>По утверждённым листам</span></article></div><div class="card employee-directory-card"><div class="settings-toolbar"><div><h2>Сотрудники</h2><small>Права, график, показатели и быстрые переходы</small></div><div class="flex gap6 wrap"><span class="tag blue">${active} сотрудников</span><button class="btn primary" data-action="newSetting">${ico('plus')} Добавить</button></div></div><div class="employee-directory-list">${employees.map((e,i)=>{const stats=employeeStats(e.id),schedule=scheduleFor(e.id),scale=normalizeProgressiveScale(e),branches=(e.branches||[]).map(id=>branch(id).name).filter(Boolean).join(', '),days=normalizeWeekSchedule(schedule).filter(day=>day.enabled).length;return `<article class="employee-directory-row"><span class="avatar blue employee-directory-avatar">${esc((e.name||'').split(/\s+/).map(n=>n[0]).slice(0,2).join(''))}</span><div class="employee-directory-main"><div class="employee-directory-title"><h3>${esc(e.name)}</h3><span class="tag ${e.role==='Администратор'?'blue':'gray'}">${esc(e.role)}</span></div><small>${esc(branches||'Филиал не назначен')} · график ${days} дн. · ${scale.enabled?'прогрессивная шкала включена':'шкала выключена'}</small><div class="employee-directory-metrics"><span><strong>${stats.orders}</strong> заказов</span><span><strong>${stats.sales}</strong> продаж</span><span><strong>${money(stats.profit)}</strong> чистая прибыль</span><span><strong>${stats.operations}</strong> операций</span></div></div><div class="employee-directory-actions"><button class="btn small" data-employee-orders="${e.id}">Заказы</button><button class="btn small" data-salary-edit="${e.id}">Зарплата</button><button class="iconbtn" data-edit-setting="${S.employees.indexOf(e)}" title="Редактировать сотрудника" aria-label="Редактировать сотрудника">${ico('edit')}</button><button class="iconbtn" data-archive-setting="${S.employees.indexOf(e)}" title="Архивировать сотрудника" aria-label="Архивировать сотрудника">${ico('box')}</button><button class="iconbtn danger" data-delete-setting="${S.employees.indexOf(e)}" title="Удалить сотрудника" aria-label="Удалить сотрудника">${ico('trash')}</button></div></article>`}).join('')||'<div class="empty">Нет активных сотрудников.</div>'}</div></div>`;
}
const rulesCatalog=[
  {id:'commission',title:'Комиссия',summary:'Тарифы, начисления, сроки и продление',icon:'clock',keywords:'комиссия тариф начисления срок продление',details:'<h3>Как рассчитывается комиссия</h3><p>Тариф считается за каждые начатые 24 часа. Начисление продолжается до выдачи клиенту, продажи или другого завершающего действия.</p><ul><li>Изменение тарифа действует со следующих начатых суток.</li><li>Прошлые начисления сохраняются.</li><li>Просроченная комиссия появляется в заказах и аналитике.</li></ul>'},
  {id:'salary',title:'Зарплата',summary:'Оклад, смены, операции и прогрессивная шкала',icon:'user',keywords:'зарплата оклад смена процент прибыль шкала',details:'<h3>Как рассчитывается зарплата</h3><p>Схема сотрудника может включать оклад, оплату за смену, почасовую оплату, оплату за операцию и проценты.</p><ul><li>Прогрессивный процент считается от чистой прибыли по ответственным проданным заказам.</li><li>Уровень ставки выбирается по заданным порогам.</li><li>Утверждённый расчётный лист сохраняется как снимок периода.</li></ul>'},
  {id:'sales',title:'Продажи',summary:'Фактическая выручка, клиентская доля и результат',icon:'chart',keywords:'продажа выручка прибыль клиент доля реализация',details:'<h3>Как считается результат продажи</h3><p>Фактическая сумма продажи фиксируется отдельной операцией. Чистый доход заказа учитывает все поступления, расходы, возвраты и невыплаченную долю клиента.</p><p>Для реализации процент клиента и процент сотрудника хранятся отдельно.</p>'},
  {id:'cash',title:'Касса',summary:'Баланс, способы оплаты, счета и операции',icon:'wallet',keywords:'касса баланс наличные карта банк счёт операция',details:'<h3>Как работает касса</h3><p>Касса хранит каждое движение денег с датой, сотрудником, заказом, способом оплаты и расчётным счётом.</p><ul><li>Поступления увеличивают баланс.</li><li>Расходы и выплаты уменьшают баланс.</li><li>Отменённые операции не входят в итоговые суммы.</li></ul>'},
  {id:'orders',title:'Заказы',summary:'Статусы, ответственный сотрудник и товары',icon:'orders',keywords:'заказ статус сотрудник товар карточка',details:'<h3>Как работает заказ</h3><p>Заказ объединяет клиента, товары, операции, документы и историю действий.</p><ul><li>Ответственный сотрудник привязывается к заказу.</li><li>Номер заказа сохраняется за карточкой.</li><li>При переносе в другой филиал создаётся новый заказ с новым номером.</li></ul>'},
  {id:'returns',title:'Возвраты и списания',summary:'Корректировка товара и финансового результата',icon:'refresh',keywords:'возврат списание отмена перерасчёт',details:'<h3>Как работают возвраты</h3><p>Возврат создаёт отдельную операцию и пересчитывает состояние товара и чистый результат заказа.</p><p>Утверждённые зарплатные листы не меняются автоматически. Корректировку можно провести отдельным расчётом.</p>'},
  {id:'employees',title:'Сотрудники и график',summary:'Права, филиалы, смены и рабочие дни',icon:'user',keywords:'сотрудник график права филиал смена',details:'<h3>Как настроить сотрудника</h3><p>В карточке сотрудника задаются роль, филиалы, права доступа, график и зарплатная схема.</p><p>Текущий статус работы рассчитывается по расписанию и фактическому дню недели.</p>'},
  {id:'documents',title:'Документы',summary:'Шаблоны, переменные, печать и PDF',icon:'doc',keywords:'документ шаблон печать word pdf переменная',details:'<h3>Как формируются документы</h3><p>Шаблон хранит оформление и переменные. При формировании документа переменные заменяются данными заказа, клиента, товара и филиала.</p><p>На печать выводится только готовый документ без элементов интерфейса CRM.</p>'},
  {id:'analytics',title:'Аналитика',summary:'Периоды, показатели, графики и сотрудники',icon:'chart',keywords:'аналитика отчёт график продажи прибыль сотрудник',details:'<h3>Как читать аналитику</h3><p>Фильтры периода, филиала и сотрудника обновляют KPI, графики, воронку и детализацию.</p><p>Денежные показатели строятся по операциям, а показатели заказов — по заказам выбранного периода.</p>'}
];
function ruleInstructionModal(id){const card=rulesCatalog.find(item=>item.id===id);if(!card)return;modal(card.title,`<div class="rule-modal-content">${card.details}</div>`,`<button class="btn" id="closeRuleInstruction">Закрыть</button>`,()=>{$('#closeRuleInstruction').onclick=closeModal})}
function rulesPage(){
  const query=String(ui.rulesQuery||'').trim().toLocaleLowerCase('ru-RU'),visible=rulesCatalog.filter(card=>!query||(card.title+' '+card.summary+' '+card.keywords+' '+card.details.replace(/<[^>]+>/g,' ')).toLocaleLowerCase('ru-RU').includes(query));
  return `<section class="card"><div class="rules-toolbar"><div><h2>Инструкции по работе с кабинетом</h2><small class="muted">Краткие правила расчётов и основных разделов CRM</small></div><label class="rules-search"><span class="field-label">Поиск по инструкциям</span><input id="rulesSearch" value="${esc(ui.rulesQuery||'')}" placeholder="Например: комиссия" aria-label="Поиск по инструкциям"></label></div><div class="rules-grid">${visible.map(card=>`<article class="rule-card"><div class="rule-card-head"><span class="rule-card-icon">${ico(card.icon)}</span><div><h3>${esc(card.title)}</h3><small>${esc(card.summary)}</small></div></div><p>${esc(card.details.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim().slice(0,140))}…</p><button type="button" class="btn small" data-rule-card="${card.id}">Открыть инструкцию</button></article>`).join('')||'<div class="empty rules-empty">По вашему запросу инструкции не найдены.</div>'}</div></section>`;
}
function settingsPage(){
  let key=settingNames[ui.setting]?ui.setting:'branches',sortable=['tags','categories','tariffs','branches','storage','accounts'].includes(key);
  return head('Настройки','Управление филиалами, сотрудниками и рабочими процессами')+`<div class="settings-layout"><nav class="settings-nav">${Object.entries(settingNames).map(([k,t])=>`<button data-setting="${k}" class="${key===k?'active':''}">${t}</button>`).join('')}</nav><section class="settings-content">${key==='employees'?employeesPage():key==='schedule'?schedulePage():key==='salary'?salaryPage():key==='aiModels'?aiModelPage():key==='rules'?rulesPage():`<div class="card"><div class="settings-toolbar"><h2>${settingNames[key]}</h2><button class="btn primary" data-action="newSetting">${ico('plus')} Добавить</button></div>${key==='fields'?'<div class="notice">Добавленные поля появятся в выбранной форме и станут переменными документов. Используемые поля можно архивировать без потери старых значений.</div>':''}${sortable?'<div class="notice sort-hint">Перетаскивайте строки мышью или пальцем, чтобы изменить порядок.</div>':''}${(S[key]||[]).map((v,i)=>`<div class="setting-row ${sortable?'sortable-setting-row':''}" ${sortable?`draggable="true" data-sort-key="${key}" data-sort-index="${i}"`:''} style="${v.archived?'opacity:.5':''}">${key==='employees'?`<span class="avatar blue">${esc(v.name[0])}</span>`:key==='tags'?`<span class="dot" style="color:${esc(v.color)}"></span>`:ico(key==='branches'?'branch':key==='fields'?'doc':'box')}<div class="grow"><h3>${esc(v.name)}</h3><small>${v.archived?'Архив · ':''}${settingMeta(key,v)}</small></div><div class="actions"><button class="iconbtn" data-edit-setting="${i}" title="Редактировать">${ico('edit')}</button><button class="iconbtn" data-archive-setting="${i}" title="${v.archived?'Восстановить':'Архивировать'}">${ico(v.archived?'refresh':'box')}</button><button class="iconbtn danger" data-delete-setting="${i}" title="Удалить" aria-label="Удалить">${ico('trash')}</button></div></div>`).join('')||'<div class="empty">Пока нет записей. Добавьте первую.</div>'}</div>`}</section></div>`;
}
function settingIsUsed(k,x){
  if(k==='branches')return S.orders.some(o=>o.branch===x.id)||S.tx.some(t=>t.branch===x.id)||S.employees.some(e=>e.branches?.includes(x.id))||S.storage.some(v=>v.branch===x.id)||S.accounts.some(v=>v.branch===x.id);
  if(k==='employees')return x.id==='admin'||S.orders.some(o=>o.employee===x.id)||S.tx.some(t=>t.employee===x.id)||S.journal.some(j=>j.login===x.login)||S.shifts.some(v=>v.employee===x.id)||S.salaryRuns.some(v=>v.employee===x.id);
  if(k==='categories')return S.orders.some(o=>o.items.some(i=>i.category===x.name));
  if(k==='tariffs')return S.orders.some(o=>o.tariff===x.value);
  if(k==='storage')return S.orders.some(o=>o.items.some(i=>i.storage===x.name&&i.branch===x.branch));
  if(k==='accounts')return S.tx.some(t=>t.parts?.some(p=>p.account===x.id));
  if(k==='tags')return S.orders.some(o=>o.tags?.includes(x.name))||S.clients.some(c=>c.tags?.includes(x.name));
  if(k==='fields')return S.orders.some(o=>o.custom?.[x.id]!==undefined)||S.clients.some(c=>c.custom?.[x.id]!==undefined)||S.templates.some(t=>t.text?.includes(x.name));
  return false;
}
function deleteSetting(index){
  if(!isadmin())return toast('Настройки изменяет администратор');
  const k=ui.setting,x=S[k]?.[index];
  if(!x)return;
  if(k==='branches'&&S.branches.length<=1)return toast('Нельзя удалить последний филиал');
  if(k==='employees'&&x.id==='admin')return toast('Нельзя удалить администратора');
  confirmAction('Удалить запись','Запись будет удалена из настроек. Это действие нельзя отменить.','Удалить',()=>{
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
    row.addEventListener('drop',e=>{e.preventDefault();row.classList.remove('is-drag-over');if(!dragged||dragged.key!==row.dataset.sortKey)return;const target=Number(row.dataset.sortIndex);if(target===dragged.index)return;const list=S[dragged.key]||[],[moved]=list.splice(dragged.index,1);list.splice(target,0,moved);log('Изменён порядок '+({tags:'меток',categories:'категорий',tariffs:'тарифов',branches:'филиалов',storage:'мест хранения',accounts:'расчётных счетов'}[dragged.key]||dragged.key));persist();render();toast('Порядок сохранён');dragged=null});
  });
}
function bindSettings(){bindSortableSettings(); if($('#aiExternalLinksForm'))$('#aiExternalLinksForm').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData($('#aiExternalLinksForm'))),links={max:String(data.externalMax||'').trim(),avito:String(data.externalAvito||'').trim(),telegram:String(data.externalTelegram||'').trim()};if(Object.values(links).some(url=>!/^https?:\/\//i.test(url)))return toast('Ссылки должны начинаться с http:// или https://');S.aiSettings.externalLinks=links;persist();render();toast('Ссылки внешних сервисов сохранены')}; $$('[data-ai-add-model]').forEach(b=>b.onclick=()=>aiModelModal());$$('[data-ai-edit]').forEach(b=>b.onclick=()=>aiModelModal(b.dataset.aiEdit));$$('[data-ai-toggle]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiToggle);if(!m)return;m.enabled=!m.enabled;if(!m.enabled&&m.isDefault){m.isDefault=false;const next=S.aiModels.find(x=>x.enabled);if(next)next.isDefault=true}persist();render()});$$('[data-ai-default]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiDefault);if(!m)return;S.aiModels.forEach(x=>x.isDefault=x.id===m.id);m.enabled=true;persist();render();toast('Модель по умолчанию: '+m.displayName)});$$('[data-ai-delete]').forEach(b=>b.onclick=()=>{const m=aiModel(b.dataset.aiDelete);if(!m)return;confirmAction('Удалить модель','Модель исчезнет из списка выбора. История сообщений останется.','Удалить',()=>{S.aiModels=S.aiModels.filter(x=>x.id!==m.id);if(!S.aiModels.some(x=>x.isDefault&&x.enabled)){const next=S.aiModels.find(x=>x.enabled);if(next)next.isDefault=true}persist();render();toast('Модель удалена')})});$$('[data-ai-emotion]').forEach(b=>b.onclick=()=>{const k=b.dataset.aiEmotion;globalThis.window.__skupkaAiRuntime.chatOpen?aiCloseChat():null;aiSetMood(k,false);aiSay(AI_EMOTIONS[k].line,3600)});$$('[data-ai-event]').forEach(b=>b.onclick=()=>{const e=aiEvent(b.dataset.aiEvent);if(e?.manual!==false)aiNotify(b.dataset.aiEvent)});$$('[data-ai-edit-event]').forEach(b=>b.onclick=()=>aiEventModal(b.dataset.aiEditEvent));$$('[data-setting]').forEach(b=>b.onclick=()=>{ui.setting=b.dataset.setting;render()});$$('[data-employee-orders]').forEach(b=>b.onclick=()=>openEmployeeOrders(b.dataset.employeeOrders));$$('[data-rule-card]').forEach(b=>b.onclick=()=>ruleInstructionModal(b.dataset.ruleCard));if($('#rulesSearch'))$('#rulesSearch').oninput=e=>{ui.rulesQuery=e.target.value;const position=e.target.selectionStart;render();$('#rulesSearch')?.focus();$('#rulesSearch')?.setSelectionRange(position,position)};$$('[data-edit-setting]').forEach(b=>b.onclick=()=>settingEditor(+b.dataset.editSetting));$$('[data-archive-setting]').forEach(b=>b.onclick=()=>{let x=S[ui.setting][+b.dataset.archiveSetting];x.archived=!x.archived;log((x.archived?'Архивировано: ':'Восстановлено: ')+x.name);persist();render()});$$('[data-delete-setting]').forEach(b=>b.onclick=()=>deleteSetting(+b.dataset.deleteSetting));$$('[data-schedule-edit]').forEach(b=>b.onclick=()=>scheduleModal(b.dataset.scheduleEdit));$$('[data-salary-edit]').forEach(b=>b.onclick=()=>salaryScheme(b.dataset.salaryEdit));$$('[data-pay-salary]').forEach(b=>b.onclick=()=>paySalary(b.dataset.paySalary));if($('#backup'))$('#backup').onclick=()=>downloadBlob(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),'crm-demo-backup.json');if($('#resetDemo'))$('#resetDemo').onclick=()=>{if(confirm('Сбросить все изменения макета и вернуть исходные примеры?')){S=seed();persist();ui.branch='b0';ui.employee='admin';render();toast('Демонстрационные данные восстановлены')}}}
function settingEditor(index){if(!isadmin())return toast('Настройки изменяет администратор');let k=ui.setting,v=index===undefined?{}:S[k][index],body=field('Название','name',v.name,'text',true);if(k==='branches')body+=field('Адрес филиала','address',v.address)+field('Организация','org',v.org)+field('Директор','director',v.director)+field('Телефон','phone',v.phone)+field('ИНН','inn',v.inn)+field('КПП','kpp',v.kpp)+field('ОГРН','ogrn',v.ogrn);if(k==='employees')body+=field('Логин демоаккаунта','login',v.login,'text',true)+field('Пароль','password',v.password||'','password',index===undefined,'autocomplete="new-password"')+selectField('Роль','role',['Сотрудник','Администратор'],v.role||'Сотрудник')+`<label>Доступные филиалы<select id="employeeBranches" multiple size="3">${opt(S.branches.map(b=>[b.id,b.name]),'')}</select></label><h3 style="margin:15px 0 8px">Права</h3><div class="inline-checks">${[['orders','Заказы'],['cash','Касса'],['analytics','Аналитика'],['journal','Журнал'],['templates','Документы'],['reopen','Повторное открытие'],['return','Возвраты'],['transfer','Перемещения']].map(([p,t])=>`<label class="checkbox"><input type="checkbox" name="perm" value="${p}" ${v.permissions?.includes(p)?'checked':''}>${t}</label>`).join('')}</div><small>Пароль используется для входа в макет. В серверной версии храните только хэш пароля.</small>`;if(k==='tags')body+=field('Цвет значка','color',v.color||'#3168ed','color');if(k==='fields')body+=selectField('Форма','scope',[['client','Клиент'],['order','Заказ'],...Object.entries(types)],v.scope||'order')+selectField('Тип поля','type',[['text','Текст'],['number','Число'],['date','Дата'],['time','Время'],['select','Список'],['section','Раздел формы']],v.type||'text')+field('Варианты списка через запятую','options',v.options)+`<label class="checkbox"><input type="checkbox" name="required" ${v.required?'checked':''}>Обязательное заполнение</label>`;if(k==='tariffs')body+=field('Ставка, ₽ / сутки','value',v.value||150,'number',true,'min="0"');if(['storage','accounts'].includes(k))body+=selectField('Филиал','branch',S.branches.map(b=>[b.id,b.name]),v.branch||ui.branch);modal(index===undefined?'Добавить запись':'Редактировать запись',`<form id="settingForm" class="stack">${body}</form>`,`<button class="btn primary" id="saveSetting">Сохранить</button>`,()=>{if(k==='employees')$$('#employeeBranches option').forEach(o=>o.selected=(v.branches||[ui.branch]).includes(o.value));$('#saveSetting').onclick=()=>{if(!$('#settingForm').reportValidity())return;let d=Object.fromEntries(new FormData($('#settingForm')));d.id=v.id||uid();if(k==='fields')d.required=!!$('[name=required]').checked;if(k==='tariffs'){d.value=numericValue(d.value);if(!Number.isFinite(d.value)||d.value<0)return toast('Введите корректную ставку');}if(k==='employees'){d.permissions=d.role==='Администратор'?['all']:$$('[name=perm]:checked').map(e=>e.value);d.branches=[...$('#employeeBranches').selectedOptions].map(o=>o.value);if(!d.branches.length)return toast('Выберите хотя бы один филиал');if(S.employees.some(e=>e.login===d.login&&e.id!==d.id))return toast('Логин уже используется');d.password=String(d.password||v.password||'').trim();if(!d.password)return toast('Укажите пароль сотрудника');d.salary=v.salary||[];}if(index!==undefined){if(k==='tags'&&v.name!==d.name){S.orders.forEach(o=>o.tags=o.tags.map(t=>t===v.name?d.name:t));S.clients.forEach(c=>c.tags=c.tags?.map(t=>t===v.name?d.name:t))}S[k][index]={...v,...d}}else S[k].push(d);log('Сохранена настройка «'+d.name+'»');closeModal();render();toast('Настройка сохранена')}})}
function schedulePage(){
  const employees=S.employees.filter(e=>!e.archived);
  return head('График сотрудников','Недельный календарь, рабочие часы и текущий статус сотрудника',`<button class="btn primary" data-action="schedule">${ico('plus')} Настроить график</button>`)+`<div class="notice">Для каждого сотрудника задайте рабочие дни с понедельника по воскресенье и время смены.</div><div class="schedule-grid">${employees.map(e=>{const g=scheduleFor(e.id),working=employeeWorkingNow(e.id),branches=(e.branches||[]).map(id=>branch(id).name).filter(Boolean).join(', ');return `<article class="card schedule-card"><div class="schedule-card-head"><span class="avatar blue">${esc((e.name||'').slice(0,1))}</span><div class="grow"><h3>${esc(e.name)}</h3><small>${esc(e.role)}${branches?' · '+esc(branches):''}</small></div><span class="tag ${working?'green':'red'}"><span class="employee-status-dot ${working?'is-working':'is-off'}"></span>${working?'Работает сейчас':'Не работает сейчас'}</span></div>${schedulePreviewMarkup(g)}<small class="schedule-updated">Изменён ${dt(g.updatedAt||now())}</small><div class="schedule-card-actions"><button class="btn small" data-schedule-edit="${e.id}">${ico('edit')} Редактировать</button></div></article>`}).join('')||'<div class="empty">Нет активных сотрудников.</div>'}</div>`;
}
function scheduleDaysMarkup(schedule){
  const days=normalizeWeekSchedule(schedule);
  return days.map(day=>`<div class="schedule-editor-row"><label class="checkbox schedule-day-toggle"><input type="checkbox" name="day${day.day}_enabled" ${day.enabled?'checked':''}> <span>${day.name}</span></label><input type="time" name="day${day.day}_start" value="${esc(day.start)}" aria-label="${day.name}: начало"><span class="schedule-time-separator">до</span><input type="time" name="day${day.day}_end" value="${esc(day.end)}" aria-label="${day.name}: окончание"></div>`).join('');
}
function scheduleModal(employeeId=''){
  const employees=S.employees.filter(e=>!e.archived),chosen=employeeId||employees[0]?.id;
  modal('График сотрудника',`<form id="scheduleForm" class="stack">${selectField('Сотрудник','employee',employees.map(e=>[e.id,e.name]),chosen,true)}<div class="schedule-editor" id="weeklyScheduleFields">${scheduleDaysMarkup(scheduleFor(chosen))}</div><small class="muted">Снимите галочку с выходных дней. Время учитывается по часам и минутам на устройстве пользователя.</small></form>`,`<button class="btn primary" id="saveSchedule">Сохранить график</button>`,()=>{
    $('[name=employee]').onchange=e=>{$('#weeklyScheduleFields').innerHTML=scheduleDaysMarkup(scheduleFor(e.target.value))};
    $('#saveSchedule').onclick=()=>{const id=$('[name=employee]').value,days=Array.from({length:7},(_,i)=>({day:i+1,name:WEEK_DAYS[i],enabled:$('[name=day'+(i+1)+'_enabled]').checked,start:$('[name=day'+(i+1)+'_start]').value||'10:00',end:$('[name=day'+(i+1)+'_end]').value||'18:00'}));if(days.some(d=>d.enabled&&d.end<=d.start))return toast('Время окончания должно быть позже начала');let g=S.schedules.find(item=>item.employee===id);if(g)Object.assign(g,{days,updatedAt:now()});else S.schedules.push({id:uid(),employee:id,branch:(emp(id).branches||[])[0]||ui.branch,days,updatedAt:now()});log('Сохранён недельный график '+emp(id).name);persist();closeModal();render();toast('График сохранён')};
  });
}
function salaryScaleSummary(employee){
  const scale=normalizeProgressiveScale(employee);if(!scale.enabled)return 'Прогрессивная шкала выключена';
  return `Шкала: ${scale.tiers.map(t=>`${t.threshold}+ · ${t.rate}%`).join(' · ')} · база: ${progressiveBasisLabel(scale.basis).toLowerCase()}`;
}
function salaryPage(){
  const employees=S.employees.filter(e=>!e.archived),outstanding=S.salaryRuns.reduce((total,r)=>total+Math.max(0,numericValue(r.total)-numericValue(r.paid)),0),paid=S.salaryRuns.reduce((total,r)=>total+numericValue(r.paid),0),enabled=employees.filter(e=>normalizeProgressiveScale(e).enabled).length;
  return `<div class="settings-toolbar"><div><h2>Зарплата сотрудников</h2><small class="muted">Оклад, смены, операции и процент с чистой прибыли</small></div><button class="btn primary" data-action="salary">Рассчитать зарплату</button></div><div class="salary-summary-grid"><article class="card salary-summary-card"><small>Сотрудники</small><strong>${employees.length}</strong><span>В зарплатной схеме</span></article><article class="card salary-summary-card"><small>Прогрессивная шкала</small><strong>${enabled}</strong><span>Сотрудников подключено</span></article><article class="card salary-summary-card"><small>Начислено</small><strong class="num">${money(S.salaryRuns.reduce((total,r)=>total+numericValue(r.total),0))}</strong><span>По утверждённым листам</span></article><article class="card salary-summary-card"><small>К выплате</small><strong class="num">${money(outstanding)}</strong><span>Выплачено ${money(paid)}</span></article></div><section class="card salary-schemes-card"><div class="settings-toolbar"><div><h2>Схемы сотрудников</h2><small>Нажмите «Настроить», чтобы изменить прогрессивные уровни</small></div></div>${employees.map(e=>{const stats=employeeStats(e.id),scale=normalizeProgressiveScale(e),components=(e.salary||[]).map(s=>s.type==='progressive'?'Прогрессивная шкала':salaryTypes[s.type]+': '+s.value+(['sale','profit'].includes(s.type)?'%':' ₽')).join(' + ')||'Базовая схема не назначена';return `<div class="salary-employee-row"><span class="avatar blue">${esc((e.name||'').split(/\s+/).map(n=>n[0]).slice(0,2).join(''))}</span><div class="grow"><h3>${esc(e.name)}</h3><small>${esc(components)}</small><small class="salary-scale-summary">${esc(salaryScaleSummary(e))}</small></div><div class="salary-employee-metrics"><span>${stats.sales} продаж</span><strong>${money(stats.profit)}</strong><small class="salary-employee-metric-label">чистая прибыль</small></div><button class="btn small" data-salary-edit="${e.id}">Настроить</button></div>`}).join('')||'<div class="empty">Нет активных сотрудников.</div>'}</section><section class="card salary-runs-card"><div class="settings-toolbar"><div><h2>Расчётные листы</h2><small>Утверждённые результаты сохраняются как снимок периода</small></div></div>${S.salaryRuns.slice().sort((a,b)=>String(b.to).localeCompare(String(a.to))).map(r=>`<div class="setting-row"><div class="grow"><strong>${esc(emp(r.employee).name)}</strong><small style="display:block">${date(r.from)} – ${date(r.to)} · ${r.status==='paid'?'Выплачено':r.status==='partial'?'Частично выплачено':'Утверждено'}</small></div><strong class="num">${money(r.total-(r.paid||0))}</strong>${r.status!=='paid'?`<button class="btn small" data-pay-salary="${r.id}">Выплатить</button>`:''}</div>`).join('')||'<div class="empty">Пока нет расчётов</div>'}</section>`;
}
function salaryScheme(id){
  const employee=emp(id);let rows=structuredClone(employee.salary||[]),scale=structuredClone(normalizeProgressiveScale(employee));
  const tierRows=()=>scale.tiers.map((tier,i)=>`<div class="progressive-tier-row"><span class="progressive-tier-index">${i+1}</span><label><span class="field-label">От значения</span><input type="number" min="0" step="0.01" data-progressive-threshold="${i}" value="${tier.threshold}"></label><label><span class="field-label">Ставка, %</span><input type="number" min="0" max="100" step="0.1" data-progressive-rate="${i}" value="${tier.rate}"></label>${scale.tiers.length>1?`<button class="iconbtn danger" type="button" data-delete-progressive="${i}" aria-label="Удалить уровень">${ico('trash')}</button>`:''}</div>`).join('');
  const componentRows=()=>rows.map((r,i)=>`<div class="payrow"><select data-salarytype="${i}">${opt(Object.entries(salaryTypes),r.type)}</select><input type="number" data-salaryvalue="${i}" min="0" value="${r.value}"><button class="iconbtn" data-delsalary="${i}" aria-label="Удалить составляющую">${ico('close')}</button></div>`).join('');
  const draw=()=>modal('Схема зарплаты · '+esc(employee.name),`<section class="salary-component-editor"><div class="settings-toolbar"><div><h3>Основные составляющие</h3><small>Оклад, смены и дополнительные выплаты</small></div></div><div id="salaryRows">${componentRows()}</div><button class="link" id="addSalaryComponent">+ Добавить составляющую</button></section><section class="progressive-scale-editor"><div class="settings-toolbar"><div><h3>Прогрессивный процент с прибыли</h3><small>Процент сотрудника считается от чистой прибыли по его проданным заказам</small></div><label class="checkbox"><input type="checkbox" name="progressiveEnabled" ${scale.enabled?'checked':''}> Включить</label></div>${selectField('Критерий повышения','progressiveBasis',Object.entries(progressiveBasisTypes),scale.basis)}<div class="notice">Период расчёта совпадает с выбранным зарплатным периодом. Ставка применяется к общей чистой прибыли этого периода.</div><div id="progressiveTiers" class="progressive-tier-list">${tierRows()}</div><button class="btn small" type="button" id="addProgressiveTier">${ico('plus')} Добавить уровень</button></section><div class="notice">Если включена прогрессивная шкала, составляющая «Процент с прибыли» заменяется прогрессивным расчётом, чтобы не начислять процент дважды. Утверждённые расчётные листы не пересчитываются.</div>`,`<button class="btn primary" id="saveSalaryScheme">Сохранить схему</button>`,()=>{
    const readRows=()=>rows=rows.map((r,i)=>({type:$('[data-salarytype="'+i+'"]').value,value:numericValue($('[data-salaryvalue="'+i+'"]').value)}));
    const readScale=()=>{scale.enabled=$('[name=progressiveEnabled]').checked;scale.basis=$('[name=progressiveBasis]').value;scale.tiers=scale.tiers.map((tier,i)=>({threshold:numericValue($('[data-progressive-threshold="'+i+'"]').value),rate:numericValue($('[data-progressive-rate="'+i+'"]').value)}))};
    $('#addSalaryComponent').onclick=()=>{readRows();rows.push({type:'hour',value:0});draw()};
    $$('[data-delsalary]').forEach(button=>button.onclick=()=>{readRows();rows.splice(Number(button.dataset.delsalary),1);draw()});
    $('#addProgressiveTier').onclick=()=>{readScale();const last=scale.tiers.at(-1)||{threshold:0,rate:5},step=['sales','profit'].includes(scale.basis)?100000:10;scale.tiers.push({threshold:last.threshold+step,rate:last.rate});draw()};
    $$('[data-delete-progressive]').forEach(button=>button.onclick=()=>{readScale();if(scale.tiers.length<=1)return;scale.tiers.splice(Number(button.dataset.deleteProgressive),1);draw()});
    $('#saveSalaryScheme').onclick=()=>{readRows();readScale();if(rows.some(r=>r.value<0)||scale.tiers.some(t=>t.threshold<0||t.rate<0||t.rate>100))return toast('Проверьте значения ставок');scale.tiers.sort((a,b)=>a.threshold-b.threshold);if(scale.tiers.some((tier,i)=>i&&tier.threshold===scale.tiers[i-1].threshold))return toast('Пороговые значения не должны повторяться');if(scale.tiers[0]?.threshold!==0)scale.tiers.unshift({threshold:0,rate:scale.tiers[0]?.rate||5});if(scale.enabled&&!rows.some(r=>r.type==='progressive'))rows.push({type:'progressive',value:0});employee.salary=rows;employee.progressiveScale=scale;employee.salaryUpdated=now();log('Изменена схема зарплаты '+employee.name);persist();closeModal();render();toast('Схема зарплаты сохранена')};
  });
  draw();
}
function calculateSalaryResult(employeeId,from,to,branchId=ui.branch){
  const employee=emp(employeeId),shifts=S.shifts.filter(s=>s.employee===employeeId&&s.date>=from&&s.date<=to&&s.branch===branchId),hours=rows=>sum(rows.map(shift=>(new Date(shift.date+'T'+shift.end)-new Date(shift.date+'T'+shift.start))/3600000)),hoursWorked=hours(shifts.filter(shift=>shift.confirmed)),plannedHours=hours(S.shifts.filter(shift=>shift.employee===employeeId&&shift.date.slice(0,7)===from.slice(0,7)&&shift.branch===branchId)),tx=S.tx.filter(t=>t.employee===employeeId&&t.branch===branchId&&localDateKey(t.date)>=from&&localDateKey(t.date)<=to&&!t.cancelled),salesData=employeeSalesData(employeeId,branchId,from,to),salesAmount=sumMoney(tx.filter(t=>t.kind==='sell').map(t=>t.amount)),profit=sumMoney(tx.map(t=>t.profit||0)),scale=progressiveCommission(employee,salesData),hasProgressive=(employee.salary||[]).some(component=>component.type==='progressive')&&scale.scale.enabled;
  const lines=[];
  for(const component of employee.salary||[]){
    if(component.type==='profit'&&hasProgressive)continue;
    let amount=component.type==='base'?numericValue(component.value)*(plannedHours?hoursWorked/plannedHours:0):component.type==='shift'?numericValue(component.value)*shifts.filter(shift=>shift.confirmed).length:component.type==='hour'?numericValue(component.value)*hoursWorked:component.type==='sale'?numericValue(component.value)*salesAmount/100:component.type==='profit'?numericValue(component.value)*profit/100:component.type==='progressive'?scale.amount:component.type==='operation'?numericValue(component.value)*tx.filter(t=>t.order).length:numericValue(component.value);
    lines.push({name:salaryTypes[component.type],type:component.type,amount:roundMoney(amount)});
  }
  if(scale.scale.enabled&&!lines.some(line=>line.type==='progressive'))lines.push({name:salaryTypes.progressive,type:'progressive',amount:scale.amount});
  return {id:uid(),employee:employeeId,branch:branchId,from,to,total:roundMoney(sumMoney(lines.map(line=>line.amount))),lines,hours:hoursWorked,status:'approved',paid:0,metrics:{sales:salesData.ordersCount,items:salesData.itemsCount,salesAmount:salesData.salesAmount,profit:salesData.profitBase,progressive:scale}};
}
function salaryModal(){
  const firstEmployee=S.employees[0]?.id||'',monthStart=today.slice(0,8)+'01';
  modal('Расчёт зарплаты',`<div class="formgrid">${selectField('Сотрудник','salaryEmployee',S.employees.map(e=>[e.id,e.name]),firstEmployee)}${field('Начало периода','salaryFrom',monthStart,'date')}${field('Конец периода','salaryTo',today,'date')}</div><div id="salaryResult" style="margin-top:20px"></div>`,`<button class="btn" id="calcSalary">Рассчитать</button><button class="btn primary" id="approveSalary" disabled>Утвердить расчёт</button>`,()=>{
    let result;
    $('#calcSalary').onclick=()=>{const id=$('[name=salaryEmployee]').value,from=$('[name=salaryFrom]').value,to=$('[name=salaryTo]').value;if(!id)return toast('Выберите сотрудника');if(!from||!to||from>to)return toast('Проверьте период');if(from.slice(0,7)!==to.slice(0,7))return toast('Для расчёта зарплаты выберите период в пределах одного месяца');result=calculateSalaryResult(id,from,to,ui.branch);const progressive=result.metrics.progressive;$('#salaryResult').innerHTML=`<div class="notice">Подтверждено ${result.hours} ч. · Продажи ${money(result.metrics.salesAmount)} · Товары ${result.metrics.items} · Чистая прибыль ${money(result.metrics.profit)}</div>${progressive.scale.enabled?`<div class="salary-progressive-preview"><strong>Прогрессивная шкала</strong><span>Критерий: ${esc(progressiveBasisLabel(progressive.scale.basis))}</span><span>Показатель: ${progressive.scale.basis==='profit'||progressive.scale.basis==='sales'?money(progressive.metric):progressive.metric}</span><span>Ставка: ${progressive.rate}% · Комиссия: ${money(progressive.amount)}</span></div>`:''}${result.lines.map(line=>`<div class="setting-row"><span class="grow">${esc(line.name)}</span><strong>${money(line.amount)}</strong></div>`).join('')}<div class="money-total"><span>Начислено</span><strong>${money(result.total)}</strong></div>`;$('#approveSalary').disabled=false};
    $('#approveSalary').onclick=()=>{if(!result)return;if(S.salaryRuns.some(run=>run.employee===result.employee&&run.branch===result.branch&&run.from<=result.to&&run.to>=result.from))return toast('Расчёт за этот период уже утверждён');S.salaryRuns.push(result);log('Утверждена зарплата '+emp(result.employee).name+': '+money(result.total));persist();closeModal();render()};
  });
}
function paySalary(id){let r=S.salaryRuns.find(r=>r.id===id),remaining=r.total-r.paid;modal('Выплата зарплаты',`<p>${esc(emp(r.employee).name)}. Остаток: ${money(remaining)}</p>${paymentsHTML(remaining,-1)}<div class="formerror" id="salaryError"></div>`,`<button class="btn primary" id="paySalary">Выплатить</button>`,()=>{bindPayments();$('#paySalary').onclick=()=>{try{let a=paymentTotal();if(a<=0||a>remaining)throw Error('Сумма превышает остаток или не заполнена');let parts=readPayments(a,-1);addTx('Зарплата: '+emp(r.employee).name,'salary',-a,parts,null,{employee:r.employee,salaryRun:r.id});r.paid+=a;r.status=r.paid>=r.total?'paid':'partial';persist();closeModal();render()}catch(e){$('#salaryError').textContent=e.message}}})}
function templateTextToHtml(text){return esc(String(text??'')).replace(/\r\n?/g,'\n').split('\n').map(line=>line||'<br>').join('<br>')}
function templatePlainText(html){const box=document.createElement('div');box.innerHTML=String(html??'');return (box.innerText||box.textContent||'').replace(/\u00a0/g,' ').trim()}
function templateSanitizeHtml(html){let raw=String(html??'');if(typeof DOMParser==='undefined')return raw.replace(/<\/?(?:script|style|iframe|object|embed)[^>]*>/gi,'').replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'');const doc=new DOMParser().parseFromString(`<div>${raw}</div>`,'text/html'),root=doc.body.firstElementChild||doc.body;root.querySelectorAll('script,style,iframe,object,embed,link,meta').forEach(n=>n.remove());root.querySelectorAll('*').forEach(el=>{[...el.attributes].forEach(a=>{if(/^on/i.test(a.name)||a.name==='srcdoc'||(a.name==='href'&&/^javascript:/i.test(a.value))||(a.name==='src'&&/^javascript:/i.test(a.value)))el.removeAttribute(a.name)});if(el.tagName==='A'&&el.getAttribute('target')==='_blank')el.setAttribute('rel','noopener noreferrer')});return root.innerHTML}
function templateCatalog(){const groups=[['Документ',[['номер-заказа','Номер заказа'],['номер-договора-реализации','Номер договора реализации'],['номер-договора-скупки','Номер договора скупки'],['номер-договора','Номер договора'],['номер-документа','Номер документа'],['дата-операции','Дата операции'],['дата-займа','Дата начала'],['дата-возврата-займа','Дата окончания'],['таблица-товаров','Таблица товаров']]],['Компания',[['название-организации','Название организации'],['директор-организации','Директор'],['юридический-адрес','Юридический адрес'],['инн','ИНН'],['кпп','КПП'],['огрн','ОГРН'],['окпо','ОКПО'],['основание-действия','Основание действия']]],['Филиал',[['название-филиала','Название филиала'],['адрес-филиала','Адрес филиала'],['телефон-филиала','Телефон филиала'],['город-филиала','Город филиала'],['регион-филиала','Регион филиала']]],['Клиент',[['клиент-фио','ФИО клиента'],['телефон-клиента','Телефон клиента'],['клиент-дата-рождения','Дата рождения'],['адрес-клиента','Адрес клиента'],['тип-и-номер-личного-документа','Документ клиента'],['документ-клиента','Тип документа'],['номер-личного-документа','Номер документа'],['дата-выдачи-личного-документа','Дата выдачи'],['личный-документ-выдан','Документ выдан']]],['Устройство',[['описание-товара','Описание товара'],['название-товара','Название товара'],['категория-товара','Категория товара'],['серийный-номер','Серийный номер'],['состояние-товара','Состояние товара'],['цена-приёма','Цена приёма'],['цена-на-витрине','Цена на витрине'],['цена-продажи-числом','Цена продажи'],['процент-комиссии','Процент комиссии'],['тип-комиссии','Тип комиссии']]],['Таблицы',[['таблица-товаров','Таблица товаров'],['количество-товаров','Количество товаров'],['список-товаров','Список товаров']]],['Сотрудник',[['сотрудник','Сотрудник'],['сотрудник-фио','ФИО сотрудника'],['сотрудник-коротко','Сотрудник (кратко)']]],['Финансы',[['сумма-операции','Сумма операции'],['сумма-скупки','Сумма скупки'],['сумма-займа','Сумма займа'],['сумма-выкупа','Сумма выкупа'],['сумма-продления','Сумма продления'],['цена-вознаграждения-числом','Вознаграждение'],['цена-продажи-числом','Цена продажи'],['сумма-расхода-числом','Сумма расхода'],['валюта1','Валюта']]],['Разное',[['срок-займа','Срок займа'],['льготный-срок','Льготный срок'],['окончание-льготного-срока','Окончание льготного срока'],['сумма-процентов-в-день-льготный-срок','Проценты в день'],['сумма-расхода-прописью','Сумма прописью']]],['Штрихкод',[['штрихкод','Штрихкод товара'],['серийный-номер','Серийный номер']]],['Фото',[['фото-товара','Фото товара'],['изображения-товаров','Изображения товаров']]],['Изображения',[['логотип','Логотип компании'],['фото-товара','Фото товара'],['изображения-товаров','Изображения товаров']]]];const custom=S.fields.filter(f=>f.type!=='section').map(f=>[f.name,f.label||f.name]);if(custom.length)groups.push(['Поля CRM',custom]);const seen=new Set();return groups.map(([name,items])=>[name,items.filter(([key])=>{if(seen.has(key))return false;seen.add(key);return true})]).filter(([,items])=>items.length)}
function templateVariableGroupsHtml(){return templateCatalog().map(([name,items],i)=>`<details class="template-variable-group" ${i<3?'open':''}><summary>${esc(name)}<span class="muted">${items.length}</span></summary><div class="template-variable-list">${items.map(([key,label])=>`<button type="button" class="template-variable-btn" data-template-variable="${esc(key)}" title="Вставить переменную {${esc(key)}}"><span>${esc(label)}</span><code>{${esc(key)}}</code></button>`).join('')}</div></details>`).join('')}
function templateToolbarHtml(){const cmd=(command,label,value='',title=label)=>`<button type="button" class="template-tool" data-editor-command="${command}" ${value?`data-editor-value="${esc(value)}"`:''} title="${esc(title)}" aria-label="${esc(title)}">${label}</button>`;return `<div class="template-toolbar" role="toolbar" aria-label="Форматирование шаблона"><div class="template-tool-group">${cmd('undo','↶','', 'Отменить')}${cmd('redo','↷','', 'Повторить')}</div><div class="template-tool-group"><select data-editor-command="fontName" title="Шрифт" aria-label="Шрифт"><option value="Arial">Arial</option><option value="Times New Roman">Times New Roman</option><option value="Georgia">Georgia</option><option value="Verdana">Verdana</option></select><select data-editor-command="fontSize" title="Размер" aria-label="Размер"><option value="1">8 px</option><option value="2">10 px</option><option value="3">12 px</option><option value="4" selected>16 px</option><option value="5">18 px</option><option value="6">20 px</option><option value="7">24 px</option></select><select data-editor-command="formatBlock" title="Стиль текста" aria-label="Стиль текста"><option value="p">Обычный</option><option value="h1">Заголовок 1</option><option value="h2">Заголовок 2</option><option value="h3">Заголовок 3</option><option value="blockquote">Цитата</option></select><select data-editor-lineheight title="Межстрочный интервал" aria-label="Межстрочный интервал"><option value="1">1.0</option><option value="1.15" selected>1.15</option><option value="1.5">1.5</option><option value="2">2.0</option></select></div><div class="template-tool-group">${cmd('justifyLeft','≡','', 'По левому краю')}${cmd('justifyCenter','≡','', 'По центру')}${cmd('justifyRight','≡','', 'По правому краю')}${cmd('justifyFull','☰','', 'По ширине')}</div><div class="template-tool-group">${cmd('bold','B','', 'Жирный')}${cmd('italic','I','', 'Курсив')}${cmd('underline','U','', 'Подчёркивание')}${cmd('strikeThrough','S','', 'Зачёркивание')}${cmd('superscript','x²','', 'Верхний индекс')}${cmd('subscript','x₂','', 'Нижний индекс')}</div><div class="template-tool-group">${cmd('insertUnorderedList','•','', 'Маркированный список')}${cmd('insertOrderedList','1.','', 'Нумерованный список')}${cmd('outdent','←','', 'Уменьшить отступ')}${cmd('indent','→','', 'Увеличить отступ')}${cmd('insertHorizontalRule','―','', 'Горизонтальная линия')}${cmd('removeFormat','×','', 'Очистить форматирование')}</div><div class="template-tool-group"><label class="template-color" title="Цвет текста"><span>A</span><input type="color" data-editor-color="foreColor" value="#182438" aria-label="Цвет текста"></label><label class="template-color" title="Цвет фона"><span>▰</span><input type="color" data-editor-color="hiliteColor" value="#ffff00" aria-label="Цвет фона"></label><button type="button" class="template-tool" data-editor-insert="table" title="Вставить таблицу" aria-label="Вставить таблицу">▦</button><button type="button" class="template-tool" data-editor-insert="image" title="Вставить изображение" aria-label="Вставить изображение">▧</button><button type="button" class="template-tool" data-editor-insert="link" title="Вставить ссылку" aria-label="Вставить ссылку">↗</button><button type="button" class="template-tool" data-editor-insert="code" title="Вставить код" aria-label="Вставить код">&lt;/&gt;</button></div></div>`}
function templatesPage(){let t=S.templates[ui.template];return head('Печатные формы','Шаблоны документов с форматированием и переменными',`<button class="btn primary" data-action="newTemplate">${ico('plus')} Добавить шаблон</button>`)+`<div class="templates-layout"><div class="card template-list-card" style="padding:0;height:fit-content">${S.templates.map((t,i)=>`<div class="template-list-row"><button class="templatebtn ${i===ui.template?'active':''}" data-template="${i}">${ico('doc')}<strong>${esc(t.name)}</strong><small>${types[t.type]||'Назначение вручную'}</small></button>${'<button class="iconbtn danger template-delete" data-delete-template="'+i+'" title="Удалить шаблон" aria-label="Удалить шаблон">'+ico('trash')+'</button>'}</div>`).join('')}</div><div>${t?`<div class="settings-toolbar"><div><h2>${esc(t.name)}</h2><small>${types[t.type]||'Назначение вручную'} · форматирование сохраняется</small></div><button class="btn" id="editTemplate">${ico('edit')} Редактировать</button></div><div class="notice">Поля в фигурных скобках подставляются из заказа при формировании документа. Можно вставлять текст из Word или браузера с сохранением жирного шрифта, таблиц и отступов.</div><div class="paper template-preview">${t.html?templateSanitizeHtml(t.html):templateTextToHtml(t.text)}</div>`:'<div class="empty">Добавьте первый шаблон</div>'}</div></div>`}
function deleteTemplate(index){
  if(!isadmin())return toast('Шаблоны редактирует администратор');
  const template=S.templates[index];if(!template)return;
  confirmAction('Удалить шаблон','Шаблон «'+template.name+'» будет удалён.','Удалить',()=>{S.templates.splice(index,1);ui.template=Math.max(0,Math.min(ui.template,S.templates.length-1));log('Удалён шаблон «'+template.name+'»');persist();render();toast('Шаблон удалён')});
}
function bindTemplates(){$$('[data-template]').forEach(b=>b.onclick=()=>{ui.template=+b.dataset.template;render()});$$('[data-delete-template]').forEach(b=>b.onclick=e=>{e.stopPropagation();deleteTemplate(+b.dataset.deleteTemplate)});if($('#editTemplate'))$('#editTemplate').onclick=()=>addTemplate(ui.template)}
function templateEditorNormalizeFonts(root){
  const sizes={1:'8px',2:'10px',3:'12px',4:'16px',5:'18px',6:'20px',7:'24px',8:'32px'};
  root.querySelectorAll('font').forEach(font=>{
    const span=document.createElement('span');
    const face=font.getAttribute('face'),size=font.getAttribute('size'),color=font.getAttribute('color'),bg=font.getAttribute('bgcolor');
    if(face)span.style.fontFamily=face;
    if(size)span.style.fontSize=sizes[size]||size;
    if(color)span.style.color=color;
    if(bg)span.style.backgroundColor=bg;
    span.innerHTML=font.innerHTML;
    font.replaceWith(span);
  });
}
function addTemplate(index){if(!isadmin())return toast('Шаблоны редактирует администратор');let isNew=index===undefined,t=isNew?{name:'Новый документ',type:'buy',text:'ДОКУМЕНТ № {номер-заказа}\nДата: {дата-операции}\nКлиент: {клиент-фио}\nТелефон: {телефон-клиента}\n\n{таблица-товаров}\n\nСотрудник: {сотрудник}\nПодпись: __________________'}:S.templates[index],initialHtml=templateSanitizeHtml(t.html||templateTextToHtml(t.text));modal(isNew?'Добавить шаблон':'Редактор шаблона',`<div class="template-builder-head"><div class="formgrid"><label><span class="field-label">Название шаблона <span class="required">*</span></span><input name="templateName" value="${esc(t.name)}" required></label>${selectField('Операция','templateType',[...Object.entries(types),['manual','Назначение вручную']],t.type)}</div><small class="muted">Вставляйте материалы из Word или браузера, форматирование и таблицы сохранятся. Переменная вставляется в позицию курсора.</small></div>${templateToolbarHtml()}<div class="template-editor-layout"><div class="template-editor-main"><div id="templateEditor" class="template-editor-canvas paper" contenteditable="true" role="textbox" aria-label="Содержимое шаблона" spellcheck="true">${initialHtml}</div><input id="templateImageInput" class="file-input" type="file" accept="image/*"></div><aside class="template-variable-panel"><div class="template-variable-head"><strong>Переменные</strong><small>Выберите поле, чтобы вставить его в документ</small><input id="templateVariableSearch" placeholder="Поиск переменной" aria-label="Поиск переменной"></div><div id="templateVariableGroups">${templateVariableGroupsHtml()}</div><div class="template-image-drop"><strong>Изображения</strong><small>Добавьте логотип или фото в документ</small></div></aside></div>`,`<button class="btn" id="previewTemplate">${ico('eye')} Предпросмотр</button><button class="btn primary" id="saveTemplate">Сохранить шаблон</button>`,()=>{const editor=$('#templateEditor'),imageInput=$('#templateImageInput');let savedRange=null;
const saveRange=()=>{const sel=window.getSelection?.();if(sel&&sel.rangeCount&&editor.contains(sel.anchorNode))savedRange=sel.getRangeAt(0).cloneRange()};
const syncToolbarState=()=>{if(typeof getComputedStyle!=='function')return;const sel=window.getSelection?.(),node=sel?.anchorNode;if(!node||!editor.contains(node))return;const element=node.nodeType===1?node:node.parentElement,block=element?.closest?.('p,h1,h2,h3,h4,h5,h6,blockquote,div,li,span')||editor,style=getComputedStyle(block),fontName=$('[data-editor-command="fontName"]'),fontSize=$('[data-editor-command="fontSize"]'),formatBlock=$('[data-editor-command="formatBlock"]'),lineHeight=$('[data-editor-lineheight]');if(fontName){const family=String(style.fontFamily||'').split(',')[0].trim().replace(/["']/g,'').toLowerCase();const option=[...fontName.options].find(item=>item.value.toLowerCase()===family);if(option)fontName.value=option.value}if(fontSize){const px=Number.parseFloat(style.fontSize),sizes=[8,10,12,16,18,20,24],nearest=sizes.reduce((best,value)=>Math.abs(value-px)<Math.abs(best-px)?value:best,sizes[0]),value=String({8:1,10:2,12:3,16:4,18:5,20:6,24:7}[nearest]);if([...fontSize.options].some(item=>item.value===value))fontSize.value=value}if(formatBlock){const heading=element?.closest?.('h1,h2,h3,blockquote');formatBlock.value=heading?heading.tagName.toLowerCase():'p'}if(lineHeight){const line=style.lineHeight==='normal'?1.15:Number.parseFloat(style.lineHeight),size=Number.parseFloat(style.fontSize)||16,ratio=line>3?line/size:line,nearest=[1,1.15,1.5,2].reduce((best,value)=>Math.abs(value-ratio)<Math.abs(best-ratio)?value:best,1.15);lineHeight.value=String(nearest)}};
const rememberSelection=()=>{if(document.activeElement===editor||editor.contains(document.activeElement)){saveRange();syncToolbarState()}};
const restoreRange=()=>{if(savedRange&&editor.contains(savedRange.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(savedRange)}editor.focus()};
const focusEditorStart=()=>{editor.focus();const range=document.createRange();range.selectNodeContents(editor);range.collapse(true);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);saveRange();syncToolbarState()};
const dispatchEditorInput=()=>editor.dispatchEvent(new Event('input',{bubbles:true}));
const runCommand=control=>{restoreRange();const command=control.dataset.editorCommand||control.value,value=control.dataset.editorValue||control.value||null;document.execCommand('styleWithCSS',false,true);document.execCommand(command,false,value);templateEditorNormalizeFonts(editor);saveRange();dispatchEditorInput()};
editor.addEventListener('keyup',rememberSelection);editor.addEventListener('mouseup',rememberSelection);editor.addEventListener('click',syncToolbarState);editor.addEventListener('input',rememberSelection);editor.addEventListener('focus',rememberSelection);editor.addEventListener('blur',saveRange);document.addEventListener('selectionchange',rememberSelection);syncToolbarState();
focusEditorStart();
editor.addEventListener('paste',e=>{const html=e.clipboardData?.getData('text/html'),text=e.clipboardData?.getData('text/plain');if(!html&&!text)return;e.preventDefault();restoreRange();document.execCommand(html?'insertHTML':'insertText',false,html?templateSanitizeHtml(html):text);templateEditorNormalizeFonts(editor);saveRange();dispatchEditorInput()});
$$('[data-editor-command]').forEach(control=>{control.addEventListener('mousedown',e=>{saveRange();if(control.tagName==='BUTTON')e.preventDefault()});control.addEventListener('change',()=>{if(control.tagName==='SELECT')runCommand(control)});control.addEventListener('click',()=>{if(control.tagName==='BUTTON')runCommand(control)})});
$$('[data-editor-color]').forEach(input=>{input.addEventListener('mousedown',saveRange);input.oninput=()=>{restoreRange();document.execCommand('styleWithCSS',false,true);document.execCommand(input.dataset.editorColor,false,input.value);templateEditorNormalizeFonts(editor);saveRange();dispatchEditorInput()}});
$$('[data-editor-lineheight]').forEach(control=>{control.onchange=()=>{restoreRange();const node=window.getSelection?.()?.anchorNode,block=node?.nodeType===1?node:node?.parentElement,el=block?.closest?.('p,h1,h2,h3,h4,h5,h6,blockquote,li,div')||editor;el.style.lineHeight=control.value;saveRange();dispatchEditorInput()}});
$$('[data-template-variable]').forEach(button=>{button.addEventListener('mousedown',e=>{e.preventDefault();restoreRange();document.execCommand('insertText',false,'{'+button.dataset.templateVariable+'}');saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))})});$('#templateVariableSearch').oninput=e=>{const q=e.target.value.trim().toLowerCase();$$('.template-variable-group').forEach(group=>{let visible=0;group.querySelectorAll('[data-template-variable]').forEach(btn=>{const show=!q||(btn.textContent+' '+btn.dataset.templateVariable).toLowerCase().includes(q);btn.hidden=!show;if(show)visible++});group.hidden=Boolean(q&&!visible);if(q&&visible)group.open=true})};$$('[data-editor-insert]').forEach(button=>{button.addEventListener('mousedown',e=>e.preventDefault());button.onclick=()=>{restoreRange();const kind=button.dataset.editorInsert;if(kind==='table')document.execCommand('insertHTML',false,'<table><tbody><tr><td>Заголовок</td><td>Значение</td></tr><tr><td></td><td></td></tr></tbody></table><p><br></p>');if(kind==='code')document.execCommand('formatBlock',false,'pre');if(kind==='link'){const url=window.prompt('Ссылка','https://');if(url)document.execCommand('createLink',false,url)}if(kind==='image')imageInput.click();saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))}});imageInput.onchange=()=>{const file=imageInput.files?.[0];if(!file)return;if(file.size>3*1024*1024){toast('Изображение больше 3 МБ. Выберите файл меньше.');imageInput.value='';return}const reader=new FileReader();reader.onload=()=>{restoreRange();document.execCommand('insertHTML',false,`<img src="${String(reader.result).replace(/"/g,'&quot;')}" alt="${esc(file.name)}">`);saveRange();editor.dispatchEvent(new Event('input',{bubbles:true}))};reader.readAsDataURL(file)};$('#previewTemplate').onclick=()=>showPrint({name:$('[name=templateName]').value||'Предпросмотр шаблона',html:templateSanitizeHtml(editor.innerHTML),date:now(),actor:emp(ui.employee).name});$('#saveTemplate').onclick=()=>{const name=$('[name=templateName]').value.trim(),html=templateSanitizeHtml(editor.innerHTML),text=templatePlainText(html);if(!name||!text.trim())return toast('Заполните название и текст');const d={id:t.id||uid(),name,type:$('[name=templateType]').value,html,text};if(isNew){S.templates.push(d);ui.template=S.templates.length-1}else S.templates[index]=d;log('Сохранён шаблон «'+name+'»');closeModal();render()}} ,'wide')}
function templateMoneyWords(value){return String(value??'').trim()}
function templateFirstItem(items){return (items||[])[0]||{}}
function docValues(o,items){const c=client(o.client),b=branch(o.branch),lines=o.type==='consign'?consignSettlement(o).lines:null,list=items||o.items||[],first=templateFirstItem(list);const sale=sumMoney(list.map(i=>lines?.get(i.id)?.sale??(i.sale||i.price))),cost=sum(list.map(i=>i.cost)),commission=sumMoney(list.map(i=>{const line=lines?.get(i.id);if(line)return line.storeFee;const price=numericValue(i.sale||i.price),share=i.commissionType==='percent'?price*numericValue(i.commission)/100:numericValue(i.commission);return share}));const commissionValues=list.map(i=>i.commission),commissionType=first.commissionType||'percent',commissionText=list.length&&commissionValues.every(v=>String(v)===String(commissionValues[0]))?(commissionType==='percent'?commissionValues[0]+'%':money(commissionValues[0])):'';let v={'номер-заказа':o.no,'номер-договора-реализации':o.no,'номер-договора-скупки':o.no,'номер-договора':o.no,'дата-операции':new Date().toLocaleDateString('ru-RU'),'клиент-фио':c.name||'','телефон-клиента':c.phone||'','клиент-дата-рождения':c.birthday?new Date(c.birthday).toLocaleDateString('ru-RU'):'','адрес-клиента':c.address||'','тип-и-номер-личного-документа':c.passport||'','название-организации':b.org||'','директор-организации':b.director||'','сотрудник':emp(o.employee).name,'сотрудник-фио':emp(o.employee).name,'цена-продажи-числом':money(sale),'цена-продажи-прописью':templateMoneyWords(money(sale)),'цена-вознаграждения-числом':money(commission),'цена-вознаграждения-прописью':templateMoneyWords(money(commission)),'сумма-займа':money(cost),'сумма-скупки':money(cost),'сумма-выкупа':money(cost),'сумма-операции':money(sale||cost),'сумма-расхода-числом':money(sale||cost),'сумма-расхода-прописью':templateMoneyWords(money(sale||cost)),'сумма-выкупа-размен':'00','сумма-займа-размен':'00','сумма-продления-размен':'00','сумма-расхода-числом-размен':'00','валюта1':'руб.','название-товара':list.map(i=>i.name).join(', '),'описание-товара':list.map(i=>i.description||i.name).join('; '),'категория-товара':list.map(i=>i.category).filter(Boolean).join(', '),'серийный-номер':list.map(i=>i.serial).filter(Boolean).join(', '),'состояние-товара':list.map(i=>i.state).filter(Boolean).join(', '),'цена-приёма':money(cost),'цена-на-витрине':money(sum(list.map(i=>i.price))),'процент-комиссии':commissionText,'тип-комиссии':commissionType==='percent'?'Процент':'Сумма','количество-товаров':String(list.length),'список-товаров':list.map(i=>i.name).join(', '),'сумма-комиссии':money(commission),'ИНН':b.inn||'','КПП':b.kpp||'','ОГРН':b.ogrn||''};Object.assign(v,{'серия-билета':o.series||'СК','серия-договора-скупки':o.series||'СК','номер-документа':o.no,'сотрудник-коротко':emp(o.employee).name,'дата-займа':date(o.start||o.created),'дата-возврата-займа':date(o.end||o.created),'срок-займа':Math.max(1,Math.ceil((new Date(o.end)-new Date(o.start))/86400000))||'','документ-клиента':'Паспорт','номер-личного-документа':c.passport||'','дата-выдачи-личного-документа':c.issuedDate?new Date(c.issuedDate).toLocaleDateString('ru-RU'):'','личный-документ-выдан':c.issued||'','телефон-филиала':b.phone||'','адрес-филиала':b.address||'','юридический-адрес':b.legal||b.address||'','название-филиала':b.name||'','город-филиала':b.city||'','регион-филиала':b.region||'','инн':b.inn||'','кпп':b.kpp||'','огрн':b.ogrn||'','окпо':b.okpo||'','основание-действия':b.authority||'','льготный-срок':b.graceDays||'','окончание-льготного-срока':b.graceEnd||'','сумма-процентов-в-день-льготный-срок':b.graceDaily||'','сумма-процентов-в-день-льготный-срок-размен':'00','сумма-продления':money(o.extensionAmount||0),'сумма-продления-размен':'00','фото-товара':first.photos?.length?'Есть':'','изображения-товаров':first.photos?.length?'Есть':'','штрихкод':first.barcode||''});for(let f of S.fields){const data=f.scope==='client'?c.custom:f.scope==='item'?first.custom:o.custom;v[f.name]=data?.[f.id]??''}return v}
function templateResolveHtml(html,v,table){return String(html??'').replace(/\{\{\s*([^{}]+?)\s*\}\}|\{\s*([^{}]+?)\s*\}/g,(_,doubleKey,singleKey)=>{const key=String(doubleKey||singleKey).trim();if(key==='таблица-товаров')return table;return esc(v[key]??'')})}
function documentModal(id){
  const o=order(id);if(!can('templates'))return toast('Нет права на документы');
  let templates=S.templates.filter(t=>t.type===o.type||t.type==='manual');if(!templates.length)templates=S.templates;
  const itemCards=()=>o.items.map(i=>`<label class="document-item-card"><input name="docItem" type="checkbox" value="${i.id}" checked><span class="document-item-card-body"><strong>${esc(i.name)}</strong><small>${esc(i.category||'Товар')}${i.serial?' · '+esc(i.serial):''}</small><span class="document-item-price">${money(o.type==='consign'?i.sale||i.price:i.cost)}</span></span></label>`).join('');
  modal('Документы · заказ #'+o.no,`<div class="document-picker"><label class="document-template-picker"><span class="field-label">Шаблон</span><select id="docTemplate">${opt(templates.map(t=>[t.id,t.name]),'')}</select></label><div class="document-items-head"><h3>Товары в документе</h3><small>Выберите позиции, которые попадут в печатную форму</small></div><div class="document-item-grid">${itemCards()||'<div class="empty">В заказе нет товаров</div>'}</div><div class="notice document-picker-note">В печатную форму попадёт только выбранный шаблон и выбранные товары.</div></div>`,`<button class="btn primary" id="makeDoc">${ico('print')} Сформировать документ</button>`,()=>{
    $('#makeDoc').onclick=()=>{const items=o.items.filter(i=>$$('[name=docItem]:checked').some(e=>e.value===i.id));if(!items.length)return toast('Выберите товары');const t=S.templates.find(t=>t.id===$('#docTemplate').value);if(!t)return toast('Выберите шаблон');const v=docValues(o,items);const table=`<table style="width:100%;border-collapse:collapse"><thead><tr><th>№</th><th>Наименование и серийный номер</th><th>Сумма, ₽</th></tr></thead><tbody>${items.map((i,n)=>`<tr><td>${n+1}</td><td>${esc(i.name)}<br>${esc(i.serial||'')}</td><td>${money(o.type==='consign'?i.sale||i.price:i.cost)}</td></tr>`).join('')}</tbody></table>`;const raw=t.html||templateTextToHtml(t.text||''),html=templateResolveHtml(templateSanitizeHtml(raw),v,table),snapshot={name:t.name,html,date:now(),actor:emp(ui.employee).name};o.docs.push(snapshot);persist();log('Сформирован документ '+t.name,id);showPrint(snapshot)};
  },'medium');
}
function showPrint(d){
  printDoc=d;modal(esc(d.name),`<div class="paper print-document" id="printPaper">${templateSanitizeHtml(d.html)}</div>`,`<button class="btn primary" id="printNow">${ico('print')} Печать / сохранить PDF</button>`,()=>{$('#printNow').onclick=()=>{document.body.classList.add('printing');window.print();setTimeout(()=>document.body.classList.remove('printing'),300);log('Печать документа '+d.name,selected)}},'wide');
}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch')?.focus()}if(e.key==='Escape'){e.preventDefault();if($('#actionConfirm'))$('#cancelConfirm').click();else requestDiscard(closeModal());}if(e.key==='Tab'&&$('#overlay [role=dialog]')){let focus=[...($('#actionConfirm')||$('#overlay')).querySelectorAll('button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')].filter(e=>e.offsetParent!==null),first=focus[0],last=focus.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(b&&!b.hasAttribute('data-journal-page')&&b.textContent.trim())log('Нажатие: '+b.textContent.trim().slice(0,120),$('#overlay [role=dialog]')?selected:null)},true);
window.addEventListener('beforeunload',e=>{if(formDirty){e.preventDefault();e.returnValue=''}});
if(typeof setInterval==='function'){let workSlot='';setInterval(()=>{if(ui.page!=='orders'||$('#overlay .overlay'))return;const d=new Date(),slot=d.toLocaleDateString('ru-RU')+' '+d.getHours()+':'+d.getMinutes();if(slot!==workSlot){workSlot=slot;render()}},60000)}if(refundSignMigrated)persist();render();persist();
