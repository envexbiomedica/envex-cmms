-- ENVEX BIOMEDICA - CMMS - Proveedores y Cotizaciones
-- Pegar en Supabase > SQL Editor > New query > Run
-- Se puede ejecutar varias veces sin error: si la tabla ya existe, solo corrige permisos y politica.
-- La tabla proveedores ya viene en ENVEX-Supabase-SQL.sql; aqui se deja lista junto con cotizaciones.

create table if not exists proveedores (
  id text primary key,
  data jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists cotizaciones (
  id text primary key,
  data jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table proveedores enable row level security;
alter table cotizaciones enable row level security;

-- Sin estos GRANT, Supabase responde "permission denied for table cotizaciones" aunque exista la politica.
grant all on proveedores to anon, authenticated, service_role;
grant all on cotizaciones to anon, authenticated, service_role;

drop policy if exists "acceso anon" on proveedores;
create policy "acceso anon" on proveedores for all using (true) with check (true);

drop policy if exists "acceso anon" on cotizaciones;
create policy "acceso anon" on cotizaciones for all using (true) with check (true);
