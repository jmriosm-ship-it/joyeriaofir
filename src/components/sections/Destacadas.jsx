import { useRef } from 'react'
import '../proposals/proposals.css'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'
import { formatoPrecio, useCatalogo, variantesDe } from '../../data/tienda.js'

// Gigante: el nombre enorme detrás de la joya, con paralaje
function Pieza({ p }) {
  const ref = useInView()
  const box = useRef(null)
  const palabra = p.nombre.split(' ').pop()
  const mover = (e) => {
    const el = box.current
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
  }
  const soltar = () => box.current.style.setProperty('--mx', 0)
  return (
    <article className="pr pd3" ref={ref}>
      <a className="pd3-stage" ref={box} href={`#/${p.id}`} aria-label={`Ver la colección ${p.nombre}`} onPointerMove={mover} onPointerLeave={soltar}>
        <span className="pd3-giant" aria-hidden="true">
          {palabra.split('').map((l, i) => (
            <span key={i} className="pd3-mask">
              <span className="pd3-letter" style={{ '--d': `${i * 110}ms` }}>
                {l}
              </span>
            </span>
          ))}
        </span>
        <div className="pd3-ring">
          {p.foto ? <img className="pd3-foto" src={p.foto} alt={p.nombre} /> : <Piece kind={p.id} />}
        </div>
        <h2 className="display pd3-title pd-fade" style={{ '--d': '600ms' }}>
          {p.nombre}
        </h2>
      </a>
      <div className="pd3-foot">
        <p className="lead pd-fade" style={{ '--d': '700ms' }}>
          {p.texto}
        </p>
        <ul className="pd-spec pd-spec-row">
          {p.detalle.map((d, i) => (
            <li key={d} style={{ '--d': `${700 + i * 120}ms` }}>
              {d}
            </li>
          ))}
        </ul>
        <a className="btn-gold pd-fade" style={{ '--d': '1100ms' }} href={`#/${p.id}`}>
          Ver colección
        </a>
      </div>
    </article>
  )
}

export default function Destacadas() {
  const { categorias, porCat } = useCatalogo()
  // Una por cada categoría (con o sin piezas): foto de la categoría flotando o, si no hay, el dibujo dorado.
  // Al presionarla se abre la categoría, igual que desde el menú de Colecciones.
  const piezas = categorias.map((c) => {
    const { nombre, texto, items } = porCat[c.id]
    const precios = items.flatMap((x) => (variantesDe(x).length ? variantesDe(x).map((v) => v.precio) : x.precio ? [x.precio] : []))
    return {
      id: c.id,
      foto: c.foto,
      nombre,
      texto,
      detalle: [
        items.length ? `${items.length} ${items.length === 1 ? 'modelo' : 'modelos'}` : 'Muy pronto',
        precios.length ? `Desde ${formatoPrecio(Math.min(...precios))}` : '',
      ].filter(Boolean),
    }
  })
  if (piezas.length === 0) return null
  return (
    <section id="piezas">
      {piezas.map((p) => (
        <Pieza key={p.id} p={p} />
      ))}
    </section>
  )
}
