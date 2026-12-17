import { useEffect, useMemo } from 'react'
import { quitarDeBolsa, useBolsa } from './bolsa.js'
import { useCatalogo, useTienda, variantesDe } from './tienda.js'

// Las líneas de la bolsa con los datos actuales de cada producto.
// Si un producto ya no existe (o se ocultó), no cuenta y se saca de la bolsa.
export function useBolsaPiezas() {
  const lineas = useBolsa()
  const { porCat } = useCatalogo()
  const { cargando } = useTienda()
  const piezas = useMemo(
    () =>
      lineas
        .map((l) => {
          const [cat, resto] = l.k.split('/')
          const [id, g] = (resto ?? '').split('@')
          const item = porCat[cat]?.items.find((x) => x.id === id)
          if (!item) return null
          // si la pieza se vende por peso, el precio sale de la tabla de pesos
          const peso = g ? variantesDe(item).find((v) => String(v.g) === g) : null
          if (g && !peso) return null
          return { ...l, cat, item, gramos: peso?.g ?? null, precio: peso ? peso.precio : item.precio }
        })
        .filter(Boolean),
    [lineas, porCat],
  )
  useEffect(() => {
    if (cargando) return
    lineas.filter((l) => !piezas.some((p) => p.k === l.k)).forEach((l) => quitarDeBolsa(l.k))
  }, [cargando, lineas, piezas])
  return { piezas, cuantas: piezas.reduce((s, p) => s + p.n, 0), cargando }
}
