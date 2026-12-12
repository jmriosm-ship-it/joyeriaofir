import { useEffect, useRef } from 'react'

// Marca el elemento con data-in="1" la primera vez que entra en pantalla.
// Las animaciones de las secciones esperan esa marca para arrancar.
export default function useInView(threshold = 0.2) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window)) {
      el.dataset.in = '1'
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = '1'
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return ref
}
