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
vm.runInNewContext(index.slice(index.indexOf('function highlight('),index.indexOf('let debounceTimer')),ctx);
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
vm.runInNewContext(reader.slice(reader.indexOf('const paths ='),reader.indexOf('function link('))+'this.routes=paths;',tools);
const pages=ctx.sitemapPages.map(p=>({...p,path:new URL(p.url).pathname}));
for(const route of tools.routes){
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

const panels=new Set([...atlas.matchAll(/class="panel" id="([^"]+)"/g)].map(m=>m[1]));
assert.equal(panels.size,1960);
assert.equal((atlas.match(/<template id="store-/g)||[]).length,50);
for(const {value} of picker.options){
  if(!value) continue;
  for(let k=0;k<40;k++)assert(panels.has(value+(value.startsWith('s')?'-':'')+k));
}
console.log('All 1960 atlas panel IDs present');
