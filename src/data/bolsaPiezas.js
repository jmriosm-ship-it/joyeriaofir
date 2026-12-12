import { useEffect, useMemo } from 'react'
import { quitarDeBolsa, useBolsa } from './bolsa.js'
import { useCatalogo, useTienda } from './tienda.js'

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
          const [cat, id] = l.k.split('/')
          const item = porCat[cat]?.items.find((x) => x.id === id)
          return item ? { ...l, cat, item } : null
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
