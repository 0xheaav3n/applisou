-- The English Odyssey — optional cloud sync (Supabase)
-- Run this once in Supabase: SQL Editor → New query → paste → Run.
-- One row per learner. Row Level Security guarantees that a signed-in user
-- can only read and write their own row. Nothing is public.

create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

-- remove any previous version of the policies
drop policy if exists "progress_select_own" on public.progress;
drop policy if exists "progress_insert_own" on public.progress;
drop policy if exists "progress_update_own" on public.progress;
drop policy if exists "progress_delete_own" on public.progress;

create policy "progress_select_own" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);

create policy "progress_insert_own" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

create policy "progress_update_own" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create policy "progress_delete_own" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- the anonymous role gets nothing
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;

-- Reminder (dashboard, not SQL):
-- Authentication → Sign In / Providers → disable "Allow new users to sign up".
-- Authentication → Users → "Add user" → create the single learner account (email + password).
