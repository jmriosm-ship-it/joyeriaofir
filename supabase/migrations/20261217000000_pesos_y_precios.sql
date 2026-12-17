-- Piezas que se venden por gramos: lista de { g: gramos, precio: pesos }.
alter table productos add column if not exists variantes jsonb not null default '[]'::jsonb;
