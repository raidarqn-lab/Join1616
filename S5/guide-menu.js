// Keep native navigation when scripts are disabled.
(() => {
  const {copy,page,preference,localized,match,picker}=window.CodeBoss;
  const menu=document.querySelector('.jg');
  const feature=document.querySelector('.jg-feature');
  const card=document.querySelector('[data-guide="season-5-code-boss-lineups"]');
  function localize(){
    const lang=menu ? match(document.documentElement.lang)||'en' : preference();
    const t=copy[lang], dir=lang==='ar'?'rtl':'ltr';
    const labels=[t.guides,t.bosses,t.category,t.lineups,t.squad,t.all];
    document.querySelectorAll('[data-jg]').forEach(el=>el.textContent=labels[el.dataset.jg]);
    if(menu){
      menu.querySelector('.jg-panel').dir=dir;
      menu.querySelector('[data-jg="5"]').href=localized('/guides/',lang);
    }
    for(const host of [menu,feature,card].filter(Boolean)){
      host.lang=lang;
      host.querySelectorAll('a').forEach(a=>{
        if(a.pathname===page)a.href=localized(page,lang);
      });
    }
    for(const host of [feature,card].filter(Boolean)){
      const get=s=>host.querySelector(s);
      host.dir=dir;
      get('img').alt='';
      get('img').closest('a').setAttribute('aria-label',t.open);
      get('small,.eyebrow').textContent=t.season+' · '+t.bosses;
      get(feature?'h2':'h2 a').textContent=t.title;
      get(feature?'p':'.card-content h2 + p').textContent=t.intro;
      get('.jg-open,.button').textContent=t.open;
      get('a[href$=".pdf"]').textContent=t.both+' · PDF (EN)';
      if(host===feature) {
        get('.jg-files summary').textContent=t.library+' · '+t.english;
        picker(get('.jg-picker'),t);
      } else {
        get('.metadata').textContent=t.english+' · PNG, JPG, WebP, PDF, XLSX';
        host.querySelectorAll('.tag').forEach((a,i)=>{
          a.textContent=t[['tank','aircraft','missile'][i]];
          a.href=localized('/guides/?q='+encodeURIComponent(a.textContent),lang);
        });
        document.querySelector('#topic [value="bosses"]').textContent=t.bosses;
      }
    }
  }
  localize();
  if(!menu)return;
  const trigger=menu.querySelector('summary');
  function position(){
    if(menu.open) menu.style.setProperty('--jg-top',Math.round(trigger.getBoundingClientRect().bottom+7)+'px');
  }
  function close(){menu.open=false}
  new MutationObserver(localize).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  menu.addEventListener('toggle',position);
  window.addEventListener('resize',position);
  window.addEventListener('scroll',()=>{if(menu.open && trigger.getBoundingClientRect().top < 0) close();else position()},{passive:true});
  document.addEventListener('click',event=>{if(!menu.contains(event.target)||event.target.closest('.jg a'))close()});
  document.addEventListener('focusin',event=>{if(!menu.contains(event.target)) close()});
  document.addEventListener('keydown',event=>{if(menu.open && event.key==='Escape'){close();trigger.focus()}});
})();
