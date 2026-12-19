'use strict';
window.posterStudio = (() => {
  const templates={
    'desert-storm':{
      heading:['Desert','Storm'],
      lines:[
        'Check your squad|Meet at the refinery',
        'Vérifiez votre escouade|Rendez-vous à la raffinerie',
        'Revisa tu escuadrón|Nos vemos en la refinería',
        'Confira seu esquadrão|Encontro na refinaria',
        'Kiểm tra đội hình|Tập trung tại nhà máy lọc dầu',
        '부대를 확인하세요|정유소에서 만나요',
        'Prüfe deinen Trupp|Treffpunkt an der Raffinerie'
      ]
    },
    'overlord-training':{
      heading:['Overlord training',''],
      lines:['Train your Overlord!','Entraînez votre seigneur !','¡Entrena a tu soberano!','Treine seu soberano!','Huấn luyện bá chủ!','오버로드를 훈련하세요!','Trainiere deinen Overlord!']
    },
    'zombie-rally':{
      heading:[],
      lines:[
        'Send 3–4 squads|with one hero each|Make room for more|alliance members.',
        'Envoyez 3 à 4 escouades|avec un héros chacune|Laissez la place aux|autres membres.',
        'Envía 3 o 4 escuadrones|con un héroe cada uno|Deja espacio para|más miembros.',
        'Envie 3 a 4 esquadrões|com um herói em cada|Dê espaço para|mais membros.',
        'Gửi 3–4 đội|mỗi đội một anh hùng|Để thêm thành viên|cùng tham gia.',
        '부대 3~4개를 보내세요|각 부대에 영웅 한 명씩|더 많은 연맹원이|참여할 수 있어요.',
        'Schicke 3–4 Trupps|mit je einem Helden|So können mehr|Mitglieder mitmachen.'
      ]
    },
    'crystal-market':{
      heading:['Crystal event','Store refresh','Check your crystals'],
      lines:[
        'Visit the crystal store|Choose your rewards before the refresh.',
        'Visitez la boutique de cristaux|Choisissez vos récompenses avant le renouvellement.',
        'Visita la tienda de cristales|Elige tus recompensas antes de la actualización.',
        'Visite a loja de cristais|Escolha seus prêmios antes da atualização.',
        'Ghé cửa hàng pha lê|Chọn phần thưởng trước khi cửa hàng làm mới.',
        '크리스털 상점을 방문하세요|갱신 전에 보상을 선택하세요.',
        'Besuche den Kristallladen|Wähle deine Belohnungen vor der Aktualisierung.'
      ]
    }
  };
  const codes=Object.keys(languages), canvas=$('#print'), c=canvas.getContext('2d');
  const saved=structuredClone(templates), assets=new Map();
  let id='desert-storm', paper=theme, sequence=0, pending=false;
  function image(path){
    if(!assets.has(path)) {
      const img=new Image(); img.src=asset(path);
      assets.set(path,img.decode().then(()=>img));
    }
    return assets.get(path);
  }
  function line(x,y,x2,y2,stroke,weight=1.5){
    c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=weight;c.strokeStyle=stroke;c.stroke();
  }
  function badge(x,y,r,code,color){
    c.beginPath();
    for(let i=0;i<8;i++) {
      const a=(i+.5)*Math.PI/4;
      c.lineTo(x+r*Math.cos(a),y+r*Math.sin(a));
    }
    c.closePath();
    c.fillStyle=paper==='dark'?'#08284a':'#f7fcff';
    c.fill();c.lineWidth=2.6;c.strokeStyle=color;c.stroke();
    c.fillStyle=paper==='dark'?'#ffffff':'#052849';
    c.font='700 '+Math.round(r*1.12)+'px "Barlow Condensed"';
    c.textAlign='center';c.textBaseline='middle';c.fillText(code.toUpperCase(),x,y);
  }
  async function paint(){
    const version=++sequence;
    pending=true;
    $('#export').disabled=true;
    const light=paper==='light';
    const state=saved[id], [w,h]=dimensions[id];
    const ink=light?'#071f41':'#f9fcff', blue=light?'#0553a0':'#36dcff', green=light?'#266920':'#bcf04c';
    const border=light?'#4883a5':'#198dc5';
    const path=preview('templates',id,null,paper);
    let bg,logo;
    try {
      [bg,logo]=await Promise.all([image(path),image(light?'logos/nova-blue.png':'logos/nova-transparent.png'),
        document.fonts.load('100px Anton'),document.fonts.load('700 42px "Barlow Condensed"'),
        document.fonts.load('italic 800 90px Tomorrow'),document.fonts.load('800 32px "Noto Sans"','Tiếng Việt')]);
    } catch {
      if(version===sequence) $('#warning').textContent=t('exportFail');
      return;
    }
    if(version!==sequence) return;
    canvas.width=w;canvas.height=h;
    canvas.setAttribute('aria-label',[...state.heading,...state.lines].join(' ').replaceAll('|',' '));
    c.drawImage(bg,0,0,w,h);
    const invalid=new Set();
    function caption(value,x,y,width,height,options={}){
      const {font='barlow',align='center',color=ink,accent=false,field,code='en',slant=false}=options;
      const text=value.trim().toLocaleUpperCase(code);
      if(!text)return;
      const asian=code==='ko', noto=asian||code==='vi'||/[가-힣Ạ-ỹ]/u.test(text);
      const face=noto?'800 100px "Noto Sans","Noto Sans KR","Apple SD Gothic Neo",sans-serif':
        font==='display'?'100px Anton':font==='event'?'italic 800 100px Tomorrow':'700 100px "Barlow Condensed"';
      c.save();
      c.font=face;c.textBaseline='alphabetic';c.textAlign='left';
      const m=c.measureText(text);
      const sy=height/Math.max(1,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
      const sx=Math.min(sy*(font==='event'?.84:1.03),width/(m.actualBoundingBoxRight+m.actualBoundingBoxLeft+2));
      if(sx/sy<(noto?.46:font==='event'?.38:.44)) invalid.add(field);
      const tw=(m.actualBoundingBoxLeft+m.actualBoundingBoxRight)*sx;
      c.translate(x+(align==='left'?0:-tw/2),y+height/2);
      if(slant&&!noto)c.transform(1,0,-.105,1,0,0);
      let fill=color;
      if(accent&&$('#gradient').checked) {
        fill=c.createLinearGradient(0,0,tw,0);
        fill.addColorStop(0,light?'#064dac':'#1aa8ff');fill.addColorStop(.46,light?'#00677b':'#39e8ee');fill.addColorStop(.74,green);fill.addColorStop(1,green);
      }
      if(accent&&$('#glow').checked){
        c.shadowColor=light?'#07acf573':'#12d9ff9c';c.shadowBlur=height*.26;
      }
      c.scale(sx,sy); c.fillStyle=fill;
      c.fillText(text,m.actualBoundingBoxLeft,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2);
      c.restore();
    }
    const title=(index,x,y,width,height,extra={})=>caption(state.heading[index],x,y,width,height,
      {field:'h'+index,font:'display',accent:index===1,color:index===1?green:ink,...extra});
    const logoAt=(cx,top,width)=>c.drawImage(logo,cx-width/2,top,width,width);
    const label=(i,n,x,y,width,height,opts={})=>caption(state.lines[i].split('|')[n],x,y,width,height,
      {code:codes[i],field:'m'+i+'-'+n,...opts});
    if(id==='desert-storm'){
      logoAt(149,28,205);
      title(0,46,262,461,128,{align:'left'});
      title(1,46,411,428,122,{align:'left'});
      for(let i=0;i<7;i++){
        const y=1134+i*54;
        line(46,y,976,y,border);
        badge(77,y+27,22,codes[i],i%2?green:blue);
        label(i,0,123,y+15,355,23,{align:'left'});
        line(492,y+12,492,y+41,border);
        label(i,1,514,y+15,455,23,{align:'left',color:i%2?green:blue});
      }
    } else if(id==='crystal-market'){
      logoAt(512,11,289);
      title(0,510,327,876,109,{font:'event'});
      title(1,510,458,938,110,{font:'event'});
      line(90,610,938,610,border,3);
      title(2,512,636,800,50,{font:'event'});
      line(90,715,938,715,border,3);
      for(let i=0;i<7;i++){
        const y=992+i*67;
        line(45,y,979,y,border);
        badge(84,y+33,26,codes[i],blue);
        label(i,0,132,y+9,824,21,{align:'left',slant:true});
        label(i,1,132,y+37,824,20,{align:'left',color:i%2?green:blue,slant:true});
      }
    } else if(id==='zombie-rally'){
      logoAt(238,5,188);
      for(let i=0;i<7;i++){
        const y=196+i*148;
        line(30,y,433,y,border);
        badge(65,y+48,30,codes[i],i%2?green:blue);
        for(let j=0;j<4;j++)label(i,j,114,y+14+j*31, i<3?346:307,j<2?25:20,
          {align:'left',color:j<2?ink:i%2?green:blue,slant:j<2});
      }
    } else {
      logoAt(627,5,177);
      title(0,627,195,1050,91,{accent:true,color:green});
      for(let i=0;i<7;i++){
        const row=Math.floor(i/2),x=i===6?627:i%2?903:351;
        label(i,0,x,316+row*53,506,39,{font:'display',color:i%3===0?ink:i%3===1?blue:green});
        if(i<6&&!(i%2))line(627,318+row*53,627,354+row*53,border,2);
      }
    }
    all('[data-field]').forEach(el=>el.setAttribute('aria-invalid',invalid.has(el.dataset.field)));
    $('#warning').textContent=invalid.size?t('fit'):'';
    $('#export').disabled=!!invalid.size;
    pending=false;
  }
  function field(parent,key,value,onchange,code,aria) {
    const input=document.createElement('input');
    input.type='text';input.value=value;input.lang=code;
    input.setAttribute('aria-label',aria);input.dataset.field=key;
    input.oninput=()=>{onchange(input.value);paint()};
    parent.append(input);
  }
  function show(next,edition){
    if(templates[next]) id=next;
    if(edition)paper=edition;
    const state=saved[id];
    $('#layout').replaceChildren(...Object.keys(templates).map(k=>new Option(t(k),k)));
    $('#layout').value=id;
    $('#paper').replaceChildren(...['dark','light'].map(k=>new Option(t(k),k)));
    $('#paper').value=paper;
    $('#paper').setAttribute('aria-label',t('surface'));
    $('#resolution').textContent=size(id)+' px';
    $('#headlines').replaceChildren();
    state.heading.forEach((s,i)=>{
      if(id==='overlord-training'&&i===1)return;
      const label=document.createElement('label');
      label.textContent=t(['headline','accent','message'][i]);
      field(label,'h'+i,s,value=>state.heading[i]=value,'en',label.textContent);
      $('#headlines').append(label);
    });
    $('#translations').replaceChildren();
    state.lines.forEach((message,i)=>{
      const row=document.createElement('div');
      row.textContent=languages[codes[i]];
      message.split('|').forEach((s,j)=>field(row,'m'+i+'-'+j,s,value=>{
        const lines=state.lines[i].split('|');
        lines[j]=value.replaceAll('|',' '); state.lines[i]=lines.join('|');
      },codes[i],languages[codes[i]]+' '+(j+1)));
      $('#translations').append(row);
    });
    paint();
  }
  $('#layout').onchange=e=>show(e.target.value);
  $('#paper').onchange=e=>{paper=e.target.value;paint()};
  $('#glow').onchange=$('#gradient').onchange=paint;
  $('#restore').onclick=()=>{saved[id]=structuredClone(templates[id]);show()};
  $('#export').onclick=()=>{
    if(pending)return;
    try {
      const a=document.createElement('a');a.download='nova-'+id+'-'+paper+'.png';
      a.href=canvas.toDataURL('image/png');a.click();
    } catch {$('#warning').textContent=t('exportFail')}
  };
  return {show,useTheme(mode){paper=mode;if(!$('#studio').hidden)show()}};
})();
if (!$('#studio').hidden) window.posterStudio.show();
