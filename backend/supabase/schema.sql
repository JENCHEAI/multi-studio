-- JENCHE AI MULTI STUDIO initial Supabase schema
-- Run in Supabase SQL Editor after creating a project.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.creations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  studio text not null check (studio in ('text','image','video','music','graphics','writing','document')),
  tool text not null,
  prompt text not null,
  status text not null default 'queued',
  output_text text,
  output_asset_path text,
  provider text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.creations enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can view own creations" on public.creations;
drop policy if exists "Users can create own creations" on public.creations;
drop policy if exists "Users can update own creations" on public.creations;

create policy "Users can view own profile"
on public.profiles
for select
using (auth.uid() = id);

create policy "Users can update own profile"
on public.profiles
for update
using (auth.uid() = id)
with check (auth.uid() = id);

create policy "Users can view own creations"
on public.creations
for select
using (auth.uid() = user_id);

create policy "Users can create own creations"
on public.creations
for insert
with check (auth.uid() = user_id);

create policy "Users can update own creations"
on public.creations
for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
