// Public pages only. Keep reader data, fragments and search strings out of events.
(() => {
  'use strict';
  const id='G-W872KC5079', key='yb.analytics.v2', previousKey='yb.analytics.v1', internal='yb.internal.v1';
  if(location.origin!=='https://yasirbilgin.com' || window.top!==window.self ||
     /kalbin-zumrut-tepeleri-arama|\/404\.html/.test(location.pathname) ||
     document.querySelector('input[type=password],meta[name=robots][content*="noindex" i]') ||
     document.getElementById('yb-metrics')) return;
  const tr=document.documentElement.lang.startsWith('tr');
  const t=(en,tu)=>tr?tu:en;
  const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const save=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
  const privacy=navigator.globalPrivacyControl===true || navigator.doNotTrack==='1';
  let staff=get(internal)==='yes';
  const entering=location.hash==='#yb-internal';
  if(entering){
    staff=true;
    save(internal,'yes');
    history.replaceState(history.state,'',location.pathname+location.search);
  }
  // Do not carry forward older permission to newly introduced behavioral events.
  // An earlier decline remains a decline; previously permitted browsers must opt in again.
  let active=false, allowed=get(key) ?? (get(previousKey)==='no'?'no':null), resetReading=()=>{};
  const url=location.origin+location.pathname;
  function tag(){window.dataLayer.push(arguments)}
  function canMeasure(){return active && !staff && !privacy && get(internal)!=='yes' && get(key)==='yes'}
  function emit(name,params={}){
    if(!canMeasure())return false;
    tag('event',name,{...params,send_to:id,page_location:url,page_referrer:referrer});
    return true;
  }
  let referrer='';
  try{referrer=new URL(document.referrer).origin+'/'}catch{}
  function start(){
    if(active || privacy || staff || allowed!=='yes'||get(key)!=='yes')return;
    active=true;
    resetReading();
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{send_page_view:false,page_location:url,page_referrer:referrer,
      allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none'});
    emit('page_view');
    const script=document.createElement('script');
    script.async=true;
    script.referrerPolicy='origin';
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.append(script);
  }
  function stop(){
    if(active)tag('consent','update',{analytics_storage:'denied'});
    active=false;
    resetReading();
    window['ga-disable-'+id]=true;
    for(const name of ['_ga','_ga_'+id.slice(2)])
      document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
  }
  const host=document.createElement('div');
  host.id='yb-metrics';
  host.setAttribute('role','region');
  host.setAttribute('aria-label',t('Analytics preferences','Analiz tercihleri'));
  const ui=host.attachShadow({mode:'open'});
  ui.innerHTML=`<style>
  :host{display:block;clear:both;text-align:center;font:14px/1.5 system-ui;color:inherit}
  section{margin:auto;padding:12px 16px;max-width:650px}
  aside{margin:auto;box-sizing:border-box;width:min(365px,calc(100vw - 32px));max-height:55vh;overflow:auto;background:#fff;color:#253e33;border:1px solid #bacdc2;border-radius:15px;padding:16px;text-align:left;box-shadow:0 6px 26px #0002}
  button{font:inherit;background:transparent;border:0;cursor:pointer;color:inherit;text-decoration:underline;text-underline-offset:3px;padding:8px}
  aside button{padding:8px 16px;border:1px solid currentColor;border-radius:9px;margin:10px 8px 0 0;text-decoration:none}
  p{margin:0} @media(prefers-color-scheme:dark){aside{background:#202720;color:#e4efe7}}
  @media print{:host{display:none}}
  </style><section><button id="settings"></button><aside hidden><p></p></aside></section>`;
  const settings=ui.querySelector('#settings'),panel=ui.querySelector('aside'),msg=ui.querySelector('p');
  settings.textContent=t('Analytics settings','Analiz ayarları');
  function action(label,fn){
    const b=document.createElement('button');
    b.textContent=label;b.type='button';b.onclick=fn;panel.append(b);
  }
  function choose(value){
    if(!save(key,value)){stop();msg.textContent=t('Storage unavailable. Analytics off.','Depolama kullanılamıyor. Analiz kapalı.');return}
    allowed=value;
    if(value==='yes')start();else stop();
    panel.hidden=true;
    dock();
  }
  function show(){
    panel.hidden=false;panel.replaceChildren(msg);
    if(staff || privacy){
      msg.textContent=staff?t('Analytics off for this browser (internal traffic).','Bu tarayıcıda iç trafik ölçülmüyor.'):t('Analytics off by browser preference.','Tarayıcı tercihi nedeniyle analiz kapalı.');
      if(staff && get(internal)!=='yes')msg.textContent=t('Storage unavailable. Exclusion applies only to this page.','Depolama yok. Sadece bu sayfa hariç tutuldu.');
      if(staff)action(t('End internal mode','İç trafik modunu kapat'),()=>{
        if(save(internal,'no')){staff=false;choose('no');show()}
      });
      action(t('Close','Kapat'),()=>panel.hidden=true);
      return;
    }
    msg.textContent=(allowed===null?'':(active?t('Enabled. ','Açık. '):t('Disabled. ','Kapalı. ')))+
      t('Allow Google Analytics cookies? If you allow, Google Analytics receives public page paths, referring website origins, reading-depth and estimated active-time milestones, and clicks on article links, reading paths and knowledge-map concepts. Typed search text is not sent. Declining leaves the site fully usable. Change your choice in Analytics settings at any time.',
        'Google Analytics çerezlerine izin veriyor musunuz? İzin verirseniz, açık sayfa adreslerinin yol kısmı, yönlendiren sitenin alan adı, okuma derinliği ve tahmini aktif süre eşikleri ile makale bağlantısı, okuma rotası ve bilgi haritası kavramı tıklamaları Google Analytics’e gönderilir. Yazdığınız arama metni gönderilmez. Reddetseniz de siteyi kullanabilirsiniz. Tercihinizi Analiz ayarlarından her zaman değiştirebilirsiniz.');
    action(t('Decline','Reddet'),()=>choose('no'));
    action(t('Allow','İzin ver'),()=>choose('yes'));
  }
  settings.onclick=()=>panel.hidden?show():panel.hidden=true;
  const guide = document.querySelector('#content-area > main#main-content, .layout > main.main#main-content');
  const slot = guide?.parentElement?.id === 'content-area' ? guide.parentElement : null;
  const end = slot || guide || document.body;
  function dock(){ settings.hidden=false; end.append(host); }
  dock();
  if(staff || privacy || allowed==='no')stop();else start();
  if(entering){show();host.scrollIntoView?.({block:'center'})}
  if(!allowed && !privacy && !staff){
    const first=slot ? guide : guide?.firstElementChild || document.querySelector('body > main');
    if(first){first.before(host);settings.hidden=true}
    show();
  }else if(entering){show();host.scrollIntoView?.({block:'center'})}
  window.addEventListener('storage',e=>{
    if(e.key!==key && e.key!==internal && e.key!==null)return;
    staff=get(internal)==='yes';allowed=get(key) ?? (get(previousKey)==='no'?'no':null);panel.hidden=true;dock();
    if(staff || allowed!=='yes')stop();else start();
  });
  document.addEventListener('click',e=>{
    if(!canMeasure())return;
    const map=e.target.closest?.('[data-map-action]');
    if(map && ['from_article','article_branch','concept_bridge','open_article','follow_connection'].includes(map.dataset.mapAction)){
      const params={map_action:map.dataset.mapAction};
      const path=map.dataset.mapPath;
      if(path && /^\/(arts|atlas|civilization|faith|hizmet|learning|life|spirit|tech)\/[a-z0-9%/'_.-]+\.html$/i.test(path))params.article_path=path;
      const concept=map.dataset.mapConcept;
      if(concept && /^[A-Za-z]{2,24}$/.test(concept))params.concept=concept;
      emit('knowledge_map_click',params);
      return;
    }
    const a=e.target.closest?.('a[href]');
    if(!a || a.origin!==location.origin)return;
    const common={article_path:a.pathname};
    if(a.dataset?.concept)emit('concept_article_click',{...common,concept:a.dataset.concept});
    else if(a.matches('.work'))emit('signature_work_click',{...common,placement:a.closest('details')?'collection':'featured'});
    else if(a.matches('.inquiry'))emit('question_click',{...common,placement:a.closest('details')?'archive':'daily'});
    else if(a.closest('.reading-grid,.yb-reading,.yb-reading-links')){
      const card=a.closest('.reading-grid > div');
      if(card)emit('reading_path_click',{...common,path_name:card.querySelector('h3').textContent,step:[...card.querySelectorAll('a')].indexOf(a)+1});
      else if(a.dataset.route)emit('reading_path_click',{...common,path_name:a.dataset.route,step:Number(a.dataset.step)});
      else if(['concept','reading_theme','metadata','editorial'].includes(a.dataset.relatedKind)){
        const params={...common,connection_kind:a.dataset.relatedKind};
        if(a.dataset.relatedConcept && /^[A-Za-z]{2,24}$/.test(a.dataset.relatedConcept))params.concept=a.dataset.relatedConcept;
        emit('related_article_click',params);
      }
    }else if(a.matches('.search-result-item'))emit('search_result_click',common);
  },true);
  document.addEventListener('yb-map-select',({detail})=>{
    if(typeof detail==='string' && /^[A-Za-z]{2,24}$/.test(detail))
      emit('knowledge_map_click',{map_action:'concept_select',concept:detail});
  });
  let timer;
  document.addEventListener('yb-search',({detail})=>{
    clearTimeout(timer);
    if(active && detail)timer=setTimeout(()=>emit('site_search',{result_count:detail.count,search_mode:detail.full?'full':'standard'}),900);
  });
  document.addEventListener('yb-share',e=>{
    if(['link','copy','epub'].includes(e.detail))emit('share',{method:e.detail,content_type:'article',item_id:location.pathname});
  });
  const main=document.getElementById('main-content');
  if(!main || location.pathname==='/subscribe.html' || !location.pathname.endsWith('.html') || location.pathname.endsWith('/index.html'))return;
  // Reading time is an estimate of visible, non-idle article time; no text, input or identity is collected.
  // Thresholds are emitted once per consent period and page, never for background tabs or long timer gaps.
  let elapsed=0,lastTick=Date.now(),lastActivity=lastTick;
  const timeMilestones=new Set();
  resetReading=()=>{elapsed=0;lastTick=lastActivity=Date.now();timeMilestones.clear()};
  const touch=()=>{lastActivity=Date.now()};
  const visible=()=>!document.hidden && document.hasFocus?.()!==false;
  const readingTick=()=>{
    const now=Date.now(),delta=now-lastTick;
    lastTick=now;
    if(!canMeasure() || !visible() || now-lastActivity>90000 || delta<=0 || delta>10000)return;
    elapsed+=delta;
    for(const seconds of [30,60,120,300]){
      if(elapsed>=seconds*1000 && !timeMilestones.has(seconds) && emit('reading_time',{active_seconds:seconds}))
        timeMilestones.add(seconds);
    }
  };
  setInterval(readingTick,5000);
  for(const event of ['scroll','pointerdown','keydown','touchstart'])window.addEventListener(event,touch,{passive:true});
  document.addEventListener('visibilitychange',()=>{lastTick=Date.now();if(!document.hidden)touch()});
  window.addEventListener('focus',()=>{lastTick=Date.now();touch()});
  window.addEventListener('blur',()=>{lastTick=Date.now()});
  const seen=new Set();
  let frame=false;
  const viewport=slot || (guide===main ? main : null);
  function measure(){
    if(!canMeasure() || frame || document.hidden)return;
    frame=true;
    requestAnimationFrame(()=>{
      frame=false;
      const part=slot && main.querySelector('.part-section.visible');
      const target=part && !main.querySelector('.part-section.visible ~ .part-section.visible') ? part : main;
      const rect=target.getBoundingClientRect();
      const box=viewport && (viewport!==main || main.scrollHeight>main.clientHeight+1) ? viewport.getBoundingClientRect() : null;
      const top=box?.top ?? 0, bottom=box?.bottom ?? innerHeight;
      const own=!!box && viewport===main;
      const height=own ? main.scrollHeight : rect.height;
      if(height<=bottom-top || rect.bottom<top || rect.top>=bottom)return;
      const percent=100*(own ? main.scrollTop+main.clientHeight : bottom-rect.top)/height;
      const section=target===main?'article':target.id;
      for(const depth of [25,50,75,90]){
        const key=section+'-'+depth;
        if(percent>=depth && !seen.has(key) && emit('reading_depth',{percent_scrolled:depth,reading_section:section})){
          seen.add(key);
        }
      }
    });
  }
  if(viewport)viewport.addEventListener('scroll',()=>{touch();measure()},{passive:true});
  if(!slot)window.addEventListener('scroll',measure,{passive:true});
})();