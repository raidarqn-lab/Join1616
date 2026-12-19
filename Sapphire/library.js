'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const groups = {
  templates: ['desert-storm','overlord-training','zombie-rally','crystal-market'],
  objects: ['glittering-market','overlord-training-pass','energy-loot-quest','zombie-siege','meteorite', 'radar-station', 'officer-shield', 'reward-cache','tank-commander','mutant-boss','field-crew','wanted-crew','season-legends','arcade-crew'],
  scenes:['frontline','outbreak','jackpot'],
  banners: ['nova-horizon','alliance-train', 'command-crew'],
  logos: ['nova-colour', 'nova-transparent', 'nova-blue'],
  icons: ['alliance','transfer','members','shield','train','calendar','notice','rewards','rank','capture','bounty','crystal']
};
const dimensions = {
  'tank-commander':[1254,1254], 'mutant-boss':[1254,1254], 'field-crew':[1254,1254], 'wanted-crew':[1254,1254],
  'season-legends':[1254,1254], 'arcade-crew':[1254,1254],
  frontline:[1672,941],outbreak:[1672,941],jackpot:[1672,941],
  'glittering-market':[1254,1254], 'overlord-training-pass':[1254,1254],
  'energy-loot-quest':[1254,1254], 'zombie-siege':[1254,1254],
  'zombie-rally':[1254,1254], 'overlord-training':[1254,1254], 'desert-storm':[1024,1536],
  'crystal-market':[1024,1536], meteorite:[1254,1254], 'radar-station':[1254,1254], 'officer-shield':[1254,1254], 'reward-cache':[1254,1254],
  'nova-colour':[2048,2048], 'nova-transparent':[1254,1254], 'nova-blue':[500,500]
};
const keywords = {
  'nova-horizon':'space swish stars sapphire swoosh planet aurora',
  'field-crew':'fishing zombie trophy pilot spy ghost ops thumbs up','season-legends':'samurai jaguar sandworm mammoth',
  'arcade-crew':'operation falcon helicopter special ops frontline breakthrough count master airship sky predator',
  'wanted-crew':'code 39 64 87 frankenstein mutant bulldog butcher kaiju','mutant-boss':'zombie',
  frontline:'desert storm battlefield', outbreak:'zombies city ruins', jackpot:'reward coins gold',
  'command-crew':'admin access leadership officers alliance hub zombies', 'alliance-train':'locomotive conductor engine rail gold',
  'overlord-training':'gorilla coach', 'crystal-market':'rewards inventory crystal event refresh',
  'desert-storm':'tank commander oil refinery hero', 'zombie-rally':'siege dinosaur monster',
  'radar-station':'base buildings', meteorite:'mining gathering ore iron dig', 'officer-shield':'protection leadership access',
  'reward-cache':'rewards chest bounty crystals gems', rank:'standouts trophy', notice:'news',
  calendar:'schedule', members:'players', capture:'territory', shield:'leadership access officer'
};
const editions = {cyan:'Cyan', midnight:'Midnight', ice:'Ice'};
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
const asset = path => webMedia[path] || path.split('/').pop();
const paired = group => group==='scenes' || group==='banners' || group==='templates';
const preview = (group,id,edition,mode=theme) => group === 'icons' ? `icons/${edition}/${id}-${edition}.svg` : `art/${id}${paired(group)&&mode==="light"?"-light":""}.webp`;
const source = (group,id,edition,mode=theme) => group === 'logos' ? `logos/${id}.png` : preview(group,id,edition,mode);
const size = id => (dimensions[id] || (groups.banners.includes(id) ? [2172,724] : [512,512])).join(' × ');
let locale = 'en', current = 0, filter = 'all', colour = 'cyan', surface = 'dark';
let chosen, timer;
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
  return `<div class="tile">
    <button class="inspect" data-id="${id}">
      <span class="canvas ${group==='icons' && colour==='midnight' ? 'light' : ''}">
        <img src="${asset(preview(group,id,colour))}" alt="" loading="lazy">
      </span>
      <span class="tile-text"><strong>${t(id)}</strong><small>${group==='icons'?'SVG · PNG':size(id)+' · '+path.split('.').pop().toUpperCase()}</small></span>
    </button>
    ${link(path,t('download')+' · '+t(id)+' · '+path.split('.').pop().toUpperCase(),'save')}
  </div>`;
}
function options(kind,values,active) {
  return `<div class="options" role="group" aria-label="${t(kind)}"><span>${t(kind)}</span><div class="switch">
    ${values.map(v=>`<button data-${kind}="${v}" aria-pressed="${active===v}"><i class="${v}"></i>${editions[v]||t(v)}</button>`).join('')}
  </div></div>`;
}
function drawGrid() {
  window.eventBrowser?.matches();
  window.guidelines?.matches();
  if (gameLibrary.render()) return;
  const query = normalize($('#search').value);
  let count = 0, html = '';
  for (const [group,ids] of Object.entries(groups)) {
    if(filter !== 'all' && group !== filter) continue;
    const matches = ids.filter(id => normalize([id,t(id),t(group),messages[id][0],keywords[id]||'',group==='icons'?'SVG PNG':group==='logos'?'NOVA PNG':'WebP'].join(' ')).includes(query));
    if(!matches.length) continue;
    count += matches.length;
    const controls = group==='icons' ? options('edition',Object.keys(editions),colour) : '';
    html += `<section><div class="group-head"><h2>${t(group)} <sup>${matches.length}</sup></h2>${controls}</div>
      <div class="tiles ${group}">${matches.map(id=>card(group,id)).join('')}</div></section>`;
  }
  $('#grid').innerHTML = html;
  $('#counter').textContent = count ? t('directory')+' · '+count : t('none');
  $('#empty').hidden = !!count;
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===filter));
}
function showDetails(id) {
  const group = Object.keys(groups).find(g=>groups[g].includes(id));
  const edition = colour;
  chosen = {id,group,edition};
  surface = group==='icons' && edition==='midnight' ? 'light' : group==='icons'?'dark':theme;
  $('#art-name').textContent = t(id);
  $('#art-group').textContent = t(group);
  $('#tip').textContent = t(id==='command-crew' ? 'crewHelp' : group==='templates' ? 'templateHelp' : group+'Help');
  $('#size').textContent = (group==='icons' ? 'SVG · PNG  ' : '')+size(id)+' px';
  paintDetails();
  $('dialog').showModal();
  document.body.classList.add('modal');
  $('dialog').scrollTop = 0;
}
function paintDetails() {
  const {id,group,edition} = chosen, vector = group==='icons';
  const path = source(group,id,edition,surface);
  $('#canvas').className = 'canvas '+group+' '+surface;
  $('#full').src = asset(path);
  $('#files').innerHTML = link(path,t('download')+' '+path.split('.').pop().toUpperCase()) +
    (vector ? link(path.replace('.svg','.png'),t('download')+' PNG','secondary') : '');
  if(group==='templates') $('#files').insertAdjacentHTML('afterbegin','<button id="edit-art" class="secondary">'+t('edit')+'</button>');
  const transparent = !['banners','templates','scenes'].includes(group) && id!=='nova-colour';
  $('#options').innerHTML = paired(group) ? options('surface',['dark','light'],surface) : (vector ? options('edition',Object.keys(editions),edition) : '')+
    (transparent ? options('surface',['dark','light','clear'],surface) : '');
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
  const row = (thumb,title,meta,path) => `<div class="pack">
    <img alt="" src="${asset(thumb)}" loading="lazy"><div><h2>${title}</h2><p>${meta}</p></div>
    ${link(path, t('download')+' '+path.split('.').pop().toUpperCase(),'secondary')}</div>`;
  $('#packs').innerHTML = [
    ['art/meteorite.webp', t('original'), '34 WebP · 11 MB','downloads/nova-art.zip'],
    ['logos/nova-transparent.webp',t('logos'),'PNG · WebP · 7.9 MB','downloads/nova-logos.zip'],
    ['motifs/glint-grit-blue.svg', t('marks'), '16 × 7 × 2 · SVG · PNG + 3 WebP','downloads/nova-motifs.zip'],
    ['icons/cyan/crystal-cyan.svg', t('colours'),'ASE · GPL · CSS · JSON','downloads/nova-colours.zip'],
    ['icons/cyan/crystal-cyan.svg', t('icons'), '12 × 3 · SVG + PNG · 279 KB','downloads/nova-icons.zip'],
    ['icons/cyan/notice-cyan.svg',t('desktop'),'Anton · Tomorrow · Barlow Condensed · Noto Sans · Noto Sans KR · 6.4 MB','downloads/nova-desktop.zip'],
    ['icons/cyan/notice-cyan.svg', t('fonts'), 'Anton · Tomorrow · Barlow Condensed · Noto Sans · 325 KB','downloads/nova-type.zip'],
    ['icons/cyan/members-cyan.svg','Noto Sans KR','한국어 · WOFF2 + CSS · 3.4 MB','downloads/noto-sans-kr.zip']
  ].map(args=>row(...args)).join('');
  window.eventBrowser?.gamePacks();
  $('#originals').innerHTML = groups.logos.map(id=>row(preview('logos',id),'NOVA · '+t(id),size(id)+' px',source('logos',id))).join('');
}
function route() {
  const views = ['directory','events','studio','guide','downloads'];
  const page = location.hash.slice(1).split('/')[0];
  const view = views.includes(page) ? page : 'directory';
  views.forEach(id=>{
    $('#'+id).hidden = id!==view;
    const tab = $('nav a[href="#'+id+'"]');
    if (id===view) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  });
  document.title = 'Nova Sapphire · '+t(view==='directory'?'library':view);
  if (view === 'events') window.eventBrowser?.show();
  if (view === 'guide') window.guidelines?.show();
  if (view === 'studio') window.posterStudio?.show();
  window.scrollTo(0,0);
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
  drawGrid();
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
  $('#search').placeholder = t('search');
  $('#search').setAttribute('aria-label',t('search'));
  $('#filters').innerHTML = ['all',...Object.keys(groups)].map(id=>`<button data-filter="${id}">${t(id)}</button>`).join('');
  updateTheme();
  drawGrid();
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
function changeChoice(el) {
  if ($('dialog').open) {
    if (el.dataset.edition) {
      chosen.edition = el.dataset.edition;
      surface = chosen.edition==='midnight' ? 'light':'dark';
    } else surface = el.dataset.surface;
    paintDetails();
  } else {
    colour = el.dataset.edition;
    drawGrid();
  }
  $(($('dialog').open ? 'dialog ' : '#grid ') + (el.dataset.edition ? '[data-edition]' : '[data-surface]')+'[aria-pressed="true"]').focus({preventScroll:true});
}

all('[data-icon]').forEach(node=>node.innerHTML=icon(node.dataset.icon));
if(theme==='light') colour='midnight';
$('#language').innerHTML = Object.entries(languages).map(([code,name])=>`<option lang="${code}" value="${code}">${name}</option>`).join('');
$('#language').onchange = e=>{
  translate(e.target.value);
  try { localStorage.setItem('nova-art-language',locale); } catch {}
};
$('#search').oninput = ()=>gameLibrary.home();
$('#feature').onclick = ()=>showDetails(groups.banners[current]);
$('#prev').onclick = ()=>setFeature(current-1);
$('#next').onclick = ()=>setFeature(current+1);
$('#close').onclick = ()=>$('dialog').close();
$('dialog').onclose = ()=>document.body.classList.remove('modal');
$('#reset').onclick = ()=>{
  $('#search').value='';
  filter='all';
  $('#group').value='all';
  gameLibrary.home();
  $('#search').focus();
};
document.addEventListener('click',e=>{
  if(e.target === $('dialog')) return $('dialog').close();
  const target=e.target.closest('button');
  if(!target) return;
  const data=target.dataset;
  if (target.id==='edit-art') { $('dialog').close(); window.posterStudio.show(chosen.id,surface); location.hash='studio'; }
  if (data.id) showDetails(data.id);
  if (data.filter) { filter=data.filter; drawGrid(); }
  if (data.edition || data.surface) changeChoice(target);
  if (data.colour) copyHex(data.colour);
});
window.addEventListener('hashchange',route);
let preferred;
try { preferred = localStorage.getItem('nova-art-language') || localStorage.getItem('nova-language'); } catch {}
translate(new URLSearchParams(location.search).get('lang') || preferred || 'en');
