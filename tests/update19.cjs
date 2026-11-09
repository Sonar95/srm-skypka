const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root={innerHTML:'',childNodes:[],querySelectorAll(){return []},replaceChildren(){}};
const c={window:{CONTRACTS:[],addEventListener(){}},document:{addEventListener(){},querySelector(s){return s==='#overlay'?root:null},querySelectorAll(){return []}},localStorage:{getItem(){return null},setItem(){}},structuredClone,console,TextEncoder,Blob,Date,Intl,setTimeout(){},clearTimeout(){},confirm(){return true}};
vm.createContext(c);
vm.runInContext(fs.readFileSync('dist/app.js','utf8').replace(/render\(\);\s*persist\(\);\s*$/,''),c);
const run=s=>vm.runInContext(s,c);

// All order forms no longer expose the unused document series field or draft button.
run(`modal=(title,body)=>{window.modalBody=body}`);
for(const type of ['buy','pledge','consign']){
  run(`newOrder('${type}')`);
  assert.doesNotMatch(c.window.modalBody,/Серия билета \/ договора/);
  assert.doesNotMatch(c.window.modalBody,/Сохранить черновик/);
}

// Schedules use a Monday-to-Sunday weekly calendar with live day/time status.
const schedule=run('schedulePage()');
assert.match(schedule,/Недельный календарь/);
assert.match(schedule,/schedule-week-preview/);
assert.match(schedule,/Работает сейчас|Не работает сейчас/);
run(`modal=(title,body)=>{window.modalBody=body};scheduleModal('admin')`);
assert.match(c.window.modalBody,/day1_enabled/);
assert.match(c.window.modalBody,/day7_enabled/);
assert.doesNotMatch(c.window.modalBody,/textarea name=\"schedule\"/);

// Resizer guides are always visible in the stylesheet.
const css=fs.readFileSync('dist/style.css','utf8');
assert.match(css,/\.resizable-table th \.column-resizer::after[\s\S]*background: #c9d6e8/);

console.log('PASS: order forms hide series and drafts, schedules use weekly calendars, and column guides stay visible.');
