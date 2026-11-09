const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,'');
function app(){
  const fields=new Map(),nodes=new Map();
  let matches=[];
  const node=selector=>{
    if(!nodes.has(selector))nodes.set(selector,{
      value:'',innerHTML:'',textContent:'',checked:false,hidden:false,
      classList:{toggle(){}},reportValidity(){return true;},querySelectorAll(){return [];}
    });
    return nodes.get(selector);
  };
  class FormData extends Map{
    constructor(){
      super(fields);
      if(node('#orderForm [name=c_noPhone]').checked)this.set('c_noPhone','on');
      else this.delete('c_noPhone');
    }
  }
  const context={
    window:{CONTRACTS:[],addEventListener(){}},
    document:{addEventListener(){},querySelector:node,querySelectorAll:selector=>selector==='[data-client-match]'?matches:[]},
    localStorage:{getItem(){return null;},setItem(){}},
    structuredClone,FormData,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){}
  };
  vm.createContext(context);
  const run=code=>vm.runInContext(code,context);
  run(source);
  run("render=()=>{};renderOrderForm=()=>{};closeModal=()=>{};openOrder=()=>{};toast=()=>{};");
  const create=()=>{
    run("newOrder('buy');draft.employee='e0';draft.items[0].name='Тестовый товар';draft.items[0].cost=0;");
    return run('draft.id');
  };
  return {run,node,fields,create,setMatches:value=>{matches=value;}};
}

const a=app(),id=a.create();
a.fields.set('c_name','Иван Безтелефона');
a.fields.set('c_phone','');
a.node('#orderForm [name=c_noPhone]').checked=true;
a.run('saveOrder(false)');
assert.equal(a.run(`client(order('${id}').client).noPhone`),true);
assert.equal(a.run(`client(order('${id}').client).phone`),'');
assert.equal(a.run(`client(order('${id}').client).name`),'Иван Безтелефона');
assert.match(a.run(`clientPhoneField(client(order('${id}').client))`),/name="c_noPhone" checked/);
assert.doesNotMatch(a.run(`clientPhoneField(client(order('${id}').client))`),/type="tel"[^>]*required/);
assert.equal(a.run("dataOrders({},'безтелефона').length"),1,'orders remain searchable by client name');
a.run('bindColumnResizers=()=>{};bindColumnMenus=()=>{};bindPage=()=>{};bindMain()');
a.node('#globalSearch').oninput({target:{value:'безтелефона'}});
assert.match(a.node('#globalResults').innerHTML,/Иван Безтелефона/,'global client search finds a client without a phone');

a.run(`draft=structuredClone(order('${id}'));draft.clientData=structuredClone(client(draft.client));`);
a.node('#orderForm [name=c_noPhone]').checked=false;
a.run('saveOrder(false)');
assert.match(a.node('#formError').textContent,/Укажите телефон клиента/);
assert.equal(a.run(`client(order('${id}').client).noPhone`),true,'a failed save preserves the shared client');
a.fields.set('c_phone','+7 900 000-00-00');
a.run('saveOrder(false)');
assert.equal(a.run(`client(order('${id}').client).noPhone`),false);
assert.equal(a.run(`client(order('${id}').client).phone`),'+7 900 000-00-00');

a.run(`draft=structuredClone(order('${id}'));draft.clientData=structuredClone(client(draft.client));bindClientPhoneOptional();`);
a.node('#orderForm [name=c_noPhone]').checked=true;
a.node('#orderForm [name=c_noPhone]').onchange();
assert.equal(a.node('#orderForm [name=c_phone]').required,false);
assert.equal(a.node('#clientPhoneRequired').hidden,true);
assert.equal(a.run('draft.clientData.phone'),'+7 900 000-00-00','toggling retains a typed phone');
a.node('#orderForm [name=c_noPhone]').checked=false;
a.node('#orderForm [name=c_noPhone]').onchange();
assert.equal(a.node('#orderForm [name=c_phone]').required,true);
assert.equal(a.run('draft.clientData.noPhone'),false);

const b=app();
b.create();
b.fields.set('c_name','   ');
b.fields.set('c_phone','');
b.node('#orderForm [name=c_noPhone]').checked=true;
const count=b.run('S.orders.length');
b.run('saveOrder(false)');
assert.match(b.node('#formError').textContent,/Укажите фамилию/);
assert.equal(b.run('S.orders.length'),count,'name is required even without a phone');
b.run("client('c0').noPhone=true;");
const choice={dataset:{clientMatch:'c0'}};
b.setMatches([choice]);
b.run('bindClientMatchChoices()');
choice.onclick();
assert.equal(b.run('draft.clientData.noPhone'),true,'explicit client matching restores the saved checkbox');
assert.match(b.run("clientPhoneField({phone:'123',noPhone:false})"),/type="tel"[^>]*required/,'legacy clients require a phone by default');
console.log('PASS: optional client phone, required name, shared edit/match state, toggle preservation, and client-name search.');
