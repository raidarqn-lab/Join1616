(() => {
  'use strict';
  const dataNode=document.querySelector('#game-data');
  if(!dataNode)return;
  const items=JSON.parse(dataNode.textContent),byId=new Map(items.map(item=>[item.id,item]));
  const grid=document.querySelector('#game-grid'),cards=[...grid.querySelectorAll('.game-card')];
  const search=document.querySelector('#game-search'),counter=document.querySelector('#game-count');
  const filters=[...document.querySelectorAll('[data-game-filter]')];
  const empty=document.querySelector('#game-empty');
  const dialog=document.querySelector('#game-dialog');
  let collection='all',surface='cream',opener;
  const searchKey=value=>value.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
  function filter(){
    const query=searchKey(search.value.trim());let total=0;
    for(const card of cards){const match=(collection==='all'||card.dataset.gameGroup===collection)&&(!query||searchKey(card.dataset.gameSearch).includes(query));card.hidden=!match;if(match)total++;}
    counter.textContent=`Showing ${total} of ${items.length} artworks`;
    empty.hidden=total>0;
    filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.gameFilter===collection)));
  }
  filters.forEach(button=>button.addEventListener('click',()=>{collection=button.dataset.gameFilter;filter();}));
  search.addEventListener('input',filter);
  document.querySelector('#game-reset').addEventListener('click',()=>{search.value='';collection='all';filter();search.focus();});
  document.querySelector('#game-surface').addEventListener('change',event=>{surface=event.target.value;grid.dataset.gameSurface=surface;});
  function openPreview(button){
    const item=byId.get(button.dataset.gamePreview),v=item.variants.find(version=>version.id===button.dataset.gameVariant)||item.variants[0];opener=button;
    document.querySelector('#game-dialog-title').textContent=item.name;
    document.querySelector('#game-dialog-type').textContent=item.group==='heroes'?(v.id.endsWith('-portrait')?'Hero · Shoulders-up':'Hero · Near-full-body'):{inventory:'Inventory collection',bases:'Base skin collection'}[item.group];
    const image=document.querySelector('#game-dialog-image');image.src=v.preview;image.alt=item.name+(item.group==='heroes'?(v.id.endsWith('-portrait')?' — Shoulders-up':' — Near-full-body'):'');
    document.querySelector('.game-dialog-art').dataset.gameSurface=surface;
    document.querySelector('#game-dialog-crop').textContent='Transparent SVG artwork. Preserve the internal ivory highlights when placing it on a coloured background.';
    const links=document.querySelector('#game-dialog-links');links.replaceChildren();
    for(const version of item.variants){
      if(!version.download)continue;
      const link=document.createElement('a');link.className='button';link.href=version.download;link.target='_blank';link.rel='noopener';
      link.textContent=item.group==='heroes'?(version.id.endsWith('-portrait')?'Get shoulders-up SVG':'Get body SVG'):'Get SVG';links.append(link);
    }
    dialog.showModal();
  }
  grid.addEventListener('click',event=>{const button=event.target.closest('[data-game-preview]');if(button)openPreview(button);});
  document.querySelector('#game-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.focus());
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();});
  filter();
})();
