-- Proveedores y Cotizaciones ENVEX
create table if not exists public.proveedores (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
create table if not exists public.cotizaciones (id text primary key, data jsonb not null default '{}'::jsonb, created_at timestamptz default now());
alter table public.proveedores enable row level security;
alter table public.cotizaciones enable row level security;
drop policy if exists "proveedores_all" on public.proveedores;
drop policy if exists "cotizaciones_all" on public.cotizaciones;
create policy "proveedores_all" on public.proveedores for all using (true) with check (true);
create policy "cotizaciones_all" on public.cotizaciones for all using (true) with check (true);
