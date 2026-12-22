const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs');
function visit(choice,hash='',privacy=false,nested=false,oldChoice=null){
 const storage=new Map([['yb.analytics.v2',choice],['yb.analytics.v1',oldChoice]]),listeners={},scripts=[],intervals=[];
 let clock=100000; class TestDate extends Date{static now(){return clock}}
 const element=()=>({children:[],setAttribute(k,v){this[k]=v},append(...items){this.children.push(...items)},replaceChildren(...items){this.children=items},attachShadow(){return ui}});
 const panel={...element(),hidden:true},settings=element(),msg=element(),ui={querySelector:k=>k==='aside'?panel:k==='p'?msg:settings};
 const ctx={document:{documentElement:{lang:'en'},head:{append:s=>scripts.push(s)},body:element(),referrer:'https://example.com/?q=PRIVATE',createElement:element,getElementById:k=>k==='main-content'?{getBoundingClientRect:()=>({top:-750,height:1000,bottom:250})}:null,querySelector:()=>null},
   location:{origin:'https://yasirbilgin.com',pathname:'/life/a.html',hash,search:'?q=PRIVATE'},history:{replaceState(){}},navigator:{globalPrivacyControl:privacy},
   localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},URL,Set,Date:TestDate,innerHeight:200,requestAnimationFrame:f=>f(),setTimeout:f=>f(),clearTimeout(){},setInterval:f=>intervals.push(f)};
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
 return {ctx,scripts,panel,listeners,settings,advance:(seconds)=>{for(let n=0;n<seconds;n+=5){clock+=5000;for(const f of intervals)f()}},events:()=>Array.from(ctx.dataLayer||[]).filter(a=>a[0]==='event').map(a=>a[1])};
}
for(const v of [visit('no'),visit('yes','#yb-internal'),visit('yes','',true),visit(null)]){
 assert.equal(v.scripts.length,0);assert.equal(v.events().length,0)
}
const v=visit(null);
const analyticsRegion=v.ctx.document.body.children.find(el=>el.id==='yb-metrics');
assert.equal(analyticsRegion.role,'region');
assert.equal(analyticsRegion['aria-label'],'Analytics preferences');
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

const engagement=visit('yes'),click=engagement.listeners.click;
const link={origin:engagement.ctx.location.origin,pathname:'/faith/b.html',matches:()=>false,
  closest:s=>s==='a[href]'?link:s.includes('yb-reading')?{}:null,
  dataset:{relatedKind:'concept',relatedConcept:'Feedback'}};
click({target:link});
const map={dataset:{mapAction:'follow_connection',mapPath:'/tech/observability/datadog.html',mapConcept:'Evidence'},closest:s=>s==='[data-map-action]'?map:null};
click({target:map});
engagement.listeners['yb-map-select']({detail:'Feedback'});
assert.deepEqual(engagement.events(),['page_view','related_article_click','knowledge_map_click','knowledge_map_click']);
let payloads=()=>Array.from(engagement.ctx.dataLayer).filter(a=>a[0]==='event').map(a=>[a[1],a[2]]);
assert.equal(payloads()[1][1].connection_kind,'concept');
assert.equal(payloads()[2][1].article_path,'/tech/observability/datadog.html');
engagement.advance(30);
assert.deepEqual(payloads().filter(a=>a[0]==='reading_time').map(a=>a[1].active_seconds),[30]);
engagement.ctx.document.hidden=true;engagement.listeners.visibilitychange();engagement.advance(120);
assert.equal(engagement.events().filter(k=>k==='reading_time').length,1);
engagement.ctx.document.hidden=false;engagement.listeners.visibilitychange();engagement.advance(30);
assert.deepEqual(payloads().filter(a=>a[0]==='reading_time').map(a=>a[1].active_seconds),[30,60]);
engagement.advance(60); // last interaction was 90 seconds ago
assert.deepEqual(payloads().filter(a=>a[0]==='reading_time').map(a=>a[1].active_seconds),[30,60,120]);
engagement.advance(240); // idle time must not count
assert.equal(engagement.events().filter(k=>k==='reading_time').length,3);
engagement.settings.onclick();engagement.panel.children.find(b=>b.textContent==='Decline').onclick();
engagement.listeners.pointerdown();engagement.advance(60);click({target:link});
assert.equal(engagement.events().filter(k=>k==='reading_time').length,3);
assert.equal(engagement.events().filter(k=>k==='related_article_click').length,1);
for(const v of [visit('no'),visit('yes','#yb-internal'),visit('yes','',true),visit(null)]){v.advance(120);assert.equal(v.events().length,0)}
assert(!JSON.stringify(engagement.ctx.dataLayer).includes('PRIVATE'));
console.log('Related links, graph actions, active reading time, idle/hidden exclusions and consent passed');

const priorOptIn=visit(null,'',false,false,'yes');
assert.equal(priorOptIn.scripts.length,0);assert.equal(priorOptIn.events().length,0);
assert(priorOptIn.panel.children.some(b=>b.textContent==='Allow'));
const priorDecline=visit(null,'',false,false,'no');
assert.equal(priorDecline.scripts.length,0);assert.equal(priorDecline.events().length,0);
assert.equal(priorDecline.panel.hidden,true);
console.log('Updated consent required; previous decline preserved');

const editorial=visit('yes');
const editorialLink={origin:editorial.ctx.location.origin,pathname:'/faith/b.html',matches:()=>false,
  closest:s=>s==='a[href]'?editorialLink:s.includes('.yb-reading-links')?{}:null,
  dataset:{relatedKind:'editorial'}};
editorial.listeners.click({target:editorialLink});
assert.deepEqual(editorial.events(),['page_view','related_article_click']);
assert(Array.from(editorial.ctx.dataLayer).some(a=>a[0]==='event'&&a[2]?.connection_kind==='editorial'));

const signature=visit('yes');
for(const archive of [false,true]){
  const a={origin:signature.ctx.location.origin,pathname:'/faith/b.html',matches:s=>s==='.work',
    closest:s=>s==='a[href]'?a:s==='details'&&archive?{}:null,dataset:{}};
  signature.listeners.click({target:a});
}
const signaturePayloads=Array.from(signature.ctx.dataLayer).filter(a=>a[0]==='event'&&a[1]==='signature_work_click');
assert.deepEqual(signaturePayloads.map(a=>a[2].placement),['featured','collection']);
