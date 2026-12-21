// Intake bundle; application evidence extension maintained with this repository.
const module_1=(()=>{
// Supabase injects this JSON map into Edge Functions. Never fall back to the
// retired service-role JWT, and never include configuration values in errors.
function serverKey(env) {
  try {
    const keys=JSON.parse(env.get('SUPABASE_SECRET_KEYS'));
    const key=keys?.default;
    if(typeof key==='string' && /^sb_secret_[A-Za-z0-9_-]+$/.test(key)) return key;
  } catch { /* Fail closed with a value-free error. */ }
  throw Error('Missing server configuration');
}

return {serverKey};
})();

const module_3=(()=>{
const APPLICATION_FIELDS = ['applicationId','confirmationCode','transferGroupName','language','currentServer','username','alliance','discordHandle','professionLevel','killCount','killCountDisplay','heroPower','buildingPower','technologyPower','dronePower','unitPower','overlordPower','decorationPower','t11Unlocked','reportedTransferScore','estimatedSeatColour','estimatedTransferScoreBand','seatColour','seatEvidenceVersion','transferWithGroup','expectedAdditionalPlayers','groupMembers','preferred1616Alliance','groupSameAlliance','referrerUsername','referrerAlliance','comments','clientTimestamp'];
const QUESTION_FIELDS = ['username','currentServer','alliance','category','question','contactEmail','applicationStep','applicationStepLabel','language'];
const CODE = /^S5-[1-9][0-9]{0,5}-[0-9]{4}-[0-9]{5}$/;
function normalizeCode(value) { return String(value ?? '').trim().toUpperCase().replace(/\s/g, ''); }
function check(ok) { if (!ok) throw new Error('Invalid request'); }
function fields(input, keys) {
  return Object.fromEntries(keys.map(key => {
    const value = input[key] ?? '';
    check(['string','number'].includes(typeof value) && String(value).length <= 10000);
    return [key, String(value)];
  }));
}
function normalizeRequest(input, uuid = () => crypto.randomUUID()) {
  check(input && typeof input === 'object' && !Array.isArray(input) && !input.website);
  check(input.transferWindow === 5);
  const requestType = input.requestType || 'application';
  const confirmationCode = normalizeCode(input.confirmationCode);
  if (requestType === 'chat.ready') return {requestType};
  if (requestType === 'player.search') {
    const term=input.term?.trim(),server=input.server??'';
    check(typeof term==='string' && term.length<=120 && [...term].length>=2 && /[\p{L}\p{N}]/u.test(term));
    check(typeof server==='string' && (!server || /^[1-9][0-9]{0,5}$/.test(server)));
    return {requestType,term,server};
  }
  if (requestType === 'question') {
    const payload = fields(input, QUESTION_FIELDS);
    check(payload.category.trim() && payload.question.trim());
    check(!confirmationCode || CODE.test(confirmationCode));
    const requestId=input.questionRequestId??uuid();
    check(typeof requestId==='string'&&/^[a-zA-Z0-9-]{16,100}$/.test(requestId));
    return {requestType, confirmationCode, questionId:'question-' + requestId, payload, transferWindow:5};
  }
  check(['application','application.lookup','application.update','application.status'].includes(requestType));
  check(requestType==='application' ? /^[a-f0-9]{32}$/.test(input.submissionToken||'') : CODE.test(confirmationCode));
  if (['application.lookup','application.status'].includes(requestType)) return {requestType, confirmationCode, transferWindow:5};
  const payload = fields(input, APPLICATION_FIELDS.filter(key => key !== 'groupMembers'));
  payload.confirmationCode = confirmationCode;
  payload.discordHandle=payload.discordHandle.trim();
  check(payload.discordHandle.length<=64 && !/[\u0000-\u001f\u007f]/.test(payload.discordHandle));
  check(payload.transferGroupName.length<=200);
  check(/^[1-9][0-9]{0,5}$/.test(payload.currentServer));
  check(payload.username.trim().length<=200 && payload.alliance.trim().length>0 && payload.alliance.length<=200);
  for(const field of ['heroPower','killCount','professionLevel']) check(/^[0-9]+$/.test(payload[field]) && Number.isSafeInteger(Number(payload[field])));
  check(Number(payload.heroPower)>0 && Number(payload.professionLevel)<=9999);
  check(['yes','no','unsure'].includes(payload.transferWithGroup));
  check(/^APP-[A-Z0-9-]{8,80}$/.test(payload.applicationId));
  check(payload.username.trim() && payload.currentServer.trim());
  // Preserve compatibility with legacy records while bounding all nested data.
  check(Array.isArray(input.groupMembers) && input.groupMembers.length <= 200);
  payload.groupMembers = input.groupMembers.map(member => {
    check(member && typeof member === 'object' && !Array.isArray(member));
    const next = {};
    for (const key of ['name','alliance','server']) {
      check(typeof member[key] === 'string' && member[key].length <= 200);
      next[key] = member[key];
    }
    check(next.name.trim() && (!next.server || /^[1-9][0-9]{0,5}$/.test(next.server)));
    return next;
  });
  if(payload.transferWithGroup!=='yes')payload.groupMembers=[];
  const result = {requestType, confirmationCode, payload, transferWindow:5};
  if(requestType==='application') result.submissionToken=input.submissionToken;
  if(input.transferEvidence!=null){
    const e=input.transferEvidence;
    check(e && typeof e==='object' && !Array.isArray(e));
    check(typeof e.image==='string' && e.image.length<=1200000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(e.image));
    check(typeof e.version==='string' && /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(e.version));
    result.transferEvidence={image:e.image,version:e.version};
  }
  if (requestType === 'application.update') {
    check(typeof input.editRequestId === 'string' && /^[-a-zA-Z0-9]{16,100}$/.test(input.editRequestId));
    check(Number.isSafeInteger(input.editRevision) && input.editRevision >= 0);
    Object.assign(result, {editRevision:input.editRevision, editRequestId:input.editRequestId});
  }
  return result;
}
async function boundedJson(request, timeoutMs) {
  const reader=request.body?.getReader(); check(reader);
  let timer;
  const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Request body timed out')),timeoutMs);});
  try {
    const chunks=[]; let size=0;
    for (;;) { const {value,done}=await Promise.race([reader.read(),deadline]); if(done)break; size+=value.length; check(size<=1300000);chunks.push(value); }
    const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}
    return JSON.parse(new TextDecoder().decode(bytes));
  } catch(error) {
    // Do not await cancellation: a stalled producer may never acknowledge it.
    void reader.cancel().catch(()=>{});
    throw error;
  } finally {clearTimeout(timer);reader.releaseLock();}
}
function sameSecret(a,b) {
  if(!a || !b || a.length!==b.length) return false;
  let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0;
}
function createIntakeHandler({rpc, stagingToken, allowedOrigins = [], uuid, bodyTimeoutMs=10000, verifyPublic, rateBucket='intake-staging'}) {
  check(Number.isFinite(bodyTimeoutMs)&&bodyTimeoutMs>0&&bodyTimeoutMs<=10000);
  return async request => {
    const origin=request.headers.get('origin');
    const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
    const respond=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
    if(origin && !allowedOrigins.includes(origin)) return respond({ok:false,errorCode:'forbidden'},403);
    if(origin) Object.assign(headers,{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'content-type,x-staging-token,authorization,apikey','Access-Control-Allow-Methods':'POST,OPTIONS'});
    if(request.method==='OPTIONS') return new Response(null,{status:204,headers});
    if(request.method!=='POST') return respond({ok:false,errorCode:'method'},405);
    // Fail closed: staging endpoints cannot accidentally become public intake.
    if(!verifyPublic&&!sameSecret(request.headers.get('x-staging-token'),stagingToken)) return respond({ok:false,errorCode:'forbidden'},403);
    let payload,raw;
    try { raw=await boundedJson(request,bodyTimeoutMs);check(JSON.stringify({...raw,transferEvidence:null}).length<=100000);
      if(raw?.transferWindow!==5) return respond({ok:false,errorCode:'season_closed',error:'This transfer window has closed. Reload join1616.com to start a Season 5 application.'},409);
      payload=normalizeRequest(raw,uuid); }
    catch {return respond({ok:false,errorCode:'invalid',error:'Check your details and try again.'},400);}
    if(verifyPublic){try{if(!await verifyPublic(raw,origin))return respond({ok:false,errorCode:'verification',error:'Please complete verification and try again.'},403);}catch{return respond({ok:false,errorCode:'verification'},403);}}
    try {
      if(payload.requestType==='player.search'){
        const matches=await rpc('transfer_name_search',{term:payload.term,origin_server:payload.server});
        if(matches?.ok!==true||!Array.isArray(matches.players))return respond({ok:false,errorCode:'unavailable'},503);
        const players=matches.players.slice(0,6).map(({name,server,alliance})=>{
          check([name,server,alliance].every(value=>typeof value==='string'));
          return {name,server,alliance};
        });
        return respond({ok:true,players});
      }
      const window=await rpc('transfer_window_state',{});
      if(window.transferWindow!==5) return respond({ok:false,errorCode:'season_closed'},409);
      // A staging-wide cap is deliberate until per-client abuse protection is verified.
      if(!await rpc('transfer_rate_limit',{bucket_key:rateBucket,max_hits:120,window_seconds:60})) return respond({ok:false,errorCode:'rate_limit'},429);
      if(payload.requestType==='chat.ready') return respond({ok:true,enabled:false});
      const result=await rpc(payload.requestType==='question'?'transfer_question':payload.requestType==='application.status'?'transfer_application_status':payload.requestType==='application'?'transfer_intake':'transfer_intake_with_evidence',{request:payload});
      if(payload.requestType==='application.lookup'&&result.ok===true){
        const summary=await rpc('transfer_application_status',{request:{requestType:'application.status',confirmationCode:payload.confirmationCode,transferWindow:5}});
        // Return only the submitted fields. Never forward staff annotations or
        // nested contact records, including from older receipt payloads.
        const saved=result.application;
        const application=fields(saved,APPLICATION_FIELDS.filter(k=>k!=='groupMembers'));
        application.applicationSeason=saved.applicationSeason;
        application.groupMembers=(saved.groupMembers??[]).map(m=>fields(m,['name','server','alliance']));
        return respond({ok:true,application,editRevision:result.editRevision,
          transferEvidence:result.transferEvidence,applicationStatus:summary.ok===true?summary.status:null});
      }
      if(['application','application.update'].includes(payload.requestType)&&result.ok===true){
        const {applicationId,confirmationCode,editRevision,lastEditedAt}=result;
        return respond({ok:true,applicationId,confirmationCode,editRevision,lastEditedAt});
      }
      return respond(result);
    } catch {
      // Never expose database details, application payloads, or receipt codes in errors.
      return respond({ok:false,errorCode:'unavailable',error:'Unable to complete this request. Please try again.'},503);
    }
  };
}

return {APPLICATION_FIELDS,normalizeCode,normalizeRequest,createIntakeHandler};
})();

