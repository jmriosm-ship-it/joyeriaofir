import { useState } from 'react'
import '../proposals/proposals.css'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'
import { useCatalogo } from '../../data/tienda.js'

// Lista: nombres grandes y una vitrina que cambia al pasar el mouse
export default function Colecciones() {
  const ref = useInView()
  const COLECCIONES = useCatalogo().categorias
  const [elegido, setActivo] = useState(null)
  const activo = elegido ?? COLECCIONES[0]?.id
  const foto = COLECCIONES.find((c) => c.id === activo)?.foto
  if (COLECCIONES.length === 0) return null
  return (
    <section className="pr c3" id="colecciones" ref={ref}>
      <div className="pr-head">
        <h2 className="display h2">{COLECCIONES.length} formas de llevar el oro</h2>
        <p className="muted">Elige por tipo de pieza y encuentra la que cuenta tu historia.</p>
      </div>
      <div className="c3-body">
        <ul className="c3-list">
          {COLECCIONES.map((c, i) => (
            <li key={c.id} style={{ '--d': `${i * 90}ms` }}>
              <a href={`#/${c.id}`} onMouseEnter={() => setActivo(c.id)} onFocus={() => setActivo(c.id)} className={activo === c.id ? 'is-on' : ''}>
                <span className="c3-name">{c.nombre}</span>
                <span className="c3-note">{c.texto}</span>
                <span className="c3-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="c3-view" aria-hidden="true">
          <div className={`arch c3-arch ${foto ? 'c3-foto' : ''}`}>
            <div key={activo} className="c3-swap">
              {foto ? <img src={foto} alt="" /> : <Piece kind={activo} />}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
