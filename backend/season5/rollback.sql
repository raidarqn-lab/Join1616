-- Install this owner-only rollback function. This file does not execute rollback.
-- Rollback is allowed ONLY while every affected table still matches its exact
-- post-launch fingerprint and no Season 5 submission has been accepted.
begin;
create or replace function season_rollover.rollback_s5() returns jsonb
language plpgsql set search_path='' as $$
declare r record; t text; saved jsonb;
begin
 perform pg_advisory_xact_lock(hashtextextended('join1616-season-5-rollover',0));
 if to_regclass('season4_archive.release') is null then raise exception 'No completed S5 activation';end if;
 for r in select table_name from season4_archive.manifest order by table_name loop
  execute format('lock table transfer_private.%I in access exclusive mode',r.table_name);
 end loop;
 lock table transfer_private.s5_submission_receipts in access exclusive mode;
 select post_fingerprints into saved from season4_archive.release where singleton;
 if saved is null or saved is distinct from season_rollover.fingerprints()
  or exists(select 1 from transfer_private.s5_submission_receipts) then
  raise exception 'Data changed after launch; automatic rollback would lose work and is refused';
 end if;
 if to_regnamespace('season4_archive_rolled_back') is not null then raise exception 'Previous rollback archive exists';end if;
 drop trigger season5_application_guard on transfer_private.applications;
 drop trigger season5_player_guard on transfer_private.portal_records;
 drop table transfer_private.s5_submission_receipts;
 for r in select table_name from season4_archive.manifest loop
  execute format('alter table transfer_private.%I disable trigger user',r.table_name);
 end loop;
 foreach t in array array['discord_outbox','application_requests','application_edits',
  'application_transfer_evidence','bridge_receipts','questions','applications','portal_transactions',
  'seat_images','seat_outreach','welcome_contacts','welcome_sessions','bridge_checkpoint','import_upload'] loop
  if exists(select 1 from season4_archive.manifest where table_name=t) then execute format('delete from transfer_private.%I',t);end if;
 end loop;
 -- Retain roster keys referenced by unrelated features; restore in place.
 delete from transfer_private.portal_records p where not exists(
  select 1 from season4_archive.portal_records a where a.kind=p.kind and a.key=p.key);
 insert into transfer_private.portal_records select * from season4_archive.portal_records
 on conflict(kind,key) do update set revision=excluded.revision,payload=excluded.payload;
 -- Restore every column of singleton controls, including deployment-specific ones.
 foreach t in array array['portal_control','bridge_control'] loop
  if exists(select 1 from season4_archive.manifest where table_name=t) then
   execute format('delete from transfer_private.%I',t);
   execute format('insert into transfer_private.%I select * from season4_archive.%I',t,t);
  end if;
 end loop;
 foreach t in array array['applications','questions','application_requests','application_edits',
  'application_transfer_evidence','bridge_receipts','discord_outbox','portal_transactions',
  'seat_images','seat_outreach','welcome_contacts','welcome_sessions','bridge_checkpoint','import_upload'] loop
  if exists(select 1 from season4_archive.manifest where table_name=t) then
   execute format('insert into transfer_private.%I select * from season4_archive.%I',t,t);
  end if;
 end loop;
 for r in select definition from season4_archive.function_backup loop execute r.definition;end loop;
 drop function transfer_private.intake_core_s5(jsonb);
 for r in select * from season4_archive.trigger_backup loop
  execute format('alter table transfer_private.%I %s trigger %I',r.table_name,
   case r.enabled when 'D' then 'disable' when 'A' then 'enable always' when 'R' then 'enable replica' else 'enable' end,r.trigger_name);
 end loop;
 alter schema season4_archive rename to season4_archive_rolled_back;
 return '{"rolledBack":true,"activeWindow":4,"archiveRetained":true}';
end $$;
revoke all on function season_rollover.rollback_s5() from public,anon,authenticated,service_role;
commit;
