import { useRef } from 'react'
import Logo from '../ui/Logo.jsx'
import Words from './Words.jsx'
import { useCatalogo } from '../../data/tienda.js'

// Portada 1 · Escaparate: la joya sola arriba y el titular en una línea gigante, todo centrado.
// Animación: entrada escalonada, el anillo flota, un destello recorre el halo y todo sigue al mouse con suavidad.
export default function Hero1() {
  const ref = useRef(null)
  const hay = useCatalogo().categorias.length > 0

  const mover = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
    el.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
  }
  const soltar = () => {
    ref.current?.style.setProperty('--mx', 0)
    ref.current?.style.setProperty('--my', 0)
  }

  return (
    <section className="hv1" id="top" ref={ref} onPointerMove={mover} onPointerLeave={soltar}>
      <div className="hv1-stage" aria-hidden="true">
        <span className="hv1-halo">
          <span className="hv1-dot" />
        </span>
        <div className="hv1-float">
          <Logo tono="gold" />
        </div>
      </div>
      <h1 className="display hv1-title">
        <Words />
      </h1>
      <p className="lead hv1-lead hv-fade" style={{ '--d': '900ms' }}>
        Anillos, aretes, collares, pulseras y relojes en oro y plata, pensados para los momentos que quieres guardar.
      </p>
      <div className="hv-actions hv-fade" style={{ '--d': '1050ms' }}>
        <a className="btn-gold" href={hay ? '#colecciones' : '#regalos'}>
          {hay ? 'Ver colecciones' : 'Conócenos'}
        </a>
        <a className="link-gold" href="#regalos">
          Regalar una joya
        </a>
      </div>
    </section>
  )
}
