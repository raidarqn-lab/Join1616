'use strict';
// Keep collection, category, filters and page in the URL so a result can be bookmarked.
const directory=(()=>{
  const search=$('#search'), host=$('#results');
  const sections={nova:'original',game:'game',events:'designs',marks:'marks',resources:'resources'};
  const shortcuts={logos:'#guide/logos',colours:'#guide/colours',fontFiles:'#guide/type',templates:'#directory/nova/templates',downloads:'#downloads'};
  const nova=['west','muses','places','objects','icons','sketches','logos','templates','scenes','banners'];
  const sheetSlots={logos:15,icons:16,banners:17,templates:18,objects:19,scenes:20};
  const number=n=>n.toLocaleString(locale);
  const narrow=matchMedia('(max-width: 500px)');
  const glyphs={
    all:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    game:'<path d="M4 9q1-4 5-3h6q4-1 5 3l2 8q-1 4-4 1l-3-3H9l-3 3q-3 3-4-1zM6 10.5h4M8 8.5v4M15 11.5h.2M17 9.5h.2"/>',
    nova:'<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3zM19 3v4m-2-2h4"/>',
    events:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h1m3 0h1m3 0h1"/>',
    marks:'<path d="m4 14 11-11 6 6-11 11H4zM12 6l6 6M3 21l2-5"/>',
    resources:'<path d="m3 7 9-4 9 4-9 4zM3 12l9 4 9-4m-18 5 9 4 9-4"/>',
    logos:'<path d="m2 9 5-6h10l5 6-10 12zM2 9h20M9 3 7 9l5 12 5-12-2-6"/>',
    colours:'<path d="M12 21a9 9 0 1 1 9-10c0 6-5 3-8 5s4 5-1 5Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11.5" cy="7" r="1"/><circle cx="16.5" cy="9.5" r="1"/>',
    fontFiles:'<path d="M5 8V4h14v4m-7-4v16m-4 0h8"/>',
    templates:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M10 9v12"/>'
  };
  Object.assign(icons,glyphs,{downloads:icons.download});
  let records, categories, state;
  const label=(scope,key)=>categories[scope].get(key);
  // Consolidate overlapping source tags for browsing. Keep the originals in the search index.
  const subgroups={
    inventory:{
      'Resources & currency':'currency','Seasonal resources':'currency','Profession & skill items':'professions',
      'Boosts & movement':'boosts',Speedups:'speedups','Hero shards':'shards','Shards & heroes':'shards',
      'Tickets & vouchers':'tickets','Tickets & certificates':'tickets','Upgrade materials':'materials',
      'Crafting materials':'materials','Hero & upgrade items':'progression','Progression items':'progression',
      Overlord:'Overlord','Chests & choice boxes':'chests',Chests:'chests',Gear:'gear',
      'Decorations & cosmetics':'cosmetics','Base skins':'cosmetics'
    },
    season5:{
      'Season Events':'events','World And Transport':'world','Banks And Trade':'trade',
      'Season Buildings':'game_buildings',Professions:'professions','Coffee Menu':'coffee',
      'Protectors And High Noon':'protectors',Resources:'currency','Heroes And Enemies':'enemies','Weapons And Rewards':'weapons'
    },
    bases:{Reward:'rewards',Seasonal:'seasonal',Event:'events',Standard:'standard'}
  };
  function subtype(item){
    switch(item.group){
      case 'inventory':
        if(/\b(chest|box)\b/i.test(item.name))return 'chests';
        if(/^(coffee|whiskey)/i.test(item.name))return 'currency';
        return subgroups.inventory[item.tags]||'other';
      case 'season5': case 'bases': return subgroups[item.group][item.tags]||'other';
      case 'decorations': case 'tactics': return item.name.split(' · ')[1]||'other';
      case 'buildings': return item.tags.split(/[ _]/)[0];
      case 'trees': return item.id.startsWith('tech-illustration-')?'techIcons':'research';
      default:return '';
    }
  }
  const typeName=key=>Object.hasOwn(messages,key)?t(key):key;
  function index(){
    categories={
      game:new Map(gameLibrary.families.map(key=>[key,gameLibrary.family(key)])),
      nova:new Map(nova.map(key=>[key,t(key)])),
      events:new Map(eventBrowser.groups.map(key=>[key,eventBrowser.label(key)])),
      marks:new Map([['vector','SVG · PNG'],['paint',t('paint')]]),
      resources:new Map([['guide',t('guide')],['downloads',t('downloads')],['studio',t('studio')]])
    };
    const resources=[
      ['logos','guide','logos','Nova original favicon PNG SVG WebP transparent'],
      ['colours','guide','colours','colors palette hex RGB gradient '+Object.values(colours).join(' ')],
      ['fontFiles','guide','type','typography Anton Tomorrow Barlow Noto Sans KR'],
      ['marks','guide','graphics','motifs SVG brush'],
      ['styles','guide','styles','backgrounds banners'],
      ['studio','studio','','poster templates edit multilingual'],
      ['kit','downloads','brand','zip pack artwork logos icons colours colors palette graphics'],
      ['fontFiles','downloads','fonts','zip desktop web TTF WOFF2 Anton Tomorrow Barlow Noto Sans KR'],
      ['game','downloads','game','png zip packs '+[...categories.game.values()].join(' ')],
      ['baseLogos','downloads','logos','PNG transparent']
    ];
    const byFamily=gameLibrary.families.flatMap(k=>catalogue.filter(i=>i.group===k));
    records={
      game:byFamily.map(item=>({...item,item,sub:subtype(item),extra:[
        messages['game_'+item.group][0],item.images.length>1?'portrait body full figure hero':'',
        item.group==='events'?'alliance events':'',item.group==='season5'?'s5':'',item.group==='trees'?'technology tech tree research':'','PNG'
      ]})),
      nova:nova.flatMap(group=>groups[group].map(id=>({id,group,name:t(id),
        sub:paintedLibrary.byId.get(id)?.theme||prints.byId.get(id)?.theme||(group==='objects'?'art-classic':''),
        tags:[messages[id][0],messages[group][0],keywords[id],paintedLibrary.byId.get(id)?.tags,prints.byId.get(id)?.tags,
          group==='objects'?'painted illustration '+t('painted'):'',group==='icons'?'Last War SVG PNG outline enamel '+t('outline')+' '+t('enamel')+' '+fieldIcons.editions.join(' '):
          illustrated(group)?'Last War WebP PNG '+sapphire.tones.join(' ')+(portraitPairs.has(id)?' hero portrait '+(group==='sketches'?'sketch fashion flat illustration colour block':'painting painted'):''):group==='logos'?'NOVA PNG':'WebP',group==='templates'?'poster':''].join(' ')}))),
      events:eventItems.map(item=>({...item,href:'#events/'+item.id,extra:[
        /^S\d$/.test(item.group)?'season '+item.group.slice(1):'','banner post badge PNG'
      ]})),
      marks:Object.entries({...ornaments,...guidelines.paint}).map(([id,[name,tags]],slot)=>({
        id,name,tags,slot,group:Object.hasOwn(ornaments,id)?'vector':'paint',href:'#guide/graphics/'+id
      })),
      resources:resources.map(([key,group,part,tags])=>({name:t(key),tags,group,href:'#'+group+(part?'/'+part:'')}))
    };
    for (const [scope,items] of Object.entries(records)){
      for (const row of items){
        row.scope=scope;
        row.title=normalize(row.name);
        row.titleWords=row.name.split(/[^\p{L}\p{N}]+/u).map(normalize);
        row.terms=[row.name,row.id,row.tags,label(scope,row.group),row.group,
          typeName(row.sub),t(sections[scope]),...(row.extra||[])].filter(Boolean).map(normalize).join(' ');
        row.tokens=new Set([row.name,row.tags,row.group,row.id,label(scope,row.group),...(row.extra||[])].join(' ')
          .split(/[^\p{L}\p{N}]+/u).filter(Boolean).map(normalize));
      }
    }
    $('#shortcuts').innerHTML=Object.entries(shortcuts).map(([key,href])=>
      `<a href="${href}">${icon(key)}${t(key)}${icon('next')}</a>`).join('');
    $('#quick').replaceChildren(new Option(t('shortcuts'),''),...Object.entries(shortcuts).map(([k,v])=>new Option(t(k),v)));
  }
  function read(){
    const [path,params]=location.hash.slice(1).split('?');
    const [,scope,group]=path.split('/');
    const query=new URLSearchParams(params);
    return {
      scope:Object.hasOwn(sections,scope)?scope:'all',
      group:categories[scope] instanceof Map && categories[scope].has(group)?group:'',
      q:(query.get('q')||'').slice(0,120),sub:query.get('type')||'',
      sort:['az','za'].includes(query.get('sort'))?query.get('sort'):'',
      page:Math.max(1,parseInt(query.get('page'),10)||1)
    };
  }
  function url({scope='all',group='',q='',sub='',sort='',page=1}){
    const params=new URLSearchParams();
    if(q)params.set('q',q);
    if(sub)params.set('type',sub);
    if(sort)params.set('sort',sort);
    if(page>1)params.set('page',page);
    return '#directory'+(scope==='all'?'':'/'+scope)+(group?'/'+group:'')+(params.size?'?'+params:'');
  }
  function score(row,words){
    const phrase=words.join('');
    if(row.title===phrase)return 9;
    if(words.every(word=>row.titleWords.includes(word)))return 8;
    if(words.every(word=>row.tokens.has(word)))return 6;
    if(row.title.startsWith(phrase))return 5;
    if(words.every(word=>row.title.includes(word)))return 4;
    return words.some(word=>row.title.includes(word))?1:0;
  }
  function categoryLinks(q){
    const query=normalize(q);
    if(query.length<3)return '';
    const links=[];
    for(const scope of ['game','nova','events']){
      for(const [group,title] of categories[scope]){
        if(normalize(title).includes(query)){
          links.push(`<a href="${url({scope,group})}">${icon(scope)}${title}${icon('next')}</a>`);
        }
      }
    }
    return links.length&&links.length<=4?'<div class="related">'+links.join('')+'</div>':'';
  }
  function matching(q){
    const words=q.trim().split(/\s+/).map(normalize).filter(Boolean);
    if(!q.trim())return records;
    const exact=words.filter(word=>/^(ds|mg|zs|vs|sr|ur|ssr|dva|pve|pvp|s[1-7])$/.test(word));
    return Object.fromEntries(Object.entries(records).map(([scope,rows])=>{
      const hits=words.length?rows.filter(row=>words.every(word=>row.terms.includes(word))&&exact.every(word=>row.tokens.has(word))):[];
      for(const row of hits)row.rank=score(row,words);
      if(state.scope===scope)hits.sort((a,b)=>b.rank-a.rank);
      return [scope,hits];
    }));
  }
  function navigation(matches,total){
    const {scope,q}=state;
    const names={all:q.trim()?t('results'):t('overview')};
    for(const [id,key] of Object.entries(sections))names[id]=t(key);
    const menu=$('#collection');
    menu.replaceChildren();
    $('#collections').innerHTML=Object.entries(names).map(([id,name])=>{
      const count=id==='all'?total:matches[id].length;
      const showCount=id!=='all'||q.trim();
      menu.add(new Option(name+(showCount?' · '+number(count):''),id));
      return `<a href="${url({scope:id,q})}" ${id===scope?'aria-current="page"':''}>${icon(id)}<span>${name}</span>${showCount?'<small>'+number(count)+'</small>':''}</a>`;
    }).join('');
    menu.value=scope;
    $('#quick').value='';
  }
  function heading(title,count,href){
    return `<div class="section-head"><h2>${title} <sup>${number(count)}</sup></h2>${href?
      '<a href="'+href+'" aria-label="'+t('viewAll')+' · '+title+'">'+t('viewAll')+icon('next')+'</a>':''}</div>`;
  }
  // Small samples link directly to the full collections, including on phones.
  function samples(group){
    if(group==='west')return '<div class="samples west">'+frontier.covers.map(id=>artThumb(group,id,false)).join('')+'</div>';
    const images=group==='icons'?['duel-vs','radar-mission','excavation'].map((id,i)=>
      '<img alt="" src="'+asset(iconFile(id,['cyan','mint','lime'][i],i%2?'outline':'enamel'))+'">'):
      groups[group].slice(0,3).map(id=>artThumb(group,id,false));
    return '<div class="samples '+group+'">'+images.join('')+'</div>';
  }
  function overview(){
    let html='';
    for(const scope of ['nova','game','events']){
      html+=`<section>${heading(t(sections[scope]),records[scope].length,url({scope}))}<div class="categories ${scope}-categories">`;
      for (const [key,name] of categories[scope]){
        const count=records[scope].filter(row=>row.group===key).length;
        // The thumbnail sheet contains five rows of game artwork and two of originals.
        const slot=scope==='nova'?sheetSlots[key]:gameLibrary.families.indexOf(key);
        const featured=scope==='nova'&&['west','muses','places','objects','icons'].includes(key);
        const art=featured?samples(key):scope==='events'?'':key==='sketches'?'<i class="sketch-cover" aria-hidden="true"></i>':`<i style="background-position:${slot%3*50}% ${Math.floor(slot/3)*100/6}%" aria-hidden="true"></i>`;
        html+=`<a class="${featured?'featured':''}" href="${url({scope,group:key})}">${art}<span><strong>${name}</strong><small>${number(count)} ${t(scope==='events'?'events':'items')}</small></span>${icon('next')}</a>`;
      }
      html+='</div></section>';
    }
    host.innerHTML=html;
    for(const scope of ['marks','resources']){
      list(scope,records[scope].slice(0,4),records[scope].length,true);
    }
  }
  // Compact results keep the collection and intended action visible alongside each match.
  function links(items,global=false){
    const results=document.createElement('div');
    results.className='result-links';
    const tiles=[];
    for(const row of items){
      const {scope,group,id,name}=row;
      const target=document.createElement(row.href?'a':'button');
      if(row.href)target.href=row.href;
      const detail=(global?t(sections[scope])+' · ':'')+label(scope,group);
      target.innerHTML=icon(scope)+'<span><strong>'+name+'</strong><small>'+detail+'</small></span>'+icon(row.href?'next':'expand');
      const thumb=document.createElement('i');
      if(scope==='nova'){
        if(group==='icons')thumb.className='icon-sample '+iconSurface(colour);
        thumb.innerHTML=artThumb(group,id,false);
        target.dataset.id=id;
      }else if(scope==='game'){
        tiles.push({item:row.item,thumb});
        target.onclick=()=>gameLibrary.open(row.item);
      }else if(scope==='marks'){
        thumb.className='ornament';
        thumb.style.backgroundPosition=(row.slot%5*25)+'% '+(Math.floor(row.slot/5)*100/3)+'%';
      }
      if(['nova','game','marks'].includes(scope))target.firstChild.replaceWith(thumb);
      results.append(target);
    }
    if(tiles.length)gameLibrary.previews(results,tiles);
    return results;
  }
  function list(scope,items,total,summary){
    const section=document.createElement('section');
    if(summary)section.innerHTML=heading(t(sections[scope]),total,url({scope,q:state.q}));
    host.append(section);
    if(scope==='game'){
      const grid=document.createElement('div');
      grid.id='game';
      section.append(grid);
      gameLibrary.render(grid,items.map(row=>row.item));
    }else if(scope==='nova'){
      for(const group of nova){
        const rows=items.filter(row=>row.group===group);
        if(!rows.length)continue;
        if(group==='west'){
          for(const key of frontier.themes){
            const selected=rows.filter(row=>row.sub===key);
            if(!selected.length)continue;
            const pack=paintedLibrary.packs.get(key);
            const transparent=frontier.cutouts.has(pack.cover);
            const label=t('download')+' · '+pack.count+(transparent?' PNG':' WebP')+' · ZIP';
            const head='<div class="group-head"><h3>'+t(key)+'</h3>'+paintedLibrary.packButton(key,label)+'</div>';
            const layout=transparent?'objects':'muses';
            section.insertAdjacentHTML('beforeend',head+'<div class="tiles west '+layout+'">'+selected.map(row=>card(group,row.id)).join('')+'</div>');
          }
          continue;
        }
        const pack=paintedLibrary.packs.get(state.sub);
        const ink=group==='places'&&sceneInk==='novaInk';
        let controls=pack?paintedLibrary.packButton(state.sub,t('download')+' · '+t(state.sub)+' · '+pack.count+(ink?' PNG':' WebP')):
          group==='icons'?'<div class="icon-controls">'+iconControls(iconStyle,colour)+'</div>':'';
        if(group==='places')controls='<div class="icon-controls">'+options('palette',['novaInk','nova-colour'],sceneInk)+'</div>'+controls;
        const title=state.group===group?'':'<h3>'+t(group)+'</h3>';
        const head=title||controls?`<div class="group-head">${title}${controls}</div>`:'';
        section.insertAdjacentHTML('beforeend',head+`<div class="tiles ${group}">${rows.map(row=>card(group,row.id)).join('')}</div>`);
      }
    }else{
      section.append(links(items));
    }
  }
  function filters(matches){
    const {scope,group,q,sort}=state;
    const select=$('#group'),sub=$('#subset');
    select.replaceChildren(new Option(t('categories')+' · '+number(matches.length),''));
    for(const [id,name] of categories[scope]){
      const count=matches.filter(row=>row.group===id).length;
      if(count||id===group)select.add(new Option(name+' · '+number(count),id));
    }
    select.value=group;
    let rows=group?matches.filter(row=>row.group===group):matches;
    const types=new Map();
    if(group)for(const row of records[scope])if(row.group===group&&row.sub)types.set(row.sub,0);
    for(const row of rows)if(types.has(row.sub))types.set(row.sub,types.get(row.sub)+1);
    if(!types.has(state.sub))state.sub='';
    sub.hidden=types.size<2;
    sub.replaceChildren(new Option(t('allTypes')+' · '+rows.length,''));
    const sorted=[...types].sort(([a],[b])=>typeName(a).localeCompare(typeName(b),locale));
    for(const [id,count] of sorted)if(count||state.sub===id)sub.add(new Option(typeName(id)+' · '+count,id));
    sub.value=state.sub;
    if(state.sub)rows=rows.filter(row=>row.sub===state.sub);
    $('#sort').replaceChildren(new Option(t(q.trim()?'relevance':'defaultOrder'),''),new Option('A – Z','az'),new Option('Z – A','za'));
    $('#sort').value=sort;
    $('#sort').hidden=scope==='nova'&&!group;
    if(sort&&!$('#sort').hidden){
      const collator=new Intl.Collator(locale,{numeric:true,sensitivity:'base'});
      rows=[...rows].sort((a,b)=>collator.compare(a.name,b.name)*(sort==='az'?1:-1));
    }
    $('#reset').hidden=!(group||sort||q);
    $('#reset').href=url({scope});
    return rows;
  }
  function paginate(rows,size=24){
    const pages=Math.ceil(rows.length/size);
    const page=state.page=Math.max(1,Math.min(state.page,pages));
    if(pages>1){
      $('.pager').hidden=false;
      $('#back').disabled=page===1;
      $('#forward').disabled=page===pages;
      $('#page').replaceChildren(...Array.from({length:pages},(_,i)=>new Option((i+1)+' / '+pages,i+1)));
      $('#page').value=page;
    }
    return rows.slice((page-1)*size,page*size);
  }
  function placeholder(){
    const {scope,group}=state;
    const global=scope==='all';
    search.placeholder=global?t(narrow.matches?'searchAll':'searchHint'):t('search')+' · '+(group?label(scope,group):t(sections[scope]));
    search.setAttribute('aria-label',global?t('searchAll'):search.placeholder);
  }
  narrow.addEventListener('change',()=>{if(state)placeholder()});
  function render(){
    state=read();
    const {scope,group,q}=state;
    const global=scope==='all',home=global&&!q.trim();
    $('#directory').classList.toggle('compact',!global);
    if(search.value!==q)search.value=q;
    placeholder();
    $('#clear-search').hidden=!q;
    $('.search kbd').hidden=!!q;
    const matches=matching(q);
    const total=Object.values(matches).reduce((n,rows)=>n+rows.length,0);
    navigation(matches,total);
    host.replaceChildren();
    $('#trail').hidden=home;
    $('#tools').hidden=global;
    host.classList.toggle('search-results',global&&!home);
    $('.pager').hidden=$('#empty').hidden=true;
    $('#counter').textContent='';
    if(home)return overview();
    let count=total;
    if(global){
      $('#trail').innerHTML=heading(t('results'),total)+categoryLinks(q);
      const rows=Object.values(matches).flat().sort((a,b)=>b.rank-a.rank);
      if(total)host.append(links(paginate(rows),true));
    }else{
      const rows=filters(matches[scope]);
      count=rows.length;
      const trail=[`<a href="${url({q})}">${t(q.trim()?'results':'overview')}</a>`];
      if(group)trail.push(`<a href="${url({scope,q})}">${t(sections[scope])}</a>`);
      const title=group?label(scope,group):t(sections[scope]);
      $('#trail').innerHTML='<div class="crumbs">'+trail.join(icon('next'))+'</div>'+heading(title,count);
      if(count)list(scope,paginate(rows,scope==='nova'?40:24),count,false);
    }
    $('#empty').hidden=!!count;
    $('#widen').hidden=global||!q.trim()||!total;
    $('#widen').href=url({q});
    $('#counter').textContent=count?t('results')+' · '+number(count):t('none');
  }
  function updateQuery(){
    const next={...state,q:search.value,page:1};
    // Typing should not add a history entry for each letter.
    if(!state.q&&next.q)history.pushState(null,'',url(next));
    else history.replaceState(null,'',url(next));
    render();
  }
  search.oninput=updateQuery;
  $('#clear-search').onclick=()=>{search.value='';updateQuery();search.focus()};
  document.addEventListener('keydown',e=>{
    if(e.key!=='/'||e.altKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select')||$('dialog[open]')||$('#directory').hidden)return;
    e.preventDefault();search.focus();search.select();
  });
  $('#collection').onchange=e=>location.hash=url({scope:e.target.value,q:state.q});
  $('#quick').onchange=e=>{if(e.target.value)location.hash=e.target.value};
  $('#group').onchange=e=>location.hash=url({...state,group:e.target.value,sub:'',page:1});
  $('#subset').onchange=e=>location.hash=url({...state,sub:e.target.value,page:1});
  $('#sort').onchange=e=>location.hash=url({...state,sort:e.target.value,page:1});
  $('#page').onchange=e=>location.hash=url({...state,page:Number(e.target.value)});
  $('#back').onclick=()=>location.hash=url({...state,page:state.page-1});
  $('#forward').onclick=()=>location.hash=url({...state,page:state.page+1});
  return {index,render};
})();
