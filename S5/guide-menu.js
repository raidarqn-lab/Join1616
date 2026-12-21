// Keep native navigation when scripts are disabled.
(() => {
  const {copy,page,preference,localized,match,picker}=window.CodeBoss;
  const menu=document.querySelector('.jg');
  const feature=document.querySelector('.jg-feature');
  const card=document.querySelector('[data-guide="season-5-code-boss-lineups"]');
  function localizeCoffeeCard(card){
    const titles={
      "en": "Coffee factories · Upgrade order",
      "de": "Kaffeefabriken · Ausbaureihenfolge",
      "es": "Fábricas de café · Orden de mejora",
      "fr": "Usines de café · Ordre des améliorations",
      "pt": "Fábricas de café · Ordem de melhoria",
      "vi": "Xưởng cà phê · Thứ tự nâng cấp",
      "ko": "커피 공장 · 업그레이드 순서",
      "zh-CN": "咖啡工厂 · 升级顺序",
      "zh-TW": "咖啡工廠 · 升級順序",
      "ar": "مصانع القهوة · ترتيب الترقية",
      "ja": "コーヒー工場 · レベルアップの順番",
      "th": "โรงงานกาแฟ · ลำดับการอัปเกรด",
      "it": "Fabbriche di caffè · Ordine di potenziamento",
      "id": "Pabrik kopi · Urutan peningkatan",
      "tr": "Kahve fabrikaları · Geliştirme sırası",
      "pl": "Fabryki kawy · Kolejność ulepszeń",
      "ru": "Кофейные фабрики · Порядок улучшения"
};
    const preferred=[new URLSearchParams(location.search).get('lang')];
    try{
      preferred.push(localStorage.getItem('nvsp-coffee-guide-language'),localStorage.getItem('nvsp-s5-lang'));
    }catch{}
    preferred.push(...(navigator.languages||[navigator.language]));
    const lang=preferred.map(tag=>{
      if(!tag)return;
      const code=tag.toLowerCase().replaceAll('_','-').split('-')[0];
      return code==='zh'?match(tag):code;
    }).find(code=>Object.hasOwn(titles,code))||'en';
    const heading=card.querySelector('h2 a');
    heading.lang=lang;
    heading.dir=lang==='ar'?'rtl':'ltr';
    heading.textContent=titles[lang];
    card.querySelector('.card-image').setAttribute('aria-label',titles[lang]);
    for(const a of card.querySelectorAll('a[href="/S5/coffee-factories/"]')){
      a.href='/S5/coffee-factories/?lang='+lang;
    }
  }
  const factory=document.querySelector('[data-guide="season-5-coffee-factories"]');
  if(factory)localizeCoffeeCard(factory);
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
