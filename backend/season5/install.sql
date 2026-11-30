-- PREPARATION ONLY: installs a launch function; it does not archive or reset data.
-- Run as the database owner. The activation function is owner-only, not an API.
begin;
create schema if not exists season_rollover;
revoke all on schema season_rollover from public, anon, authenticated, service_role;

create or replace function season_rollover.incoming(p jsonb) returns boolean
language sql immutable set search_path='' as $$
 select coalesce(p->>'general','false')<>'true'
    and coalesce(p->>'prospect','false')<>'true'
    and coalesce(p->>'transferDirection','')<>'outbound'
$$;

create or replace function season_rollover.approved(p jsonb) returns boolean
language sql immutable set search_path='' as $$
 select season_rollover.incoming(p) and coalesce(p->>'deleted','false')<>'true'
    and nullif(p->>'mergedInto','') is null
    and p->>'status' in ('Approved','Accepted','Transferred')
$$;

create or replace function season_rollover.activate_s5(expected_revision bigint,
 expected_applications bigint, expected_incoming bigint, expected_residents bigint)
returns jsonb language plpgsql set search_path='' as $rollover$
declare actual_revision bigint; n bigint; r record; t text; definition text; original text;
 tables text[]:=array['portal_control','portal_records','portal_transactions','applications',
 'application_requests','application_edits','application_transfer_evidence','questions',
 'discord_outbox','bridge_control','bridge_receipts','seat_images','seat_outreach',
 'welcome_contacts','welcome_sessions','bridge_checkpoint','import_upload'];
 clear_tables text[]:=array['discord_outbox','application_requests','application_edits',
 'application_transfer_evidence','bridge_receipts','questions','applications',
 'portal_transactions','seat_images','seat_outreach','welcome_contacts','welcome_sessions','bridge_checkpoint','import_upload'];
 changed bigint; result jsonb;
