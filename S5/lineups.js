(() => {
  const {copy,views,units,preference,localized,url,label,file}=window.CodeBoss;
  const find=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
  const choices=all('[data-view]'), themes=all('[data-mode]');
  const language=find('#language'),poster=find('#poster'),native=find('#localized');
  const narrow=matchMedia('(max-width:620px)').matches, dark=matchMedia('(prefers-color-scheme:dark)').matches;
  const teams=all('.reader section').map(section=>({
    code:section.dataset.code,
    rows:[...section.querySelectorAll('dd')].map(dd=>dd.textContent.split(', '))
  }));
  const make=(tag,text,cl)=>{
    const el=document.createElement(tag);
    if(cl)el.className=cl;
    if(text)el.textContent=text;
    return el;
  };
  const write=(selector,text)=>find(selector).textContent=text;
  function lineup(t,{code,rows},brief) {
    const panel=make('section',null,'team');
    panel.dataset.boss=code;
    panel.append(make('h2',t['code'+code]+' · '+t[units[code]]),make('p',t['bonus'+code],'bonus'));
    const squad=make('div',null,'squad');
    rows.forEach((heroes,i)=>{
      const role=i?t.back:t.front;
      const row=make('div',null,'positions');
      row.setAttribute('role','group');
      row.setAttribute('aria-label',role);
      // Match in-game left and right slots even when the labels are right-to-left.
      row.dir='ltr';
      for(const key of heroes){
        const player=make('div',null,'hero'), portrait=make('img');
        portrait.src='/S5bg/assets/game/hero-'+key.toLowerCase()+'-portrait.webp';
        portrait.width=portrait.height=100;
        portrait.alt='';
        player.append(portrait,make('bdi',t[key]));
        row.append(player);
      }
      squad.append(make('strong',role),row);
    });
    panel.append(squad);
    const notes=t['notes'+code];
    const note=text=>make('p',text.replace(/\{(\w+)\}/g,(_,k)=>t[k]));
    const advice=make('div');
    panel.append(advice);
    advice.append(note(notes[0]));
    if(brief){
      const extra=make('details',null,'more');
      extra.append(make('summary',t.guide),...notes.slice(1).map(note));
      advice.append(extra);
    }else advice.append(...notes.slice(1).map(note));
    return panel;
  }
  for(const t of Object.values(copy))language.add(new Option(t.name,t.lang));
  language.hidden=find('.actions').hidden=false;
  let state;
  const permalink=()=>url(state.lang,state.key,state.mode);
  function render(){
    const params=new URLSearchParams(location.search);
    const lang=preference(), t=copy[lang], english=lang==='en';
    const key=views.includes(params.get('view'))?params.get('view'):(narrow?'87':'formations');
    const mode=themes.find(a=>a.dataset.mode===params.get('theme'))?.dataset.mode||(dark?'dark':'light');
    if(state?.lang===lang&&state.key===key&&state.mode===mode)return;
    const sameLineup=state?.lang===lang&&state.key===key;
    state={lang,key,mode};
    const html=document.documentElement;
    html.lang=language.value=lang;
    html.dir=lang==='ar'?'rtl':'ltr';
    html.dataset.theme=mode;
    language.setAttribute('aria-label',t.language);
    document.title=t.title+' | Join 1616';
    write('h1',t.title);
    write('#share',t.copy);
    write('#print',t.print);
    write('.actions a',t.library);
    write('.trail b',english?'Code Boss · Wanted Boss':t.wanted);
    const destinations=[['./',t.season],['/guides/',t.all],['/guides/',t.guides],['/guides/?topic=bosses',t.bosses]];
    all('nav a,.trail a').forEach((a,i)=>{
      a.textContent=destinations[i][1];
      a.href=localized(destinations[i][0],lang)+(i===0?'&theme='+mode:'');
    });
    for(const link of [...choices,...themes]){
      const {view,mode:theme}=link.dataset;
      if(view===key||theme===mode)link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
      link.textContent=view?label(t,view):t[theme];
      link.href=url(lang,view||key,theme||mode);
    }
    find('.switcher').setAttribute('aria-label',t.lineups);
    find('.modes').setAttribute('aria-label',t.light+' / '+t.dark);
    const phone=!!units[key];
    const [w,h]=phone?[3312,5888]:key==='guide'?[5440,8160]:[8640,5760];
    write('#current',(english?'':t.english+' · ')+label(t,key)+' · '+t[mode]);
    write('.pdf',t.both+' · PDF');
    for(const [id,type] of Object.entries({png:'PNG',jpg:'JPG',webp:'WebP',sheet:'PDF'}))
      find('#'+id).href=file(key,mode,type);
    for(const sel of ['.preview','.caption','.reader'])find(sel).hidden=!english;
    native.hidden=english;
    if(!sameLineup)native.replaceChildren();
    if(english){
      write('#resolution',w.toLocaleString('en-US')+' × '+h.toLocaleString('en-US')+' px');
      find('.preview').href=file(key,mode,'PNG');
      find('.preview').dataset.type=phone?'card':key;
      poster.width=w; poster.height=h;
      poster.alt=label(t,key)+' in '+mode+' mode. Open the full-size PNG or read the text lineups below.';
      const src='boss-'+key+'-'+mode+'.webp';
      if(poster.getAttribute('src')!==src)poster.src=src;
      poster.hidden=false;
      all('[data-code]').forEach(s=>s.hidden=phone&&s.dataset.code!==key);
    } else if(!sameLineup){
      const grid=make('div',null,phone?'teams single':'teams');
      for(const team of teams)if(!phone||team.code===key)grid.append(lineup(t,team,key==='formations'));
      native.append(make('p','EW · '+t.EW,'legend'),grid);
    }
    write('.library summary',english?'All high-resolution downloads':t.library+' · '+t.english);
    all('.library li').forEach((li,i)=>{
      li.querySelector('b').textContent=i<views.length?label(t,views[i]):t.both;
      li.querySelectorAll('.file-row span').forEach((span,j)=>span.textContent=j?t.dark:t.light);
    });
  }
  function navigate(href){
    if(new URL(href,location.href).href!==location.href)history.pushState(null,'',href);
    render();
  }
  for(const link of [...choices,...themes])link.addEventListener('click',event=>{
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||event.button!==0)return;
    event.preventDefault();navigate(link.href);
  });
  language.onchange=()=>{
    try{sessionStorage.setItem('code-boss-lang',language.value)}catch{}
    navigate(url(language.value,state.key,state.mode));
  };
  let timer;
  find('#share').onclick=async()=>{
    const href=new URL(permalink(),location.href).href;
    const t=copy[state.lang];
    try{
      await navigator.clipboard.writeText(href);
      write('#share',t.copied);
      clearTimeout(timer);
      timer=setTimeout(()=>write('#share',copy[state.lang].copy),2500);
    }catch{window.prompt(t.copy,href)}
  };
  find('.actions a').onclick=()=>{find('#files').open=true};
  find('#print').onclick=()=>window.print();
  let expanded=[];
  window.addEventListener('beforeprint',()=>{
    expanded=all('.more:not([open])');
    expanded.forEach(d=>d.open=true);
  });
  window.addEventListener('afterprint',()=>expanded.forEach(d=>d.open=false));
  window.addEventListener('popstate',render);
  render();
})();
