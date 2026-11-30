-- LAUNCH ONLY. Preparation does not execute this file.
-- First deploy the S5-compatible API/client release under a brief write freeze.
-- Replace EVERY placeholder with the fresh, reviewed preflight result.
-- NULL values intentionally make this template fail without changing data.
begin;
set local lock_timeout='10s';
set local statement_timeout='120s';
select season_rollover.activate_s5(
 null, -- portal revision
 null, -- active applications
 null, -- incoming player records (includes archived/deleted duplicates)
 null  -- eligible Approved / Accepted / Transferred players to record on 1616
);
commit;
