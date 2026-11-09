const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
function app(){
 const nodes=new Map(),node=s=>{if(!nodes.has(s))nodes.set(s,{value:'',innerHTML:'',textContent:'',disabled:false,reportValidity(){return true}});return nodes.get(s)};let payments=[],snapshots=[];
 const c={window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector:node,querySelectorAll(s){return s==='.payrow'?payments:[]}},localStorage:{getItem(){return null},setItem(k,v){snapshots.push(JSON.parse(v))}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){}};
 vm.createContext(c);const run=s=>vm.runInContext(s,c);run(fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,''));
 run(`render=()=>{};renderOrderForm=()=>{};readDraft=()=>{};closeModal=()=>{};openOrder=id=>window.opened=id;toast=t=>window.message=t;bindPayments=()=>{};modal=(title,body,foot,bind)=>{window.title=title;bind()}`);
 return {run,node,c,snapshots,pay(parts,tender=0){payments=parts.map(p=>({querySelector(s){return {value:s==='.pm'?p.method:String(p.amount)}}}));node('[name=tender]').value=String(tender);node('#bankAccount').value=run(`S.accounts.find(a=>a.branch===ui.branch).id`);},create(type='buy',cost=500){run(`newOrder('${type}');draft.employee='e0';draft.clientData.name='Тест выплаты';draft.clientData.phone='+7 (000) 000-00-99';draft.items[0].name='Тестовый товар';draft.items[0].cost=${cost};`);return run('draft.id');},confirm(){node('#confirmCreation').onclick()}};
}
for(const type of ['buy','pledge'])for(const method of ['cash','card','bank','mixed']){
 const a=app(),id=a.create(type),before=a.run('balance()'),count=a.run('S.orders.length');a.run('saveOrder(false)');
 assert.equal(a.run('S.orders.length'),count);assert.equal(a.run('balance()'),before);
 const parts=method==='mixed'?[{method:'cash',amount:200},{method:'card',amount:300}]:[{method,amount:500}];a.pay(parts,method==='cash'?500:method==='mixed'?200:0);a.confirm();
 assert.equal(a.node('#creationPaymentError').textContent,'');assert.equal(a.run('balance()'),before-500);assert.equal(a.run('S.orders.length'),count+1);
 assert.equal(a.run(`S.tx[0].order`),id);assert.equal(a.run(`S.tx[0].kind`),type==='buy'?'purchase':'loan');assert.equal(a.run('S.tx[0].amount'),-500);assert.equal(a.run('S.tx[0].employee'),'e0');assert.equal(a.run('S.tx[0].profit'),0);
 assert.equal(a.run('S.tx[0].label'),type==='buy'?'Выплата за товар':'Выплата при приёме на комиссию');
 const first=a.snapshots.find(s=>s.orders.some(o=>o.id===id));assert.equal(first.tx.filter(t=>t.order===id).length,1,'first persisted new order includes payment');
 const txCount=a.run('S.tx.length');a.confirm();assert.equal(a.run('S.tx.length'),txCount,'repeated confirmation');
 a.run(`draft=structuredClone(order('${id}'));draft.clientData=structuredClone(client(draft.client));saveOrder(false)`);assert.equal(a.run('S.tx.length'),txCount,'editing must not pay again');
}
const d=app(),id=d.create();const bal=d.run('balance()');d.run('saveOrder(true)');assert.equal(d.run('balance()'),bal);assert.equal(d.run(`order('${id}').status`),'draft');
d.run(`draft=structuredClone(order('${id}'));draft.clientData=structuredClone(client(draft.client));saveOrder(false)`);d.pay([{method:'cash',amount:500}],500);d.confirm();assert.equal(d.run('balance()'),bal-500);
for(const bad of ['missing','mismatch','insufficient','duplicate-method','nan','bank']){
 const a=app(),id=a.create(),before=a.run('JSON.stringify(S)');a.run('saveOrder(false)');a.pay([{method:'cash',amount:500}],500);
 if(bad==='missing')a.pay([{method:'',amount:500}],500);
 if(bad==='mismatch')a.pay([{method:'card',amount:499}],0);
 if(bad==='insufficient'){a.run(`S.tx=[]`);a.pay([{method:'card',amount:500}],0);}
 if(bad==='duplicate-method'){a.run(`S.tx=[{branch:'b0',parts:[{method:'cash',amount:400}]}]`);a.pay([{method:'cash',amount:250},{method:'cash',amount:250}],500);}
 if(bad==='nan')a.pay([{method:'cash',amount:NaN}],500);
 if(bad==='bank'){a.pay([{method:'bank',amount:500}],0);a.node('#bankAccount').value='wrong';}
 const frozen=a.run('JSON.stringify(S)');a.confirm();assert.ok(a.node('#creationPaymentError').textContent,bad);assert.equal(a.run('JSON.stringify(S)'),frozen,bad+' must not mutate state');assert.equal(a.run(`!!order('${id}')`),false);
}
assert.doesNotThrow(()=>app().run(`validatePayments(500,1,[{method:'cash',amount:500}],NaN)`));
const z=app();z.create('buy',0);const zb=z.run('balance()');z.run('saveOrder(false)');assert.equal(z.run('balance()'),zb);assert.equal(z.c.window.title,undefined);
const c=app();c.create('consign');const cb=c.run('balance()');c.run('saveOrder(false)');assert.equal(c.run('balance()'),cb);assert.equal(c.c.window.title,undefined);
const p=app();p.create();p.run(`ui.employee='e1';emp('e1').permissions=['orders'];saveOrder(false)`);assert.ok(p.node('#formError').textContent.includes('право на кассу'));assert.equal(p.c.window.title,undefined);
const extra=app();const beforeExtra=extra.run('balance()');extra.run(`const edited=structuredClone(order('o0'));edited.items.push({...blankItem(),id:'extra-buy-item',name:'Дополнительный товар',cost:300,purchasePending:true});commitOrder(edited,false)`);assert.equal(extra.run('S.tx[0].kind'),'purchase');assert.equal(extra.run('S.tx[0].amount'),-300);assert.deepEqual(extra.run('S.tx[0].itemIds'),['extra-buy-item']);assert.equal(extra.run('balance()'),beforeExtra-300);
const extraPledge=app();const beforePledge=extraPledge.run('balance()');extraPledge.run(`const editedPledge=structuredClone(order('o1'));editedPledge.items.push({...blankItem(),id:'extra-pledge-item',name:'Дополнительная комиссия',cost:4000,purchasePending:true});commitOrder(editedPledge,false)`);assert.equal(extraPledge.run('S.tx[0].kind'),'loan');assert.equal(extraPledge.run('S.tx[0].amount'),-4000);assert.deepEqual(extraPledge.run('S.tx[0].itemIds'),['extra-pledge-item']);assert.equal(extraPledge.run('S.tx[0].additionalLoan'),true);assert.equal(extraPledge.run('balance()'),beforePledge-4000);const pledgeTxCount=extraPledge.run("S.tx.filter(t=>t.order==='o1'&&t.kind==='loan').length");extraPledge.run(`commitOrder(structuredClone(order('o1')),false)`);assert.equal(extraPledge.run("S.tx.filter(t=>t.order==='o1'&&t.kind==='loan').length"),pledgeTxCount,'editing commission must not repeat added-item funding');
assert.equal(extra.run("roundMoney('3000')"),3000);assert.equal(extra.run("roundMoney('2999.999999')"),3000);
assert.equal(extra.run("roundMoney(10000-0.0000000001)"),10000);assert.equal(extra.run("roundMoney('999,995')"),1000);
assert.equal(extra.run('S.tx[0].label'),'Выплата за товар');
const oldLabels=app();
oldLabels.run(`S.tx.push({id:'old-payout',kind:'purchase',label:'Выплата за скупку',amount:-500},{id:'custom-payout',kind:'purchase',label:'Аванс по сделке',amount:-200});`);
assert.equal(oldLabels.run('renamePurchasePayments()'),true);
assert.equal(oldLabels.run("S.tx.find(t=>t.id==='old-payout').label"),'Выплата за товар');
assert.equal(oldLabels.run("S.tx.find(t=>t.id==='old-payout').amount"),-500);
assert.equal(oldLabels.run("S.tx.find(t=>t.id==='custom-payout').label"),'Аванс по сделке');
assert.equal(oldLabels.run('renamePurchasePayments()'),false);
const advances=app(),advanceId=advances.create('consign'),advanceBalance=advances.run('balance()');
advances.run("draft.items[0].advance='abc';saveOrder(false)");
assert.match(advances.node('#formError').textContent,/неотрицательный аванс/);
assert.equal(advances.run('balance()'),advanceBalance);
advances.run("draft.items[0].advance='123,45';draft.items.push({...blankItem(),name:'Второй товар',advance:'76,55'});saveOrder(true)");
assert.equal(advances.run(`order('${advanceId}').status`),'draft');
assert.equal(advances.run(`S.tx.some(t=>t.order==='${advanceId}')`),false);
advances.run(`draft=structuredClone(order('${advanceId}'));draft.clientData=structuredClone(client(draft.client));saveOrder(false)`);
assert.equal(advances.c.window.title,'Выплата аванса за товар');
assert.equal(advances.run('balance()'),advanceBalance);
advances.pay([{method:'cash',amount:75},{method:'card',amount:125}],75);
advances.confirm();
assert.equal(advances.node('#creationPaymentError').textContent,'');
assert.equal(advances.run('S.tx[0].kind'),'consignAdvance');
assert.equal(advances.run('S.tx[0].amount'),-200);
assert.equal(advances.run('S.tx[0].profit'),0);
assert.deepEqual(Array.from(advances.run('S.tx[0].advanceLines.map(line=>line.amount)')),[123.45,76.55]);
assert.equal(advances.run('balance()'),advanceBalance-200);
const advanceTxCount=advances.run('S.tx.length');
advances.confirm();
assert.equal(advances.run('S.tx.length'),advanceTxCount);
advances.run(`draft=structuredClone(order('${advanceId}'));draft.clientData=structuredClone(client(draft.client));draft.items[0].advance='999';saveOrder(false)`);
assert.equal(advances.run('S.tx.length'),advanceTxCount);

const itemAdvance=app();
const intake={i_name:'Новый товар',i_category:'Телефоны',i_price:'5000',i_commissionType:'percent',i_commission:'15',i_advance:'abc'};
itemAdvance.c.FormData=function(){return Object.entries(intake)};
itemAdvance.run("itemOnlyModal('o2')");
itemAdvance.node('#saveItemOnly').onclick();
assert.match(itemAdvance.node('#itemOnlyError').textContent,/неотрицательный аванс/);
intake.i_advance='300';
itemAdvance.node('#saveItemOnly').onclick();
assert.equal(itemAdvance.c.window.title,'Выплата аванса за товар');
itemAdvance.pay([{method:'bank',amount:300}]);
itemAdvance.confirm();
assert.equal(itemAdvance.node('#creationPaymentError').textContent,'');
assert.equal(itemAdvance.run('S.tx[0].amount'),-300);
assert.equal(itemAdvance.run("S.tx[0].advanceLines[0].itemId===order('o2').items.at(-1).id"),true);

console.log('PASS: creation cash/card/bank/mixed payouts, atomic snapshot, draft/finalization, consignment advances, no duplicate on edit/click, permission and payment failure guards.');
