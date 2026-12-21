const root = document.documentElement;
const picker = document.getElementById('language');
const storageKey = 'nvsp-coffee-guide-language';

function supported(tag) {
  if (!tag) return;
  const normalized = tag.toLowerCase().replaceAll('_','-');
  if (/^zh(-|$)/.test(normalized)) return /^zh-(hant|tw|mo|hk)(-|$)/.test(normalized) ? 'zh-TW' : 'zh-CN';
  const code = normalized.split('-')[0];
  if(Object.hasOwn(languages,code)) return code;
}
function getSaved(key) {
  try { return localStorage.getItem(key) } catch { return null }
}
function render(code) {
  const pack = languages[code];
  const academy = ['en','de','es','pt','fr','ko','vi','ar','zh-CN','zh-TW'];
  const previous = new URLSearchParams(location.search).get('theme');
  const target = new URL('../',location.href);
  if(academy.includes(code)) target.searchParams.set('lang',code);
  if(previous==='dark'||previous==='light') target.searchParams.set('theme',previous);
  target.hash='/guides';
  document.getElementById('back').href=target.href;
  document.getElementById('png').href='./posters/Coffee-Factories-'+code+'.png';
  document.querySelector('.pick').hidden=false;
  document.getElementById('print').hidden=false;
  picker.value = code;
  root.lang = code;
  root.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = [pack.title,pack.order,pack.academy].join(' · ');
  for(const el of document.querySelectorAll('[data-i]')){
    const key = el.dataset.i;
    const string = pack[key];
    if(key === 'motto'){
      const [a,b]=string.split(' ★ ');
      const star = document.createElement('em');
      star.textContent = '★';
      star.setAttribute('aria-hidden','true');
      el.replaceChildren(a,star,b);
    } else if(['output','field','brew','count'].includes(key)) {
      el.replaceChildren(...string.split(/(720|10|12|8|4|1)/g).map((part,i)=>{
        if(i%2===0) return part;
        const number = document.createElement('strong');
        number.textContent = part;
        return number;
      }));
    } else {
      el.textContent = string;
    }
  }
  for(const el of document.querySelectorAll('[data-label]')) el.setAttribute('aria-label',pack[el.dataset.label]);
  for(const cell of document.querySelectorAll('td .target')){
    cell.parentElement.setAttribute('aria-label',pack.upgrade.replace('{n}',cell.textContent));
  }
}
for(const [code,pack] of Object.entries(languages)){
  const option = new Option(pack.name,code);
  option.lang=code;
  option.dir='auto';
  picker.add(option);
}
const preferred = [new URLSearchParams(location.search).get('lang'),getSaved(storageKey),getSaved('nvsp-s5-lang'),getSaved('nova-portal-language'),...(navigator.languages || [navigator.language])];
render(preferred.map(supported).find(Boolean) || 'en');
picker.addEventListener('change',()=>{
  const code=picker.value;
  render(code);
  try { localStorage.setItem(storageKey,code) } catch {}
  try {
    const url=new URL(location.href);
    url.searchParams.set('lang',code);
    history.replaceState(null,'',url);
  } catch {}
});
document.getElementById('print').addEventListener('click',()=>window.print());
document.getElementById('tools').hidden=false;
