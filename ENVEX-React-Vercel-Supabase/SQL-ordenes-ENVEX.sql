-- Supabase > SQL Editor > Run
create table if not exists public.ordenes (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
alter table public.ordenes enable row level security;
drop policy if exists "public all" on public.ordenes;
create policy "public all" on public.ordenes for all using (true) with check (true);
