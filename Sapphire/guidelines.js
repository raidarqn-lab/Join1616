'use strict';
window.guidelines=(()=>{
  const pigment={blue:'#168CF0',cyan:'#27DDE8',lime:'#B5DD4A',white:'#FFFFFF',ink:'#082B50'};
  const paint={'brush-sweep':['Dry brush','swoosh stroke underline blue paint'],'brush-circle':['Marker circle','lime oval ring highlight'],'brush-arrow':['Painted arrow','white arrow glow pointer']};
  const find=$('#mark-search');
  let finish='grit',tone='blue';
  const download=(name,title)=>link('downloads/nova-'+name+'.zip',title,'secondary');
  const file=(path,label)=>link(path,label,'file-link');
  const matchesQuery=(item,phrase)=>phrase.trim().split(/\s+/).every(token=>normalize(item.flat().join(' ')).includes(normalize(token)));
  function matches(){
    const q=$('#search').value;
    const count=q&&Object.entries({...ornaments,...paint}).filter(x=>matchesQuery(x,q)).length;
    $('#to-graphics').hidden=!count;
    $('#to-graphics').innerHTML=t('marks')+' · '+count+icon('next');
  }
  function jump(id){document.getElementById(id)?.scrollIntoView({block:'start'})}
  function open(value){
    find.value=value;
    if(value&&Object.entries(paint).some(x=>matchesQuery(x,value))&&!Object.entries(ornaments).some(x=>matchesQuery(x,value)))finish='paint';
    if(location.hash!=='#guide/graphics')location.hash='guide/graphics';
    else show();
    requestAnimationFrame(()=>requestAnimationFrame(()=>jump('custom-graphics')));
  }
  $('#to-graphics').onclick=()=>open($('#search').value);
  $('#pickMarks').onclick=()=>open('');
  let loadedGraphics=false,loadingGraphics=false;
  function graphics(){
    if(!loadedGraphics){
      if(loadingGraphics)return;
      loadingGraphics=true;
      const list=$('#mark-list');
      list.textContent=t('pending');
      openMediaPack('nova-motifs.zip').then(()=>{
        loadedGraphics=true;
        graphics();
      }).catch(()=>{
        loadingGraphics=false;
        list.innerHTML='<button class="secondary">'+t('retry')+'</button>';
        list.querySelector('button').onclick=graphics;
      });
      return;
    }
    const painting=finish==='paint';
    $('#finish').innerHTML=['grit','clean','paint'].map(key=>`<button data-finish="${key}" aria-pressed="${key===finish}">${t(key)}</button>`).join('');
    const palette=$('#mark-variants');
    palette.hidden=painting;
    palette.innerHTML=[...Object.keys(pigment),'dark','light'].map(key=>{
      const fill=pigment[key]||(key==='dark'?'linear-gradient(105deg,#138cff,#2af5ee,#c3ef4e)':'linear-gradient(105deg,#0042ae,#007496,#3c740a)');
      const name=pigment[key]||t('gradient')+' · '+t(key);
      return `<button data-ink="${key}" title="${name}" aria-label="${name}" aria-pressed="${tone===key}"><i style="background:${fill}"></i></button>`;
    }).join('')+'<span>'+(pigment[tone]?t('solid')+' · '+pigment[tone]:t('gradient')+' · '+t(tone))+'</span>';
    $('#mark-list').innerHTML=Object.entries(painting?paint:ornaments).filter(item=>matchesQuery(item,find.value)).map(([id,[title]])=>{
      const root='motifs/'+id+(painting?'':'-'+finish+'-'+tone);
      const ext=painting?'webp':'svg',background=!painting&&['ink','light'].includes(tone)?'day':'night';
      return `<div class="piece"><div class="${background}"><img alt="${title}" src="${asset(root+'.'+ext)}" loading="lazy"></div><strong>${title}</strong>
        <div class="file-links">${file(root+'.png','PNG')}${file(root+'.'+ext,ext==='svg'?'SVG':'WebP')}</div></div>`;
    }).join('')||t('none');
  }
  $('#mark-variants').onclick=e=>{
    const key=e.target.closest('[data-ink]')?.dataset.ink;
    if(key){tone=key;graphics();$('[data-ink="'+key+'"]').focus({preventScroll:true})}
  };
  $('#finish').onclick=e=>{
    const key=e.target.closest('[data-finish]')?.dataset.finish;
    if(key){finish=key;graphics();$('[data-finish="'+key+'"]').focus({preventScroll:true})}
  };
  find.oninput=()=>{
    const accepts=set=>Object.entries(set).some(row=>matchesQuery(row,find.value));
    if(find.value.trim()){
      if(finish==='paint'&&!accepts(paint)&&accepts(ornaments))finish='grit';
      else if(!accepts(ornaments)&&accepts(paint))finish='paint';
    }
    graphics();
  };
  function logos(){
    $('#logo-examples').innerHTML=[...groups.logos,'favicon'].map(id=>{
      const site=id==='favicon',name=site?'Favicon':t(id);
      const sizes=site?[512]:[dimensions[id][0],...[1024,512,256,128].filter(s=>s<dimensions[id][0])];
      const options=sizes.map((size,i)=>file('logos/'+id+(i?'-'+size:'')+'.png',size+'')).join('');
      return `<div class="piece">
        <div class="logo-well ${id==='nova-blue'?'day':'night'}"><img src="${asset('logos/'+id+'.webp')}" alt="Nova · ${name}"></div>
        <strong>${name}</strong><div class="file-links"><span>PNG · px</span>${options}</div>
        <div class="file-links">${site?file('logos/favicon.svg','SVG'):''}${file('logos/'+id+'.webp','WebP')}
        ${id==='nova-transparent'||id==='nova-blue'?'<button class="surface-toggle">'+t('surface')+'</button>':''}</div></div>`;
    }).join('');
  }
  $('#logo-examples').onclick=e=>{
    if(!e.target.closest('.surface-toggle'))return;
    const well=e.target.closest('.piece').querySelector('.logo-well');
    const next=well.classList.contains('night')?'day':well.classList.contains('day')?'checked':'night';
    well.className='logo-well '+next;
  };
  function rgb(hex){return hex.slice(1).match(/../g).map(v=>parseInt(v,16))}
  function luminance(hex){
    return rgb(hex).reduce((n,v,i)=>{
      const c=v/255;
      return n+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
    },0);
  }
  function palette(){
    const style=getComputedStyle(document.documentElement);
    const value=id=>style.getPropertyValue('--'+id).trim();
    all('#swatches button').forEach(b=>{
      const item=document.createElement('small');
      item.textContent='RGB '+rgb(b.dataset.colour).join(' · ');
      b.querySelector('small')?.remove();b.append(item);
    });
    $('#tone-pairs').innerHTML=[['ice','midnight'],['cyan','sapphire'],['midnight','lime'],['sapphire','ice']].map(([a,b])=>{
      const fg=value(a),bg=value(b),l=[luminance(fg),luminance(bg)].sort((x,y)=>y-x);
      const ratio=((l[0]+.05)/(l[1]+.05)).toFixed(1);
      return `<div style="background:${bg};color:${fg}"><b>Aa</b>${colours[a]} / ${colours[b]}<small>${t('contrast')} · ${ratio}:1</small></div>`;
    }).join('');
    $('.gradient-bars').innerHTML=['linear-gradient(105deg, #23A9FF, #3DE6ED 45%, #BEE74E 83%)','linear-gradient(110deg, #0049B0, #007187 54%, #326713 87%)'].map((v,i)=>`<button data-colour="${v}"><i style="background:${v}"></i>${t('gradient')} · ${t(i?'light':'dark')} ${icon('copy')}<small>${v}</small></button>`).join('');
  }
  function samples(){
    all('.specimens > div').forEach((card,i)=>{
      const sample=card.querySelector('div'),defaults=['desert-storm','crystal-market','welcome','example'];
      sample.textContent=$('#try-text').value||t(defaults[i]);
      let help=card.querySelector('small');
      if(!help){help=document.createElement('small');card.append(help)}
      help.textContent=['400 · 52–84 px','800i · 28–42 px','700 · 20–32 px','500 · 16–18 px'][i]+'  /  '+t(['headlineTip','accentTip','labelTip','textTip'][i]);
    });
  }
  $('#try-text').oninput=samples;
  function show(){
    const nav={'classic-logos':'logos','brand-colours':'colours','brand-type':'type','custom-graphics':'marks','brand-art':'styles'};
    $('.jump-links').innerHTML=Object.entries(nav).map(([key,name],i)=>`<button data-jump="${key}"><span>0${i+1}</span> ${t(name)}</button>`).join('');
    $('.jump-links').onclick=e=>jump(e.target.closest('button')?.dataset.jump);
    $('#brand-cover').style.backgroundImage='url("'+asset(preview('banners','nova-horizon'))+'")';
    $('#kit-links').innerHTML=download('logos',t('logos'))+download('desktop',t('desktop'))+download('motifs',t('marks'));
    $('#logo-pack').innerHTML=download('logos',t('download')+' ZIP');
    $('#mark-pack').innerHTML=download('motifs',t('download')+' ZIP');
    $('#palette-pack').innerHTML=download('colours','ASE · GPL · CSS · JSON');
    $('#font-packs').innerHTML=download('desktop',t('desktop')+' · TTF')+download('type',t('webfonts')+' · WOFF2')+link('downloads/noto-sans-kr.zip','한국어 · WOFF2','secondary');
    $('#try-text').placeholder=t('typePreview');
    find.placeholder=t('search');
    $('#sky-pair').innerHTML=['dark','light'].map(mode=>`<div><img alt="${t(mode)}" src="${asset(preview('banners','nova-horizon',null,mode))}">${file(preview('banners','nova-horizon',null,mode),t(mode)+' · WebP')}</div>`).join('');
    $('#art-links').innerHTML=download('art',t('original'))+download('icons',t('icons'))+'<a href="#studio" class="action">'+t('studio')+icon('next')+'</a>';
    logos();graphics();palette();samples();
    if(location.hash==='#guide/graphics')requestAnimationFrame(()=>jump('custom-graphics'));
  }
  matches();
  if(!$('#guide').hidden)show();
  return {show,matches};
})();
