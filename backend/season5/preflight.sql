-- READ ONLY. Counts only; no names, confirmation codes or personal records.
-- Run against the active Supabase project immediately before launch planning.
begin transaction read only;

-- These four values populate activate-at-launch.sql. Run again under the write
-- freeze, immediately before activating. No names, codes or payloads are returned.
with incoming as (
 select payload from transfer_private.portal_records where kind='players'
  and coalesce(payload->>'general','false')<>'true'
  and coalesce(payload->>'prospect','false')<>'true'
  and coalesce(payload->>'transferDirection','')<>'outbound'
)
select (select revision from transfer_private.portal_control where singleton) as expected_revision,
       (select count(*) from transfer_private.applications) as expected_applications,
       (select count(*) from incoming) as expected_incoming,
       (select count(*) from incoming where coalesce(payload->>'deleted','false')<>'true'
         and nullif(payload->>'mergedInto','') is null
         and payload->>'status' in ('Approved','Accepted','Transferred')) as expected_residents;

select revision as portal_revision
from transfer_private.portal_control where singleton;

select coalesce(payload->>'applicationSeason',payload->>'season','UNTAGGED') as stored_season,
       count(*) as application_count
from transfer_private.applications
group by 1 order by 1;

select payload->>'status' as status, count(*) as inbound_applicants
from transfer_private.portal_records
where kind='players'
  and coalesce(payload->>'deleted','false')<>'true'
  and nullif(payload->>'mergedInto','') is null
  and coalesce(payload->>'general','false')<>'true'
  and coalesce(payload->>'prospect','false')<>'true'
  and coalesce(payload->>'transferDirection','')<>'outbound'
group by 1 order by 1;

-- Discover deployed intake, state, matching, status and seat functions so the
-- release migration is built against their actual latest definitions.
select n.nspname as schema_name,p.proname as function_name,
       pg_get_function_identity_arguments(p.oid) as arguments
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where n.nspname in ('public','transfer_private') and p.prokind='f'
  and (p.proname like 'transfer_%' or p.proname in
       ('sync_application_player','ensure_applicant_confirmation','seat_confirmation_eligible'))
order by 1,2,3;

-- Review unknown tables and dependencies before launch. The migration never uses
-- TRUNCATE CASCADE and refuses foreign keys from outside its reviewed table set.
select table_name,column_name,data_type,is_nullable,column_default
from information_schema.columns where table_schema='transfer_private'
order by table_name,ordinal_position;

select c.conname, c.conrelid::regclass as child_table,
       c.confrelid::regclass as parent_table,pg_get_constraintdef(c.oid) as definition
from pg_constraint c join pg_class p on p.oid=c.confrelid
join pg_namespace n on n.oid=p.relnamespace
where c.contype='f' and n.nspname='transfer_private' order by 2,1;

select c.relname as table_name,t.tgname,t.tgenabled,pg_get_triggerdef(t.oid) as definition
from pg_trigger t join pg_class c on c.oid=t.tgrelid
join pg_namespace n on n.oid=c.relnamespace
where n.nspname='transfer_private' and not t.tgisinternal order by 1,2;

select p.oid::regprocedure as function_name, md5(pg_get_functiondef(p.oid)) as definition_hash
from pg_proc p join pg_namespace n on n.oid=p.pronamespace
where p.prokind='f' and n.nspname in ('public','transfer_private')
 and (position('^1616-[A-Z0-9-]{8,60}$' in p.prosrc)>0 or
 p.proname in ('ensure_applicant_confirmation','sync_application_player','transfer_intake'))
order by 1;

commit;
