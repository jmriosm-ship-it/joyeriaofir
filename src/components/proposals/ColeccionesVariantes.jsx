import { useRef, useState } from 'react'
import Piece from '../art/Piece.jsx'
import Icon from '../ui/Icon.jsx'
import useInView from '../../hooks/useInView.js'
import { COLECCIONES } from '../../data/catalog.js'

function Titulo() {
  return (
    <div className="pr-head">
      <h2 className="display h2">Cinco formas de llevar el oro</h2>
      <p className="muted">Elige por tipo de pieza y encuentra la que cuenta tu historia.</p>
    </div>
  )
}

// ===== 1 · Inclinadas: tarjetas escalonadas que se inclinan hacia el mouse con un brillo =====
function TiltCard({ c, i }) {
  const ref = useRef(null)
  const mover = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${((0.5 - y) * 10).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((x - 0.5) * 12).toFixed(2)}deg`)
    el.style.setProperty('--px', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--py', `${(y * 100).toFixed(1)}%`)
  }
  const soltar = () => {
    const s = ref.current.style
    s.setProperty('--rx', '0deg')
    s.setProperty('--ry', '0deg')
  }
  return (
    <a href="#colecciones" className="c1-card" style={{ '--d': `${i * 110}ms` }} ref={ref} onPointerMove={mover} onPointerLeave={soltar}>
      <span className="c1-art">
        <Piece kind={c.id} />
      </span>
      <span className="c1-label">
        <span className="c1-name">{c.nombre}</span>
        <span className="c1-note">{c.nota}</span>
        <span className="c1-go">
          Ver todo <i aria-hidden="true">→</i>
        </span>
      </span>
    </a>
  )
}

export function C1() {
  const ref = useInView()
  return (
    <section className="pr c1" ref={ref}>
      <Titulo />
      <div className="c1-grid">
        {COLECCIONES.map((c, i) => (
          <TiltCard key={c.id} c={c} i={i} />
        ))}
      </div>
    </section>
  )
}

// ===== 2 · Carrusel: arcos grandes que se recorren de lado a lado =====
export function C2() {
  const ref = useInView()
  const rail = useRef(null)
  const [p, setP] = useState(0)
  const ir = (dir) => rail.current?.scrollBy({ left: dir * 320, behavior: 'smooth' })
  const onScroll = () => {
    const el = rail.current
    setP(el.scrollWidth > el.clientWidth ? el.scrollLeft / (el.scrollWidth - el.clientWidth) : 0)
  }
  return (
    <section className="pr c2" ref={ref}>
      <div className="pr-head">
        <h2 className="display h2">Cinco formas de llevar el oro</h2>
        <div className="c2-ctrl">
          <button className="c2-btn c2-prev" aria-label="Anterior" onClick={() => ir(-1)}>
            <Icon name="chevron" />
          </button>
          <button className="c2-btn c2-next" aria-label="Siguiente" onClick={() => ir(1)}>
            <Icon name="chevron" />
          </button>
        </div>
      </div>
      <div className="c2-rail" ref={rail} onScroll={onScroll}>
        {COLECCIONES.map((c, i) => (
          <a key={c.id} href="#colecciones" className="c2-arch" style={{ '--d': `${i * 120}ms` }}>
            <span className="c2-art">
              <Piece kind={c.id} />
            </span>
            <span className="c2-name">{c.nombre}</span>
            <span className="c2-note">{c.nota}</span>
          </a>
        ))}
      </div>
      <div className="c2-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${0.2 + p * 0.8})` }} />
      </div>
    </section>
  )
}

// ===== 3 · Lista: nombres grandes y una vitrina que cambia al pasar el mouse =====
export function C3() {
  const ref = useInView()
  const [activo, setActivo] = useState('anillos')
  return (
    <section className="pr c3" ref={ref}>
      <Titulo />
      <div className="c3-body">
        <ul className="c3-list">
          {COLECCIONES.map((c, i) => (
            <li key={c.id} style={{ '--d': `${i * 90}ms` }}>
              <a href="#colecciones" onMouseEnter={() => setActivo(c.id)} onFocus={() => setActivo(c.id)} className={activo === c.id ? 'is-on' : ''}>
                <span className="c3-name">{c.nombre}</span>
                <span className="c3-note">{c.nota}</span>
                <span className="c3-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="c3-view" aria-hidden="true">
          <div className="arch c3-arch">
            <div key={activo} className="c3-swap">
              <Piece kind={activo} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
