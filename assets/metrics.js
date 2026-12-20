// Public pages only. Keep reader data, fragments and search strings out of events.
(() => {
  'use strict';
  const id='G-W872KC5079', key='yb.analytics.v1', internal='yb.internal.v1';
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
  let active=false, allowed=get(key);
  const url=location.origin+location.pathname;
  function tag(){window.dataLayer.push(arguments)}
  function emit(name,params={}){
    if(!active || get(internal)==='yes' || get(key)!=='yes')return;
    tag('event',name,{...params,send_to:id,page_location:url,page_referrer:referrer});
  }
  let referrer='';
  try{referrer=new URL(document.referrer).origin+'/'}catch{}
  function start(){
    if(active || privacy || staff || allowed!=='yes'||get(key)!=='yes')return;
    active=true;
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
    window['ga-disable-'+id]=true;
    for(const name of ['_ga','_ga_'+id.slice(2)])
      document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
  }
  const host=document.createElement('div');
  host.id='yb-metrics';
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
      t('Allow Google Analytics cookies to measure page visits, reading depth and interactions? You can change this in Analytics settings at the bottom of the page.',
        'Ziyaretleri, okuma derinliğini ve etkileşimleri ölçmek için Google Analytics çerezlerine izin veriyor musunuz? Tercihinizi sayfanın altındaki Analiz ayarlarından değiştirebilirsiniz.');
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
    staff=get(internal)==='yes';allowed=get(key);panel.hidden=true;dock();
    if(staff || allowed!=='yes')stop();else start();
  });
  document.addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');
    if(!active || !a || a.origin!==location.origin)return;
    const common={article_path:a.pathname};
    if(a.dataset?.concept)emit('concept_article_click',{...common,concept:a.dataset.concept});
    else if(a.matches('.work'))emit('signature_work_click',common);
    else if(a.matches('.inquiry'))emit('question_click',{...common,placement:a.closest('details')?'archive':'daily'});
    else if(a.closest('.reading-grid,.yb-reading')){
      const card=a.closest('.reading-grid > div');
      if(card)emit('reading_path_click',{...common,path_name:card.querySelector('h3').textContent,step:[...card.querySelectorAll('a')].indexOf(a)+1});
      else if(a.dataset.route)emit('reading_path_click',{...common,path_name:a.dataset.route,step:Number(a.dataset.step)});
    }else if(a.matches('.search-result-item'))emit('search_result_click',common);
  },true);
  let timer;
  document.addEventListener('yb-search',({detail})=>{
    clearTimeout(timer);
    if(active && detail)timer=setTimeout(()=>emit('site_search',{result_count:detail.count,search_mode:detail.full?'full':'standard'}),900);
  });
  document.addEventListener('yb-share',e=>{
    if(['link','copy','epub'].includes(e.detail))emit('share',{method:e.detail,content_type:'article',item_id:location.pathname});
  });
  const main=document.getElementById('main-content');
  if(!main || !location.pathname.endsWith('.html') || location.pathname.endsWith('/index.html'))return;
  const seen=new Set();
  let frame=false;
  const viewport=slot || (guide===main ? main : null);
  function measure(){
    if(!active || frame || document.hidden)return;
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
        if(percent>=depth && !seen.has(key)){
          seen.add(key);emit('reading_depth',{percent_scrolled:depth,reading_section:section});
        }
      }
    });
  }
  if(viewport)viewport.addEventListener('scroll',measure,{passive:true});
  if(!slot)window.addEventListener('scroll',measure,{passive:true});
})();