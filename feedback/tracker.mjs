import {copy} from './copy.mjs';
import {endpoint,apikey} from './api.mjs';

const $=id=>document.getElementById(id);
const langs={en:'English',es:'Español',pt:'Português',fr:'Français',de:'Deutsch',ko:'한국어','zh-CN':'简体中文','zh-TW':'繁體中文',vi:'Tiếng Việt',ar:'العربية'};
const areas=['transfer','passport','hub','frontier','art','other'],states=['review','planned','progress','resolved'];
const params=new URLSearchParams(location.search);
const preferred=params.get('lang')||navigator.language;
let lang=Object.hasOwn(langs,preferred)?preferred:preferred.startsWith('zh')?(/^zh-(Hant|HK|TW)/i.test(preferred)?'zh-TW':'zh-CN'):preferred.split('-')[0];
if(!Object.hasOwn(langs,lang))lang='en';
let reports=[],stage='loading';
for(const [key,name] of Object.entries(langs))$('language').add(new Option(name,key));
function el(tag,text,cls){
 const item=document.createElement(tag);
 item.textContent=text;
 if(cls)item.className=cls;
 return item;
}
function render(){
 const t=copy[lang],list=$('list');
 list.replaceChildren();
 $('refresh').disabled=stage==='loading';
 if(stage!=='ready'){$('message').textContent=t[stage];return}
 const area=$('area').value,status=$('status').value;
 const rows=reports.filter(r=>(!area||r.area===area)&&(!status||r.status===status));
 $('message').textContent=rows.length?'':reports.length?t.missing:t.empty;
 const formatter=new Intl.DateTimeFormat(lang,{dateStyle:'medium'});
 for(const r of rows){
  const item=document.createElement('article'),info=document.createElement('div'),meta=el('div','','meta');
  const id=el('b',r.reference);id.dir='ltr';
  meta.append(id,el('span',t[r.area]));
  const summary=el('p',r.summary);summary.dir='auto';summary.translate=false;
  const date=el('time',formatter.format(new Date(r.updated)));date.dateTime=r.updated;
  info.append(meta,summary,date);
  item.append(info,el('span',t[r.status],'badge '+r.status));list.append(item);
 }
}
function translate(){
 const t=copy[lang];
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title='1616 · '+t.title;
 $('language').value=lang;$('language').setAttribute('aria-label',t.language);
 for(const x of document.querySelectorAll('[data-copy]'))x.textContent=t[x.dataset.copy];
 for(const [id,first,values] of [['area','all',areas],['status','any',states]]){
  const control=$(id),value=control.value||params.get(id);
  control.replaceChildren(new Option(t[first],''),...values.map(v=>new Option(t[v],v)));
  if(values.includes(value))control.value=value;
 }
 render();
}
async function load(){
 reports=[];stage='loading';render();
 try{
  const res=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',apikey},body:'{}',cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(15000)});
  if(!res.ok)throw Error();
  const rows=await res.json();
  if(!Array.isArray(rows)||!rows.every(r=>r&&areas.includes(r.area)&&states.includes(r.status)&&
    /^(BUG|IDEA)-\d+$/.test(r.reference)&&typeof r.summary==='string'&&Number.isFinite(Date.parse(r.updated))))throw Error();
  reports=rows;stage='ready';
 }catch{stage='error'}
 render();
}
$('language').onchange=$('area').onchange=$('status').onchange=()=>{
 lang=$('language').value;params.set('lang',lang);
 for(const id of ['area','status']){
  if($(id).value)params.set(id,$(id).value);else params.delete(id);
 }
 history.replaceState(null,'',location.pathname+'?'+params);translate();
};
$('refresh').onclick=load;
window.addEventListener('pageshow',e=>{if(e.persisted)load()});
translate();load();
