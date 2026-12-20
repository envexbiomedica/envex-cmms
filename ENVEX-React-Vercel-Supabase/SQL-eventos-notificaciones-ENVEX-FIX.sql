-- Supabase > SQL Editor > Run UNA sola vez (corre TODO esto, es el fix de permission denied)
create table if not exists public.eventos (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
create table if not exists public.notificaciones (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
alter table public.eventos enable row level security;
alter table public.notificaciones enable row level security;
-- Permisos para que el app (anon) pueda leer/escribir, esto era lo que faltaba
grant all on table public.eventos to anon, authenticated, service_role;
grant all on table public.notificaciones to anon, authenticated, service_role;
grant usage on schema public to anon, authenticated;
drop policy if exists "public all" on public.eventos;
drop policy if exists "public all" on public.notificaciones;
create policy "public all" on public.eventos for all to anon, authenticated using (true) with check (true);
create policy "public all" on public.notificaciones for all to anon, authenticated using (true) with check (true);
-- Prueba rápida: si esto no da error, ya quedó
insert into public.eventos (id, data) values ('EV-TEST-PERMISO', '{"titulo":"Prueba de permiso - bórralo","fecha":"2026-12-01","hora":"09:00","para":"Todos","tipo":"Otro"}') on conflict (id) do nothing;
delete from public.eventos where id = 'EV-TEST-PERMISO';
