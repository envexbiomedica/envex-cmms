-- ENVEX BIOMEDICA - CMMS - Proveedores y Cotizaciones
-- Pegar en Supabase > SQL Editor > New query > Run
-- La tabla proveedores ya viene en ENVEX-Supabase-SQL.sql; aqui solo se agrega cotizaciones.

create table if not exists cotizaciones (
  id text primary key,
  data jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table cotizaciones enable row level security;

create policy "acceso anon" on cotizaciones for all using (true) with check (true);
