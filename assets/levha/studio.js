(() => {
  'use strict';
  const get=id=>document.getElementById(id), field=id=>get('lv-'+id);
  const art=field('art'), status=field('status'), input=get('text-input');
  const buttons=[...get('levha').querySelectorAll('button[data-kind]')];
  const palette={
    jade:['#103d35','#ffe8ac','#d9b772'], ivory:['#f8eed7','#39291c','#af7836'],
    blue:['#122f55','#fff2d9','#7bc5c4'], wine:['#571d2b','#fce6c3','#e4af76']
  };
  const example='بسم الله الرحمن الرحيم', cache=new Map();
  const pen=document.createElement('canvas').getContext('2d');
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const read=async path=>{
    const response=await fetch('/assets/levha/'+path);
    if(!response.ok)throw Error('Asset unavailable');
    return response;
  };
  async function load(name){
    const bytes=await (await read(name+'.ttf')).arrayBuffer();
    const face=new FontFace('lv'+name,bytes);
    await face.load();
    document.fonts.add(face);
    return bytes;
  }
  function rosette(x,y,r,n){
    let paths='';
    for(let i=0;i<n;i++){
      paths+='<path transform="rotate('+360*i/n+')" d="M0 0 Q-32 -49 0 -100 Q32 -49 0 0Z M0 -25L0 -83"/>';
    }
    return '<g transform="translate('+x+' '+y+') scale('+r/100+')" stroke-width="2">'+paths+'<circle r="21"/><circle r="9" fill="currentColor"/></g>';
  }
  function frame(w,h,theme){
    const x=w/2,y=h/2,round=theme==='wine'?104:theme==='jade'?32:2;
    const border=(p,s)=>'<rect x="'+p+'" y="'+p+'" width="'+(w-2*p)+'" height="'+(h-2*p)+'" rx="'+round+'" stroke-width="'+s+'"/>';
    let lines=border(22,2)+border(32,1)+border(50,3);
    for(const a of [0,1])for(const b of [0,1]){
      lines+='<g transform="translate('+a*w+' '+b*h+') scale('+(a?-1:1)+' '+(b?-1:1)+')">';
      if(theme==='blue'){
        for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)
          lines+='<path transform="translate('+(78+52*i)+' '+(78+52*j)+')" d="M0 -30L9 -10L30 0L9 10L0 30L-9 10L-30 0L-9 -10Z" stroke-width="2"/>';
      }else{
        lines+='<path stroke-width="2" d="M50 220 Q52 150 112 149 Q150 150 149 112 Q150 52 220 50 M65 245 Q98 168 161 161 Q168 98 245 65"/>';
        lines+=rosette(104,104,theme==='ivory'?30:46,theme==='jade'?12:8);
      }
      lines+='</g>';
    }
    if(theme==='wine')lines+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+(x-75)+'" ry="'+(y-115)+'" stroke-width="2"/>';
    for(const v of [143,h-143]){
      lines+='<path stroke-width="2" d="M'+(x-150)+' '+v+'h96m108 0h96"/>';
      lines+=rosette(x,v,theme==='ivory'?24:44,theme==='blue'?8:16);
    }
    return lines;
  }
  let revision=0, current=null, saving=false;
  function lock(){buttons.forEach(b=>b.disabled=!current||saving)}
  async function render(){
    const seq=++revision;
    current=null;lock();
    const raw=input.value.trim(),value=raw||example,lines=value.split(/\r?\n/);
    if(lines.length>6||value.length>400||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(value)){
      cards.forEach(card=>card.querySelector('span').replaceChildren());art.replaceChildren();status.textContent='For the artwork use up to six lines and 400 characters. Longer texts can still be used for prompts.';return;
    }
    const name=field('font').value,theme=field('theme').value;
    const w=+field('format').value,h=1000,ink=field('ink').value,paper=field('paper').value;
    try{
      if(!cache.has(name))cache.set(name,load(name));
      const bytes=await cache.get(name);
      if(seq!==revision)return;
      pen.font='200px lv'+name+', serif';
      pen.direction='rtl';pen.textAlign='center';
      const metrics=lines.map(l=>pen.measureText(l));
      const width=Math.max(1,...metrics.map(m=>2*Math.max(m.width/2,m.actualBoundingBoxLeft,m.actualBoundingBoxRight)));
      const up=Math.max(100,...metrics.map(m=>m.actualBoundingBoxAscent));
      const down=Math.max(35,...metrics.map(m=>m.actualBoundingBoxDescent));
      const step=up+down+55, height=up+down+(lines.length-1)*step;
      function compose(theme,paper,ink){
        const ratio=Math.min(1.85,(w-(theme==='wine'?260:184))/width,(theme==='wine'?480:565)/height)*field('scale').value/100;
        const start=(h-height*ratio)/2+up*ratio;
        const accent=palette[theme][2];
        const lettering=lines.map((l,i)=>'<text x="'+w/2+'" y="'+(start+i*step*ratio)+'" direction="rtl" text-anchor="middle" font-size="'+200*ratio+'" font-family="lv'+name+', serif" fill="'+ink+'">'+escape(l)+'</text>').join('');
        const body='<rect width="100%" height="100%" fill="'+paper+'"/><g color="'+accent+'" fill="none" stroke="'+accent+'">'+frame(w,h,theme)+'</g>'+lettering;
        const svg=(extra='')=>'<svg xmlns="http://www.w3.org/2000/svg" width="'+w*2+'" height="'+h*2+'" viewBox="0 0 '+w+' '+h+'">'+extra+body+'</svg>';
        return svg;
      }
      const svg=compose(theme,paper,ink);
      for(const card of cards){
        const key=card.dataset.design;
        card.querySelector('span').innerHTML=key===theme?svg():compose(key,...palette[key])();
      }
      art.style.aspectRatio=w+'/'+h;
      art.style.maxWidth=w*.48+'px';
      art.innerHTML=svg();
      art.setAttribute('aria-label',value);
      current={svg,name,bytes,w,h};lock();
      status.textContent=(raw?'':'Sample · ')+w*2+' × '+h*2+' px'+(ink===paper?' · Choose contrasting ink and paper.':'');
    }catch(e){
      cache.delete(name);
      if(seq===revision){cards.forEach(card=>card.querySelector('span').replaceChildren());art.replaceChildren();status.textContent='Font unavailable. Check your connection and select the font again.'}
    }
  }
  const picker=field('theme'), gallery=document.createElement('div');
  gallery.className='lv-designs';
  gallery.setAttribute('role','group');
  gallery.setAttribute('aria-label','Choose a design');
  const cards=Array.from(picker.options,option=>{
    const card=document.createElement('button');
    card.type='button';
    card.dataset.design=option.value;
    card.innerHTML='<span aria-hidden="true"></span>';
    card.append(option.text.split(' · ')[0]);
    card.title=option.text;
    card.setAttribute('aria-pressed',String(option.selected));
    card.onclick=()=>{
      if(picker.value===option.value)return;
      picker.value=option.value;
      picker.dispatchEvent(new Event('input',{bubbles:true}));
    };
    gallery.append(card);
    return card;
  });
  picker.closest('label').hidden=true;
  art.after(gallery);
  picker.oninput=()=>{
    cards.forEach(card=>card.setAttribute('aria-pressed',String(card.dataset.design===picker.value)));
    const [bg,fg]=palette[field('theme').value];
    field('paper').value=bg;field('ink').value=fg;
  };
  input.addEventListener('input',render);
  get('levha').addEventListener('input',render);
  const dataURL=blob=>new Promise((ok,fail)=>{
    const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=fail;reader.readAsDataURL(blob);
  });
  // One JPEG XObject, centered on an A4 sheet with a print margin.
  async function pdf(jpg,w,h){
    const [a,b]=w>h?[842,595]:[595,842],scale=Math.min((a-48)/w,(b-48)/h);
    const x=w*scale,y=h*scale;
    const stream='q '+x+' 0 0 '+y+' '+(a-x)/2+' '+(b-y)/2+' cm /Art Do Q\n';
    let length=0;const chunks=[],offsets=[];
    function add(chunk){chunks.push(chunk);length+=typeof chunk==='string'?chunk.length:chunk.size}
    function obj(n,s){offsets.push(length);add(n+' 0 obj\n'+s)}
    add('%PDF-1.4\n');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
    obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+a+' '+b+'] /Resources << /XObject << /Art 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');
    obj(4,'<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpg.size+' >>\nstream\n');
    add(jpg);add('\nendstream\nendobj\n');
    obj(5,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream\nendobj\n');
    const start=length;
    add('xref\n0 6\n0000000000 65535 f \n');
    for(const o of offsets)add(String(o).padStart(10,'0')+' 00000 n \n');
    add('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+start+'\n%%EOF\n');
    return new Blob(chunks,{type:'application/pdf'});
  }
  async function exportArt({bytes,svg,name,w,h},kind){
    const font=await dataURL(new Blob([bytes],{type:'font/ttf'}));
    const license=await (await read(name+'-OFL.txt')).text();
    const embedded='<metadata>'+escape(license)+'</metadata><style>@font-face{font-family:lv'+name+';src:url('+font+') format("truetype")}</style>';
    const source=new Blob([svg(embedded)],{type:'image/svg+xml;charset=utf-8'});
    if(kind==='svg')return source;
    const canvas=document.createElement('canvas'),image=new Image();
    canvas.width=w*2;canvas.height=h*2;
    image.src=await dataURL(source);await image.decode();
    canvas.getContext('2d').drawImage(image,0,0);
    const blob=await new Promise(ok=>canvas.toBlob(ok,kind==='png'?'image/png':'image/jpeg',.98));
    return kind==='pdf'?pdf(blob,canvas.width,canvas.height):blob;
  }
  for(const button of buttons)button.onclick=async()=>{
    const kind=button.dataset.kind,design=current;
    if(!design||saving)return;
    saving=true;lock();status.textContent='Preparing '+kind.toUpperCase()+'…';
    try{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(await exportArt(design,kind));
      a.download='levha-'+design.name+'.'+kind;a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),60000);
      if(current===design)status.textContent=kind.toUpperCase()+' ready · '+design.w*2+' × '+design.h*2+' px';
    }catch{status.textContent='Could not prepare the file. Check your connection and try again.'}
    finally{saving=false;lock()}
  };
  render();
})();
