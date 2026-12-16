import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
const read=file=>readFileSync(new URL('../S5bg/'+file,import.meta.url),'utf8');
const {items}=JSON.parse(read('downloads/art-directory.json'));
test('train items have searchable identifiers and standalone exports',()=>{
 const trains=items.filter(i=>i.group==='trains');
 assert.equal(trains.length,33);
 assert.equal(new Set(trains.map(i=>i.id)).size,33);
 assert.equal(trains.filter(i=>/^train-\d{6,7}$/.test(i.id)).length,29);
 const images=new Set();
 for(const i of trains){
  assert.ok(i.searchTerms.includes(i.id.slice(6)));
  const isReward=/^train-\d{6,7}$/.test(i.id);
  const gameOnly=['train-2270000','train-510027'].includes(i.id);
  assert.deepEqual(i.poses[0].editions.map(e=>e.key),gameOnly?['game']:[...(isReward?['game']:[]),'train','classic','original']);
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
 assert.equal(images.size,24);
 const chest=trains.find(i=>i.id==='train-560006');
 assert.match(chest.searchTerms,/Hero Shard and Exclusive Weapon Choice Chest/);
 assert.equal(chest.poses[0].editions[0].png,'assets/trains/game/ljq_icon_zixuanbaoxiang.png');
});

test('recorded reward IDs match the English game catalog and sprite names',()=>{
 const expected=[
  [200221,"5m Research Speed-up","item204.png"],
  [200364,"100 Diamonds","item406.png"],
  [230006,"Hero Recruitment Ticket","item230006.png"],
  [400502,"Resource Chest","cfm_icon_baoxiang_putongziyuan.png"],
  [500103,"Gear Chest (SR)","equipBoxBlue.png"],
  [500105,"SSR Gear Chest","item210463.png"],
  [510026,"Upgrade Ore","item200023.png"],
  [510027,"Skill Medal","item2270503.png"],
  [510031,"Dielectric Ceramic","icon_res_item_7005.png"],
  [510035,"Drone Parts","icon_feijilingjian.png"],
  [510037,"Battle Data 10K","sj_icon_zhandoushuju.png"],
  [520001,"Hero EXP Chest (SR)","icon_expbox.png"],
  [520002,"Iron Chest (SR)","icon_ironbox.png"],
  [520003,"Food Chest (SR)","icon_breadbox.png"],
  [520004,"Coin Chest (SR)","icon_coinbox.png"],
  [520005,"Iron Chest (SSR)","icon_ironbox.png"],
  [520006,"Food Chest (SSR)","icon_breadbox.png"],
  [520007,"Coin Chest (SSR)","icon_coinbox.png"],
  [520010,"Coin Chest (UR)","icon_coinbox.png"],
  [520011,"Hero EXP Chest (SSR)","icon_expbox.png"],
  [520016,"5-min Speed-up Chest","item210451.png"],
  [520017,"Resource Choice Chest (UR)","itemResourceBox.png"],
  [521015,"Skill Medal & Overlord Skill Badge Choice Chest","icon_item_521015.png"],
  [560006,"Hero Shard and Exclusive Weapon Choice Chest","ljq_icon_zixuanbaoxiang.png"],
  [600003,"2,500 Alliance Contribution Points","item600001.png"],
  [630013,"Lv.3 Drone Component Chest","icon_suijicheku.png"],
  [700002,"Decoration Chest","icon_baoxiang_jin.png"],
  [701000,"Universal Decor Component","icon_zhuangshiwutujian.png"],
  [2270000,"UR Hero Universal Shard","hero_fragment_orange.png"],
 ];
 for(const [id,name,png] of expected){
  const item=items.find(i=>i.id==='train-'+id);
  assert.equal(item.name,name);
  assert.equal(item.poses[0].editions[0].png,'assets/trains/game/'+png);
  assert.ok(item.description.includes('Item '+id));
 }
});
