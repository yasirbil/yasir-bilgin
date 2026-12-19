(() => {
  'use strict';
  const paths = [
  {
    "name": "From knowledge to wisdom",
    "links": [
      "/atlas/universal-principles/universal-principles.html",
      "/atlas/mental-models/reality-wisdom-loop.html",
      "/spirit/spiritual-growth/afaq-enfus-wisdom-formation.html"
    ]
  },
  {
    "name": "From intention to character",
    "links": [
      "/spirit/moral-psychology/worship-ego-nearness.html",
      "/spirit/ahlak-and-virtue/noble-character.html",
      "/spirit/moral-psychology/muhasebe.html"
    ]
  }
];
  const pref = 'yb.reading.enabled', bookmark = 'yb.reading.last';
  const concepts = [
    ['wisdom','hikmet','knowledge','marifet','dikw'],
    ['character','virtue','ahlak','ahlâk','muhasebe','ego'],
    ['worship','prayer','ibadet','namaz','dua'],
    ['quran','kuran','tefsir','tafsir','surah'],
    ['civilization','medeniyet','history','tarih'],
    ['sufism','tasavvuf','spiritual','maneviyat'],
    ['kubernetes','devops','sre','observability']
  ];
  function related(current, pages, skip) {
    function features(p) {
      const tokens = new Set([p.title,...(p.tags || [])].join(' ').toLowerCase()
        .replace(/[’']/g,'').split(/[^\p{L}]+/u));
      return concepts.map(group => group.some(t => tokens.has(t)));
    }
    const source = features(current);
    return pages.filter(p => p.path !== current.path && p.path !== skip).map(p => {
      const shared = features(p).filter((active,k) => active && source[k]).length;
      const tags = (p.tags || []).filter(t => current.tags?.includes(t)).length;
      const same = p.section === current.section;
      const score = tags*6 + shared*4 + (same && p.subsec && p.subsec===current.subsec ? 2 : 0);
      return {p,score};
    }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.p);
  }
  function link(p, label) {
    const a=document.createElement('a');
    a.href=p.path;
    a.textContent=label + p.title.replace(/&amp;/g,'&');
    return a;
  }
  function installShelf(pages,current,home) {
    const tr=document.documentElement.lang.startsWith('tr');
    const t=(en,tu)=>tr?tu:en;
    const key='yb.library.v1', prefKey='yb.display.v1';
    const root=document.documentElement;
    const host=document.createElement('div');
    host.id='yb-shelf';
    const ui=host.attachShadow({mode:'open'});
    ui.innerHTML=`
      <style>
        :host{all:initial;position:fixed;right:clamp(12px,2vw,28px);bottom:calc(14px + env(safe-area-inset-bottom));z-index:2147483644;font:15px/1.45 system-ui;color:#183d35}
        *{box-sizing:border-box}
        button,input{font:inherit;color:inherit}
        button{cursor:pointer;min-height:42px;padding:8px 12px;border:1px solid #a5bcb0;background:transparent;border-radius:10px}
        button:hover{border-color:currentColor}
        button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #c48d37;outline-offset:2px}
        #launch,button[aria-pressed=true]{background:#17483d;color:white;border-color:#386257}
        #launch{box-shadow:0 3px 16px #0002;border-radius:24px;font-weight:600;padding:10px 17px}
        dialog{position:fixed;inset:auto clamp(10px,2vw,28px) calc(12px + env(safe-area-inset-bottom)) auto;margin:0;width:min(390px,calc(100vw - 20px));max-width:none;max-height:85dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #a5bcb0;border-radius:18px;background:#fffdf7;color:#173e35;padding:18px;box-shadow:0 10px 40px #0003}
        dialog::backdrop{background:#091c1938}
        dialog[data-color=night]{background:#15241f;color:#f4ecda;color-scheme:dark}
        dialog[data-color=sepia]{background:#f8ebce;color:#483421}
        h2{font:600 23px Georgia,serif;margin:0}
        h3{font-size:16px;margin:16px 0 6px}
        .row,li{display:flex;align-items:center;gap:7px;justify-content:space-between}
        .group{display:flex;gap:6px;flex-wrap:wrap}
        .group button{flex:1;padding-inline:6px}
        #save,#focus,input{width:100%;margin-top:10px}
        input{background:transparent;padding:9px;border:1px solid #a5bcb0;border-radius:8px}
        small{display:block;margin:7px 0;font-size:13px}
        ul{list-style:none;margin:0;padding:0}
        li{border-top:1px solid #81988966;padding:8px 0;font-size:14px}
        li a{color:inherit;text-underline-offset:3px;overflow-wrap:anywhere}
        li button{min-width:40px}
        #status:empty{display:none}
        @media print{:host{display:none!important}}
      </style>
      <button id="launch" aria-haspopup="dialog"></button>
      <dialog aria-labelledby="title">
        <div class="row"><h2 id="title">${t('My Library','Kütüphanem')}</h2><button id="close" aria-label="${t('Close','Kapat')}">✕</button></div>
        <div id="options">
          <button id="save"></button>
          <h3>${t('Text size','Yazı boyutu')}</h3>
          <div class="group" id="sizes"></div>
          <h3>${t('Page theme','Sayfa teması')}</h3>
          <div class="group" id="themes"></div>
          <button id="focus"></button>
        </div>
        <h3 id="total"></h3>
        <small>${t('Saved only in this browser.','Yalnızca bu tarayıcıya kaydedilir.')}</small>
        <input type="search" aria-label="${t('Search favorites','Favorilerde ara')}" placeholder="${t('Search favorites…','Favorilerde ara…')}">
        <p id="status" role="status"></p>
        <ul></ul>
      </dialog>`;
    document.body.append(host);
    const $=s=>ui.querySelector(s);
    const modal=$('dialog'), launch=$('#launch'), search=$('input');
    $('#options').hidden=!!home;
    const style=document.createElement('style');
    style.textContent=`
      @media screen {
        html.yb-focus .ynb-nav,html.yb-focus .ynb-breadcrumb,html.yb-focus .yb-reading{display:none!important}
        html.yb-focus body{padding-top:0!important}
        html[data-yb-size] #main-content :is(p,li,blockquote,.card-core,.section-inner,.collector-prompt,.nuance-box):not(nav *,button *,footer *,svg *){font-size:var(--yb-size)!important;line-height:1.7!important}
        html[data-yb-color="night"]{--yb-paper:#15201e;--yb-ink:#eeeade;--yb-link:#a4dbc8;--yb-rule:#50615a;color-scheme:dark}
        html[data-yb-color="sepia"]{--yb-paper:#f5e8ca;--yb-ink:#473422;--yb-link:#6a4118;--yb-rule:#bba780;color-scheme:light}
        html[data-yb-color],html[data-yb-color] body,html[data-yb-color] #main-content,
        html[data-yb-color] #main-content :is(article,section,header,footer,aside,main,.virtue-card,.card-core,.section-content,.section-inner,.view,.panel,.intro,.mushaf,.switch,.article-body,.card,.note,.content,.collector-prompt,.nuance-box,.card-header,.toolbar,.hero,.wrap,.container,.pref-body,.major-section,.yb-reading,p,blockquote,table,tr,th,td,ul,ol,li,details,summary,pre,code,button,select,input,textarea,h1,h2,h3,h4,h5,h6):not(svg *,figure *,[role="img"] *) {
          background-color:var(--yb-paper)!important;color:var(--yb-ink)!important;border-color:var(--yb-rule)!important
        }
        html[data-yb-color] #main-content :is(h1,h2,h3,header,.hero,.card-header){background-image:none!important;-webkit-text-fill-color:currentColor!important}
        html[data-yb-color] #main-content :is(p,li,h1,h2,h3,h4,.card-header,.mushaf,.panel,.section-inner,.switch,.hero) :is(span,strong,em,small,label,b,i):not(svg *,figure *){color:inherit!important;background-color:transparent!important}
        html[data-yb-color] #main-content :is(.card-title,.card-arabic,.card-number,.card-body,.section-toggle,.pref-tagline,.intro,.hero-sub){color:var(--yb-ink)!important;background:var(--yb-paper)!important}
        html[data-yb-color] #main-content a{color:var(--yb-link)!important;text-decoration:underline}
        html[data-yb-color] #main-content :is(.active,[aria-current="true"],button:hover){color:var(--yb-paper)!important;background:var(--yb-ink)!important}
      }
      @media print{#yb-shelf{display:none!important}}
    `;
    if(current) document.head.append(style);
    const read=(k,def)=>{try{return JSON.parse(localStorage.getItem(k))??def}catch{return def}};
    function write(k,data){
      try{localStorage.setItem(k,JSON.stringify(data));$('#status').textContent='';return true}
      catch{$('#status').textContent=t('Could not save. Check browser storage.','Kaydedilemedi. Tarayıcı depolamasını kontrol edin.');return false}
    }
    const sizes=['16','100','21','24'];
    const themes=['original','sepia','night'];
    let size='100',color='original',focused=false;
    function choices(id,values,names,select){
      values.forEach((value,k)=>{
        const btn=document.createElement('button');
        btn.textContent=names[k];
        btn.dataset.value=value;
        btn.onclick=()=>{select(value);write(prefKey,{size,color});apply()};
        $(id).append(btn);
      });
    }
    choices('#sizes',sizes,['16 px',t('Default','Normal'),'21 px','24 px'],v=>size=v);
    choices('#themes',themes,[t('Original','Özgün'),t('Sepia','Sepya'),t('Night','Gece')],v=>color=v);
    function apply(){
      if(!current) return;
      if(size==='100'){delete root.dataset.ybSize;root.style.removeProperty('--yb-size')}
      else{
        root.dataset.ybSize=size;
        root.style.setProperty('--yb-size',size+'px');
      }
      if(color==='original') delete root.dataset.ybColor;
      else root.dataset.ybColor=color;
      modal.dataset.color=color;
      for(const b of ui.querySelectorAll('button[data-value]')){
        b.setAttribute('aria-pressed',String([size,color].includes(b.dataset.value)));
      }
    }
    function syncDisplay(){
      const prefs=read(prefKey,{});
      size=sizes.includes(prefs.size)?prefs.size:'100';
      color=themes.includes(prefs.color)?prefs.color:'original';
      apply();
    }
    function focusMode(on){
      focused=on;
      root.classList.toggle('yb-focus',on);
      $('#focus').textContent=on?t('Exit focus mode','Odaktan çık'):t('Focus mode','Odak modu');
      $('#focus').setAttribute('aria-pressed',String(on));
      launch.textContent=home?t('☆ My Library','☆ Kütüphanem'):on?t('Aa · Focus','Aa · Odak'):t('Aa · Library','Aa · Kitaplık');
    }
    $('#focus').onclick=()=>{focusMode(!focused);modal.close()};
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && focused && !modal.open) focusMode(false);
    });
    const catalog=new Map(pages.map(p=>[p.path,p]));
    function saved(){
      const data=read(key,[]);
      return Array.isArray(data)?[...new Set(data.filter(path=>typeof path==='string'))]:[];
    }
    function toggle(path){
      const items=saved();
      if(write(key,items.includes(path)?items.filter(v=>v!==path):[path,...items])) render();
    }
    function render(){
      const items=saved().map(path=>catalog.get(path)).filter(Boolean);
      if(current){
        const on=items.includes(current);
        $('#save').textContent=on?t('★ Saved · Remove','★ Kaydedildi · Kaldır'):t('☆ Add to favorites','☆ Favorilere ekle');
        $('#save').setAttribute('aria-pressed',String(on));
      }
      const fold=s=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ı/g,'i').replace(/['’]/g,'');
      const q=fold(search.value.trim());
      const matches=items.filter(p=>fold([p.title,p.section,...(p.tags||[])].join(' ')).includes(q));
      $('#total').textContent=t('Favorites','Favoriler')+' ('+items.length+')';
      search.hidden=!items.length;
      const list=$('ul');
      list.replaceChildren();
      if(!matches.length){
        list.textContent=items.length?t('No matches.','Eşleşme bulunamadı.'):t('Open an article and choose Aa · Library to save it here.','Bir yazıda Aa · Kitaplık menüsünden favorilere ekleyin.');
      }
      for(const p of matches){
        const row=document.createElement('li');
        const remove=document.createElement('button');
        remove.textContent='×';
        remove.setAttribute('aria-label',t('Remove ','Kaldır ')+p.title);
        remove.onclick=()=>{toggle(p.path);(search.hidden?$('#close'):search).focus()};
        row.append(link(p,''),remove);
        list.append(row);
      }
    }
    $('#save').onclick=()=>toggle(current.path);
    search.oninput=render;
    launch.onclick=()=>{search.value='';render();modal.showModal()};
    $('#close').onclick=()=>modal.close();
    modal.onclick=e=>{if(e.target===modal){
      const r=modal.getBoundingClientRect();
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) modal.close();
    }};
    window.addEventListener('storage',()=>{syncDisplay();render()});
    window.addEventListener('pageshow',()=>{syncDisplay();render()});
    focusMode(false);
    syncDisplay();
    render();
  }
  async function init() {
    const main=document.getElementById('main-content');
    if(!main) return;
    const home=document.getElementById('reader-settings');
    const data=home && typeof readIndex==='function' ? await readIndex() :
      await fetch('/assets/search-index.json').then(r=>r.ok?r.json():null);
    if(!Array.isArray(data)) return;
    const pages=data.filter(p=>p.url.startsWith('https://yasirbilgin.com/'))
      .map(p=>({...p,path:new URL(p.url).pathname})).filter(p=>!p.path.startsWith('//'));
    const find=path=>pages.find(p=>p.path===path);
    if(home || find(location.pathname)){
      try{installShelf(pages,find(location.pathname),home)}
      catch(error){console.warn('Library unavailable', error.message)}
    }
    if(home) {
      const box=document.getElementById('remember-reading');
      const resume=document.getElementById('resume-reading');
      function refresh(){
        resume.hidden=true;
        resume.replaceChildren();
        box.checked=localStorage.getItem(pref)==='yes';
        if(!box.checked) return;
        const saved=JSON.parse(localStorage.getItem(bookmark)||'null');
        const article=find(saved?.path);
        if(!article || !Number.isFinite(saved.ratio) || saved.ratio>=1) return;
        const a=link(article,'Continue reading · ');
        a.hash='yb-read-'+Math.round(saved.ratio*10000);
        a.append(' · '+Math.round(saved.ratio*100)+'%');
        resume.append(a);
        resume.hidden=false;
      }
      refresh();
      home.hidden=false;
      box.addEventListener('change',()=>{
        try{
          if(box.checked) localStorage.setItem(pref,'yes');
          else {localStorage.removeItem(pref);localStorage.removeItem(bookmark);}
          refresh();
        }catch{box.checked=false;document.getElementById('reading-notice').textContent=' Browser storage unavailable.'}
      });
      window.addEventListener('pageshow',refresh);
      window.addEventListener('focus',refresh);
      window.addEventListener('storage',refresh);
      return;
    }
    const current=find(location.pathname);
    if(!current) return;
    const path=paths.find(p=>p.links.includes(current.path));
    const step=path?.links.indexOf(current.path);
    const next=path && find(path.links[step+1]);
    const tr=document.documentElement.lang.startsWith('tr');
    const picks=related(current,pages,next?.path);
    if(path || picks.length){
      const block=document.createElement('div');
      block.setAttribute('role','complementary');
      block.setAttribute('aria-label',tr?'Okuma önerileri':'Reading suggestions');
      block.className='yb-reading';
      const heading=document.createElement('h2');
      heading.textContent=tr?'İlgili yazılar':'Related articles';
      if(path){
        const title=document.createElement('strong');
        title.textContent=path.name+' · '+(step+1)+' / '+path.links.length;
        block.append(title);
        if(next) block.append(link(next,'Next → '));
        else block.append(link({path:'/#reading-paths',title:'All reading paths'},'↩ '));
      }
      if(picks.length) block.append(heading,...picks.map(p=>link(p,'')));
      const style=document.createElement('style');
      style.textContent='.yb-reading{display:block;position:static;width:calc(100% - 2rem);max-width:48rem;margin:2rem auto;padding:1.3rem;border:1px solid #88998e;border-radius:10px;text-align:left;font:16px/1.5 system-ui;clear:both}.yb-reading h2{font:600 1.15rem/1.4 Georgia,serif;margin:.6rem 0}.yb-reading a{display:block;color:inherit;text-decoration:underline;text-underline-offset:3px;padding:.5rem 0;overflow-wrap:anywhere}@media print{.yb-reading{display:none}}';
      document.head.append(style);
      const footer=main.querySelector('footer');
      if(footer && footer.parentElement===main) footer.before(block);
      else main.append(block);
    }
    // Panel state is already addressed by the atlas URL.
    if(current.path.endsWith('/kuran-ilimleri-atlasi.html')) return;
    const range=()=>document.documentElement.scrollHeight-innerHeight;
    const target=location.hash.match(/^#yb-read-(\d{1,5})$/);
    if(target && Number(target[1])===10000){
      history.replaceState(history.state,'',location.pathname+location.search);
      window.scrollTo(0,0);
    }
    if(target && Number(target[1])<10000){
      await document.fonts.ready;
      requestAnimationFrame(()=>window.scrollTo(0,Math.max(0,range())*Number(target[1])/10000));
    }
    let timer, moved=false;
    function save(){
      if(!moved || range()<300) return;
      moved=false;
      try{
        if(localStorage.getItem(pref)!=='yes') return;
        const ratio=Math.min(1,Math.max(0,scrollY/range()));
        if(ratio===1){
          if(JSON.parse(localStorage.getItem(bookmark)||'null')?.path===current.path) localStorage.removeItem(bookmark);
          return;
        }
        if(ratio>=.02) localStorage.setItem(bookmark,JSON.stringify({path:current.path,ratio}));
      }catch{}
    }
    window.addEventListener('scroll',()=>{moved=true;clearTimeout(timer);timer=setTimeout(save,400)},{passive:true});
    window.addEventListener('pagehide',()=>{clearTimeout(timer);save()});
  }
  function start(){init().catch(e=>console.warn('Reading tools unavailable',e.message))}
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start);
  else start();
})();
