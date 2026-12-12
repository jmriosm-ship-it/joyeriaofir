import { useEffect, useState } from 'react'

// Rutas por hash, sin dependencias: #/anillos (categoría) y #/anillos/alba (pieza).
// Cualquier otro hash (#piezas, #regalos...) es la página principal.
const leer = () => {
  const h = location.hash
  if (!h.startsWith('#/')) return { view: 'home', hash: h }
  const [cat, id] = h.slice(2).split('/')
  return id ? { view: 'prod', cat, id } : { view: 'cat', cat }
}

export default function useRoute() {
  const [r, setR] = useState(leer)
  useEffect(() => {
    const f = () => setR(leer())
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return r
}
