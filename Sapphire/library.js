'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const portraitHeroes=['kimberly','dva','violet','scarlett','monica','murphy'];
const sketchHeroes=['kimberly','dva','violet','monica','murphy','overlord'];
const portraitPairs=new Map();
for(const hero of sketchHeroes){
  const painted=hero==='overlord'?'overlord-suit':hero+'-portrait',sketch='sketch-'+hero;
  messages[sketch]=messages[painted];
  portraitPairs.set(painted,sketch);
  portraitPairs.set(sketch,painted);
}
const groups = {
  west:frontier.ids,
  muses:prints.muses,
  places:prints.places,
  sketches: sketchHeroes.map(hero=>'sketch-'+hero),
  templates: ['desert-storm','overlord-training','zombie-rally','crystal-market'],
  objects: [...paintedLibrary.ids,'kimberly-portrait','gold-express','overlord-suit','shielded-hq',
    'cowboy-zombie','crystal-drill','coffee-recipe','victory-cup',
    ...portraitHeroes.slice(1).map(hero=>hero+'-portrait'),
    'glittering-market','overlord-training-pass','energy-loot-quest','zombie-siege','meteorite', 'radar-station', 'officer-shield', 'reward-cache','tank-commander','mutant-boss','field-crew','wanted-crew','season-legends','arcade-crew'],
  scenes:['announcement-patrol','frontline','outbreak','jackpot'],
  banners: ['nova-horizon','alliance-train', 'command-crew'],
  logos: ['nova-colour', 'nova-transparent', 'nova-blue'],
  icons: fieldIcons.ids
};
const dimensions = {
  ...prints.dimensions,
  ...Object.fromEntries([...groups.objects,...groups.sketches].map(id=>[id,[1254,1254]])),
  'announcement-patrol':[1600,900],frontline:[1672,941],outbreak:[1672,941],jackpot:[1672,941],
  'zombie-rally':[1254,1254], 'overlord-training':[1254,1254], 'desert-storm':[1024,1536],
  'crystal-market':[1024,1536],
  'nova-colour':[2048,2048], 'nova-transparent':[1254,1254], 'nova-blue':[500,500]
};
const keywords = {
  'kimberly-portrait':'kim tank hero ur portrait','gold-express':'train alliance whiskey cargo season 5 s5',
  'overlord-suit':'gorilla training armor armour battle','shielded-hq':'shield up base headquarters bubble protection enemy buster',
  'cowboy-zombie':'season 5 s5 wild west invasion sheriff','coffee-recipe':'season 5 s5 coffee factory beans menu',
  'crystal-drill':'dig digging mining ore excavator treasure','victory-cup':'apex arena storm champion duel rank rewards',
  'duel-vs':'versus alliance duel vs warzone','radar-mission':'task radar training vs day 1',
  excavation:'dig digging pickaxe treasure alliance','hq-bubble':'8h 12h 24h shield reminder headquarters base protection',
  'trade-truck':'intercity trade plunder ur trucks','hero-shard':'ur fragments legendary puzzle',
  's5-coffee':'season 5 wild west recipes beans cup factory','zombie-horde':'zombie siege zs gold zombies skull',
  stamina:'energy bottle 50','secret-task':'secret mobile squad mission envelope mail dispatch',
  teleporter:'advanced alliance random teleport transfer move base','radar-drone':'drone parts upgrade combat boost',
  'recruit-ticket':'hero recruitment voucher tavern','build-speed':'speedups timer construction research training',
  'valor-badge':'vs alliance duel medal tech research','bank-vault':'season 5 s5 bank heist plunder deposit garrison',
  'high-noon':'season 5 s5 wild west cowboy hat sheriff duel','oil-field':'ds oil refinery desert storm',
  'tank-squad':'tank unit armored armoured formation arms race','alliance-rally':'rally flag attack marshall guard mg',
  'nova-horizon':'space swish stars sapphire swoosh planet aurora',
  'field-crew':'fishing zombie trophy pilot spy ghost ops thumbs up','season-legends':'samurai jaguar sandworm mammoth',
  'arcade-crew':'operation falcon helicopter special ops frontline breakthrough count master airship sky predator',
  'wanted-crew':'code 39 64 87 frankenstein mutant bulldog butcher kaiju','mutant-boss':'zombie',
  'announcement-patrol':'announcements alliance hub messages patrol tank helicopter shield day night season 5 frontier',
  frontline:'desert storm battlefield', outbreak:'zombies city ruins', jackpot:'reward coins gold',
  'command-crew':'admin access leadership officers alliance hub zombies', 'alliance-train':'locomotive conductor engine rail gold',
  'overlord-training':'gorilla coach', 'crystal-market':'rewards inventory crystal event refresh',
  'desert-storm':'tank commander oil refinery hero', 'zombie-rally':'siege dinosaur monster',
  'radar-station':'base buildings', meteorite:'mining gathering ore iron dig', 'officer-shield':'protection leadership access',
  'reward-cache':'rewards chest bounty crystals gems', rank:'standouts trophy', notice:'news',
  calendar:'schedule', members:'players', capture:'territory', shield:'leadership access officer'
};

