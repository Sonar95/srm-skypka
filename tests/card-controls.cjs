const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const c={window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector(){return null}},localStorage:{getItem(){return null},setItem(){}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){},confirm(){throw Error('Native confirmation must not be used')}};
vm.createContext(c);const source=fs.readFileSync('dist/app.js','utf8');vm.runInContext(source.replace(/render\(\);\s*persist\(\);\s*$/,''),c);const run=s=>vm.runInContext(s,c);
run(`toast=message=>window.message=message;render=()=>{};closeModal=()=>{};openOrder=()=>{};confirmAction=(title,message,label,accept)=>window.accept=accept;`);
// Dirty exits require an explicit app confirmation. Cancelling preserves all state.
run(`window.exits=0;formDirty=false;requestDiscard(()=>window.exits++)`);assert.equal(c.window.exits,1);
run(`formDirty=true;requestDiscard(()=>window.exits++)`);assert.equal(c.window.exits,1);assert.equal(run('formDirty'),true);
c.window.accept();assert.equal(c.window.exits,2);assert.equal(run('formDirty'),false);
// Authorization, confirmation, stable accounting/client references and recovery.
const ledger=run('JSON.stringify(S.tx)'),clients=run('JSON.stringify(S.clients)'),bal=run('balance()'),originalNo=run("order('o0').no");
run(`window.accept=null;ui.employee='e0';deleteOrder('o0')`);assert.equal(c.window.accept,null);assert.equal(run(`S.orders.length`),12);
run(`ui.employee='admin';deleteOrder('o0')`);assert.equal(run(`S.orders.length`),12);c.window.accept();
assert.equal(run(`S.orders.some(o=>o.id==='o0')`),false);assert.equal(run(`order('o0').no`),originalNo);assert.equal(run(`S.deletedOrders.length`),1);
assert.equal(run('JSON.stringify(S.tx)'),ledger);assert.equal(run('JSON.stringify(S.clients)'),clients);assert.equal(run('balance()'),bal);assert.ok(run(`S.journal[0].action.startsWith('Удалена карточка')`));
run(`ui.employee='e0';restoreOrder('o0')`);assert.equal(run('S.deletedOrders.length'),1);
run(`ui.employee='admin';restoreOrder('o0');restoreOrder('o0')`);assert.equal(run(`S.orders.filter(o=>o.id==='o0').length`),1);assert.equal(run('S.deletedOrders.length'),0);assert.equal(run('JSON.stringify(S.tx)'),ledger);
run(`window.accept=null;S.transfers.push({order:'o0',status:'pending'});deleteOrder('o0')`);assert.equal(c.window.accept,null);assert.equal(run(`S.orders.length`),12);
// Labels wrap required marks with their text, for native and custom selects too.
assert.match(run(`field('Имя','name','','text',true)`),/<span class="field-label">Имя <span class="required"[^>]*>\*<\/span><\/span><input/);
assert.match(run(`selectField('Сотрудник','employee',[],'',true)`),/<span class="field-label">Сотрудник <span class="required"[^>]*>\*<\/span><\/span><select/);
assert.equal(run(`types.pledge`),'Комиссия');assert.doesNotMatch(source,/[Зз]алог/);
console.log('PASS: app exit confirmation, admin-only deletion/restoration, cash/client/history retention, transfer guard, inline required labels, commission terminology.');
