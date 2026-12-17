-- En Supabase > SQL Editor > New query > pega esto y Run
create table if not exists public.usuarios (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
alter table public.usuarios enable row level security;
drop policy if exists "public all" on public.usuarios;
create policy "public all" on public.usuarios for all using (true) with check (true);
-- Usuarios iniciales (los mismos de tu app)
insert into public.usuarios (id, data) values
('USR-ADMIN', '{"nombre":"Administrador Maestro","usuario":"admin","pass":"envex2026","rol":"admin","activo":true}'::jsonb),
('USR-ING1', '{"nombre":"Ing. Rodrigo Saavedra Jacobo","usuario":"ingeniero1","pass":"envex123","rol":"ingeniero","activo":true}'::jsonb),
('USR-KEVIN', '{"nombre":"Ing. Kevin de Jesus Serrano","usuario":"kevinserrano","pass":"envex123","rol":"ingeniero","activo":true}'::jsonb)
on conflict (id) do nothing;
