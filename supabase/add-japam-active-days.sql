-- Nama Nidhi: add an active_days column to japam_leaderboard for an
-- EXISTING project. Run this once in the Supabase SQL editor. Safe to re-run.
--
-- The Scoreboard's Likhita Japam "daily average" used to divide the total by
-- every day since a player's first japam, so days with no japam pulled the
-- average down. active_days is the number of distinct days (in Indian
-- Standard Time) on which the player logged any japam in that language, and
-- the Scoreboard now divides by it. Until this is run, the Scoreboard falls
-- back to the older calculation.
--
-- active_days is a new trailing column, so CREATE OR REPLACE VIEW is enough.

create or replace view japam_leaderboard as
select
  p.display_name,
  jl.language,
  coalesce(sum(jl.count), 0) as total_count,
  min(jl.occurred_at) as first_logged_at,
  count(distinct (jl.occurred_at at time zone 'Asia/Kolkata')::date) as active_days
from players p
join japam_log jl on jl.player_id = p.id
group by p.display_name, jl.language
order by total_count desc;