begin
 -- One atomic transaction. Re-running cannot clear newly submitted S5 data.
 perform pg_advisory_xact_lock(hashtextextended('join1616-season-5-rollover',0));
 if to_regnamespace('season4_archive') is not null then
  raise exception 'Season 4 archive already exists; activation refused';
 end if;
 if expected_revision is null or expected_applications is null or expected_incoming is null or expected_residents is null then
  raise exception 'Supply all four reviewed preflight counts';
 end if;
 -- Require the core tables, and lock every affected table before reading counts.
 foreach t in array array['portal_control','portal_records','portal_transactions','applications',
  'application_requests','application_edits'] loop
  if to_regclass('transfer_private.'||t) is null then raise exception 'Missing core table: %',t;end if;
 end loop;
 foreach t in array tables loop
  if to_regclass('transfer_private.'||t) is not null then
   execute format('lock table transfer_private.%I in access exclusive mode',t);
  end if;
 end loop;
 select revision into strict actual_revision from transfer_private.portal_control where singleton;
 if actual_revision is distinct from expected_revision then raise exception 'Portal changed; rerun preflight';end if;
 select count(*) into n from transfer_private.applications;
 if n<>expected_applications then raise exception 'Application count changed';end if;
 if exists(select 1 from transfer_private.applications where
  (payload ? 'applicationSeason' and payload->>'applicationSeason' is distinct from '4')
  or (payload ? 'season' and payload->>'season' is distinct from '4')) then
  raise exception 'Mixed or unexpected application seasons; review before archiving';
 end if;
 select count(*) into n from transfer_private.portal_records where kind='players' and season_rollover.incoming(payload);
 if n<>expected_incoming then raise exception 'Incoming player count changed';end if;
 select count(*) into n from transfer_private.portal_records where kind='players' and season_rollover.approved(payload);
 if n<>expected_residents then raise exception 'Approved resident count changed';end if;
 -- An unreviewed dependency must stop the transaction, never be CASCADE-deleted.
 if exists(select 1 from pg_constraint c join pg_class parent on parent.oid=c.confrelid
  join pg_namespace pn on pn.oid=parent.relnamespace join pg_class child on child.oid=c.conrelid
  join pg_namespace cn on cn.oid=child.relnamespace
  where c.contype='f' and pn.nspname='transfer_private' and parent.relname=any(tables)
    and (cn.nspname<>'transfer_private' or not child.relname=any(tables))) then
  raise exception 'Unreviewed foreign key into a cleared table; inspect dependency inventory';
 end if;
 if to_regprocedure('public.transfer_intake(jsonb)') is null
  or to_regprocedure('public.transfer_application_status(jsonb)') is null
  or to_regprocedure('transfer_private.ensure_applicant_confirmation(text,text)') is null then
  raise exception 'Required application functions missing';
 end if;

 create schema season4_archive;
 revoke all on schema season4_archive from public,anon,authenticated,service_role;
 create table season4_archive.manifest(table_name text primary key,row_count bigint not null);
 create table season4_archive.function_backup(identity text primary key,definition text not null);
 create table season4_archive.trigger_backup(table_name text,trigger_name text,enabled "char");
 create table season4_archive.release(singleton boolean primary key,source_revision bigint not null,
  launch_revision bigint not null,activated_at timestamptz not null,summary jsonb,post_fingerprints jsonb);
 foreach t in array tables loop
  if to_regclass('transfer_private.'||t) is not null then
   execute format('create table season4_archive.%I as table transfer_private.%I',t,t);
   execute format('select count(*) from season4_archive.%I',t) into n;
   insert into season4_archive.manifest values(t,n);
   execute format('alter table season4_archive.%I enable row level security',t);
   execute format('revoke all on season4_archive.%I from public,anon,authenticated,service_role',t);
  end if;
 end loop;
 create index on season4_archive.applications(id);
 create index on season4_archive.portal_records(kind,key);
 insert into season4_archive.trigger_backup
 select c.relname,tg.tgname,tg.tgenabled from pg_trigger tg join pg_class c on c.oid=tg.tgrelid
 join pg_namespace ns on ns.oid=c.relnamespace
 where ns.nspname='transfer_private' and c.relname=any(tables) and not tg.tgisinternal;
 -- Keep exact function definitions for rollback. Replace only the known receipt
 -- pattern, preserving all newer business logic in deployed functions.
 for r in select p.oid,p.oid::regprocedure::text identity from pg_proc p
  join pg_namespace ns on ns.oid=p.pronamespace
  where p.prokind='f' and ns.nspname in ('public','transfer_private')
    and position('^1616-[A-Z0-9-]{8,60}$' in p.prosrc)>0 loop
  original:=pg_get_functiondef(r.oid);
  insert into season4_archive.function_backup values(r.identity,original);
  definition:=replace(original,'^1616-[A-Z0-9-]{8,60}$','^S5-[1-9][0-9]{0,5}-[0-9]{4}-[0-9]{5}$');
  execute definition;
 end loop;
 if not exists(select 1 from season4_archive.function_backup where identity='transfer_intake(jsonb)' or identity='public.transfer_intake(jsonb)') then
  raise exception 'Intake code validator changed; review source before launch';
 end if;
 original:=pg_get_functiondef('transfer_private.ensure_applicant_confirmation(text,text)'::regprocedure);
 insert into season4_archive.function_backup values('transfer_private.ensure_applicant_confirmation(text,text)',original)
 on conflict(identity) do nothing;
 if position($marker$code:='1616-'||upper(gen_random_uuid()::text);$marker$ in original)=0 then
  raise exception 'Staff code issuer changed; review source before launch';
 end if;
 definition:=replace(original,$marker$code:='1616-'||upper(gen_random_uuid()::text);$marker$,
  $marker$code:=season_rollover.new_code(p->>'server');$marker$);
 definition:=replace(definition,$marker$'applicationId',app_id,'confirmationCode',code,$marker$,
  $marker$'applicationSeason',5,'applicationId',app_id,'confirmationCode',code,$marker$);
 execute definition;

 -- Preserve the current intake implementation privately; the S5 wrapper issues
 -- codes on the server and requires an unguessable token for creation retries.
 original:=pg_get_functiondef('public.transfer_intake(jsonb)'::regprocedure);
 definition:=replace(original,'FUNCTION public.transfer_intake(','FUNCTION transfer_private.intake_core_s5(');
 if definition=original then raise exception 'Unexpected intake function definition';end if;
 execute definition;
 revoke all on function transfer_private.intake_core_s5(jsonb) from public,anon,authenticated,service_role;
 execute season_rollover.intake_wrapper_definition();

 -- Archive old incoming identities. Retain approved applicants as contacts on
 -- 1616; a NEW application will get a NEW player ID and no inherited approval.
 create table season4_archive.retired_players as
  select key,season_rollover.approved(payload) as resident from transfer_private.portal_records
  where kind='players' and season_rollover.incoming(payload);
 create unique index on season4_archive.retired_players(key);
 insert into transfer_private.portal_records(kind,key,revision,payload)
 select 'purged',encode(sha256(convert_to('player:'||key,'UTF8')),'hex'),actual_revision+1,
  jsonb_build_object('action','Season 4 archive','season',4,'at',clock_timestamp())
 from season4_archive.retired_players where not coalesce(resident,false)
 on conflict(kind,key) do nothing;
 delete from transfer_private.portal_records p using season4_archive.retired_players old
 where p.kind='players' and p.key=old.key and not coalesce(old.resident,false);
 -- Retain the contact's profile, notes, conversations, ownership information and
 -- stat provenance. Only detach active application/approval/seat state. Preserve
 -- the original decision and source server as explicit historical metadata.
 update transfer_private.portal_records p set revision=actual_revision+1,payload=
  (p.payload-array['applicationId','applicationIds','applicationConfirmations','rawApplication','rawApplications',
   'applicationMatchReview','receivedAt','approvedAt','acceptedAt','acceptedBy',
   'seatConfirmedAt','seatConfirmedBy','seatConfirmedById','seatEvidenceVersion',
   'rejectionReasonCode','rejectionReasonText','rejectionReasonAt','rejectionReasonBy']) ||
  jsonb_build_object('server','1616','general',true,'prospect',false,'status','Unknown',
   'transferDirection','','confirmedSeat','','seat','Unknown','group','','preference','',
   'transferOriginLabel','S4 transfer','transferSeason',4,'updatedAt',clock_timestamp(),
   'transferHistory',coalesce(p.payload->'transferHistory','[]'::jsonb)||jsonb_build_array(
    jsonb_strip_nulls(jsonb_build_object('season',4,'label','S4 transfer',
     'decision',p.payload->>'status','fromServer',p.payload->>'server','toServer','1616',
     'previousAlliance',p.payload->>'alliance','previousGroup',p.payload->>'group',
     'previousSeat',p.payload->>'confirmedSeat','previousPreference',p.payload->>'preference',
     'approvedAt',p.payload->'approvedAt','acceptedAt',p.payload->'acceptedAt',
     'acceptedBy',p.payload->'acceptedBy','recordedAt',clock_timestamp()))),
   'history',jsonb_build_array(jsonb_build_object('by','Season rollover','actorId','season-rollover',
    'text','S4 transfer — moved to Contacts on server 1616. Season 4 decision: '||
     (p.payload->>'status')||'. Original application retained in the private Season 4 archive.',
    'when',clock_timestamp()))||coalesce(p.payload->'history','[]'::jsonb))
 where p.kind='players' and exists(select 1 from season4_archive.retired_players old where old.key=p.key and old.resident);
 -- Also detach legacy application receipts from unrelated retained contacts,
 -- prospects and outbound records. Keep their roster/transfer data intact.
 update transfer_private.portal_records set revision=actual_revision+1,
  payload=payload-array['applicationId','applicationIds','applicationConfirmations','rawApplication','rawApplications']
 where kind='players' and payload ?| array['applicationId','applicationIds','applicationConfirmations','rawApplication','rawApplications'];
 delete from transfer_private.portal_records where kind in ('questionStates','resetRequests')
  or (kind='pings' and exists(select 1 from season4_archive.retired_players p where p.key=payload->>'playerId' and not coalesce(p.resident,false)));
 -- Empty settings get a new revision so cached staff edits cannot restore S4.
 insert into transfer_private.portal_records(kind,key,revision,payload) values
  ('shared','transferOrganization',actual_revision+1,'{"data":{"assignments":{},"limits":{},"groupLeads":{},"groupDetails":{}}}'),
  ('shared','capacities',actual_revision+1,'{"data":{"Gold":0,"Purple":0,"Blue":0,"White":0}}'),
  ('shared','seatSandbox',actual_revision+1,'{"data":{}}'),
  ('shared','sync',actual_revision+1,'{"data":{"rows":[],"runs":[]}}'),
  ('shared','settingsHistory',actual_revision+1,'{"data":[]}')
 on conflict(kind,key) do update set revision=excluded.revision,payload=excluded.payload;
 update transfer_private.portal_records directory set revision=actual_revision+1,
  payload=jsonb_set(payload,'{data}',coalesce((select jsonb_agg(l) from jsonb_array_elements(directory.payload->'data') l
   where not exists(select 1 from season4_archive.retired_players p where not coalesce(p.resident,false) and p.key in (l->>'a',l->>'b'))),'[]'::jsonb))
 where kind='shared' and key='accountLinks' and jsonb_typeof(payload->'data')='array';
 update transfer_private.portal_records directory set revision=actual_revision+1,
  payload=jsonb_set(payload,'{data}',coalesce((select jsonb_object_agg(k,v) from jsonb_each(directory.payload->'data') e(k,v)
   where not exists(select 1 from season4_archive.retired_players p where p.key=k and not coalesce(p.resident,false))),'{}'::jsonb))
 where kind='derivedNames' and jsonb_typeof(payload->'data')='object';
 foreach t in array clear_tables loop
  if to_regclass('transfer_private.'||t) is not null then execute format('delete from transfer_private.%I',t);end if;
 end loop;
 if to_regclass('transfer_private.bridge_control') is not null then
  update transfer_private.bridge_control set enabled=false where singleton;
 end if;
 update transfer_private.portal_control set revision=actual_revision+1 where singleton;
 create table transfer_private.s5_submission_receipts(application_id text primary key references transfer_private.applications(id),token_hash text not null,confirmation_code text not null);
 alter table transfer_private.s5_submission_receipts enable row level security;
 revoke all on transfer_private.s5_submission_receipts from public,anon,authenticated,service_role;
 create trigger season5_application_guard before insert or update on transfer_private.applications
  for each row execute function season_rollover.guard_application();
 create trigger season5_player_guard before insert or update on transfer_private.portal_records
  for each row execute function season_rollover.guard_player();
 result:=jsonb_build_object('archivedApplications',expected_applications,'archivedIncomingPlayers',expected_incoming,
  'residentsOn1616',expected_residents,'season5Applications',0,'launchRevision',actual_revision+1);
 insert into season4_archive.release values(true,actual_revision,actual_revision+1,clock_timestamp(),result,null);
 update season4_archive.release set post_fingerprints=season_rollover.fingerprints() where singleton;
 -- No API or ordinary staff role has access to the archive, including receipts.
 revoke all on all tables in schema season4_archive from public,anon,authenticated,service_role;
 return result;
