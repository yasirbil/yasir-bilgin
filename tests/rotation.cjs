const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const code=html.slice(html.indexOf('function showPicks'),html.indexOf('})();',html.indexOf('function showPicks')));
const urls=new Set(require('../assets/search-index.json').map(p=>new URL(p.url).pathname));
const questions=Array.from(html.matchAll(/class="inquiry" href="([^"]+)"/g),m=>m[1]);
const approved=require('../scripts/knowledge-editorial.json').approved;
const total=100+Object.keys(approved).length;
const reader=fs.readFileSync('assets/reader.js','utf8');
const routes=JSON.parse(reader.split('const paths = ')[1].split(';\n')[0]);
assert.equal(questions.length,total);
for(const p of Object.keys(approved))assert(questions.includes(p));
assert(html.includes(`Explore ${total-3} more questions`));
assert.equal(routes.length,20);
assert.equal(new Set(routes.flatMap(r=>r.links)).size,80);
for(const link of questions.concat(routes.flatMap(r=>r.links)))assert(urls.has(link),link);
function section(n,k){
 const items=Array.from({length:n},(_,i)=>i);
 const group=children=>({children,replaceChildren(...a){this.children=a}});
 const featured=group(items.slice(0,k)),rest=group(items.slice(k));
 return {children:[null,featured],querySelector:()=>rest,check(){
   assert.equal(featured.children.length,k);
   assert.equal(new Set([...featured.children,...rest.children]).size,n);
   return featured.children;
 }};
}
const counts=new Map(),weeks=new Set();
let previous;
for(let i=0;i<total;i++){
 const date=new Date(2026,11,14+i,12);
 const sections={questions:section(total,3),weekly:section(20,2),'signature-rotation':section(24,3)};
 vm.runInNewContext(code,{Date:class extends Date{constructor(){super(date)}},document:{getElementById:id=>sections[id]}});
 for(const q of sections.questions.check())counts.set(q,(counts.get(q)||0)+1);
 const pair=sections.weekly.check();
 if(i<70)pair.forEach(n=>weeks.add(n));
 if(i%7)assert.deepEqual(pair,previous);
 else assert.notDeepEqual(pair,previous);
 previous=pair;
}
assert.equal(counts.size,total);
assert.equal(weeks.size,20);
for(const n of counts.values())assert.equal(n,3);
console.log(total+' days and 20 paths verified');
