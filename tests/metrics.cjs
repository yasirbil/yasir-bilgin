const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
function visit(choice,hash='',privacy=false,nested=false){
 const storage=new Map([['yb.analytics.v1',choice]]),listeners={},scripts=[];
 const element=()=>({children:[],append(...items){this.children.push(...items)},replaceChildren(...items){this.children=items},attachShadow(){return ui}});
 const panel=element(),settings=element(),msg=element(),ui={querySelector:k=>k==='aside'?panel:k==='p'?msg:settings};
 const ctx={document:{documentElement:{lang:'en'},head:{append:s=>scripts.push(s)},body:element(),referrer:'https://example.com/?q=PRIVATE',createElement:element,getElementById:k=>k==='main-content'?{getBoundingClientRect:()=>({top:-750,height:1000,bottom:250})}:null,querySelector:()=>null},
   location:{origin:'https://yasirbilgin.com',pathname:'/life/a.html',hash,search:'?q=PRIVATE'},history:{replaceState(){}},navigator:{globalPrivacyControl:privacy},
   localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},URL,Set,innerHeight:200,requestAnimationFrame:f=>f(),setTimeout:f=>f(),clearTimeout(){}};
 if(nested){
   const pane={...element(),id:'content-area',addEventListener:(k,f)=>listeners['pane'+k]=f,getBoundingClientRect:()=>({top:100,bottom:500})};
   const part={id:'part-2',getBoundingClientRect:()=>({top:-480,height:1000,bottom:520})};
   const main={parentElement:pane,querySelector:s=>s.includes('~')?null:part};
   ctx.document.querySelector=s=>s.startsWith('#content-area')?main:null;
   ctx.document.getElementById=k=>k==='main-content'?main:null;
 }
 ctx.self=ctx.top=ctx.window=ctx;
 ctx.addEventListener=ctx.document.addEventListener=(k,f)=>listeners[k]=f;
 vm.runInNewContext(fs.readFileSync('assets/metrics.js','utf8'),ctx);
 return {ctx,scripts,panel,listeners,settings,events:()=>Array.from(ctx.dataLayer||[]).filter(a=>a[0]==='event').map(a=>a[1])};
}
for(const v of [visit('no'),visit('yes','#yb-internal'),visit('yes','',true),visit(null)]){
 assert.equal(v.scripts.length,0);assert.equal(v.events().length,0)
}
const v=visit(null);
const choose=name=>v.panel.children.find(b=>b.textContent===name).onclick();
choose('Allow');
assert.equal(v.scripts.length,1);
const l=v.listeners;
for(const kind of ['.work','.inquiry','.search-result-item','route']){
 const a={origin:v.ctx.location.origin,pathname:'/faith/b.html',matches:s=>s===kind,closest:s=>s==='a[href]'?a:kind==='route'&&s.includes('yb-reading')?{}:null,dataset:{route:'Example',step:'2'}};
 l.click({target:a});
}
l['yb-search']({detail:{count:5,full:true}});
l['yb-share']({detail:'copy'});
l.scroll();l.scroll();
assert.deepEqual(v.events(),['page_view','signature_work_click','question_click','search_result_click','reading_path_click','site_search','share',...Array(4).fill('reading_depth')]);
assert(!JSON.stringify(v.ctx.dataLayer).includes('PRIVATE'));
v.settings.onclick();choose('Decline');l['yb-share']({detail:'link'});assert.equal(v.events().length,11);
console.log('Consent, exclusions, event payloads, revocation and scroll deduplication passed');

const guide=visit('yes','',false,true);
guide.listeners.panescroll();guide.listeners.panescroll();
assert.equal(guide.events().filter(k=>k==='reading_depth').length,4);
assert(JSON.stringify(guide.ctx.dataLayer).includes('part-2'));
