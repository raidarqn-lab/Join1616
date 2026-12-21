import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {searchGuides} from '../guides/search-core.mjs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const base='S5/coffee-factories/';
const html=read(base+'index.html');
const translations=JSON.parse(read(base+'translations.js').replace(/^const languages = /,'').replace(/;\s*$/,''));
const catalog=JSON.parse(read('guides/catalog.json'));

test('Coffee factory levels and highlighted upgrade targets match both pass options',()=>{
  const rows=Array.from(html.matchAll(/<tbody[^>]*>(.*?)<\/tbody>/gs),m=>
    Array.from(m[1].matchAll(/<tr>(.*?)<\/tr>/gs),r=>
      Array.from(r[1].matchAll(/<td><span class="(\w+)">(.*?)<\/span><\/td>/g),c=>
        (c[1]==='target'?'*':'')+c[2]).join(' ')));
  assert.deepEqual(rows,[
    ['*15 – – –','15 *15 – –','15 15 *15 –','15 15 15 *15'],
    ['*1 *1 – – –','*5 *5 – – –','5 *15 – – –','5 15 *5 – –','*15 15 *15 – –','15 15 15 *15 –','15 15 15 15 *15']
  ]);
});
test('Every guide language has complete copy, an indexed heading and a matching download',()=>{
  assert.equal(Object.keys(translations).length,17);
  const directory=read('guides/index.html');
  assert.deepEqual(JSON.parse(directory.match(/id="guide-data">(.*?)<\/script>/s)[1]),catalog);
  for(const [lang,t] of Object.entries(translations)){
    for(const key of [...Object.keys(translations.en),...Array.from(html.matchAll(/data-(?:i|label)="(.*?)"/g),m=>m[1])]){
      assert.ok(t[key]?.trim(),lang+' '+key);
    }
    assert.match(t.upgrade,/\{n\}/);
    assert.equal(searchGuides(catalog,{q:t.title,topic:'buildings'})[0]?.url,'/'+base,lang);
    const file=readFileSync(new URL('../'+base+'posters/Coffee-Factories-'+lang+'.png',import.meta.url));
    assert.equal(file.toString('ascii',1,4),'PNG');
    assert.ok(file.readUInt32BE(16)>=1200);
  }
  const pdf=readFileSync(new URL('../'+base+'Coffee-Factories-17-languages.pdf',import.meta.url));
  assert.equal(pdf.toString('ascii',0,5),'%PDF-');
});