const colours = {
  midnight:'Midnight', sapphire:'Deep sapphire', electric:'Electric blue',
  cyan:'Cyan', mint:'Mint', lime:'Lime', ice:'Ice white'
};
let theme='dark';
try { if(localStorage.getItem('nova-art-theme')==='light') theme='light'; } catch {}
const icons = {
  light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  dark:'<path d="M21 14a9.5 9.5 0 0 1-11-11A9.5 9.5 0 1 0 21 14Z"/>',
  globe: '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  next:'<path d="m9 5 7 7-7 7"/>', prev:'<path d="m15 5-7 7 7 7"/>',
  expand:'<path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7"/>',
  down:'<path d="m6 9 6 6 6-6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4q0-1-2-1H5q-2 0-2 2v9q0 2 2 2"/>'
};
const icon = name => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
// Resolve original media paths in the web release.
// The Frontier edition is hosted with the Season 5 artwork.
webMedia['art/announcement-patrol-light.svg']='../S5/announcement-patrol.svg';
const asset = path => webMedia[path] || path.split('/').pop();
const paired = group => group==='scenes' || group==='banners' || group==='templates';
function iconFile(id,edition,style){
  const name=id+(style==='outline'?'':'-'+style)+'-'+edition+'.svg';
  const path='icons/'+(style==='outline'?'':style+'/')+edition+'/'+name;
  webMedia[path]??='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(fieldIcons.svg(id,edition,style));
  return path;
}
const preview = (group,id,edition,mode=theme) => group === 'icons' ? iconFile(id,edition,iconStyle) : `art/${id}${paired(group)&&mode==="light"?"-light":""}.${id==="announcement-patrol"?"svg":"webp"}`;
const illustrated = group => ['west','objects','sketches','muses','places'].includes(group);
const thumbnail = (group,id) => illustrated(group) ? 'small-'+id+'.webp' : asset(preview(group,id,colour));
const source = (group,id,edition,mode=theme) => group === 'logos' ? `logos/${id}.png` : preview(group,id,edition,mode);
const size = id => (dimensions[id] || (groups.banners.includes(id) ? [2172,724] : [512,512])).join(' × ');
let locale = 'en', current = 0, colour = 'cyan', surface = 'dark';
const pngExport=sapphire.pngExport();
let chosen, timer, iconStyle='enamel', rendering=0;
let sceneInk='novaInk';
function artThumb(group,id,lazy=true){
  const preview=group==='places'&&sceneInk==='novaInk'?' data-ink':'';
  return '<img alt="" src="'+thumbnail(group,id)+'"'+preview+(lazy?' loading="lazy"':'')+'>';
}
document.addEventListener('load',e=>{
  const img=e.target;
  if(!img.matches?.('img[data-ink]')||!img.isConnected)return;
  const bitmap=document.createElement('canvas');
  sapphire.renderImage(bitmap,img,'novaInk');
  bitmap.className='ink-preview';
  bitmap.setAttribute('aria-hidden','true');
  img.after(bitmap);
  img.hidden=true;
},true);
const t = key => messages[key][Object.keys(languages).indexOf(locale)];
const normalize = value => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu,'').replace(/[^\p{L}\p{N}]/gu,'');
function link(path, label, className='action') {
  return `<a class="${className}" download="${path.split('/').pop()}" href="${asset(path)}" aria-label="${label}" title="${label}">${icon('download')}${className==='save'?'':label}</a>`;
}
function setFeature(index) {
  current = (index+groups.banners.length)%groups.banners.length;
  const id = groups.banners[current];
  $('.sky').style.backgroundImage = `url("${asset(preview('banners',id))}")`;
  $('.sky').classList.toggle('orbit', id === 'command-crew');
  $('#caption').textContent = t(id);
  $('#feature').setAttribute('aria-label', t('open')+' · '+t(id));
}
function card(group,id) {
  const path = source(group,id,colour);
  const ink=group==='places'&&sceneInk==='novaInk';
  const cutout=frontier.cutouts.has(id);
  const action=ink||cutout?'<button class="save" data-png-save="'+id+'" aria-label="'+t('download')+' · '+t(id)+' · '+(ink?'Sapphire ':'')+'PNG">'+icon('download')+'</button>':
    link(path,t('download')+' · '+t(id)+' · '+path.split('.').pop().toUpperCase(),'save');
  const landscape=group==='places'&&dimensions[id][0]>dimensions[id][1];
  return `<div class="tile${landscape?' landscape':''}">
    <button class="inspect" data-id="${id}">
      <span class="canvas ${group==='icons' ? iconSurface(colour) : ''}">
        ${artThumb(group,id)}
      </span>
      <span class="tile-text"><strong>${t(id)}</strong><small>${group==='icons'?'SVG · PNG':size(id)+' · '+(ink||cutout?'PNG':path.split('.').pop().toUpperCase())}</small></span>
    </button>
    ${action}
  </div>`;
}
const iconSurface=edition=>edition==='midnight'?'light':'dark';
function iconControls(style,edition){
  return options('treatment',['enamel','outline'],style)+options('edition',fieldIcons.editions,edition);
}
function options(kind,values,active) {
  const label=t(['treatment','version'].includes(kind)?'finish':['shade','palette'].includes(kind)?'colours':kind);
  const swatch=value=>['treatment','version'].includes(kind)?'':'<i class="'+value+'"></i>';
  return `<div class="options" role="group" aria-label="${label}"><span>${label}</span><div class="switch">
    ${values.map(v=>`<button data-${kind}="${v}" aria-pressed="${active===v}">${swatch(v)}${colours[v]||t(v)}</button>`).join('')}
  </div></div>`;
}
function showDetails(id,shade=groups.places.includes(id)?sceneInk:'nova-colour') {
  const group = Object.keys(groups).find(g=>groups[g].includes(id));
  const edition = colour;
  chosen = {id,group,edition,style:iconStyle,shade};
  surface = group==='icons'?iconSurface(edition):theme;
  $('#art-name').textContent = t(id);
  $('#art-group').textContent = t(prints.byId.get(id)?.theme||paintedLibrary.byId.get(id)?.theme||group);
  $('#tip').textContent = t(prints.byId.has(id)?'printHelp':id==='command-crew' ? 'crewHelp' : group==='templates' ? 'templateHelp' : group+'Help');
  $('#size').textContent = (group==='icons' ? 'SVG · PNG  ' : '')+size(id)+' px';
  paintDetails();
  if($('#original-dialog').open)return;
  $('#original-dialog').showModal();
  document.body.classList.add('modal');
  $('dialog').scrollTop = 0;
}
async function paintDetails() {
  const {id,group,edition,style,shade}=chosen;
  const vector=group==='icons', painting=illustrated(group), tinted=painting&&shade!=='nova-colour';
  const path=vector?iconFile(id,edition,style):source(group,id,edition,surface);
  const version=++rendering;
  pngExport.clear();
  const full=$('#full'),canvas=$('#rendition'),files=$('#files');
  const layout=group==='west'?(frontier.cutouts.has(id)?'objects':'muses'):group;
  $('#canvas').className='canvas '+layout+' '+surface;
  full.hidden=tinted;
  canvas.hidden=true;
  if(full.getAttribute('src')!==asset(path))full.src=asset(path);
  files.innerHTML=tinted?'':link(path,t('download')+' '+path.split('.').pop().toUpperCase());
  if(group==='templates')files.insertAdjacentHTML('afterbegin','<button id="edit-art" class="secondary">'+t('edit')+'</button>');
  const controls=vector?iconControls(style,edition):painting?options('shade',[...(prints.byId.has(id)?['novaInk']:[]),'nova-colour',...sapphire.tones],shade):'';
  const versions=portraitPairs.has(id)?options('version',['painted','sketch'],group==='sketches'?'sketch':'painted'):'';
  const backgrounds=paired(group)?['dark','light']:['dark','light','clear'];
  $('#options').innerHTML=versions+controls+(id==='nova-colour'||group==='sketches'||prints.byId.has(id)?'':options('surface',backgrounds,surface));
  const sceneVector=group==='scenes'&&path.endsWith('.svg');
  if(!vector&&!painting&&!sceneVector)return;

  // Rasterize the selected artwork alone. The preview surface is never exported.
  const png=document.createElement('button');
  png.className=tinted?'action':'secondary';
  png.disabled=true;
  png.textContent=t('pending');
  files.append(png);
  try {
    await full.decode();
    if(version!==rendering)return;
    const [w,h]=dimensions[id]||[512,512];
    sapphire.renderImage(canvas,full,shade,w,h);
    canvas.hidden=!tinted;
    const name=vector||sceneVector?path.split('/').pop().slice(0,-4):id+(tinted?'-'+(shade==='novaInk'?'sapphire':shade):'');
    const ready=await pngExport.prepare(canvas,name+'.png',()=>version===rendering);
    if(!ready)return;
    ready.className=png.className;
    ready.innerHTML=icon('download')+t('download')+' PNG';
    png.replaceWith(ready);
  } catch {
    if(version!==rendering)return;
    png.textContent=t('retry');
    png.onclick=()=>{full.removeAttribute('src');paintDetails()};
    png.disabled=false;
  }
}
function drawGuide() {

  $('#swatches').innerHTML = Object.entries(colours).map(([key,name])=>{
    const hex = getComputedStyle(document.documentElement).getPropertyValue('--'+key).trim();
    return `<button data-colour="${hex}" aria-label="${t('copy')} ${hex}"><i style="background:var(--${key})"></i>
      <b>${name}</b><span>${hex}${icon('copy')}</span></button>`;
  }).join('');
  $('.example').style.backgroundImage = `url("${asset(preview('banners','alliance-train'))}")`;
  $('#copied').textContent='';
}
function drawDownloads() {
  const row = (thumb,title,meta,path,theme) => `<div class="pack">
    <img alt="" src="${asset(thumb)}" loading="lazy"><div><h2>${title}</h2><p>${meta}</p></div>
    ${theme?paintedLibrary.packButton(theme,t('download')+' ZIP'):link(path,t('download')+' '+path.split('.').pop().toUpperCase(),'secondary')}</div>`;
  const files = [
    ['art/sketch-kimberly.webp', t('art-classic'), '53 WebP · 17.9 MB','downloads/nova-art.zip'],
    [iconFile('duel-vs','cyan','enamel'), t('icons'), '32 × 2 × 6 · SVG + PNG · 8.5 MB','downloads/nova-icons.zip'],
    ['logos/nova-transparent.webp',t('logos'),'PNG · WebP · 7.9 MB','downloads/nova-logos.zip'],
    ['motifs/glint-grit-blue.svg', t('marks'), '16 × 7 × 2 · SVG · PNG + 3 WebP','downloads/nova-motifs.zip'],
    ['icons/cyan/crystal-cyan.svg', t('colours'),'ASE · GPL · CSS · JSON','downloads/nova-colours.zip'],
    ['icons/cyan/notice-cyan.svg',t('desktop'),'Anton · Tomorrow · Barlow Condensed · Noto Sans · Noto Sans KR · 6.4 MB','downloads/nova-desktop.zip'],
    ['icons/cyan/notice-cyan.svg', t('webfonts'), 'Anton · Tomorrow · Barlow Condensed · Noto Sans · 325 KB','downloads/nova-type.zip'],
    ['icons/cyan/members-cyan.svg','Noto Sans KR','한국어 · WOFF2 + CSS · 3.4 MB','downloads/noto-sans-kr.zip']
  ];
  const collections=(label,keys)=>'<h2 class="painted-heading">'+t(label)+'</h2><div class="painted-packs">'+keys.map(theme=>{
    const {cover,count,size}=paintedLibrary.packs.get(theme);
    const meta=frontier.cutouts.has(cover)?count+' PNG · '+t('nova-transparent'):count+' WebP · '+size+' MB';
    return row(thumbnail('objects',cover),t(theme),meta,null,theme);
  }).join('')+'</div>';
  $('#packs').innerHTML = files.slice(0,5).map(args=>row(...args)).join('')+
    collections('artPrints',prints.themes)+collections('art-sets',[...paintedLibrary.packs.keys()].filter(k=>!prints.themes.includes(k)));
  $('#font-files').innerHTML = files.slice(5).map(args=>row(...args)).join('');
  window.eventBrowser?.gamePacks();
  $('#originals').innerHTML = groups.logos.map(id=>row(preview('logos',id),'NOVA · '+t(id),size(id)+' px',source('logos',id))).join('');
}
function route() {
  const views = ['directory','events','studio','guide','downloads'];
  const page = location.hash.slice(1).split(/[/?]/)[0];
  const view = views.includes(page) ? page : 'directory';
  views.forEach(id=>{
    $('#'+id).hidden = id!==view;
    const tab = $('.main-nav a[href="#'+id+'"]');
    if (id===view) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  document.title = 'Nova Sapphire · '+t(view==='directory'?'library':view);
  if (view === 'directory') directory.render();
  if (view === 'events') window.eventBrowser.show(location.hash.split('/')[1]);
  if (view === 'guide') window.guidelines?.show();
  if (view === 'studio') window.posterStudio?.show();
  window.scrollTo(0,0);
  if (view === 'downloads') switchSection(view,'brand');
}
function switchSection(view,defaultKey) {
  const links=all('#'+view+' .jump-links a');
  const key=location.hash.split('/')[1];
  const active=links.find(a=>a.hash==='#'+view+'/'+key)||links.find(a=>a.hash==='#'+view+'/'+defaultKey);
  links.forEach(a=>{
    if(a===active)a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
    document.getElementById(a.getAttribute('aria-controls')).hidden=a!==active;
  });
  return active.hash.split('/')[1];
}
function updateTheme(){
  document.documentElement.dataset.theme=theme;
  $('.brand img').src=asset('art/nova-'+(theme==='dark'?'transparent':'blue')+'.webp');
  const next=theme==='light'?'dark':'light';
  $('#mode').innerHTML=icon(next);
  $('#mode').title=t(next);
  $('#mode').setAttribute('aria-label',t(next));
  setFeature(current);
}
$('#mode').onclick=()=>{
  theme=theme==='light'?'dark':'light';
  try {localStorage.setItem('nova-art-theme',theme)} catch {}
  colour=theme==='light'?'midnight':'cyan';
  updateTheme();
  if(!$('#directory').hidden) directory.render();
  drawGuide();
  window.posterStudio?.useTheme(theme);
  if(!$('#events').hidden)window.eventBrowser?.show();
  if(!$('#guide').hidden)window.guidelines?.show();
};
function translate(lang) {
  locale = Object.hasOwn(languages,lang) ? lang : 'en';
  document.documentElement.lang = locale;
  $('#language').value = locale;
  $('#language').setAttribute('aria-label',t('language'));
  all('[data-label]').forEach(el=>el.textContent = t(el.dataset.label));
  all('[data-hint]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.hint)));
  updateTheme();
  directory.index();
  drawGuide();
  drawDownloads();
  route();
}
async function copyHex(hex) {
  try {
    await navigator.clipboard.writeText(hex);
    $('#copied').textContent = t('copied')+' · '+hex;
    clearTimeout(timer);
    timer=setTimeout(()=>$('#copied').textContent='',2200);
  } catch {
    window.prompt(t('copy'),hex);
  }
}
function changeChoice(el,kind) {
  const value=el.dataset[kind];
  const modal=$('#original-dialog').open;
  if(modal){
    if(kind==='version'){
      if((value==='sketch')!==(chosen.group==='sketches'))showDetails(portraitPairs.get(chosen.id),chosen.shade);
    }else if(kind==='edition'){
      chosen.edition=value;
      surface=iconSurface(value);
    }else if(kind==='treatment')chosen.style=value;
    else if(kind==='shade')chosen.shade=value;
    else surface=value;
    if(kind!=='version')paintDetails();
  }else{
    if(kind==='edition')colour=value;
    else iconStyle=value;
    directory.render();
  }
  $((modal?'#options ':'#results ')+'[data-'+kind+'][aria-pressed="true"]').focus({preventScroll:true});
}

all('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
if(theme==='light') colour='midnight';
$('#language').innerHTML = Object.entries(languages).map(([code,name])=>`<option lang="${code}" value="${code}">${name}</option>`).join('');
$('#language').onchange = e=>{
  translate(e.target.value);
  try { localStorage.setItem('nova-art-language',locale); } catch {}
};
$('#feature').onclick = ()=>showDetails(groups.banners[current]);
$('#prev').onclick = ()=>setFeature(current-1);
$('#next').onclick = ()=>setFeature(current+1);
$('#close').onclick = ()=>$('dialog').close();
$('dialog').onclose = ()=>{rendering++;pngExport.clear();document.body.classList.remove('modal')};
document.addEventListener('click',e=>{
  if(e.target === $('dialog')) return $('dialog').close();
  const target=e.target.closest('button');
  if(!target) return;
  const data=target.dataset;
  if(data.collection||data.pngSave)paintedLibrary.download(target);
  if(data.palette){
    sceneInk=data.palette;
    directory.render();
    $('#results [data-palette][aria-pressed="true"]').focus({preventScroll:true});
  }
  if (target.id==='edit-art') { $('dialog').close(); window.posterStudio.show(chosen.id,surface); location.hash='studio'; }
  if (data.id) showDetails(data.id);
  const kind=['edition','surface','treatment','shade','version'].find(k=>data[k]);
  if(kind)changeChoice(target,kind);
  if (data.colour) copyHex(data.colour);
});
window.addEventListener('hashchange',route);
let preferred;
try { preferred = localStorage.getItem('nova-art-language') || localStorage.getItem('nova-language'); } catch {}
document.addEventListener('DOMContentLoaded',()=>{
  translate(new URLSearchParams(location.search).get('lang') || preferred || 'en');
});
