-- Foto opcional por categoría (se muestra en el arco de "Colecciones").
alter table categorias add column if not exists foto text;
