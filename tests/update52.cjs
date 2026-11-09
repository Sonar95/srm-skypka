const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,'');
function app(session=new Map()){
  const nodes=new Map();
  const node=selector=>{if(!nodes.has(selector))nodes.set(selector,{value:'',innerHTML:'',textContent:'',classList:{toggle(){}},querySelectorAll(){return[]}});return nodes.get(selector)};
  const c={window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector:node,querySelectorAll(){return[]}},sessionStorage:{getItem:key=>session.get(key)||null,setItem:(key,value)=>session.set(key,value)},localStorage:{getItem(){return null},setItem(){}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){}};
  vm.createContext(c);const run=code=>vm.runInContext(code,c);run(source);run("render=()=>{};toast=()=>{};modal=(title,body,foot,bind)=>{window.modalBody=body;bind()};bindPayments=()=>{};");
  return{c,run,node,session};
}
// Column filters/sort start clear, survive view switches/reload, and expire in a fresh browser session.
const session=new Map(),a=app(session);
assert.equal(a.run("orderColumnIsActive('date')"),false);
a.run("ui.columnFilters={type:'pledge'};ui.columnSort={key:'amount',dir:'desc'};saveColumnSession();ui.page='analytics';ui.page='orders'");
assert.equal(a.run('dataOrders().length'),3);
const reloaded=app(session);assert.equal(reloaded.run("ui.columnSort.key"),'amount');assert.equal(reloaded.run("ui.columnFilters.type"),'pledge');assert.equal(reloaded.run("orderColumnIsActive('amount')"),true);
assert.equal(app().run('Object.keys(ui.columnFilters).length+Object.keys(ui.columnSort).length'),0);
a.run("ui.columnFilters={};ui.columnSort={key:'date',dir:'asc'};bindColumnMenus=bindColumnMenus");
assert.match(a.run("orderColumnMenu('date','Дата')"),/data-col-filter-reset="date"/);
// Blank report dates include all history; reset clears dates, branch and employee, and exports matching orders.
const reports=app();assert.equal(reports.run("ui.periodFrom+ui.periodTo"),'');
reports.run("ui.page='analytics';ui.periodFrom='2026-11-01';ui.periodTo='2026-11-04';ui.reportBranch='all';ui.reportEmployee='e0';action('resetAnalyticsFilters')");
assert.equal(reports.run('ui.periodFrom+ui.periodTo+ui.reportEmployee'),'');assert.equal(reports.run('ui.reportBranch'),reports.run('ui.branch'));
assert.ok(reports.run('rangeTx().length')>0);
assert.doesNotMatch(reports.run('analyticsPage()'),/Invalid Date|NaN/);
reports.run("downloadBlob=blob=>window.report=blob;exportReport()");assert.ok(reports.c.window.report instanceof Blob);
// Net income includes all linked money movements and reverses a refunded sale.
const income=app();
income.run("S.tx=[];const o=order('o0');o.items[0].cost=17000;addTx('Скупка','purchase',-17000,[],o.id,{profit:0});addTx('Продажа','sell',40500,[],o.id,{profit:23500});addTx('Доход','income',5000,[],o.id,{profit:5000});addTx('Расход','cost',-2000,[],o.id,{profit:-2000});addTx('Отменённая продажа','sell',20000,[],o.id,{profit:18000,cancelled:true})");
assert.equal(income.run("orderNetIncome(order('o0'))"),26500);
income.run("addTx('Возврат','refund',-40500,[],'o0',{profit:-23500,direction:'customer_refund'})");assert.equal(income.run("orderNetIncome(order('o0'))"),-14000);
income.run("addTx('Выдача займа','loan',-5000,[],'o1');addTx('Погашение','returnOwner',6000,[],'o1',{principal:5000,profit:1000});addTx('Продление','charges',300,[],'o1',{profit:300})");assert.equal(income.run("orderNetIncome(order('o1'))"),1300);
income.run("addTx('Реализация','sell',2000,[],'o2',{profit:300,commission:300});addTx('Владельцу','ownerPay',-1700,[],'o2')");assert.equal(income.run("orderNetIncome(order('o2'))"),300);
// Presets lock their amount; custom allows arbitrary money text; renewal records a prospective rate change.
const renewal=app();renewal.run("S.tariffs=[{name:'500 ₽ / день',value:500},{name:'1000 ₽ / день',value:1000}]");
renewal.node('[name=extendTariffPreset]').value='1000';renewal.node('[name=newTariff]').value='500';renewal.run('bindExtensionTariff()');
assert.equal(renewal.node('[name=newTariff]').value,'1000');assert.equal(renewal.node('[name=newTariff]').readOnly,true);
renewal.node('[name=newTariff]').value='1';assert.equal(renewal.run('readExtensionTariff()'),1000);
renewal.node('[name=extendTariffPreset]').value='';renewal.node('[name=extendTariffPreset]').onchange();assert.equal(renewal.node('[name=newTariff]').readOnly,false);
renewal.node('[name=newTariff]').value='1 234,50';assert.equal(renewal.run('readExtensionTariff()'),1234.5);
renewal.node('[name=newTariff]').value='abc';assert.throws(()=>renewal.run('readExtensionTariff()'),/корректную ставку/);
renewal.run("openOrder=()=>{};operation('o1','extend')");
assert.match(renewal.c.window.modalBody,/Новая дата начала/);
assert.doesNotMatch(renewal.c.window.modalBody,/paymentRows|changeDue|name="tender"/);
renewal.run("const txCountBeforeExtension=S.tx.length;paymentTotal=readPayments=()=>{throw Error('Продление не принимает оплату')};");
const start=renewal.run("localDateTimeValue(new Date())");
renewal.node('[name=newStart]').value='2000-01-01T10:00';
renewal.node('[name=newEnd]').value='2099-01-01T10:00';
renewal.node('[name=newTariff]').value='1000';
renewal.node('#confirmOp').onclick();
assert.match(renewal.node('#operationError').textContent,/не раньше сегодняшнего дня/);
renewal.node('[name=newStart]').value=start;
renewal.node('[name=newEnd]').value=start;
renewal.node('#confirmOp').onclick();
assert.match(renewal.node('#operationError').textContent,/позже даты начала/);
renewal.node('[name=newEnd]').value='2099-01-01T10:00';
renewal.node('#operationError').textContent='';
renewal.node('#confirmOp').onclick();
assert.equal(renewal.node('#operationError').textContent,'');
assert.equal(renewal.run("order('o1').start"),start);
assert.equal(renewal.run("order('o1').tariff"),1000);
assert.equal(renewal.run("S.tx.length"),renewal.run('txCountBeforeExtension'));
assert.equal(renewal.run("order('o1').tariffChanges.at(-1).old"),150);
assert.equal(Date.parse(renewal.run("order('o1').tariffChanges.at(-1).time")),Date.parse(start));
// A reopened card keeps paid history, drops idle days, and can use an end before the old due date.
const reopened=app();
reopened.run(`const o=order('o1');Object.assign(o,{start:'2000-01-01T10:00',end:'2099-01-01T10:00',
  closedAt:'2000-01-02T10:00',status:'active',feePaid:150});
  openOrder=()=>{};operation(o.id,'extend');`);
