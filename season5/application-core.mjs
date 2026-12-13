export const LANGUAGES=['en','es','pt','fr','ar','vi','ko','de','zh-CN','zh-TW'];
export const DRAFT_KEY='server1616-transfer-application-S5-v1';
export const CODE=/^S5-[1-9][0-9]{0,5}-[0-9]{4}-[0-9]{5}$/;
export const blankValues=()=>({server:'',username:'',alliance:'',profession:'',kills:'',hero:'',withGroup:'unsure',groupName:'',expected:'',comments:'',referrer:'',referrerAlliance:'',preferredAlliance:'',members:[]});
export function digits(value){return String(value??'').replace(/[\u0660-\u0669\u06f0-\u06f9\uff10-\uff19]/g,c=>String(c.charCodeAt(0)-(c>='\uff10'?0xff10:c>='\u06f0'?0x6f0:0x660))).replace(/\u066c/g,',').replace(/\u066b/g,'.');}
export function whole(value,{positive=false}={}){
 const raw=digits(value).trim();if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(raw))return null;
 const number=Number(raw.replaceAll(',',''));return Number.isSafeInteger(number)&&number>=(positive?1:0)?String(number):null;
}
export function parseKills(value){
 let raw=digits(value).trim().toUpperCase().replace(/\s/g,'');
 if(/^\d+,\d+[KMB]$/.test(raw))raw=raw.replace(',','.');
 const plain=whole(raw);if(plain!==null)return {number:plain,display:raw};
 const match=raw.match(/^(\d+)(?:\.(\d+))?([KMB])$/);if(!match)return null;
 const places={K:3,M:6,B:9}[match[3]],fraction=match[2]||'';
 if(fraction.length>places)return null;
 const full=BigInt(match[1]+fraction.padEnd(places,'0'));
 if(full>BigInt(Number.MAX_SAFE_INTEGER))return null;
 return {number:String(full),display:raw};
}
export function validate(values){
 const issues=[];const bad=(field,key,step)=>issues.push({field,key,step});
 if(whole(values.server,{positive:true})==='1616')bad('server','currentServerDestination',0);
 else if(!/^[1-9]\d{0,5}$/.test(digits(values.server).trim()))bad('server','numberError',0);
 for(const field of ['username','alliance'])if(!String(values[field]||'').trim()||values[field].length>200)bad(field,'requiredError',0);
 if(whole(values.hero,{positive:true})===null)bad('hero','heroFullError',1);
 if(whole(values.profession)===null||Number(whole(values.profession))>9999)bad('profession','numberError',1);
 if(!parseKills(values.kills))bad('kills','killsInvalid',1);
 if(!['yes','no','unsure'].includes(values.withGroup))bad('withGroup','requiredError',2);
 if(values.withGroup==='yes'){
  if(!values.groupName.trim()||values.groupName.length>200)bad('groupName','requiredError',2);
  if(values.expected!==''&&(whole(values.expected)===null||Number(whole(values.expected))>999))bad('expected','numberError',2);
  if(!Array.isArray(values.members)||values.members.length>40)bad('members','groupMemberError',2);
  else for(const m of values.members)if(!m.name?.trim()||!m.alliance?.trim()||m.name.length>200||m.alliance.length>200||!/^[1-9]\d{0,5}$/.test(digits(m.server).trim())){bad('members','groupMemberError',2);break;}
 }
 if(typeof (values.preferredAlliance??'')!=='string'||(values.preferredAlliance||'').length>200)bad('preferredAlliance','checkFields',3);
 if(values.comments.length>10000)bad('comments','tooLong',3);
 return issues;
}
export function payloadFor(model){
 const v=model.values,kills=parseKills(v.kills);
 if(validate(v).length)throw Error('Invalid form');
 return {requestType:model.editing?'application.update':'application',transferWindow:5,
  applicationId:model.applicationId,confirmationCode:model.confirmationCode||'',submissionToken:model.submissionToken,
  editRevision:model.editRevision||0,editRequestId:model.editRequestId,
  language:model.lang,currentServer:digits(v.server).trim(),username:v.username.trim(),alliance:v.alliance.trim(),
  heroPower:whole(v.hero,{positive:true}),professionLevel:whole(v.profession),killCount:kills.number,killCountDisplay:kills.display,
  transferWithGroup:v.withGroup,transferGroupName:v.withGroup==='yes'?v.groupName.trim():'',
  expectedAdditionalPlayers:v.withGroup==='yes'&&v.expected!==''?whole(v.expected):'',
  groupMembers:v.withGroup==='yes'?v.members.map(m=>({...m,name:m.name.trim(),alliance:m.alliance.trim(),server:digits(m.server).trim()})):[],
  preferred1616Alliance:(v.preferredAlliance||'').trim(),
  referrerUsername:v.referrer.trim(),referrerAlliance:v.referrerAlliance.trim(),comments:v.comments.trim(),
  website:'',clientTimestamp:new Date().toISOString()};
}
export function valuesFrom(p){return {...blankValues(),server:p.currentServer||'',username:p.username||'',alliance:p.alliance||'',
 hero:String(p.heroPower||'').replace(/\B(?=(\d{3})+(?!\d))/g,','),profession:p.professionLevel||'',kills:p.killCountDisplay||p.killCount||'',
 withGroup:['yes','no','unsure'].includes(p.transferWithGroup)?p.transferWithGroup:'unsure',groupName:p.transferGroupName||'',
 preferredAlliance:p.preferred1616Alliance||'',expected:p.expectedAdditionalPlayers||'',comments:p.comments||'',referrer:p.referrerUsername||'',referrerAlliance:p.referrerAlliance||'',members:p.groupMembers||[]};}
export function restoreDraft(storage){
 try{const d=JSON.parse(storage.getItem(DRAFT_KEY));if(d?.transferWindow!==5||!d.values||!LANGUAGES.includes(d.lang))return null;
  if(d.applicationId&&!/^APP-[A-Z0-9-]{8,80}$/.test(d.applicationId))return null;
  if(d.submissionToken&&!/^[a-f0-9]{32}$/.test(d.submissionToken))return null;
  if(d.editing&&!CODE.test(d.confirmationCode||''))return null;
  return {...d,values:{...blankValues(),...d.values},step:Math.max(0,Math.min(4,Number(d.step)||0))};
 }catch{return null;}
}
export function saveDraft(storage,model){
 const {values,lang,step,applicationId,submissionToken,confirmationCode,editing,editRevision,editRequestId,acknowledgementVersion}=model;
 try{storage.setItem(DRAFT_KEY,JSON.stringify({transferWindow:5,values,lang,step,applicationId,submissionToken,confirmationCode,editing,editRevision,editRequestId,acknowledgementVersion}));}catch{}
}
