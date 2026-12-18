import { useEffect, useMemo } from 'react'
import { quitarDeBolsa, useBolsa } from './bolsa.js'
import { coloresDe, modelosDe, tiposDe, useCatalogo, useTienda, variantesDe } from './tienda.js'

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
          const [sinColor, extra] = (resto ?? '').split('#')
          const [colorTxt, tipoTxt] = (extra ?? '').split('~')
          const [id, opcion] = sinColor.split('@')
          const [g, b, m] = (opcion ?? '').split('*')
          const item = porCat[cat]?.items.find((x) => x.id === id)
          if (!item) return null
          // si la pieza se vende por peso o por número de balín, el precio sale de la tabla
          const peso = g ? variantesDe(item).find((v) => String(v.g) === g) : null
          if (g && !peso) return null
          const modelos = modelosDe(item)
          const modelo = m ? parseInt(m, 10) || 1 : null
          const defModelo = modelo ? modelos[modelo - 1] : null
          if (modelo && modelos.length && !defModelo) return null
          const forma = defModelo?.forma ?? 'cantidad'
          let balines = null
          let lados = null
          let porLado = null
          let intermedios = null
          let extremos = null
          let precio = item.precio
          if (peso && forma === 'lados') {
            // un balín al centro y 2 a los lados, cada uno con su número
            const [num, n] = (b ?? '').split('x')
            const lado = variantesDe(item).find((v) => String(v.g) === num)
            if (!lado) return null
            porLado = Math.min(Math.max(parseInt(n, 10) || 1, 1), 3)
            lados = lado.g
            precio = peso.precio + 2 * porLado * lado.precio + tejido
          } else if (peso && forma === 'graduado') {
            // graduado: 1 balín al centro, 2 intermedios y 2 en los extremos, cada tamaño con su número
            const [nm, ne] = (b ?? '').split('x')
            const medio = variantesDe(item).find((v) => String(v.g) === nm)
            const extremo = variantesDe(item).find((v) => String(v.g) === ne)
            if (!medio || !extremo) return null
            intermedios = medio.g
            extremos = extremo.g
            precio = peso.precio + 2 * medio.precio + 2 * extremo.precio + tejido
          } else if (peso) {
            balines = b ? Math.min(Math.max(parseInt(b, 10) || 1, 1), 14) : null
            precio = peso.precio * (balines ?? 1) + (balines ? tejido : 0)
          }
          const color = colorTxt ? decodeURIComponent(colorTxt) : null
          if (color && !coloresDe(item).some((c) => c.nombre === color)) return null
          const tipo = tipoTxt ? decodeURIComponent(tipoTxt) : null
          if (tipo && !tiposDe(item).includes(tipo)) return null
          return { ...l, cat, item, gramos: peso?.g ?? null, balines, lados, porLado, intermedios, extremos, modelo, modeloNombre: defModelo?.nombre ?? null, forma, color, tipo, precio }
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
