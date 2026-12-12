import { useState } from 'react'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'
import { ANILLOS } from '../../data/catalog.js'

const TIPOS = ['Todos', ...new Set(ANILLOS.map((a) => a.tipo))]
const tono = (m) => (m.startsWith('Plata') ? 'plata' : m.includes('rosa') ? 'rosa' : 'oro')

function Migas() {
  return (
    <nav className="cat-crumbs" aria-label="Ruta">
      <a href="#top">Inicio</a>
      <span aria-hidden="true">/</span>
      <a href="#colecciones">Colecciones</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Anillos</span>
    </nav>
  )
}

function Filtros({ valor, onChange }) {
  return (
    <ul className="cat-chips" role="list">
      {TIPOS.map((t) => (
        <li key={t}>
          <button type="button" className={valor === t ? 'is-on' : ''} aria-pressed={valor === t} onClick={() => onChange(t)}>
            {t}
          </button>
        </li>
      ))}
    </ul>
  )
}

function Joya({ a, className = '' }) {
  return (
    <span className={`cat-art ${tono(a.metal)} ${className}`}>
      <Piece kind="anillos" />
    </span>
  )
}

// ===== 1 · Catálogo: encabezado grande, filtros y rejilla de tarjetas =====
export function A1() {
  const ref = useInView()
  const [f, setF] = useState('Todos')
  const lista = ANILLOS.filter((a) => f === 'Todos' || a.tipo === f)
  return (
    <section className="pr ca1" ref={ref}>
      <Migas />
      <header className="ca1-head">
        <h1 className="display ca1-title">
          <span className="ca-line">
            <span>Anillos</span>
          </span>
        </h1>
        <p className="lead ca-fade" style={{ '--d': '300ms' }}>
          Solitarios, alianzas y piezas con piedras, en oro y plata. {ANILLOS.length} modelos.
        </p>
      </header>
      <div className="ca-fade" style={{ '--d': '450ms' }}>
        <Filtros valor={f} onChange={setF} />
      </div>
      <ul className="ca1-grid" key={f}>
        {lista.map((a, i) => (
          <li key={a.id} style={{ '--d': `${i * 90}ms` }}>
            <a href="#contacto" className="ca1-card">
              <span className="ca1-media">
                <Joya a={a} />
                <span className="ca1-quick">Consultar</span>
              </span>
              <span className="ca1-name">{a.nombre}</span>
              <span className="ca1-meta">
                {a.tipo} · {a.metal}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ===== 2 · Editorial: título fijo a la izquierda y tarjetas escalonadas a la derecha =====
export function A2() {
  const ref = useInView()
  const [f, setF] = useState('Todos')
  const lista = ANILLOS.filter((a) => f === 'Todos' || a.tipo === f)
  return (
    <section className="pr ca2" ref={ref}>
      <aside className="ca2-side">
        <Migas />
        <h1 className="display ca2-title">
          <span className="ca-line">
            <span>Anillos</span>
          </span>
        </h1>
        <p className="ca2-count ca-fade" style={{ '--d': '250ms' }}>
          <b>{String(lista.length).padStart(2, '0')}</b> modelos
        </p>
        <p className="lead ca-fade" style={{ '--d': '350ms' }}>
          Para decir algo importante o simplemente para usar todos los días.
        </p>
        <div className="ca-fade" style={{ '--d': '500ms' }}>
          <Filtros valor={f} onChange={setF} />
        </div>
      </aside>
      <ul className="ca2-grid" key={f}>
        {lista.map((a, i) => (
          <li key={a.id} style={{ '--d': `${i * 110}ms` }}>
            <a href="#contacto" className="ca2-card">
              <span className="ca2-n">{String(i + 1).padStart(2, '0')}</span>
              <span className="ca2-media arch">
                <Joya a={a} />
              </span>
              <span className="ca2-name">{a.nombre}</span>
              <span className="ca2-meta">{a.metal}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ===== 3 · Vitrina: una joya grande a la vez, con miniaturas para cambiar =====
export function A3() {
  const ref = useInView()
  const [i, setI] = useState(0)
  const a = ANILLOS[i]
  return (
    <section className="pr ca3" ref={ref}>
      <Migas />
      <div className="ca3-body">
        <div className="ca3-stage">
          <span className="ca3-giant" aria-hidden="true">
            Anillos
          </span>
          <div key={a.id} className="ca3-swap">
            <Joya a={a} />
          </div>
          <span className="ca3-count">
            {String(i + 1).padStart(2, '0')} / {String(ANILLOS.length).padStart(2, '0')}
          </span>
        </div>
        <div className="ca3-info">
          <div key={a.id} className="ca3-text">
            <p className="ub-eyebrow">{a.tipo}</p>
            <h1 className="display ca3-name">{a.nombre}</h1>
            <p className="lead">{a.nota}</p>
            <dl className="ub-hours">
              <div>
                <dt>Material</dt>
                <dd>{a.metal}</dd>
              </div>
              <div>
                <dt>Tallas</dt>
                <dd>Del 5 al 9</dd>
              </div>
            </dl>
            <a className="btn-gold" href="#contacto">
              Consultar esta pieza
            </a>
          </div>
          <ul className="ca3-thumbs" role="list">
            {ANILLOS.map((x, k) => (
              <li key={x.id}>
                <button type="button" className={k === i ? 'is-on' : ''} aria-label={x.nombre} aria-pressed={k === i} onClick={() => setI(k)}>
                  <Joya a={x} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
