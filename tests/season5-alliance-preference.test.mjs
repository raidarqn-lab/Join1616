import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {blankValues,validate,payloadFor,valuesFrom,saveDraft,restoreDraft,DRAFT_KEY} from '../season5/application-core.mjs';
import {alliancePreferences,preferenceCopy,preferenceLabel} from '../season5/alliance-preference.mjs';
const valid=()=>({...blankValues(),server:'1524',username:'Fixture',alliance:'TEST',hero:'110,203,377',profession:'100',kills:'25.1M'});
const model=()=>({lang:'en',values:valid(),applicationId:'APP-12345678-1234-1234-1234-123456789ABC',submissionToken:'a'.repeat(32)});
test('optional preference stays optional and rejects oversized or nontext values',()=>{
 assert.equal(validate(valid()).length,0);
 assert.equal(payloadFor(model()).preferred1616Alliance,'');
 for(const pref of ['x'.repeat(201),{}])assert.ok(validate({...valid(),preferredAlliance:pref}).some(i=>i.field==='preferredAlliance'&&i.step===3));
});
test('every prior alliance and no preference round-trip through create and edit payloads',()=>{
 for(const [pref] of [...alliancePreferences,['No preference']]){
  const m=model();m.values.preferredAlliance=pref;
  const payload=payloadFor(m);assert.equal(payload.preferred1616Alliance,pref);
  m.values=valuesFrom(payload);assert.equal(m.values.preferredAlliance,pref);
  m.editing=true;m.confirmationCode='S5-1524-3011-48271';m.editRequestId='b'.repeat(32);m.editRevision=1;
  assert.equal(payloadFor(m).preferred1616Alliance,pref);
 }
});
test('preference survives draft restoration and old drafts default safely',()=>{
 const data={};const storage={setItem:(k,v)=>data[k]=v,getItem:k=>data[k]};
 const m={...model(),step:3};m.values.preferredAlliance='[NvSP] Nova Sapphire';saveDraft(storage,m);
 assert.equal(restoreDraft(storage).values.preferredAlliance,m.values.preferredAlliance);
 const old=JSON.parse(data[DRAFT_KEY]);delete old.values.preferredAlliance;data[DRAFT_KEY]=JSON.stringify(old);
 assert.equal(restoreDraft(storage).values.preferredAlliance,'');
});
test('legacy unknown preferences remain intact and BaDa keeps its storage identity',()=>{
 assert.equal(valuesFrom({preferred1616Alliance:'Legacy alliance'}).preferredAlliance,'Legacy alliance');
 assert.equal(preferenceLabel('[NvEM] Nova Emerald'),'[BaDa] BadaBingBadaBoom');
 assert.ok(alliancePreferences.some(([v])=>v==='[NvEM] Nova Emerald'));
 for(const lang of ['en','es','pt','fr','ar','vi','ko','de','zh-CN','zh-TW'])for(const key of ['alliancePreferenceQuestion','alliancePreferenceDisclaimer','alliancePreferenceReview','selectReferralAlliance','otherNotListed','noAlliancePreference'])assert.ok(preferenceCopy[lang][key],`${lang}.${key}`);
});
test('the deployed intake normalizer accepts and retains the restored preference',()=>{
 const src=fs.readFileSync(new URL('../backend/intake-public.ts',import.meta.url),'utf8');
 const start=src.indexOf('const module_3=(()=>{');const end=src.indexOf('\n})();',start)+6;
 const normalize=vm.runInNewContext(src.slice(start,end)+'\nmodule_3.normalizeRequest');
 const m=model();m.values.preferredAlliance='[NvEM] Nova Emerald';
 assert.equal(normalize(payloadFor(m)).payload.preferred1616Alliance,'[NvEM] Nova Emerald');
 m.editing=true;m.confirmationCode='S5-1524-3011-48271';m.editRequestId='b'.repeat(32);m.editRevision=1;
 assert.equal(normalize(payloadFor(m)).payload.preferred1616Alliance,'[NvEM] Nova Emerald');
});