const module_2=(()=>{
const {createIntakeHandler}=module_3;
// Separate factory; staging never accepts a public-mode flag from a request.
// Deployed disabled until real-domain verification and explicit launch.
function createTurnstileVerifier({secret,allowedOrigins=[],fetcher=fetch}){
 const origins=allowedOrigins.filter(o=>['https://join1616.com','https://www.join1616.com'].includes(o));
 return async(raw,origin)=>{
  if(!secret||!origin||!origins.includes(origin))return false;
  const token=raw.turnstileToken;
  if(typeof token!=='string'||token.length<1||token.length>2048)return false;
  const response=await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
   method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({secret,response:token}),signal:AbortSignal.timeout(8000)
  });
  if(!response.ok)return false;
  const result=await response.json();
  return result.success===true&&result.hostname===new URL(origin).hostname&&result.action==='transfer_intake';
 };
}
function createPublicIntakeHandler({rpc,secret,enabled=false,allowedOrigins=[],fetcher=fetch}){
 const origins=allowedOrigins.filter(o=>['https://join1616.com','https://www.join1616.com'].includes(o));
 const verify=createTurnstileVerifier({secret,allowedOrigins:origins,fetcher});
 const verifyPublic=(raw,origin)=>enabled?verify(raw,origin):Promise.resolve(false);
 return createIntakeHandler({rpc,allowedOrigins:origins,verifyPublic,rateBucket:'intake-public'});
}

