import { useEffect, useMemo } from 'react'
import { quitarDeBolsa, useBolsa } from './bolsa.js'
import { useCatalogo, useTienda, variantesDe } from './tienda.js'

// Las líneas de la bolsa con los datos actuales de cada producto.
// Si un producto ya no existe (o se ocultó), no cuenta y se saca de la bolsa.
export function useBolsaPiezas() {
  const lineas = useBolsa()
  const { porCat, tejido } = useCatalogo()
  const { cargando } = useTienda()
  const piezas = useMemo(
    () =>
      lineas
        .map((l) => {
          const [cat, resto] = l.k.split('/')
          const [id, opcion] = (resto ?? '').split('@')
          const [g, b] = (opcion ?? '').split('*')
          const item = porCat[cat]?.items.find((x) => x.id === id)
          if (!item) return null
          // si la pieza se vende por peso o por número de balín, el precio sale de la tabla
          const peso = g ? variantesDe(item).find((v) => String(v.g) === g) : null
          if (g && !peso) return null
          const balines = b ? Math.min(Math.max(parseInt(b, 10) || 1, 1), 14) : null
          const precio = peso ? peso.precio * (balines ?? 1) + (balines ? tejido : 0) : item.precio
          return { ...l, cat, item, gramos: peso?.g ?? null, balines, precio }
        })
        .filter(Boolean),
    [lineas, porCat, tejido],
  )
  useEffect(() => {
    if (cargando) return
    lineas.filter((l) => !piezas.some((p) => p.k === l.k)).forEach((l) => quitarDeBolsa(l.k))
  }, [cargando, lineas, piezas])
  return { piezas, cuantas: piezas.reduce((s, p) => s + p.n, 0), cargando }
}
