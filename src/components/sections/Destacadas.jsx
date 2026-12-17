import { useRef } from 'react'
import '../proposals/proposals.css'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'
import useFondoClaro from '../../hooks/useFondoClaro.js'
import { formatoPrecio, useCatalogo } from '../../data/tienda.js'

// Gigante: el nombre enorme detrás de la joya, con paralaje
function Pieza({ p }) {
  const ref = useInView()
  const claro = useFondoClaro(p.foto)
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
      <div className="pd3-stage" ref={box} onPointerMove={mover} onPointerLeave={soltar}>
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
          {p.foto ? <img className={`pd3-foto ${claro ? 'is-flota' : 'is-marco'}`} src={p.foto} alt={p.nombre} /> : <Piece kind={p.id} />}
        </div>
        <h2 className="display pd3-title pd-fade" style={{ '--d': '600ms' }}>
          {p.nombre}
        </h2>
      </div>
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
        <a className="btn-gold pd-fade" style={{ '--d': '1100ms' }} href={`#/${p.id}/${p.pid}`}>
          Ver esta pieza
        </a>
      </div>
    </article>
  )
}

export default function Destacadas() {
  const { categorias, porCat } = useCatalogo()
  // Una pieza por cada categoría (prefiere la que tiene foto)
  const piezas = categorias
    .map((c) => {
      const items = porCat[c.id].items
      return items.find((x) => x.fotos?.[0]) ?? items[0]
    })
    .filter(Boolean)
    .map((x) => ({
      id: x.categoria,
      pid: x.id,
      nombre: x.nombre,
      foto: x.fotos?.[0],
      texto: x.nota ?? '',
      detalle: [x.metal, x.tipo, x.precio ? formatoPrecio(x.precio) : ''].filter(Boolean),
    }))
  if (piezas.length === 0) return null
  return (
    <section id="piezas">
      {piezas.map((p) => (
        <Pieza key={p.pid} p={p} />
      ))}
    </section>
  )
}
