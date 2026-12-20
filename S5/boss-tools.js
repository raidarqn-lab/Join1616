// Shared language, deep links and download choices for the three entry points.
window.CodeBoss = (() => {
  const copy = window.CodeBossCopy;
  const page='/S5/code-boss-lineups.html';
  const views=['formations','guide','87','39','64'];
  const units={'87':'tank','39':'aircraft','64':'missile'};
  const formats={PNG:'.png', JPG:'.jpg', WebP:'-full.webp', PDF:'.pdf'};
  function match(value) {
    if(!value) return;
    if(Object.hasOwn(copy,value)) return value;
    if(/^zh/i.test(value)) return /TW|Hant|HK|MO/i.test(value)?'zh-TW':'zh-CN';
    const code=value.toLowerCase().split('-')[0];
    if(Object.hasOwn(copy,code)) return code;
  }
  function preference() {
    const url=match(new URLSearchParams(location.search).get('lang'));
    if(url)return url;
    try {
      const saved=match(sessionStorage.getItem('code-boss-lang')) ||
        match(localStorage.getItem('nvsp-s5-lang')) || match(localStorage.getItem('raid-preferred-language'));
      if(saved)return saved;
    } catch {}
    return match(navigator.language)||'en';
  }
  const localized=(path,lang)=>path+(path.includes('?')?'&':'?')+'lang='+encodeURIComponent(lang);
  const url=(lang,view,theme)=>localized(page,lang)+'&view='+view+'&theme='+theme;
  const label=(t,key)=>t[key] || (key+' · '+t[units[key]]);
  const file=(key,mode,type)=>'/S5/boss-'+key+'-'+mode+formats[type];
  function picker(root,t) {
    const view=document.createElement('select'),mode=document.createElement('select');
    view.setAttribute('aria-label',t.lineups);
    mode.setAttribute('aria-label',t.light+' / '+t.dark);
    for (const k of views)view.add(new Option(label(t,k),k));
    for (const m of ['light','dark'])mode.add(new Option(t[m],m));
    const links=document.createElement('div');
    links.className='jg-choices';
    const update=()=>{
      links.replaceChildren();
      for (const type of Object.keys(formats)) {
        const a=document.createElement('a');
        a.textContent='↓ '+type;
        a.href=file(view.value,mode.value,type);
        a.download='';
        links.append(a);
      }
    };
    view.onchange=mode.onchange=update;
    root.replaceChildren(view,mode,links);
    update();
  }
  return {copy,page,views,units,formats,match,preference,localized,url,label,file,picker};
})();
