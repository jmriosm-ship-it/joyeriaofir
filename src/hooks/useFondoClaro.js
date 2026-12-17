import { useEffect, useState } from 'react'

// Dice si una foto tiene el fondo claro y liso de estudio (blanco o gris muy claro).
// Se mira el borde de la imagen: si es casi blanco y sin color, la joya se puede "flotar"
// sin caja. Con fotos de ambiente (cajas, manos, madera) o si el navegador no deja leer la
// imagen, devuelve false y se muestra con marco.
export default function useFondoClaro(src) {
  const [claro, setClaro] = useState(false)
  useEffect(() => {
    if (!src) return
    let vivo = true
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const N = 24
        const c = document.createElement('canvas')
        c.width = c.height = N
        const x = c.getContext('2d', { willReadFrequently: true })
        x.drawImage(img, 0, 0, N, N)
        let n = 0
        let ok = 0
        for (let i = 0; i < N; i++) {
          for (const [px, py] of [[i, 0], [i, N - 1], [0, i], [N - 1, i]]) {
            const [r, g, b] = x.getImageData(px, py, 1, 1).data
            n++
            if (Math.min(r, g, b) > 228 && Math.max(r, g, b) - Math.min(r, g, b) < 14) ok++
          }
        }
        if (vivo) setClaro(ok / n > 0.9)
      } catch {
        /* sin permiso para leer la imagen: se queda con marco */
      }
    }
    img.src = src
    return () => {
      vivo = false
    }
  }, [src])
  return claro
}
