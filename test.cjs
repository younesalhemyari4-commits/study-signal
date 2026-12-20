const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const moduleScript=id=>html.match(new RegExp('<script id="'+id+'">([\\s\\S]*?)</script>'))[1];
const sandbox=vm.createContext({});
vm.runInContext(moduleScript('model')+';globalThis.api={classify,words,messages,digest,seed};',sandbox);
const {classify,words,messages,digest,seed}=sandbox.api;
const cases=[
  ['Please submit the lab report by Thursday.','Task'],
  ['Le cours est reporté à demain, salle B2.','Schedule'],
  ['هذا رابط ملف المحاضرة في الرياضيات.','Resource'],
  ['Merci beaucoup à tout le monde !','Chat'],
  ['Peut-être qu’il faut demander à quelqu’un.','Review'],
  ['Homework and class next week?','Review'],
  ['إرسَلوا الواجب قبل الثلاثاء','Task'],
  ['رابط','Review'],
  ['','Review'],
  ['Svp wach chi wahed 3ando le corrigé du TP Python ?','Resource request'],
  ['Wach les matrices kaynin flexamen ?','Review'],
  ['هل الجبر يدخل في الامتحان؟','Review'],
  ['Oui','Review'],
  ['Qui peut partager le PDF de ce chapitre ?','Resource request'],
  ['Voici le PDF du chapitre de programmation.','Resource']
];
for(const [s,want] of cases) assert.equal(classify(s).label,want,s);
assert.deepEqual(Array.from(words('Échéance إلى')),['echeance','الي']);
assert.equal(Object.values(seed).flat().length,66);
assert.equal(messages(' one\r\n   \n two ').join('|'),'one|two');
assert.equal(messages('msg\n'.repeat(101)).length,100);
assert.match(digest([{label:'Task',text:'exact original date 07/01'}]),/TASK\n• exact original date 07\/01/);
// DOM harness executes the application's actual handlers without network access.
class El{
  constructor(){this.children=[];this.value='';this.textContent='';this.ev={};}
  append(...a){this.children.push(...a)}
  replaceChildren(...a){this.children=a}
  addEventListener(name,cb){this.ev[name]=cb}
  setAttribute(){}
  focus(){this.focused=true}
  click(){if(this.onclick)this.onclick();else if(this.download)downloads++}
}
const ids=Object.fromEntries(['input','output','status','export','sample','darija','run','clear'].map(n=>['#'+n,new El()]));
let downloads=0,body='';
Object.assign(sandbox,{document:{querySelector:k=>ids[k],createElement:()=>new El()},Blob:class{constructor(p){body=p.join('')}},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL:()=>{}},setTimeout:fn=>fn()});
vm.runInContext(moduleScript('ui'),sandbox);
ids['#sample'].click();
assert.equal(ids['#output'].children.length,6);
assert.match(ids['#status'].textContent,/2 to review/);
const select=ids['#output'].children[0].children[2].children[0];select.value='Review';select.onchange();
assert.match(ids['#status'].textContent,/3 to review/);
ids['#export'].click();assert.equal(downloads,1);assert.match(body,/REVIEW\n• Le cours est reporté/);
ids['#input'].value='changed';ids['#input'].ev.input();assert.equal(ids['#export'].disabled,true);
ids['#clear'].click();assert.equal(ids['#input'].value,'');assert.equal(ids['#output'].children.length,0);assert.equal(ids['#input'].focused,true);
ids['#darija'].click();assert.equal(ids['#output'].children.length,4);assert.match(ids['#status'].textContent,/2 to review/);
console.log('PASS: 15 classification cases, normalization, seed size, input bounds, export, correction and reset workflows (Node DOM harness).');
