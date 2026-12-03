-- Supabase > SQL Editor > Run UNA sola vez
create table if not exists public.eventos (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
create table if not exists public.notificaciones (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
alter table public.eventos enable row level security;
alter table public.notificaciones enable row level security;
drop policy if exists "public all" on public.eventos;
drop policy if exists "public all" on public.notificaciones;
create policy "public all" on public.eventos for all using (true) with check (true);
create policy "public all" on public.notificaciones for all using (true) with check (true);
