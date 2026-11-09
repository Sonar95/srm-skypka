const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict');
const root = {childNodes: [], querySelectorAll(){return []}, replaceChildren(...nodes){this.childNodes=nodes}, get firstChild(){return this.childNodes[0]}};
const c = {window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector(s){return s==='#overlay'?root:null}},localStorage:{getItem(){return null},setItem(){}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){},confirm(){return true}};
vm.createContext(c);
vm.runInContext(fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,''), c);
const run = s=>vm.runInContext(s,c);
// Every field accepted by the client form has a visible counterpart, including legal entities.
const html = run(`clientDetails(Object.fromEntries(clientSections.flatMap(([,rows])=>rows.map(([key])=>[key,'TEST_'+key]))))`);
for(const key of ['name','phone','birthday','passport','issued','issuedDate','code','address','living','info','warning','company','inn','kpp','ogrn','legal','post','representative','authority','account','bank']) assert.ok(html.includes('TEST_'+key),key);
assert.ok(run(`detailFields([['value','Проверка']],{value:'<script>bad()</script>'})`).includes('&lt;script&gt;'));
run(`S.fields.push({id:'custom0',scope:'buy',name:'Наработка',archived:true});`);
assert.ok(run(`savedCustomFields('buy',{custom0:0})`).includes('Наработка (архив)'));
assert.ok(run(`savedCustomFields('buy',{custom0:0})`).includes('<dd>0</dd>'));
run(`modal=(title,body)=>{window.lastBody=body}; S.orders[0].items[0].specs='SPECS_TEST'; S.orders[0].items[0].comment='COMMENT_TEST';openItem('o0',S.orders[0].items[0].id)`);
assert.ok(c.window.lastBody.includes('SPECS_TEST'));
assert.ok(c.window.lastBody.includes('COMMENT_TEST'));
const photoHtml=run(`attachments([],['data:image/png;base64,AAAA'])`);
assert.ok(photoHtml.includes('target="_blank"'));
assert.ok(photoHtml.includes('Открыть для просмотра'));
assert.ok(photoHtml.includes('Скачать файл'));
assert.ok(photoHtml.includes('downloadAttachment(this)'));
assert.ok(photoHtml.includes('download="Фотография 1"'));
assert.ok(run(`shortFileName('очень-длинное-название-фотографии-с-тестом.jpg',20)`).includes('…'));
// Operation dialogs reuse the compact glass product cards from the sale flow.
const operationCards=run(`operationItemCards('sell',[{id:'item-test',name:'Мясорубка',cost:500,price:900,repaid:0}])`);
assert.ok(operationCards.includes('sale-item-card'));
assert.ok(operationCards.includes('Мясорубка'));
assert.ok(operationCards.includes('name="op_item"'));
const ordersMarkup=run(`ordersPage()`);
assert.ok(ordersMarkup.includes('resizable-table'));
assert.ok(ordersMarkup.includes('data-col-resizer="no"'));
assert.ok(ordersMarkup.includes('<colgroup>'));
const balanceBeforeDelete=run(`balance()`);
run(`confirmAction=(title,message,label,accept)=>accept();closeModal=()=>{};render=()=>{};openOrder=()=>{};persist=()=>{};toast=()=>{};deleteItem('o0',S.orders.find(o=>o.id==='o0').items[0].id)`);
assert.equal(run(`order('o0').items.length`),0,'deleting a product card removes the product from its order');
assert.equal(run(`balance()`),balanceBeforeDelete+32000,'deleting a purchased product returns its payout to cash');
assert.equal(run(`S.tx[0].kind`),'reversal');
// Back restores the same live form nodes, values and draft, and never creates a payment.
const parentNode={value:'unsaved comment'};root.childNodes=[parentNode];
run(`currentModal={key:'order:o0',context:{draft:null,selected:'o0',op:null,formDirty:false,printDoc:null}};beginModal('payment:o0')`);
root.childNodes=[{value:'payment form'}];
run(`currentModal.context={draft:null,selected:'o0',op:{kind:'payout'},formDirty:false,printDoc:null};backModal()`);
assert.equal(root.childNodes[0],parentNode);
assert.equal(root.childNodes[0].value,'unsaved comment');
assert.equal(run(`selected`),'o0');
assert.equal(run(`op`),null);
assert.equal(run(`modalTrail.length`),0);
assert.equal(run(`S.tx.filter(t=>t.kind==='payout').length`),0);
run(`beginModal('order:o0')`);assert.equal(run(`modalTrail.length`),0);
run(`beginModal('client:c0')`);root.childNodes=[{value:'client'}];
run(`currentModal.context={};beginModal('order:o0')`);assert.equal(run(`modalTrail.length`),0);
// Client labels are intentionally absent; order labels remain the editable workflow marker.
run(`modal=(title,body)=>{window.lastBody=body};openClient('c0')`);
assert.doesNotMatch(c.window.lastBody,/Пометки клиента/);
assert.doesNotMatch(c.window.lastBody,/clientTags/);

// Receiving a transfer creates a target-branch client/order and removes the source card.
const transferResult=run(`(()=>{const source=order('o2'),itemId=source.items[0].id,t={id:'transfer-test',from:'b0',to:'b1',kind:'items',status:'pending',order:'o2',items:[itemId]};const target=receiveItemTransfer(t);return {sourceExists:S.orders.some(o=>o.id==='o2'),targetBranch:target.branch,targetItem:target.items[0].name,clonedClient:target.client!=='c2',archived:S.deletedOrders.some(o=>o.id==='o2')};})()`);
assert.equal(transferResult.sourceExists,false);
assert.equal(transferResult.targetBranch,'b1');
assert.equal(transferResult.targetItem,'Sony PlayStation 5');
assert.equal(transferResult.clonedClient,true);
assert.equal(transferResult.archived,true);
const pendingTransfer=run(`(()=>{const source=order('o3'),itemId=source.items[0].id,t={id:'transfer-pending',from:'b0',to:'b1',kind:'items',status:'pending',order:'o3',items:[itemId]};const target=ensureTransferTarget(t);const sourceItem=source.items.find(i=>i.id===itemId),targetItem=target.items.find(i=>i.transferId===t.id);ui.branch='b1';const visible=dataOrders().some(o=>o.id===target.id);ui.branch='b0';return {sourceState:sourceItem.state,targetState:targetItem.state,targetBranch:target.branch,visible,targetClient:target.client!==source.client,targetOrder:t.targetOrder};})()`);
assert.equal(pendingTransfer.sourceState,'transit');
assert.equal(pendingTransfer.targetState,'transit');
assert.equal(pendingTransfer.targetBranch,'b1');
assert.equal(pendingTransfer.visible,true);
assert.equal(pendingTransfer.targetClient,true);
assert.ok(pendingTransfer.targetOrder);
const extendGuard=run(`(()=>{const o=order('o1'),states=o.items.map(i=>i.state);o.items.forEach(i=>i.state='written');let message='';toast=x=>message=x;operation('o1','extend');o.items.forEach((i,n)=>i.state=states[n]);return message;})()`);
assert.equal(extendGuard,'Нельзя продлить комиссию без товара');
assert.ok(run(`ordersPage()`).includes('Нет товаров'));

console.log('PASS: complete client/item fields, archived custom data, HTML escaping, Back state and no duplicate navigation.');
