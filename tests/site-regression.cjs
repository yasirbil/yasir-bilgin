const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const index = fs.readFileSync('index.html','utf8');
const atlas = fs.readFileSync('faith/quran-and-hadith/kuran-ilimleri-atlasi.html','utf8').replace(
 /<template id="(store-[^"]+)" data-pack="\/([^"]+)"><\/template>/g,
 (_,id,file)=>'<template id="'+id+'">'+JSON.parse(fs.readFileSync(file,'utf8'))[id]+'</template>');
const ctx = {
  URL, location:{href:'https://yasirbilgin.com/'},
  history:{replaceState(_,__,url){ctx.location.href=url.href}},
  searchResults:{classList:{add(){},remove(){}}},
  sitemapLoaded:true,
  sitemapPages:JSON.parse(fs.readFileSync('assets/search-index.json')).map(p=>({...p,breadcrumb:p.section,tags:p.tags||[]}))
};
const sharedSearch=fs.readFileSync('assets/site-search.js','utf8');
vm.runInNewContext('let searchGeneration=0; const updateUrl=true;\n'+
  sharedSearch.slice(sharedSearch.indexOf('function highlight('),sharedSearch.indexOf('function mount('))+
  sharedSearch.slice(sharedSearch.indexOf('function runSearch('),sharedSearch.indexOf('let debounceTimer')),ctx);
function search(q){
  ctx.runSearch(q);
  assert.equal(new URL(ctx.location.href).searchParams.get('q'),q || null);
  return ctx.searchResults.innerHTML.replace(/<\/?mark>/g,'');
}
assert(search('gulen').includes('Gülen'));
assert(search('Kuran ilimleri atlası').includes('Kur’an İlimleri Atlası'));
assert.equal(ctx.foldSearch('Gülen'),ctx.foldSearch('gulen'));
const expected=ctx.sitemapPages.filter(p=>[p.title,...p.tags].some(s=>ctx.foldSearch(s).includes('a')));
assert(expected.length>12);
assert.equal(search('a').split('class="search-result-item"').length-1,expected.length);
assert(search('every enduring home').includes('Global Home Design Philosophies'));
assert(search('atlas kuran').includes('Kur’an İlimleri Atlası'));
assert(search('quran ilimleri').includes('Kur’an İlimleri Atlası'));
assert.equal(ctx.rankPages(ctx.sitemapPages,'kuran ilimleri atlasi')[0].title,'Kur’an İlimleri Atlası');
assert(search('gulen').includes('result-summary'));
assert.equal(ctx.highlight('Gülen','gulen'),'<mark>Gülen</mark>');
assert.equal(ctx.highlight('<p>','x'),'&lt;p&gt;');
assert.equal(search(''),'');
const picker={options:Array.from(atlas.matchAll(/<option[^>]*value="([^"]+)"/g),m=>({value:m[1]}))};
for (const id of ['s67','f','i']){
  const panelId=id+(id.startsWith('s')?'-':'')+'0';
  const radio={name:'surah',id,dispatchEvent(){}};
  const view={id:'v'+id,querySelectorAll(){return []},querySelector(){return null}};
  for(const key of [id,view.id,panelId]) assert(atlas.includes('id="'+key+'"'),key);
  const panel={closest:()=>view,classList:{contains:()=>true,add(){}}};
  const elements={surepick:picker,[panelId]:panel,[id]:radio};
  const context={activateView:key=>assert.equal(key,id),document:{getElementById:key=>elements[key]},window:{innerWidth:1200},Event,location:{protocol:'about:'}};
  vm.runInNewContext(atlas.slice(atlas.indexOf('function showPanel('),atlas.indexOf("document.addEventListener('click'",atlas.indexOf('function showPanel('))),context);
  assert(context.showPanel(panelId,true));
  assert.equal(picker.value,id);
  assert(radio.checked);
}
console.log('Search and atlas state tests passed');

const reader=fs.readFileSync('assets/reader.js','utf8');
const tools={};
vm.runInNewContext(reader.slice(reader.indexOf('const paths ='),reader.indexOf('function link('))+'this.routes=paths;this.catalog=topicCatalog;this.themes=readingThemes;',tools);
const pages=ctx.sitemapPages.map(p=>({...p,path:new URL(p.url).pathname}));
assert.equal(tools.routes.length,20);
const readingCards=index.slice(index.indexOf('id="reading-paths"'),index.indexOf('</section>',index.indexOf('id="reading-paths"')));
for(const route of tools.routes){
  assert(route.links.length>=4);
  assert.equal(new Set(route.links).size,route.links.length);
  const offset=readingCards.indexOf('<h3>'+route.name+'</h3>');
  assert(offset>=0,route.name);
  const card=readingCards.slice(offset,readingCards.indexOf('</ol>',offset));
  assert.deepEqual(Array.from(card.matchAll(/href="([^"]+)"/g),m=>m[1]),Array.from(route.links));
  for(const [n,path] of route.links.entries()){
    assert(index.includes('href="'+path+'"'));
    const current=pages.find(p=>p.path===path);
    assert(current);
    const next=route.links[n+1];
    const picks=tools.related(current,pages,next);
    assert(picks.length<=3);
    assert(picks.every(p=>p.path!==current.path && p.path!==next));
  }
}
console.log('Reading paths and related articles passed');

// The same curated graph powers the homepage and every article's suggestions.
const known=new Set(pages.map(p=>p.path));

const signature=index.slice(index.indexOf('id="signature"'),index.indexOf('</section>',index.indexOf('id="signature"')));
const signaturePaths=Array.from(signature.matchAll(/class="work" href="([^"]+)"/g),m=>m[1]);
assert.equal(signaturePaths.length,24);
assert.equal(new Set(signaturePaths).size,24);
assert(signaturePaths.every(path=>known.has(path)));
assert.equal(signature.slice(0,signature.indexOf('<details>')).match(/class="work"/g).length,3);
assert(signature.includes('Explore 21 more signature works'));
// Execute the actual inline rotation with fresh DOM stand-ins for each local date.
const rotationStart=index.indexOf('function showPicks(');
const rotationScript=index.slice(index.lastIndexOf('<script>',rotationStart)+8,index.indexOf('</script>',rotationStart));
function signatureAt(offset){
  const group=items=>({children:items,replaceChildren(...children){this.children=children}});
  const rotation=(items,n)=>{const featured=group(items.slice(0,n)),rest=group(items.slice(n));return {children:[{},featured],querySelector:()=>rest}};
  const signature=rotation(signaturePaths,3);
  const sections={'signature-rotation':signature,questions:rotation(Array.from({length:100},(_,i)=>i),3),weekly:rotation(Array.from({length:20},(_,i)=>i),2)};
  class FixedDate extends Date{constructor(){super(2026,11,14+offset,12)}}
  vm.runInNewContext(rotationScript,{Date:FixedDate,document:{getElementById:id=>sections[id]}});
  const active=signature.children[1].children;
  const rest=signature.querySelector().children;
  assert.equal(active.length,3);
  assert.equal(rest.length,21);
  assert.equal(new Set([...active,...rest]).size,24);
  return active;
}
for(let week=-1;week<=8;week++){
  const start=((week*3)%24+24)%24;
  const expected=signaturePaths.slice(start,start+3);
  assert.deepEqual(signatureAt(week*7),expected);
  assert.deepEqual(signatureAt(week*7+6),expected);
}
assert.equal(new Set(Array.from({length:8},(_,i)=>signatureAt(i*7)).flat()).size,24);
console.log('Signature Works: 24 valid works; eight weekly sets; no duplicates or midweek changes');

assert.equal(tools.catalog.length,50);
for (const [name,question,...links] of tools.catalog){
  assert(links.length>=4,name);
  assert.equal(new Set(links.map(link=>link[0])).size,links.length,name);
  assert(links.every(link=>known.has(link[0])),name);
}
for(const [name,...links] of tools.themes)assert(links.every(path=>known.has(path)),name);
let interdisciplinary=0;
for(const current of pages){
  const hits=tools.connections(current,pages);
  assert(hits.length>0 && hits.length<=3,current.path);
  assert.equal(new Set(hits.map(h=>h.p.path)).size,hits.length);
  assert(hits.every(h=>known.has(h.p.path) && h.p.path!==current.path && h.reason.length>0));
  if(hits.some(h=>h.curated && !h.same))interdisciplinary++;
  assert(!tools.connections(current,pages,hits[0].p.path).some(h=>h.p.path===hits[0].p.path));
}
assert(interdisciplinary>=100);
const pilot=pages.find(p=>p.path==='/atlas/global-history/global-awakening-enlightenment-movements.html');
assert(pilot);
assert(tools.routes.find(r=>r.name==='Reading a civilization').links.includes(pilot.path));
for(const name of ['Change','Identity','Learning','Power'])assert(tools.catalog.find(r=>r[0]===name).slice(2).some(([p])=>p===pilot.path));
const pilotHits=tools.connections(pilot,pages);
assert(pilotHits.some(h=>h.reason==='Editorial connection'));
const reciprocal=pages.filter(p=>tools.connections(p,pages).some(h=>h.p.path===pilot.path&&h.reason==='Editorial connection'));
assert(reciprocal.length>=1,'Pilot must be discoverable from an editorial peer');
console.log('Pilot editorial connections verified in both directions');
const therapy=tools.connections(pages.find(p=>p.path==='/life/family/family-therapy.html'),pages);
assert(therapy.some(h=>h.p.path==='/life/family/family-of-origin-guide.html' || h.p.path==='/life/family/family-workshops-trainer-guide.html'));
console.log('All articles have explained, distinct connections; interdisciplinary coverage:',interdisciplinary);


const panels=new Set([...atlas.matchAll(/class="panel" id="([^"]+)"/g)].map(m=>m[1]));
assert.equal(panels.size,1960);
assert.equal((atlas.match(/<template id="store-/g)||[]).length,50);
for(const {value} of picker.options){
  if(!value) continue;
  for(let k=0;k<40;k++)assert(panels.has(value+(value.startsWith('s')?'-':'')+k));
}
console.log('All 1960 atlas panel IDs present');

// The error recovery page must use the same metadata search and return all results.
const errorPage = fs.readFileSync('404.html','utf8');
const errorCtx = {sitemapPages:ctx.sitemapPages, sitemapLoaded:true, searchResults:{classList:{add(){},remove(){}}}};
vm.runInNewContext(errorPage.slice(errorPage.indexOf('function highlight('),errorPage.indexOf('let debounceTimer')),errorCtx);
for (const query of ['gulen', 'Kuran ilimleri atlası', 'quran ilimleri', 'a', 'every enduring home']) {
  const term=ctx.foldSearch(query);
  const expected=ctx.rankPages(ctx.sitemapPages,term).map(p=>p.url);
  const actual=errorCtx.rankPages(ctx.sitemapPages,term).map(p=>p.url);
  assert.deepEqual(Array.from(actual),Array.from(expected),query);
  errorCtx.runSearch(query);
  assert.equal((errorCtx.searchResults.innerHTML.match(/class="search-result-item"/g)||[]).length,expected.length,query);
}
assert.equal(errorCtx.highlight('<p>','x'),'&lt;p&gt;');
console.log('404 recovery search matches homepage metadata ranking');