end $rollover$;

create or replace function season_rollover.new_code(server_number text) returns text
language plpgsql volatile set search_path='' as $$
declare code text; digits text; attempts integer:=0;
begin
 if server_number is null or server_number !~ '^[1-9][0-9]{0,5}$' then raise exception 'A valid current server is required';end if;
 loop
  -- UUID randomness is supplied by PostgreSQL, never Math.random or a sequence.
  digits:=lpad(((('x'||substr(replace(gen_random_uuid()::text,'-',''),1,8))::bit(32)::bigint)%100000)::text,5,'0');
  code:='S5-'||server_number||'-'||to_char(clock_timestamp() at time zone 'UTC','DDMM')||'-'||digits;
  if not exists(select 1 from transfer_private.applications where code_hash=encode(sha256(convert_to(code,'UTF8')),'hex')) then return code;end if;
  attempts:=attempts+1;if attempts>=100 then raise exception 'Unable to allocate application code';end if;
 end loop;
end $$;

create or replace function season_rollover.intake_wrapper_definition() returns text
language sql immutable set search_path='' as $outer$
select $ddl$
create or replace function public.transfer_intake(request jsonb) returns jsonb
language plpgsql security definer set search_path='' as $body$
declare code text; token_hash text; receipt record; result jsonb; app_id text:=request#>>'{payload,applicationId}';
begin
 if request->>'transferWindow' is distinct from '5' then return '{"ok":false,"errorCode":"season_closed"}';end if;
 if coalesce(request->>'requestType','application')='application' then
  if app_id is null or app_id !~ '^APP-[A-Z0-9-]{8,80}$'
   or coalesce(request->>'submissionToken','') !~ '^[a-f0-9]{32}$' then return '{"ok":false,"errorCode":"invalid"}';end if;
  -- Same lock used by portal commits and staff code issuance. Code allocation
  -- and retry receipt creation complete together or roll back together.
  perform 1 from transfer_private.portal_control where singleton for update;
  token_hash:=encode(sha256(convert_to(request->>'submissionToken','UTF8')),'hex');
  select * into receipt from transfer_private.s5_submission_receipts where application_id=app_id;
  if found then
   if receipt.token_hash<>token_hash then return '{"ok":false,"errorCode":"unavailable"}';end if;
   return jsonb_build_object('ok',true,'duplicate',true,'applicationId',app_id,
    'confirmationCode',receipt.confirmation_code,'editRevision',(select revision from transfer_private.applications where id=app_id));
  end if;
  code:=season_rollover.new_code(request#>>'{payload,currentServer}');
  request:=request||jsonb_build_object('confirmationCode',code,'payload',(request->'payload')||
   jsonb_build_object('confirmationCode',code,'applicationSeason',5));
  result:=transfer_private.intake_core_s5(request);
  if result->>'ok'='true' then
   insert into transfer_private.s5_submission_receipts values(app_id,token_hash,code);
  end if;
  return result;
 end if;
 if request ? 'payload' then request:=jsonb_set(request,'{payload,applicationSeason}','5'::jsonb);end if;
 return transfer_private.intake_core_s5(request);
end $body$
$ddl$
$outer$;

create or replace function season_rollover.guard_application() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.payload->>'applicationSeason' is distinct from '5'
  or coalesce(new.payload->>'confirmationCode','') !~ '^S5-[1-9][0-9]{0,5}-[0-9]{4}-[0-9]{5}$'
  or new.code_hash is distinct from encode(sha256(convert_to(new.payload->>'confirmationCode','UTF8')),'hex')
  or exists(select 1 from season4_archive.applications where id=new.id) then
  raise exception 'Application belongs to a closed transfer window';
 end if;
 if TG_OP='UPDATE' and (old.id is distinct from new.id or old.code_hash is distinct from new.code_hash) then
  raise exception 'Application identity and editing code cannot change';
 end if;
 return new;
end $$;

create or replace function season_rollover.guard_player() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.kind<>'players' then return new;end if;
 if exists(select 1 from season4_archive.retired_players p where p.key=new.key
  and (not coalesce(p.resident,false) or season_rollover.incoming(new.payload))) then
  raise exception 'Season 4 player identity is archived; a new application is required';
 end if;
 -- Contact edits or a later profile refresh must not erase transfer provenance.
 if TG_OP='UPDATE' and exists(select 1 from season4_archive.retired_players p where p.key=new.key and p.resident) then
  new.payload:=new.payload||jsonb_build_object('transferOriginLabel','S4 transfer','transferSeason',4,
   'transferHistory',old.payload->'transferHistory');
 end if;
 if exists(select 1 from season4_archive.applications a
  where new.payload->>'applicationId'=a.id or coalesce(new.payload->'applicationIds','[]'::jsonb)?a.id
   or new.payload#>>'{rawApplication,applicationId}'=a.id
   or exists(select 1 from jsonb_array_elements(coalesce(new.payload->'applicationConfirmations','[]')) item where item->>'applicationId'=a.id)
   or exists(select 1 from jsonb_array_elements(coalesce(new.payload->'rawApplications','[]')) item where item->>'applicationId'=a.id)) then
  raise exception 'Season 4 application cannot be linked to Season 5';
 end if;
 return new;
end $$;

create or replace function season_rollover.fingerprints() returns jsonb
language plpgsql set search_path='' as $$
declare r record; result jsonb:='{}'; fingerprint text;
begin
 for r in select table_name from season4_archive.manifest order by table_name loop
  execute format('select md5(coalesce(string_agg(md5(to_jsonb(t)::text),'''' order by to_jsonb(t)::text),'''')) from transfer_private.%I t',r.table_name) into fingerprint;
  result:=result||jsonb_build_object(r.table_name,fingerprint);
 end loop;
 return result;
end $$;

create or replace function public.transfer_window_state() returns jsonb
language sql stable security definer set search_path='' as $$
 select jsonb_build_object('transferWindow',case when to_regclass('season4_archive.release') is not null then 5 else 4 end)
$$;
revoke all on function public.transfer_window_state() from public,anon,authenticated;
grant execute on function public.transfer_window_state() to service_role;
revoke all on all functions in schema season_rollover from public,anon,authenticated,service_role;
commit;
