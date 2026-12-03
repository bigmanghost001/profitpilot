-- ProfitPilot early-access signups
-- Run this in Supabase Dashboard > SQL Editor.

create table if not exists public.early_access_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  constraint early_access_signups_email_format
    check (email = lower(btrim(email)) and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$')
);

create unique index if not exists early_access_signups_email_unique
  on public.early_access_signups (email);

alter table public.early_access_signups enable row level security;

-- Public visitors may submit an address. They cannot read, edit, or delete signups.
revoke all on table public.early_access_signups from anon, authenticated;
grant insert on table public.early_access_signups to anon;
grant insert on table public.early_access_signups to authenticated;

drop policy if exists "Anyone can submit an early access signup" on public.early_access_signups;
create policy "Anyone can submit an early access signup"
  on public.early_access_signups
  for insert
  to anon, authenticated
  with check (
    email = lower(btrim(email))
    and email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );
