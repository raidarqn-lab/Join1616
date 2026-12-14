import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const read=path=>readFileSync(new URL('../S5bg/'+path,import.meta.url),'utf8');

test('VS medal offers five standalone editions for SVG and transparent PNG downloads',()=>{
  const catalog=JSON.parse(read('downloads/art-directory.json'));
  const matches=catalog.items.filter(item=>item.id==='alliance-duel-vs');
  assert.equal(matches.length,1);
  const [item]=matches;
  assert.equal(item.group,'icons');
  assert.match(item.searchTerms,/VS points/i);
  const {editions}=item.poses[0];
  assert.deepEqual(editions.map(e=>e.key),['classic','copper','line','midnight','muted']);
  for(const e of editions){
    assert.equal(e.id,item.id+'--'+e.key);
    assert.equal(e.downloadType,'svg');
    assert.equal(e.filename,e.id+'.svg');
    assert.equal(e.download,'assets/alliance-duel/'+e.filename);
    assert.equal(e.preview,e.download);
    assert.equal(e.exportImage,e.download);
    const svg=read(e.download);
    assert.match(svg,/width="2048" height="2048"/);
    assert.doesNotMatch(svg,/<(?:text|script|image)\b|href="(?!#)|&(?!amp;)/);
    for(const [,id] of svg.matchAll(/href="#([^"]+)"/g))assert(svg.includes('id="'+id+'"'));
  }
});