return {createTurnstileVerifier,createPublicIntakeHandler};
})();

const module_4=(()=>{
function createRpc(url, serviceKey, fetcher=fetch, report=()=>{}) {
  if(!url || !serviceKey) throw Error('Missing server configuration');
  return async (name, args) => {
    const started=performance.now();let stage='request',status,code;
    try {
      const response=await fetcher(`${url}/rest/v1/rpc/${name}`,{method:'POST',headers:{apikey:serviceKey,...(serviceKey.startsWith('sb_secret_')?{}:{Authorization:`Bearer ${serviceKey}`}), 'Content-Type':'application/json'},body:JSON.stringify(args),signal:AbortSignal.timeout(20000)});
      status=response.status;stage='response-body';
      if(!response.ok){
        const failure=await response.json().catch(()=>({}));
        if(typeof failure.code==='string'&&/^(?:[0-9A-Z]{5}|PGRST[0-9]{3})$/.test(failure.code))code=failure.code;
        throw Error('Database request failed');
      }
      return await response.json();
    } catch(error) {
      // Never record arguments, URLs, credentials, database messages or payloads.
      const event={event:'staging_rpc_failure',rpc:/^transfer_[a-z_]+$/.test(name)?name:'unknown',stage,status,code,elapsedMs:Math.round(performance.now()-started),timeout:error?.name==='TimeoutError'||error?.name==='AbortError'};
      try{report(event);}catch{/* Diagnostics must not change request behavior. */}
      throw Error('Database request failed');
    }
  };
}

return {createRpc};
})();

const module_0=(()=>{
const {serverKey}=module_1;
const {createPublicIntakeHandler}=module_2;
const {createRpc}=module_4;
const env=Deno.env;
Deno.serve(createPublicIntakeHandler({
 rpc:createRpc(env.get('SUPABASE_URL'),serverKey(env)),
 enabled:env.get('PUBLIC_INTAKE_ENABLED')==='true',secret:env.get('TURNSTILE_SECRET_KEY'),
 allowedOrigins:['https://join1616.com','https://www.join1616.com']
}));

return {};
})();
