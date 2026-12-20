(() => {
  'use strict';
  const get=id=>document.getElementById(id), field=id=>get('lv-'+id);
  const art=field('art'), status=field('status'), input=get('text-input');
  const buttons=[...get('levha').querySelectorAll('button[data-kind]')];
  const palette={
    tulip:['#122b43','#fff2cf','#efc579'],reed:['#faf0da','#123d41','#ae792c'],
    cordoba:['#f7e8ca','#562322','#83371f'],mosaic:['#122835','#faf0d7','#f7cc7b'],
    iris:['#412344','#ffe7c4','#ffd28e'],garden:['#e1eddf','#173a37','#ad762b'],
    konya:['#302821','#f8e6c9','#ffd18a'],knot:['#122938','#eafafa','#8ae0d4'],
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
  // Repeat a motif along each edge, leaving a clear central field for lettering.
  const borders=new Map();
  function ornament(w,h,theme){
    const key=theme+w;
    if(borders.has(key))return borders.get(key);
    const [accent,detail,spacing,path,crown]=patterns[theme];
    const rule=(p,t)=>'<rect x="'+p+'" y="'+p+'" width="'+(w-2*p)+'" height="'+(h-2*p)+'" stroke-width="'+t+'"/>';
    let out=rule(14,3)+rule(23,1)+rule(75,2)+rule(82,4);
    for(const [x,y,angle,len] of [[0,0,0,w],[w,0,90,h],[w,h,180,w],[0,h,270,h]]){
      const n=Math.round((len-168)/spacing), pitch=(len-168)/n;
      let band='';
      for(let i=0;i<n;i++)band+='M'+(84+(i+.5)*pitch)+' 49 '+path+' ';
      out+='<g transform="translate('+x+' '+y+') rotate('+angle+')"><path stroke-width="2" fill="'+detail+'" d="'+band+'"/>'+
        '<g transform="translate(49 49)"><path fill="'+accent+'" d="M0 -33L10 -22H22V-10L33 0L22 10V22H10L0 33L-10 22H-22V10L-33 0L-22 -10V-22H-10Z"/><circle r="12" fill="'+detail+'"/></g></g>';
    }
    for(const side of [1,-1]){
      out+='<g transform="translate('+w/2+' '+(side===1?137:h-137)+') scale(1 '+side+')" stroke-width="2.5">'+
        '<path d="M-282 0H-122L-102 -14H102L122 0H282M-215 8H-120L-100 24H100L120 8H215"/>'+
        '<path fill="'+detail+'" d="'+crown+'"/><circle r="6" fill="currentColor"/></g>';
    }
    borders.set(key,out);
    return out;
  }
  // Band paths use relative coordinates from each tile's center.
  const patterns={
    tulip:['#b94345','#9e343a',56,'m-21 16q-1 -19 4 -34l12 14 5 -18 6 18 13 -14q5 34 -19 38z','M0 50Q-66 26 -56 -34L-18 -8L0 -44L18 -8L56 -34Q66 26 0 50Z'],
    reed:['#166a68','#187673',72,'m-34 12q21 -46 68 -23q-19 37 -68 23zm4 -1l54 -19','M-110 12Q-52 -50 0 -8Q52 -50 110 12Q46 2 0 47Q-46 2 -110 12Z'],
    cordoba:['#a44229','#ae492d',52,'m-23 20v-12q-6 -21 23 -30q29 9 23 30v12h-9q12 -23 -14 -31q-26 8 -14 31z','M-72 34Q-102 -20 -42 -24Q0 -53 42 -24Q102 -20 72 34H46Q65 -10 0 -20Q-65 -10 -46 34Z'],
    mosaic:['#227f87','#247481',48,'m0 -22l7 7h9v9l6 6 -6 6v9h-9l-7 7 -7 -7h-9v-9l-6 -6 6 -6v-9h9z','M0 -45L17 -26H44L48 -10L92 0L48 10L44 26H17L0 45L-17 26H-44L-48 10L-92 0L-48 -10L-44 -26H-17Z'],
    iris:['#ce7983','#9b4768',62,'m0 20q-42 -7 -24 -26l14 7 10 -23 10 23 14 -7q18 19 -24 26z','M0 43Q-110 18 -80 -20L-28 -6Q-27 -34 0 -45Q27 -34 28 -6L80 -20Q110 18 0 43Z'],
    garden:['#195851','#235f56',78,'m-36 0q18 -40 36 0t36 0q-18 40 -36 0t-36 0z','M-116 0Q-74 -43 -36 -21L0 -46L36 -21Q74 -43 116 0Q74 43 36 21L0 46L-36 21Q-74 43 -116 0Z'],
    konya:['#b66b37','#a75c30',64,'m-30 0l15 -20h30l15 20 -15 20h-30zm0 0h60m-45 -20l30 40m0 -40l-30 40','M-94 0L-60 -34H60L94 0L60 34H-60ZM-60 -34L0 34L60 -34M-60 34L0 -34L60 34'],
    knot:['#428c9c','#256779',68,'m-32 0l21 -21 43 21 -21 21zm0 0l21 21 43 -21 -21 -21z','M-105 0L-60 -35L60 35L105 0L60 -35L-60 35ZM-42 0L0 -44L42 0L0 44Z']
  };
  function frame(w,h,theme){
    if(patterns[theme])return ornament(w,h,theme);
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
  const library=new Map();
  let revision=0, current=null, saving=false;
  function lock(){buttons.forEach(b=>b.disabled=!current||saving)}
  async function render(){
    const seq=++revision;
    current=null;lock();
    const raw=input.value.trim(),value=raw||example,lines=value.split(/\r?\n/);
    const entry=library.get(value);
    field('translation').textContent=entry?entry.meaning+' — '+entry.source:'Choose a library text to add a meaning or source.';
    for(const id of ['english','source'])field(id).disabled=!entry;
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
      const captions=[];
      pen.font='34px Georgia, serif';
      if(entry&&field('english').checked){
        let row='';
        for(const word of entry.meaning.split(' ')){
          const next=row?row+' '+word:word;
          if(row&&pen.measureText(next).width>(w-310)*.91){captions.push([row,34]);row=word}
          else row=next;
        }
        captions.push([row,34]);
      }
      if(entry&&field('source').checked)captions.push([entry.source,24]);
      const reserve=captions.length?captions.length*42+30:0;
      function compose(theme,paper,ink){
        const ratio=Math.min(1.85,(w-(theme==='wine'?260:184))/width,((theme==='wine'?460:545)-reserve)/height)*field('scale').value/100;
        const start=(h-reserve-height*ratio)/2+up*ratio;
        const caption=captions.map(([line,size],i)=>{
          pen.font=size+'px Georgia, serif';
          const fs=Math.min(size,size*(w-320)*.92/Math.max(1,pen.measureText(line).width));
          const y=(h-reserve+height*ratio)/2+55+42*i;
          return '<text x="'+w/2+'" y="'+y+'" text-anchor="middle" direction="ltr" font-family="Georgia, serif" font-size="'+fs+'" fill="'+ink+'">'+escape(line)+'</text>';
        }).join('');
        const accent=palette[theme][2];
        const lettering=lines.map((l,i)=>'<text x="'+w/2+'" y="'+(start+i*step*ratio)+'" direction="rtl" text-anchor="middle" font-size="'+200*ratio+'" font-family="lv'+name+', serif" fill="'+ink+'">'+escape(l)+'</text>').join('');
        const body='<rect width="100%" height="100%" fill="'+paper+'"/><g color="'+accent+'" fill="none" stroke="'+accent+'">'+frame(w,h,theme)+'</g>'+lettering+caption;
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
      art.setAttribute('aria-label',[value,...captions.map(row=>row[0])].join(' · '));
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
  const names={tulip:'Tulip · Ottoman',reed:'Saz · Ottoman',cordoba:'Córdoba · Andalusian',mosaic:'Zellij · Andalusian',iris:'Iris · Persian',garden:'Garden · Persian',konya:'Konya · Seljuk',knot:'Knot · Seljuk'};
  for(const [key,label] of Object.entries(names))picker.add(new Option(label,key));
  const cards=Array.from(picker.options,option=>{
    const card=document.createElement('button');
    card.type='button';
    card.dataset.design=option.value;
    card.innerHTML='<span aria-hidden="true"></span>';
    card.append(option.text.split(' · ')[0]);
    const caption=document.createElement('small');
    caption.textContent=option.text.split(' · ')[1];
    card.append(caption);
    card.title=option.text;
    card.setAttribute('aria-label',option.text);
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
  get('levha-designs').append(gallery);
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
  function textLibrary(){
    const names='الرحمن الرحيم الملك القدوس السلام المؤمن المهيمن العزيز الجبار المتكبر الخالق البارئ المصور الغفار القهار الوهاب الرزاق الفتاح العليم القابض الباسط الخافض الرافع المعز المذل السميع البصير الحكم العدل اللطيف الخبير الحليم العظيم الغفور الشكور العلي الكبير الحفيظ المقيت الحسيب الجليل الكريم الرقيب المجيب الواسع الحكيم الودود المجيد الباعث الشهيد الحق الوكيل القوي المتين الولي الحميد المحصي المبدئ المعيد المحيي المميت الحي القيوم الواجد الماجد الواحد الأحد الصمد القادر المقتدر المقدم المؤخر الأول الآخر الظاهر الباطن الوالي المتعالي البر التواب المنتقم العفو الرؤوف مالك_الملك ذو_الجلال_والإكرام المقسط الجامع الغني المغني المانع الضار النافع النور الهادي البديع الباقي الوارث الرشيد الصبور'.split(' ');
    const roman='Rahman Rahim Malik Quddus Salam Mumin Muhaymin Aziz Jabbar Mutakabbir Khaliq Bari Musawwir Ghaffar Qahhar Wahhab Razzaq Fattah Alim Qabid Basit Khafid Rafi Muizz Mudhill Sami Basir Hakam Adl Latif Khabir Halim Azim Ghafur Shakur Ali Kabir Hafiz Muqit Hasib Jalil Karim Raqib Mujib Wasi Hakim Wadud Majid Baith Shahid Haqq Wakil Qawiyy Matin Waliyy Hamid Muhsi Mubdi Muid Muhyi Mumit Hayy Qayyum Wajid Maajid Wahid Ahad Samad Qadir Muqtadir Muqaddim Muakhkhir Awwal Akhir Zahir Batin Wali Mutaali Barr Tawwab Muntaqim Afuww Rauf Malik-al-Mulk Dhul-Jalali-wal-Ikram Muqsit Jami Ghani Mughni Mani Darr Nafi Nur Hadi Badi Baqi Warith Rashid Sabur'.split(' ');
    const groups={
      'Remembrance':[['Bismillah','بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'],['Allah','الله'],['Praise','الحمد لله'],['Glory','سبحان الله'],['Takbir','الله أكبر'],['Oneness','لا إله إلا الله']],
      '99 Names':names.map((n,i)=>[(i+1)+' · '+roman[i],n.replaceAll('_',' ')]),
      'Verses':[['Ease · 94:5','فإن مع العسر يسرا'],['Ease · 94:6','إن مع العسر يسرا'],['Unity · 112:1','قل هو الله أحد'],['Refuge · 112:2','الله الصمد'],['Mercy · 55:13','فبأي آلاء ربكما تكذبان'],['Hope · 93:5','ولسوف يعطيك ربك فترضى']],
      'Prayers':[['Knowledge · 20:114 excerpt','رب زدني علما'],['Openness · 20:25–26 excerpt','رب اشرح لي صدري\nويسر لي أمري'],['Goodness · 2:201 excerpt','ربنا آتنا في الدنيا حسنة\nوفي الآخرة حسنة\nوقنا عذاب النار'],['Parents · 17:24 excerpt','رب ارحمهما كما ربياني صغيرا'],['Guidance · 1:6','اهدنا الصراط المستقيم']],
      'Proverbs':[['Patience','الصبر مفتاح الفرج'],['Effort','من جد وجد'],['Learning','العلم نور'],['Time','الوقت كالسيف إن لم تقطعه قطعك'],['Friendship','الصديق وقت الضيق']]
    };
    const english={
      Remembrance:['In the name of God, the All-Compassionate, the Ever-Merciful.','God','All praise belongs to God.','Glory be to God.','God is greater than all.','There is no god but God.'],
      '99 Names':["The All-Compassionate","The Ever-Merciful","The Sovereign","The Most Holy","The Source of Peace","The Giver of Security","The Guardian over All","The Almighty","The Compeller","The Supremely Great","The Creator","The Maker","The Giver of Form","The Ever-Forgiving","The All-Subduing","The Bestower of Gifts","The Provider","The Opener","The All-Knowing","The Withholder","The Expander","The One Who Lowers","The One Who Raises","The Giver of Honor","The One Who Humbles","The All-Hearing","The All-Seeing","The Judge","The Just","The Subtle and Kind","The All-Aware","The Forbearing","The Magnificent","The Forgiving","The Appreciative","The Most High","The Great","The Preserver","The Sustainer","The Reckoner","The Majestic","The Generous","The Watchful","The One Who Answers","The All-Encompassing","The Wise","The Loving","The Glorious","The One Who Resurrects","The Witness","The Truth","The Trustee","The All-Strong","The Firm","The Protecting Friend","The Praiseworthy","The One Who Counts All Things","The Originator","The Restorer","The Giver of Life","The Bringer of Death","The Ever-Living","The Sustainer of All","The Finder","The Noble","The One","The Unique","The Eternal Refuge","The Able","The All-Powerful","The One Who Brings Forward","The One Who Delays","The First","The Last","The Manifest","The Hidden","The Governor","The Exalted","The Source of Goodness","The Accepter of Repentance","The One Who Exacts Justice","The Pardoner","The Most Kind","The Owner of All Dominion","Lord of Majesty and Honor","The Equitable","The Gatherer","The Self-Sufficient","The Enricher","The Preventer","The One Who Can Bring Harm","The Giver of Benefit","The Light","The Guide","The Incomparable Originator","The Everlasting","The Inheritor","The Guide to Right Conduct","The Patient"],
      Verses:['For indeed, with hardship comes ease.','Indeed, with hardship comes ease.','Say, “He is God, the One.”','God, the eternal refuge.','Which of your Lord’s blessings will you both deny?','Your Lord will surely give you so much that you will be content.'],
      Prayers:['My Lord, increase me in knowledge.','My Lord, open my heart and ease my task.','Our Lord, grant us good in this world and in the next, and shield us from the torment of the Fire.','My Lord, have mercy on my parents, as they raised me when I was small.','Guide us along the straight path.'],
      Proverbs:['Patience is the key to relief.','Whoever strives succeeds.','Knowledge is light.','Time is like a sword. If you do not cut it, it will cut you.','A true friend is there in times of hardship.']
    };
    for(const [category,items] of Object.entries(groups)){
      items.forEach(([label,value],i)=>{
        const source=category==='99 Names'?'Asma al-Husna · Traditional list · '+(i+1):
          category==='Proverbs'?'Arabic proverb · Anonymous':
          category==='Remembrance'?(i===0?'Qur’an 1:1':'Dhikr · '+label):
          'Qur’an '+label.split(' · ')[1];
        library.set(value,{meaning:english[category][i],source});
      });
    }
    library.set(example,library.get(groups.Remembrance[0][1]));
    const area=get('texts'), results=get('text-options'), search=get('text-search'), undo=get('text-undo');
    let group='Remembrance', previous='';
    function apply(value){
      input.value=value;
      input.dispatchEvent(new Event('input',{bubbles:true}));
      get('result-panel').classList.remove('visible');
      area.open=false;
      input.focus({preventScroll:true});
      input.scrollIntoView({block:'start'});
    }
    undo.onclick=()=>{undo.hidden=true;apply(previous)};
    const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f\u0670\s·’'-]/g,'');
    function list(){
      const q=norm(search.value);
      results.replaceChildren();
      for(const [label,value] of q?Object.values(groups).flat():groups[group]){
        const {meaning,source}=library.get(value);
        if(q&&!norm(label+' '+value+' '+meaning+' '+source).includes(q))continue;
        const btn=document.createElement('button'), ar=document.createElement('span');
        btn.type='button';ar.dir='rtl';ar.lang='ar';ar.textContent=value;
        const en=document.createElement('small');
        en.textContent=meaning;
        btn.append(ar,en,label);
        btn.onclick=()=>{previous=input.value;undo.hidden=!previous;apply(value)};
        results.append(btn);
      }
      if(!results.childElementCount)results.textContent='No matches. Try Arabic or a verse number.';
      results.scrollTop=0;
      for(const b of get('text-groups').children)b.setAttribute('aria-pressed',String(!q&&b.textContent===group));
    }
    for(const name in groups){
      const b=document.createElement('button');b.type='button';b.textContent=name;
      b.onclick=()=>{group=name;search.value='';list()};
      get('text-groups').append(b);
    }
    search.oninput=list;
    input.addEventListener('input',e=>{if(e.isTrusted)undo.hidden=true});
    list();
  }
  textLibrary();
  get('open-texts').onclick=()=>{get('texts').open=true};
  if(location.hash==='#texts')get('texts').open=true;
  render();
})();
