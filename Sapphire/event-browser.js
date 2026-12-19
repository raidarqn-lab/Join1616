'use strict';
window.eventBrowser=(()=>{
  const names={banner:'evBanner',post:'evPost',badge:'evBadge'};
  let selected=eventItems[0],generation=0,timer,busy=false;
  const title=$('#ev-title'),find=$('#ev-find'),select=$('#ev-group'),list=$('#ev-list'),picker=$('#ev-picker');
  const groups=[...new Set(eventItems.map(it=>it.group))];
  const alias={Deals:'evDeals',Festivals:'evFest',Alliance:'evAllies'};
  const label=id=>alias[id]?t(alias[id]):/^S\d$/.test(id)?t('game_season5').replace('5',id.slice(1)):id;
  const match=(item,query)=>{
    const data=normalize([item.name,item.id,item.group,label(item.group),item.tags,item.group.match(/^S\d$/)?'season '+item.group.slice(1):''].join(' '));
    return query.trim().split(/\s+/).every(token=>data.includes(normalize(token)));
  };
  const formats=Object.keys(eventDesign.formats);
  const text=()=>$('#ev-blank').checked?'':title.value.trim()||selected.name;
  const blob=c=>new Promise((ok,fail)=>c.toBlob(b=>b?ok(b):fail(Error('PNG')),'image/png'));
  function save(data,name){
    const url=URL.createObjectURL(data);
    const a=document.createElement('a');a.href=url;a.download=name;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  async function showDesigns(){
    clearTimeout(timer);
    const run=++generation,item=selected,mode=theme,words=text(),finish=$('#ev-colour').value;
    const host=$('#ev-designs');
    $('#ev-name').textContent=item.name;
    $('#ev-label').textContent=label(item.group)+'  /  '+t(mode);
    $('#ev-notice').textContent='';
    host.setAttribute('aria-busy','true');
    const cards=document.createDocumentFragment();
    try{
      for(const format of formats){
        const c=await eventDesign.render(item,format,mode,words,finish);
        if(run!==generation)return;
        const card=document.createElement('div');
        card.className='ev-card '+format;
        const btn=document.createElement('button');
        c.setAttribute('aria-label',item.name+' · '+t(names[format])+' · '+t(mode));
        c.setAttribute('role','img');
        btn.innerHTML='<span>'+t(names[format])+' <small>'+c.width+' × '+c.height+'</small></span><b>'+icon('download')+' PNG</b>';
        btn.onclick=async()=>save(await blob(c),item.id+'-'+format+'-'+mode+'.png');
        card.append(c,btn);cards.append(card);
      }
      host.replaceChildren(cards);
    }catch(e){
      if(run===generation){
        host.replaceChildren();
        $('#ev-notice').textContent=t('exportFail');
      }
    }finally{if(run===generation)host.removeAttribute('aria-busy')}
  }
  function updateZip(){
    $('#ev-zip').innerHTML=busy?t('pending'):icon('download')+t('evBoth')+' · ZIP';
    $('#ev-zip').disabled=busy;
  }
  $('#ev-zip').onclick=async()=>{
    const item=selected,words=text(),finish=$('#ev-colour').value,zip=new JSZip();
    busy=true;updateZip();
    try{
      for(const format of formats)for(const mode of ['dark','light']){
        const canvas=await eventDesign.render(item,format,mode,words,finish);
        zip.file(item.id+'-'+format+'-'+mode+'.png',await blob(canvas));
      }
      save(await zip.generateAsync({type:'blob'}),'nova-'+item.id+'.zip');
    }catch{$('#ev-notice').textContent=t('exportFail')}
    finally{busy=false;updateZip()}
  };
  function choose(id){
    const item=eventItems.find(it=>it.id===id);
    if(!item)return;
    if(selected!==item||!title.value)title.value=item.name;
    selected=item;
    if(!$('#events').hidden && location.hash!=='#events/'+id)history.replaceState(null,'','#events/'+id);
    picker.value=item.id;
    list.querySelector('[aria-current]')?.removeAttribute('aria-current');
    const button=list.querySelector('[data-item="'+id+'"]');
    button?.setAttribute('aria-current','true');
    showDesigns();
  }
  const inGroup=(item,key)=>!key||item.group===key||item.tags.split(' ').includes(key);
  function filterEvents(){
    $('#ev-reset').hidden=!(select.value||find.value);
    const options=eventItems.filter(it=>inGroup(it,select.value)&&match(it,find.value));
    $('#ev-count').textContent=options.length?options.length+' / '+eventItems.length:t('none');
    $('#ev-stage').hidden=!options.length;
    picker.disabled=!options.length;
    list.innerHTML=options.map(it=>`<button data-item="${it.id}"><span>${it.name}</span><small>${label(it.group)}</small></button>`).join('');
    picker.innerHTML=options.map(it=>`<option value="${it.id}">${it.name}</option>`).join('');
    if(options.length){
      choose((options.includes(selected)?selected:options[0]).id);
      const active=list.querySelector('[aria-current]');
      if(active)list.scrollTop=active.offsetTop-80;
    }
  }
  function show(id){
    const event=eventItems.find(it=>it.id===id);
    if(event){
      if(selected!==event||!inGroup(event,select.value)||!match(event,find.value))find.value=select.value='';
      if(selected!==event)title.value=event.name;
      selected=event;
    }
    const filter=select.value;
    select.innerHTML='<option value="">'+t('categories')+'</option>'+groups.map(k=>'<option value="'+k+'">'+label(k)+' · '+eventItems.filter(it=>inGroup(it,k)).length+'</option>').join('');
    select.value=filter;
    find.placeholder=t('evSearch');
    updateZip();filterEvents();
  }
  $('#ev-reset').onclick=()=>{find.value=select.value='';filterEvents();find.focus()};
  picker.onchange=()=>choose(picker.value);
  list.onclick=e=>{const item=e.target.closest('[data-item]');if(item)choose(item.dataset.item)};
  select.onchange=find.oninput=filterEvents;
  $('#ev-colour').onchange=showDesigns;
  title.oninput=()=>{clearTimeout(timer);timer=setTimeout(showDesigns,160)};
  $('#ev-restore').onclick=()=>{title.value=selected.name;showDesigns()};
  $('#ev-blank').onchange=e=>{title.disabled=e.target.checked;showDesigns()};
  function gamePacks(){
    const host=$('#game-packs');host.replaceChildren();
    for(const group of gameLibrary.families){
      const name=gameLibrary.family(group);
      const assets=catalogue.filter(item=>item.group===group),total=assets.reduce((n,it)=>n+it.images.length*2,0);
      const button=document.createElement(window.portableFiles?'a':'button');
      button.className='secondary';
      const restore=()=>{button.innerHTML=icon('download')+' '+name+' · '+total+' PNG'};
      restore();
      if(window.portableFiles){
        button.href='downloads/'+group+'.zip';button.download=group+'.zip';
      }else button.onclick=async()=>{
        const zip=new JSZip();let count=0;
        button.disabled=true;
        try{
          for(const item of assets)for(const p of item.images.keys())for(const mode of ['dark','light']){
            button.textContent=name+' · '+(++count)+' / '+total;
            const canvas=await sapphire.draw(item,p,mode);
            zip.file(sapphire.file(item,p,mode),await blob(canvas));
            canvas.width=canvas.height=0;
          }
          save(await zip.generateAsync({type:'blob'}),group+'.zip');restore();
        }catch{button.textContent=name+' · '+t('retry')}
        finally{button.disabled=false}
      };
      host.append(button);
    }
  }
  return {show,gamePacks,label,groups};
})();
