const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root={innerHTML:'',childNodes:[],querySelectorAll(){return []},replaceChildren(){}};
const c={window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector(s){return s==='#overlay'?root:null},querySelectorAll(){return []}},localStorage:{getItem(){return null},setItem(){}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){},confirm(){return true}};
vm.createContext(c);
vm.runInContext(fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,''),c);
const run=s=>vm.runInContext(s,c);

// Existing and newly created employees have a password-backed login field.
assert.equal(run(`JSON.stringify(S.employees.map(e=>e.password))`),JSON.stringify(['admin123','alexey123','daria123']));
run(`modal=(title,body)=>{window.modalBody=body};ui.setting='employees';settingEditor(1)`);
assert.match(c.window.modalBody,/name="password"/);
run(`switchUser()`);
assert.match(c.window.modalBody,/name="loginPassword"/);

// A saved 900 ₽ tariff stays numeric and is rendered into the commission form.
run(`S.tariffs.push({id:'tariff900',name:'900 ₽ / день',value:900});newOrder('pledge')`);
assert.match(c.window.modalBody,/value="900"/);
assert.equal(run(`tariffValue({value:'900'})`),900);
assert.equal(run(`tariffValue({value:'NaN'})`),0);

// Storage is available on buy, commission and consignment item forms.
for(const type of ['buy','pledge','consign']){
  run(`newOrder('${type}')`);
  assert.match(c.window.modalBody,/name="i0_storage"/,type+' storage field');
}

// Analytics reads the same deal transactions that appear in the cash ledger.
run(`ui.reportBranch='b0';ui.reportEmployee='';ui.periodFrom='2026-10-01';ui.periodTo='2026-10-31';S.tx.push({id:'analytics-test',date:'2026-10-31T12:00:00Z',branch:'b0',kind:'sell',label:'Продажа тестового товара',amount:5000,profit:2000,order:'o0',employee:'admin',parts:[{method:'cash',amount:5000}]})`);
const analytics=run(`analyticsPage()`);
assert.match(analytics,/5 000 ₽/);
assert.match(analytics,/2 000 ₽/);
assert.match(analytics,/>1<\/strong>/);
for(const token of ['analytics-kpi-grid','analytics-chart-card','analytics-funnel-card','analytics-summary-grid','analytics-table-card'])assert.ok(analytics.includes(token),`missing analytics UI ${token}`);
assert.doesNotMatch(analytics,/Invalid Date|NaN|undefined/);

// Salary payout uses only the payment rows as its amount input.
run(`S.salaryRuns.push({id:'salary-test',employee:'admin',branch:'b0',from:'2026-10-01',to:'2026-10-31',total:3000,paid:0,status:'approved'});paySalary('salary-test')`);
assert.doesNotMatch(c.window.modalBody,/Сумма выплаты \/ аванса/);
assert.match(c.window.modalBody,/id="paymentRows"/);

console.log('PASS: employee passwords, finite tariffs, storage on all order forms, analytics deal metrics, and single-source salary payout amount.');
