import {searchGuides} from './search-core.mjs?v=20261220';
const form=document.querySelector('#guide-search'),search=form.elements.q,season=form.elements.season,topic=form.elements.topic;
const guides=JSON.parse(document.querySelector('#guide-data').textContent);
const cards=[...document.querySelectorAll('[data-guide]')],status=document.querySelector('#result-count'),empty=document.querySelector('#no-results');
function fromURL(){const params=new URLSearchParams(location.search);search.value=params.get('q')||'';season.value=params.get('season')||'';topic.value=params.get('topic')||'';}
function render(updateURL=true){const state={q:search.value.trim(),season:season.value,topic:topic.value};
 const matches=searchGuides(guides,state),ids=new Set(matches.map(g=>g.id));cards.forEach(c=>c.hidden=!ids.has(c.dataset.guide));
 status.textContent=`${matches.length} ${matches.length===1?'guide':'guides'}${state.q?` matching “${state.q}”`:''}`;empty.hidden=matches.length>0;
 if(updateURL){const params=new URLSearchParams();const lang=new URLSearchParams(location.search).get('lang');if(lang)params.set('lang',lang);Object.entries(state).forEach(([k,v])=>{if(v)params.set(k,v)});history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));}
}
form.addEventListener('submit',e=>{e.preventDefault();render()});
form.addEventListener('input',()=>render());form.addEventListener('change',()=>render());
document.querySelectorAll('[data-clear]').forEach(b=>b.addEventListener('click',()=>{form.reset();render();search.focus()}));
window.addEventListener('popstate',()=>{fromURL();render(false)});fromURL();render(false);
