'use strict';
const gameLibrary=(()=>{
  const families=['heroes','inventory','events','buildings','bases','decorations','trees','tactics',
    't11','trains','gorilla','season5','icons','templates','flourishes'];
  const family=key=>t('game_'+key);
  const painted = new Set(['glittering-market','overlord-training-pass','energy-loot-quest','zombie-siege']);
  const original=item=>item.id.replace(/^event-/,'');
  const hasPainting=item=>painted.has(original(item));
  let serial=0, current, pose, mode, detail=0, timer;
  // Offline releases include the complete PNG packs. On Join 1616 render from S5bg.
  const offline = (item,p,m) => 'game/'+item.group+'/'+sapphire.file(item,p,m);
  const isPack=!!window.portableFiles;
  function make(tag,cls,text) {
    const el=document.createElement(tag);
    if(cls) el.className=cls;
    if(text) el.textContent=text;
    return el;
  }
  function savePNG(canvas,file) {
    canvas.toBlob(blob=>{
      const url=URL.createObjectURL(blob);
      const a=make('a');
      a.download=file; a.href=url; a.click();
      setTimeout(()=>URL.revokeObjectURL(url),15000);
    });
  }
  async function picture(container,item,p,m,large=false) {
    if(m==='painting'){
      const img=new Image();
      img.src=asset('art/'+original(item)+'.webp'); img.alt='';
      await img.decode();
      container.replaceChildren(img);
      return;
    }
    if(isPack){
      const img=new Image();
      img.alt='';
      img.src=offline(item,p,m);
      await img.decode();
      container.replaceChildren(img);
      return;
    }
    const c=await sapphire.draw(item,p,m,large?1600:404);
    container.replaceChildren(c);
  }
  async function inspector() {
    const version=++detail, selected=current, side=mode, index=pose;
    $('#family').textContent=family(selected.group);
    $('#subject').textContent=selected.name;
    const choice=(k,v,label,active)=>`<button data-${k}="${v}" aria-pressed="${active}">${label}</button>`;
    $('#poses').innerHTML=selected.images.length>1 ? ['portrait','body'].map((id,i)=>choice('pose',i,t(id),i===index)).join(''):'';
    $('#poses').hidden=selected.images.length===1;
    $('#variants').innerHTML=(hasPainting(selected)?['painting','dark','light']:['dark','light']).map(m=>choice('tone',m,t(m==='painting'?'nova-colour':m),m===side)).join('');
    const art=$('#edition-art');
    art.className='canvas '+(side==='painting'?theme:side);
    art.textContent=t('pending');
    $('#get-game').replaceChildren();
    const work=make('div','work');
    try {
      await picture(work,selected,index,side,true);
      if(version!==detail)return;
      art.replaceChildren(work);
      if(side==='painting'){
        $('#get-game').innerHTML=link('art/'+original(selected)+'.webp',t('download')+' WebP');
        return;
      }
      const btn=make(isPack?'a':'button','action');
      btn.innerHTML=icon('download')+t('download')+' PNG';
      const file=sapphire.file(selected,index,side);
      if(isPack) { btn.href=offline(selected,index,side); btn.target='_blank'; btn.rel='noopener'; btn.innerHTML=icon('expand')+t('open')+' · PNG'; }
      else btn.onclick=()=>savePNG(work.firstChild,file);
      $('#get-game').replaceChildren(btn);
    } catch {
      if(version===detail) retry(art,inspector);
    }
  }
  function retry(el,fn){
    const btn=make('button','secondary',t('retry'));
    btn.onclick=fn;
    el.replaceChildren(btn);
  }
  function open(item){
    current=item; pose=0; mode=hasPainting(item)?'painting':theme;
    inspector();
    $('#game-dialog').showModal();
    document.body.classList.add('modal');
  }
  function render(grid,items) {
    const cards=items.map(item=>{
      const tile=make('button','tile inspect');
      const pic=make('span','canvas');
      const info=make('span','tile-text');
      info.append(make('strong',null,item.name),make('small',null,family(item.group)+(item.images.length>1?' · 2':'')));
      const call=make('span','save');
      call.innerHTML=icon('expand');
      tile.append(pic,info,call);
      tile.onclick=()=>open(item);
      grid.append(tile);
      return {item,thumb:pic};
    });
    previews(grid,cards);
  }
  function previews(grid,cards){
    const id=++serial;
    const fill=async first=>{
      for(let i=first;i<cards.length && id===serial && grid.isConnected;i+=4){
        const {item,thumb}=cards[i];
        try {await picture(thumb,item,0,hasPainting(item)?'painting':theme)} catch {thumb.innerHTML=icon('game')}
      }
    };
    // Skip intermediate queries when someone is typing quickly.
    clearTimeout(timer);
    timer=setTimeout(()=>{for(let i=0;i<4;i++)fill(i)},document.activeElement===$('#search')?150:0);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    const dialog=$('#game-dialog');
    $('#dismiss').onclick=()=>dialog.close();
    dialog.onclose=()=>document.body.classList.remove('modal');
    dialog.onclick=e=>{
      if(e.target===dialog)return dialog.close();
      const el=e.target.closest('[data-tone],[data-pose]');
      if(!el)return;
      if(el.dataset.tone)mode=el.dataset.tone;
      if(el.dataset.pose)pose=Number(el.dataset.pose);
      inspector();
      $(el.dataset.tone?'#variants [aria-pressed=true]':'#poses [aria-pressed=true]').focus();
    };
  });
  return {render,families,family,open,previews};
})();
