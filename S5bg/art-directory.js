(()=>{'use strict';
const $=s=>document.querySelector(s),make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e},groups={trains:'Alliance train',events:'Alliance events',heroes:'Heroes',inventory:'Inventory',bases:'Base skins',season5:'Season 5 illustrations',icons:'Frontier icons',buildings:'Base buildings',decorations:'Decorations',tactics:'Tactic cards',gorilla:'Gorilla',t11:'T11',trees:'Tech & progression trees',flourishes:'Flourishes',templates:'US Letter templates'},short={game:'In-game',train:'Train',original:'Original',classic:'Classic',copper:'Copper',line:'Teal',midnight:'Night',muted:'Muted'};
const search=$('#directory-search'),category=$('#directory-category'),edition=$('#directory-edition'),grid=$('#directory-grid'),dialog=$('#art-inspector');let items=[],page=0,pageSize=8,opener,chosenItem,chosenPose,chosenEdition,chosenLayout;const key=s=>s.toLocaleLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
function picture(t,label){if(t.preview){const img=make('img');if(t.key==='midnight'&&t.preview.includes('assets/tech-trees/'))img.dataset.darkSurface='true';img.src=t.preview;img.alt=label;img.decoding='async';return img}const art=make('span','directory-atlas');art.setAttribute('role','img');art.setAttribute('aria-label',label);art.style.backgroundImage=`url("${t.atlas}")`;art.style.backgroundSize=`${t.columns*100}% ${t.rows*100}%`;art.style.backgroundPosition=`${t.columns===1?0:t.column/(t.columns-1)*100}% ${t.rows===1?0:t.row/(t.rows-1)*100}%`;return art}
function treeSections(sections){
 category.querySelector('[data-tech-sections]')?.remove();
 if(!sections?.length)return;
 const group=make('optgroup');group.label='Tech trees';group.dataset.techSections='true';
 for(const section of sections)group.append(new Option(section.label,section.id));
 category.append(group);
}
const events=[
 ['christmas-flight','Christmas Flight','Christmas Celebration 2026 sleigh Santa reindeer tree gifts winter holiday seasonal'],
 ['glittering-market','Glittering Market','Shop hot deals crystals market'],
 ['overlord-training-pass','Overlord Training Battle Pass','Shop hot deals gorilla pass'],
 ['energy-loot-quest','Energy Loot Quest','Shop hot deals crystals lightning'],
 ['zombie-siege','Zombie Siege','ZS defense horde zombies'],
 ['marshals-guard',"Marshall’s Guard",'MG Marshal Guard Alliance Exercise'],
 ['street-rush','Street Rush','SR runner distance truck coins'],
 ['meteorite','Meteorite','meteor iron ore gathering'],
 ['desert-storm','Desert Storm','DS oil field refinery'],
 ['canyon-storm','Canyon Storm','CS power tower'],
 ['alliance-donations','Alliance Donations','Tech donate contribution donations resources DN'],
 ['code-boss','Code Boss','Wanted Boss 39 64 87']
].map(([id,name,searchTerms])=>{
 const file='assets/events/'+id;
 return {id,name,group:'events',category:'Alliance events',collections:['season5'],searchTerms,
  description:'1616 Classic · Teal and ochre engraving on a transparent canvas.',
  poses:[{label:name,editions:[{key:'classic',id:id+'--classic',label:'1616 Classic',
    preview:file+'-small.webp'+(id==='christmas-flight'?'?v=8c1d5adc':''),exportImage:file+'.webp',download:file+'.webp',
    downloadType:'webp',filename:id+'--classic.webp'}]}]};
});
function editionOptions(){
 const train=category.value==='trains';
 for(const opt of [...edition.options])if(opt.dataset.train)opt.remove();
 if(train){
  for(const [label,value] of [['In-game · Last War','game'],['Train · Full colour','train'],['Portal original','original']]){
   const opt=new Option(label,value);opt.dataset.train='true';edition.append(opt);
  }
 }
 for(const opt of edition.options)opt.hidden=train&&!['game','classic','train','original'].includes(opt.value);
 if(train)edition.value='game';
}
function matches(){const q=key(search.value);return items.filter(i=>(category.value==='all'||i.group===category.value||i.collections?.includes(category.value))&&(!q||key(i.name+' '+i.category+' '+i.id+' '+(i.searchTerms||'')).includes(q)))}
function render(){const found=matches(),pages=Math.max(1,Math.ceil(found.length/pageSize));page=Math.min(page,pages-1);grid.replaceChildren();for(const item of found.slice(page*pageSize,(page+1)*pageSize)){const b=make('button','directory-card');b.type='button';if(item.group==='trains'){b.classList.add('train-reward-card');b.title=item.name}b.setAttribute('aria-label','View '+item.name+' · '+groups[item.group]);const art=make('span','directory-card-art'+(item.poses.length>1?' paired':''));for(const pose of item.poses){const t=pose.editions.find(t=>t.key===edition.value)||pose.editions[0],wrap=make('span','directory-card-pose');wrap.append(picture(t,item.name+' — '+pose.label));art.append(wrap)}const copy=make('span','directory-card-copy');copy.append(make('strong',null,item.name),make('span',null,groups[item.group]+(item.group==='trains'&&item.id.match(/^train-\d+$/)?' · #'+item.id.slice(6):item.poses.length>1?' · Both poses':item.group==='events'?' · Classic':'')));b.append(art,copy);b.onclick=()=>open(item,b);grid.append(b)}$('#directory-count').textContent=found.length?`${page*pageSize+1}–${Math.min((page+1)*pageSize,found.length)} of ${found.length} images`:'0 images';$('#directory-empty').hidden=found.length>0;grid.hidden=found.length===0;$('#directory-page').textContent=`Page ${page+1} of ${pages}`;$('#directory-prev').disabled=page===0;$('#directory-next').disabled=page>=pages-1}
let pngVersion=0,pngObjectUrl;
function clearPng(){pngVersion++;if(pngObjectUrl)URL.revokeObjectURL(pngObjectUrl);pngObjectUrl=undefined;const link=$('#inspector-png');link.removeAttribute('href');link.removeAttribute('download');link.setAttribute('aria-disabled','true');link.textContent='Preparing PNG…';$('#inspector-png-retry').hidden=true;}
async function preparePng(t){clearPng();const version=pngVersion;$('#inspector-png-status').textContent='Preparing transparent PNG…';try{const result=await FrontierPng.prepare(t);if(version!==pngVersion)return;pngObjectUrl=URL.createObjectURL(result.blob);const link=$('#inspector-png');link.href=pngObjectUrl;link.download=result.filename;link.removeAttribute('aria-disabled');link.textContent='Download PNG';$('#inspector-png-status').textContent=`Transparent PNG · ${result.width} × ${result.height} px`;}catch(error){if(version!==pngVersion)return;$('#inspector-png').textContent='PNG unavailable';$('#inspector-png-status').textContent=error.message;$('#inspector-png-retry').hidden=false;}}
$('#inspector-png-retry').onclick=()=>preparePng(chosenEdition);
function choose(pose,t){for(const button of $('#inspector-layouts').children){const layout=chosenItem.layouts?.find(x=>x.value===button.dataset.layout),preview=layout?.poses[0].editions.find(x=>x.key===t.key);if(preview)button.replaceChildren(picture(preview,chosenItem.name+' — '+layout.label),make('span',null,layout.label));}const full=$('#inspector-full');full.hidden=!chosenItem.wide;full.textContent=chosenItem.pageSize?'View full page':'View full diagram';full.href=t.fullPreview||t.png||t.preview||'#';const pack=$('#inspector-png-pack');pack.hidden=!t.pngPack;pack.href=t.pngPack||'#';preparePng(t);chosenPose=pose;chosenEdition=t;$('#inspector-art').replaceChildren(picture(t,chosenItem.name+' — '+pose.label+' — '+t.label));$('#inspector-selection').textContent=(chosenItem.layouts?.length>1||chosenItem.poses.length>1||pose.label.startsWith('Promotion level ')||pose.label.includes('appearance')?pose.label+' · ':'')+t.label;$('#inspector-file').textContent=t.downloadType==='pack'?`In the SVG pack: ${t.filename}`:'Separate SVG · transparent background';const link=$('#inspector-download');link.href=t.download;link.textContent=t.downloadType==='pack'?'Download SVG pack':'Download SVG';link.hidden=t.downloadType==='png';
if(t.downloadType==='png'){
 $('#inspector-file').textContent='Original PNG · Last War';
}else if(t.downloadType==='webp'){
 link.textContent='Download WebP';
 $('#inspector-file').textContent='Full size · Transparent WebP';
}if(t.download.startsWith('http'))link.removeAttribute('download');else link.setAttribute('download',t.filename||'');for(const b of document.querySelectorAll('[data-edition-id]'))b.setAttribute('aria-pressed',String(b.dataset.editionId===t.id));}
function showOptions(poses){const holder=$('#inspector-poses');holder.replaceChildren();for(const pose of poses){const section=make('section','inspector-pose');if(poses.length>1)section.append(make('h3',null,pose.label));const options=make('div','inspector-editions');for(const t of pose.editions){const button=make('button','inspector-edition');button.type='button';button.dataset.editionId=t.id;button.setAttribute('aria-label',pose.label+' — '+t.label);button.title=t.label;button.append(picture(t,chosenItem.name+' — '+t.label),make('span','edition-name',short[t.key]));button.onclick=()=>choose(pose,t);options.append(button)}section.append(options);holder.append(section)}const pose=poses[0];choose(pose,pose.editions.find(t=>t.key===(chosenEdition?.key||edition.value))||pose.editions[0]);}
function open(item,b){opener=b;chosenItem=item;chosenEdition=undefined;$('#inspector-title').textContent=item.name;$('#inspector-category').textContent=groups[item.group]+(item.group==='trains'&&item.id.match(/^train-\d+$/)?' · #'+item.id.slice(6):'');dialog.classList.toggle('inspector-wide',!!item.wide);const select=$('#inspector-level');select.replaceChildren();const versions=item.levels?item.levels.map(v=>({value:String(v.level),label:'Promotion level '+v.level,poses:v.poses})):(item.variants||[]);$('#inspector-level-wrap').hidden=!versions.length;$('#inspector-version-label').textContent=item.levels?'Promotion version':'Appearance';if(versions.length){select.append(new Option(item.defaultVersionLabel||'Clean artwork','clean'));for(const v of versions)select.append(new Option(v.label,v.value));select.onchange=()=>{const v=versions.find(v=>v.value===select.value);showOptions(v?v.poses:item.poses)}}$('#inspector-hint').textContent=item.description||'Choose a colour edition to preview.';const layouts=$('#inspector-layouts');layouts.replaceChildren();layouts.hidden=!item.layouts?.length;if(item.layouts?.length){chosenLayout=item.layouts[0];for(const layout of item.layouts){const button=make('button','inspector-layout');button.type='button';button.dataset.layout=layout.value;button.setAttribute('aria-pressed',String(layout===chosenLayout));const t=layout.poses[0].editions.find(t=>t.key===edition.value)||layout.poses[0].editions[0];button.append(picture(t,item.name+' — '+layout.label),make('span',null,layout.label));button.onclick=()=>{chosenLayout=layout;for(const b of layouts.children)b.setAttribute('aria-pressed',String(b===button));showOptions(layout.poses)};layouts.append(button)}showOptions(chosenLayout.poses)}else{chosenLayout=undefined;showOptions(item.poses)}const source=$('#inspector-source');source.hidden=!item.source;source.href=item.source||'#';dialog.showModal()}
function resize(){const columns=innerWidth<600?2:innerWidth<1000?3:4;const rows=Math.max(1,Math.min(3,Math.floor(grid.parentElement.getBoundingClientRect().height>0?grid.getBoundingClientRect().height/175:2)));const next=columns*rows;if(next!==pageSize){page=Math.floor(page*pageSize/next);pageSize=next;render()}}
search.addEventListener('input',()=>{page=0;render()});category.onchange=()=>{page=0;editionOptions();render()};edition.onchange=render;$('#directory-reset').onclick=()=>{search.value='';category.value='all';editionOptions();page=0;render();search.focus()};$('#directory-prev').onclick=()=>{page--;render()};$('#directory-next').onclick=()=>{page++;render()};$('#directory-surface').onchange=e=>{grid.dataset.surface=e.target.value;$('#inspector-art').dataset.surface=e.target.value};$('#inspector-close').onclick=()=>dialog.close();dialog.addEventListener('close',()=>{clearPng();opener?.focus()});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
function view(name){for(const v of ['library','guide','downloads'])$('#'+v+'-view').hidden=v!==name;for(const b of document.querySelectorAll('[data-view]'))b.setAttribute('aria-pressed',String(b.dataset.view===name));if(name==='library')resize();}
for(const b of document.querySelectorAll('[data-view]'))b.onclick=()=>{view(b.dataset.view);history.replaceState(null,'','#'+(b.dataset.view==='library'?'directory':b.dataset.view))};for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);const toast=$('#directory-toast');toast.textContent='Copied '+b.dataset.copy;toast.hidden=false;setTimeout(()=>toast.hidden=true,1800)}catch{b.title=b.dataset.copy}};
fetch('downloads/art-directory.json?v=trains-3').then(r=>{if(!r.ok)throw Error('Could not load catalogue');return r.json()}).then(d=>{const vsArt=d.items.find(item=>item.id==='alliance-duel-vs');
if(vsArt)vsArt.collections=[...(vsArt.collections||[]),'events'];
items=[...events,...d.items];treeSections(d.treeSections);render();resize();new ResizeObserver(resize).observe(grid);const hash=location.hash;const event=events.find(e=>'#'+e.id===hash);
if(hash==='#trains'||hash.startsWith('#train-')){
 category.value='trains';editionOptions();
 const selected=items.find(i=>i.group==='trains'&&'#'+i.id===hash);
 if(selected)search.value=selected.id;
 render();
 if(selected)open(selected,grid.querySelector('button'));
}
else if(event){category.value='events';search.value=event.name;render();open(event,grid.querySelector('button'))}
else if(hash==='#vs'){
 const vs=items.find(item=>item.id==='alliance-duel-vs');
 if(vs){
  search.value=vs.name;
  render();
  open(vs,grid.querySelector('button'));
 }
}else if(hash==='#guide')view('guide');else if(hash==='#downloads')view('downloads');else if(hash==='#illustrations'){category.value='season5';render()}else if(groups[hash.slice(1)]||d.treeSections?.some(t=>t.id===hash.slice(1))){category.value=hash.slice(1);render()}}).catch(()=>{$('#directory-count').textContent='The collection could not load. Please refresh.'});
})();
