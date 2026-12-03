import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
const source=readFileSync(new URL('../S5bg/art-png.js',import.meta.url),'utf8');
function setup(){let calls=[],loaded='';class Image{naturalWidth=2400;naturalHeight=6000;set src(s){loaded=s;queueMicrotask(()=>this.onload())}}
 const document={baseURI:'https://www.join1616.com/S5bg/',createElement(t){assert.equal(t,'canvas');return{getContext(){return{drawImage(...a){calls.push(a)}}},toBlob(fn,type){assert.equal(type,'image/png');fn(new Blob(['PNG'],{type}))}}}};
 const ctx={window:{},document,location:{origin:'https://www.join1616.com'},Image,URL,Blob,fetch:async()=>({ok:true,blob:async()=>new Blob(['original'],{type:'image/png'})})};vm.runInNewContext(source,ctx);return{api:ctx.window.FrontierPng,calls,get loaded(){return loaded}}}
test('lossless WebP export source becomes a PNG at full resolution',async()=>{const s=setup();const r=await s.api.prepare({id:'tree--classic',preview:'small.webp',exportImage:'full.webp'});assert.equal(s.loaded,'https://www.join1616.com/S5bg/full.webp');assert.equal(r.blob.type,'image/png');assert.equal(r.width,2400);assert.equal(r.height,6000);assert.equal(r.filename,'tree--classic.png');assert.equal(s.calls.length,1)});
test('existing direct PNG preserves original bytes',async()=>{const s=setup();const r=await s.api.prepare({id:'existing',png:'file.png'});assert.equal(await r.blob.text(),'original');assert.equal(s.calls.length,0)});
test('existing atlas exports only the selected cell',()=>{const s=setup();const r=s.api.crop({columns:4,rows:3,column:2,row:1},{naturalWidth:1200,naturalHeight:900});assert.deepEqual(JSON.parse(JSON.stringify(r)),{x:600,y:300,width:300,height:300})});
test('rejects remote export sources',async()=>{const s=setup();await assert.rejects(()=>s.api.prepare({id:'x',exportImage:'https://other.invalid/a.webp'}),/hosted with the gallery/)})
test('individual SVG exports in full with its readable filename',async()=>{const s=setup();const r=await s.api.prepare({id:'game-hash--line',filename:'tech--development--fast-builder--line.svg',preview:'thumb.webp',exportImage:'icon.svg'});assert.equal(s.loaded,'https://www.join1616.com/S5bg/icon.svg');assert.equal(r.filename,'tech--development--fast-builder--line.png');assert.equal(r.blob.type,'image/png');assert.equal(r.width,2400);assert.equal(r.height,6000);assert.equal(s.calls.length,1)});
