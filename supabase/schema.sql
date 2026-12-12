-- Ofir Joyería · tablas, permisos y almacén de fotos.
-- Pégalo completo en Supabase → SQL Editor → Run. Se puede ejecutar más de una vez.

create table if not exists categorias (
  id      text primary key,
  nombre  text not null,
  texto   text,
  orden   int  not null default 0,
  visible boolean not null default true
);

create table if not exists productos (
  id        text primary key,
  categoria text not null references categorias(id) on update cascade,
  nombre    text not null,
  tipo      text,
  metal     text,
  nota      text,
  precio    int,
  visible   boolean not null default true,
  orden     int not null default 0,
  fotos     text[] not null default '{}'
);

create table if not exists config (
  id    int primary key check (id = 1),
  datos jsonb not null default '{}'
);

alter table categorias enable row level security;
alter table productos  enable row level security;
alter table config     enable row level security;

-- Visitantes: solo leen lo que está visible. Quien inicia sesión (la tienda): todo.
drop policy if exists "ver categorias" on categorias;
drop policy if exists "ver productos"  on productos;
drop policy if exists "ver config"     on config;
drop policy if exists "admin categorias" on categorias;
drop policy if exists "admin productos"  on productos;
drop policy if exists "admin config"     on config;

create policy "ver categorias" on categorias for select to anon using (visible);
create policy "ver productos"  on productos  for select to anon using (visible);
create policy "ver config"     on config     for select to anon using (true);
create policy "admin categorias" on categorias for all to authenticated using (true) with check (true);
create policy "admin productos"  on productos  for all to authenticated using (true) with check (true);
create policy "admin config"     on config     for all to authenticated using (true) with check (true);

-- Fotos: carpeta pública para ver, y solo la tienda puede subir o borrar.
insert into storage.buckets (id, name, public) values ('fotos', 'fotos', true)
on conflict (id) do nothing;

drop policy if exists "ver fotos" on storage.objects;
drop policy if exists "admin sube fotos" on storage.objects;
drop policy if exists "admin edita fotos" on storage.objects;
drop policy if exists "admin borra fotos" on storage.objects;
create policy "ver fotos" on storage.objects for select using (bucket_id = 'fotos');
create policy "admin sube fotos" on storage.objects for insert to authenticated with check (bucket_id = 'fotos');
create policy "admin edita fotos" on storage.objects for update to authenticated using (bucket_id = 'fotos');
create policy "admin borra fotos" on storage.objects for delete to authenticated using (bucket_id = 'fotos');