const nextStart=reopened.run('localDateTimeValue(new Date(Date.now()+86400000))');
const nextEnd=reopened.run('localDateTimeValue(new Date(Date.now()+8*86400000))');
reopened.node('[name=newStart]').value=nextStart;
reopened.node('[name=newEnd]').value=nextEnd;
reopened.node('[name=newTariff]').value='500';
reopened.node('#confirmOp').onclick();
assert.equal(reopened.node('#operationError').textContent,'');
assert.equal(reopened.run('o.closedAt'),undefined);
assert.equal(reopened.run('o.end'),nextEnd);
assert.equal(reopened.run('o.previousCommissionAccrued'),150);
assert.equal(reopened.run('o.feePaid'),150);
assert.equal(reopened.run('fee(o)'),0);
assert.equal(reopened.run('fee(o,Date.parse(o.start)+2*86400000)'),1000);
// Inline warning save changes the shared client and the editing draft; markup always escapes text.
const warning=app(),parts=new Map();for(const key of ['view','editor','input','edit','cancel','save'])parts.set(key,{value:'',classList:{toggle(){}},focus(){}});
const block={dataset:{clientWarning:'c0'},querySelector(selector){const key=selector.match(/\[data-warning-(.+)\]/)?.[1];return parts.get(key)}};
warning.c.document.querySelectorAll=selector=>selector==='[data-client-warning]'?[block]:[];
warning.run("draft={client:'c0',clientData:structuredClone(client('c0'))};bindClientWarnings()");parts.get('input').value='  Проверить комплект <img>  ';parts.get('save').onclick();
assert.equal(warning.run("client('c0').warning"),'Проверить комплект <img>');assert.equal(warning.run('draft.clientData.warning'),'Проверить комплект <img>');assert.match(block.outerHTML,/&lt;img&gt;/);
warning.run("ui.employee='e0';S.employees.find(e=>e.id==='e0').permissions=[]");assert.doesNotMatch(warning.run("clientWarningMarkup(client('c0'))"),/data-warning-edit/);
const clients=app();clients.run("S.orders[0].status='closed';openClient('c0')");assert.match(clients.c.window.modalBody,/Закрыт/);assert.match(clients.c.window.modalBody,/Открыт/);
console.log('PASS: session column choices, blank report/reset/export, all order income/refunds, fixed/custom renewal and inline shared warnings.');
