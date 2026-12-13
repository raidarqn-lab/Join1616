import test from 'node:test';
import assert from 'node:assert/strict';
import {blankValues,validate,payloadFor,valuesFrom} from '../season5/application-core.mjs';
import {uiCopy} from '../season5/ui-copy.mjs';
const valid=()=>({...blankValues(),server:'1524',username:'Fixture',alliance:'TEST',hero:'110,203,377',profession:'100',kills:'25.1M'});
test('destination server is rejected, including localized digits and formatting',()=>{
 for(const server of ['1616',' 1616 ','١٦١٦','۱۶۱۶','１６１６','01616','1,616']){
  assert.deepEqual(validate({...valid(),server}).filter(x=>x.field==='server'),[{field:'server',key:'currentServerDestination',step:0}]);
 }
});
test('valid origin servers remain allowed and ordinary server errors remain intact',()=>{
 for(const server of ['1','1524','1615','1617','١٥٢٤'])assert.equal(validate({...valid(),server}).length,0);
 for(const server of ['','0','abc','1616x'])assert.equal(validate({...valid(),server}).find(x=>x.field==='server').key,'numberError');
});
test('create and edit payloads cannot contain destination as current server',()=>{
 for(const editing of [false,true]){
  const model={values:valuesFrom({...payloadFor({values:valid(),lang:'en'}),currentServer:'1616'}),lang:'en',editing};
  assert.throws(()=>payloadFor(model),/Invalid form/);
  model.values.server='1524';assert.equal(payloadFor(model).currentServer,'1524');
 }
});
test('every supported language explains the destination-server mistake',()=>{
 for(const lang of ['en','es','pt','fr','ar','vi','ko','de','zh-CN','zh-TW'])assert.ok(uiCopy[lang].currentServerDestination.includes('1616'));
});
test('Chinese script choice survives a draft and submission without changing player data',async()=>{
 const {restoreDraft,saveDraft}=await import('../season5/application-core.mjs');
 for(const lang of ['zh-CN','zh-TW']){
  const model={values:{...valid(),username:'小龍123'},step:0,lang};
  const data=new Map();
  saveDraft({setItem:(k,v)=>data.set(k,v)},model);
  const restored=restoreDraft({getItem:k=>data.get(k)});
  assert.equal(restored.lang,lang);
  assert.equal(payloadFor(model).language,lang);
  assert.equal(payloadFor(model).username,'小龍123');
 }
});
