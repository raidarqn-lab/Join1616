export function normalize(value='') {
  return String(value).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/mobilisation/g,'mobilization').replace(/\bs5\b/g,'season 5')
    .replace(/(\d),(?=\d{3}\b)/g,'$1').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
export function searchGuides(guides,{q='',season='',topic=''}={}) {
  const terms=normalize(q).split(/\s+/).filter(Boolean);
  return guides.filter(g=> (!season || g.season===season) && (!topic || g.topicSlug===topic))
    .map(g=>{const title=normalize(g.title),keys=normalize(g.keywords.join(' '));
      const all=normalize([g.title,g.seasonLabel,g.topic,g.summary,...g.keywords,g.searchText].join(' '));
      return {guide:g,matches:terms.every(t=>all.includes(t)),score:terms.reduce((s,t)=>s+(title.includes(t)?5:keys.includes(t)?3:1),0)};})
    .filter(r=>r.matches).sort((a,b)=>b.score-a.score || b.guide.updated.localeCompare(a.guide.updated)).map(r=>r.guide);
}
