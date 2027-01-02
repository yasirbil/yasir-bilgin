const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),index=fs.readFileSync('index.html','utf8')
const ctx={URL,location:{href:'https://yasirbilgin.com/'},history:{replaceState(a,b,url){ctx.location.href=url.href}},searchResults:{classList:{add(){},remove(){}}},sitemapLoaded:true,sitemapPages:require('../assets/search-index.json').map(p=>({...p,breadcrumb:p.section,tags:p.tags||[]})),fullToggle:{checked:true},Response,Blob,DecompressionStream,fetch:async u=>new Response(fs.readFileSync('.'+u.split('?')[0]))}
const sharedSearch=fs.readFileSync('assets/site-search.js','utf8');
vm.runInNewContext('let searchGeneration=0; const updateUrl=true;\n'+
  sharedSearch.slice(sharedSearch.indexOf('function highlight('),sharedSearch.indexOf('function mount('))+
  sharedSearch.slice(sharedSearch.indexOf('function runSearch('),sharedSearch.indexOf('let debounceTimer')),ctx)
ctx.runSearch('caretaker')
ctx.loadBodies().then(()=>{
  assert(ctx.location.href.includes('full=1'))
  assert(ctx.searchResults.innerHTML.includes('noble-character'))
  assert(ctx.searchResults.innerHTML.includes('as a <mark>caretaker</mark>'))
  assert(!vm.runInNewContext('[...bodies.keys()].some(k=>k.includes("kalbin-zumrut-tepeleri-arama"))',ctx))
  ctx.runSearch('Gasprinsky')
  assert(ctx.searchResults.innerHTML.includes('global-awakening-enlightenment-movements.html'))
  console.time('common query')
  ctx.runSearch('the')
  console.timeEnd('common query')
  ctx.fullToggle.checked=false
  ctx.runSearch('caretaker')
  assert(!ctx.location.href.includes('full=1'))
})