-- Opciones extra de una pieza (todas son listas, vacías por defecto):
--  colores: [{ nombre, hex }] · modelos: [{ nombre, forma }] (manillas) · tipos: ["Liso", ...] (tipos de balín)
alter table productos add column if not exists colores jsonb not null default '[]'::jsonb;
alter table productos add column if not exists modelos jsonb not null default '[]'::jsonb;
alter table productos add column if not exists tipos jsonb not null default '[]'::jsonb;
