-- Permisos para que la API de Supabase pueda usar las tablas.
-- (Las políticas de seguridad por fila ya limitan qué ve y qué cambia cada quien.)
grant usage on schema public to anon, authenticated;
grant select on public.categorias, public.productos, public.config to anon;
grant select, insert, update, delete on public.categorias, public.productos, public.config to authenticated;
