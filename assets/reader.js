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
