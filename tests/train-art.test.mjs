import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read=file=>readFileSync(new URL('../S5bg/'+file,import.meta.url),'utf8');
const {items}=JSON.parse(read('downloads/art-directory.json'));
test('train items have searchable identifiers and standalone exports',()=>{
 const trains=items.filter(i=>i.group==='trains');
 assert.equal(trains.length,31);
 assert.equal(new Set(trains.map(i=>i.id)).size,31);
 assert.equal(trains.filter(i=>/^train-\d{6}$/.test(i.id)).length,27);
 const images=new Set();
 for(const i of trains){
  assert.ok(i.searchTerms.includes(i.id.slice(6)));
  const isReward=/^train-\d{6}$/.test(i.id);
  assert.deepEqual(i.poses[0].editions.map(e=>e.key),[...(isReward?['game']:[]),'train','classic','original']);
  for(const e of i.poses[0].editions){
   assert.equal(e.download,e.preview);
   if(e.key==='game'){
    assert.equal(e.download,e.png);
    assert.equal(e.downloadType,'png');
    assert.equal(e.filename,i.id+'--game.png');
    const bytes=readFileSync(new URL('../S5bg/'+e.png,import.meta.url));
    assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    assert.equal(bytes[25],6);
    images.add(e.png);
    continue;
   }
   assert.equal(e.download,e.exportImage);
   assert.equal(e.filename,i.id+'--'+e.key+'.svg');
   const svg=read(e.download);
   assert.match(svg,/width="2048" height="2048"/);
   assert.doesNotMatch(svg,/<(?:script|image)\b|href="(?!#)|undefined/);
   for(const [,ref]of svg.matchAll(/(?:href="#|url\(#)([\w-]+)/g))assert(svg.includes('id="'+ref+'"'),ref);
  }
 }
 assert.equal(images.size,22);
 const chest=trains.find(i=>i.id==='train-560006');
 assert.match(chest.searchTerms,/Hero Shard and Exclusive Weapon Choice Chest/);
 assert.equal(chest.poses[0].editions[0].png,'assets/trains/game/ljq_icon_zixuanbaoxiang.png');
});
