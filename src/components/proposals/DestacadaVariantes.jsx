import { useRef } from 'react'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'
import { DESTACADAS } from '../../data/catalog.js'

const P = DESTACADAS[0]

function Specs({ className = '' }) {
  return (
    <ul className={`pd-spec ${className}`}>
      {P.detalle.map((d, i) => (
        <li key={d} style={{ '--d': `${700 + i * 120}ms` }}>
          {d}
        </li>
      ))}
    </ul>
  )
}

// ===== 1 · Foco de luz: un reflector sigue al mouse y el anillo se inclina =====
export function P1() {
  const ref = useInView()
  const panel = useRef(null)
  const mover = (e) => {
    const el = panel.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--px', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--py', `${(y * 100).toFixed(1)}%`)
    el.style.setProperty('--rx', `${((0.5 - y) * 14).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((x - 0.5) * 18).toFixed(2)}deg`)
  }
  const soltar = () => {
    const s = panel.current.style
    s.setProperty('--rx', '0deg')
    s.setProperty('--ry', '0deg')
  }
  return (
    <article className="pr pd1" ref={ref}>
      <div className="pd1-panel" ref={panel} onPointerMove={mover} onPointerLeave={soltar}>
        <div className="pd1-ring">
          <Piece kind={P.id} />
        </div>
      </div>
      <div className="pd1-copy">
        <h2 className="display h2 pd-title">{P.nombre}</h2>
        <p className="lead pd-fade" style={{ '--d': '450ms' }}>
          {P.texto}
        </p>
        <Specs />
        <a className="btn-gold pd-fade" style={{ '--d': '1100ms' }} href="#contacto">
          Consultar esta pieza
        </a>
      </div>
    </article>
  )
}

// ===== 2 · Arco: la joya en un arco alto al centro y el texto a los lados =====
export function P2() {
  const ref = useInView()
  return (
    <article className="pr pd2" ref={ref}>
      <div className="pd2-left">
        <h2 className="display h2 pd-title">{P.nombre}</h2>
        <p className="lead pd-fade" style={{ '--d': '500ms' }}>
          {P.texto}
        </p>
      </div>
      <div className="pd2-arch">
        <div className="pd2-float">
          <Piece kind={P.id} />
        </div>
      </div>
      <div className="pd2-right">
        <Specs className="pd-spec-clean" />
        <a className="btn-gold pd-fade" style={{ '--d': '1100ms' }} href="#contacto">
          Consultar esta pieza
        </a>
      </div>
    </article>
  )
}

// ===== 3 · Gigante: el nombre enorme detrás de la joya, con paralaje =====
export function P3() {
  const ref = useInView()
  const box = useRef(null)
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
          {'Alba'.split('').map((l, i) => (
            <span key={i} className="pd3-mask">
              <span className="pd3-letter" style={{ '--d': `${i * 110}ms` }}>
                {l}
              </span>
            </span>
          ))}
        </span>
        <div className="pd3-ring">
          <Piece kind={P.id} />
        </div>
        <h2 className="display pd3-title pd-fade" style={{ '--d': '600ms' }}>
          {P.nombre}
        </h2>
      </div>
      <div className="pd3-foot">
        <p className="lead pd-fade" style={{ '--d': '700ms' }}>
          {P.texto}
        </p>
        <Specs className="pd-spec-row" />
        <a className="btn-gold pd-fade" style={{ '--d': '1100ms' }} href="#contacto">
          Consultar esta pieza
        </a>
      </div>
    </article>
  )
}
