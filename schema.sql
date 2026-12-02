-- SchemeMate AI optional Supabase schema
-- Apply in Supabase SQL Editor. Public scheme catalogue is readable; only admins may write.
create extension if not exists pgcrypto;
create table if not exists public.schemes (
  id text primary key,
  name text not null,
  category text not null,
  level text not null check (level in ('Central','Tamil Nadu')),
  summary text not null,
  benefit text,
  who_qualifies text,
  documents jsonb not null default '[]'::jsonb,
  official_url text not null,
  verified_at date,
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.schemes enable row level security;
create policy "Published schemes are viewable by everyone"
on public.schemes for select using (is_published = true);
-- Do not add an anonymous INSERT/UPDATE/DELETE policy.
-- Add a separate admin role/policy before allowing scheme edits.

create table if not exists public.feedback (
  id uuid primary key default gen_random_uuid(),
  scheme_id text references public.schemes(id) on delete set null,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.feedback enable row level security;
-- No public write policy is enabled by default. Add rate-limited server-side feedback endpoint if needed.
