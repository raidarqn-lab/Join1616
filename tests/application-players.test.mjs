import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {blankValues,LANGUAGES,payloadFor,saveDraft,restoreDraft,validate,valuesFrom} from '../season5/application-core.mjs';
import {playerCopy} from '../season5/player-search.mjs';
const src=readFileSync(new URL('../backend/intake-public.ts',import.meta.url),'utf8');
const {normalizeRequest,createIntakeHandler}=vm.runInNewContext(
 src.slice(src.indexOf('const module_3='),src.indexOf('const module_2='))+';module_3',
 {Response,TextDecoder,setTimeout,clearTimeout});
const form=()=>({lang:'en',applicationId:'APP-FIXTURE-12345678',submissionToken:'a'.repeat(32),
 values:{...blankValues(),username:'Red Fox',alliance:'Gold',server:'1592',hero:'100000000',profession:'100',kills:'5M',
 discordHandle:'  fox.rider  ',withGroup:'yes',expected:'5',members:[{name:'Oak',server:'١٥٩٢',alliance:'Tree'},{name:'Aster'}]}});
const code='S5-1592-0001-12345';
const invoke=async(payload,rpc,verified=true)=>{
 const handle=createIntakeHandler({rpc,verifyPublic:async()=>verified});
 const response=await handle(new Request('https://test.invalid',{method:'POST',body:JSON.stringify({transferWindow:5,...payload})}));
 assert.equal(response.headers.get('Cache-Control'),'no-store');
 return response.json();
};
test('Discord and partial groups survive drafts, intake, lookup and edits',()=>{
 const model=form();let draft;
 saveDraft({setItem:(k,v)=>draft=v},model);
 const restored=restoreDraft({getItem:()=>draft});
 const raw=payloadFor(restored);
 assert.equal(raw.discordHandle,'fox.rider');assert.equal(raw.expectedAdditionalPlayers,'5');
 assert.equal(raw.transferGroupName,'');
 assert.deepEqual(raw.groupMembers,[{name:'Oak',server:'1592',alliance:'Tree'},{name:'Aster',server:'',alliance:''}]);
 const stored=normalizeRequest(raw).payload;
 const edited=payloadFor({...restored,values:valuesFrom(stored),editing:true,confirmationCode:code,editRequestId:'edit-trial-123456'});
 assert.equal(normalizeRequest(edited).payload.discordHandle,'fox.rider');
 assert.deepEqual(edited.groupMembers,raw.groupMembers);
 for(const mode of ['no','unsure']){
  const single=payloadFor({...model,values:{...model.values,withGroup:mode,discordHandle:undefined}});
  assert.deepEqual(single.groupMembers,[]);assert.equal(single.discordHandle,'');assert.equal(single.expectedAdditionalPlayers,'');
 }
 assert.equal(valuesFrom({}).discordHandle,'');
});
test('only current form errors affect validation',()=>{
 const {values}=form();assert.deepEqual(validate(values),[]);
 for(const members of [[],[{name:'Someone'}],[{name:'Oak',server:'1592'},{name:'Oak',server:'1582'}]])
  assert.deepEqual(validate({...values,members}),[]);
 for(const member of [{name:''},{name:'Aster',server:'oops'},{name:'Red Fox',server:'1592'},{name:' OAK ',server:'1592'}])
  assert.equal(validate({...values,members:[...values.members,member]})[0].index,2);
 assert.equal(validate({...values,expected:'1'})[0].key,'groupTotalError');
 assert.throws(()=>normalizeRequest({...payloadFor(form()),discordHandle:'x'.repeat(65)}));
 for(const lang of LANGUAGES)for(const key of Object.keys(playerCopy.en))assert.ok(playerCopy[lang][key],lang+' '+key);
});
test('search requires verification and returns only bounded public game labels',async()=>{
 const calls=[],request={requestType:'player.search',term:' Oa ',server:'1592'};
 const row={name:'Oak',server:'1592',alliance:'Tree'};
 const rpc=async(name,args)=>{calls.push([name,JSON.parse(JSON.stringify(args))]);return {ok:true,players:Array(7).fill({...row,account:111,applicationId:'secret',status:'Pending',discordHandle:'private'})}};
 assert.equal((await invoke(request,rpc,false)).ok,false);
 for(const term of ['','x','%_','x'.repeat(121)])assert.equal((await invoke({...request,term},rpc)).ok,false);
 assert.equal(calls.length,0);
 assert.deepEqual(await invoke(request,rpc),{ok:true,players:Array(6).fill(row)});
 assert.deepEqual(calls,[['transfer_name_search',{term:'Oa',origin_server:'1592'}]]);
 assert.equal((await invoke(request,async()=>{throw Error('private')})).errorCode,'unavailable');
});
test('submission and receipt never echo private annotations or caller-supplied record keys',async()=>{
 const raw=payloadFor(form()),extra={id:'hidden',directoryMatch:'hidden',status:'hidden'};
 const dirty={...raw,...extra,groupMembers:raw.groupMembers.map(m=>({...m,...extra}))};
 const rpc=async(name,args)=>{
  if(name==='transfer_window_state')return {transferWindow:5};
  if(name==='transfer_rate_limit')return true;
  if(name==='transfer_application_status')return {ok:true,status:{applicationStatus:'Pending'}};
  if(name==='transfer_intake_with_evidence')return {ok:true,...extra,application:{...dirty,applicationSeason:5}};
  assert(!JSON.stringify(args).includes('hidden'));
  return {ok:true,...extra,confirmationCode:code,duplicate:true};
 };
 assert.deepEqual(await invoke(dirty,rpc),{ok:true,confirmationCode:code});
 const lookup=await invoke({requestType:'application.lookup',confirmationCode:code},rpc);
 assert.equal(lookup.application.discordHandle,'fox.rider');
 assert.equal(lookup.application.applicationSeason,5);
 assert(!JSON.stringify(lookup).includes('hidden'));
});
