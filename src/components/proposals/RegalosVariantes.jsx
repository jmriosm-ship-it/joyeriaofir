import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import { SERVICIOS } from '../../data/catalog.js'

const TITULO = ['Hay', 'regalos', 'que', 'se', 'guardan', 'toda', 'la', 'vida.']

function Titulo({ className = '' }) {
  return (
    <h2 className={`display h2 rg-title ${className}`}>
      {TITULO.map((w, i) => (
        <span key={i} className="rg-mask">
          <span className="rg-word" style={{ '--d': `${i * 70}ms` }}>
            {w}
          </span>
        </span>
      ))}
    </h2>
  )
}

// Caja de regalo dorada: la tapa sube y baja, con una chispa
function Caja() {
  return (
    <svg className="rg-box" viewBox="0 0 220 220" aria-hidden="true">
      <defs>
        <linearGradient id="rgG" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a07a32" />
          <stop offset=".4" stopColor="#e6c878" />
          <stop offset=".6" stopColor="#f7e9b8" />
          <stop offset="1" stopColor="#b88f42" />
        </linearGradient>
        <linearGradient id="rgB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf6" />
          <stop offset="1" stopColor="#f4e7bf" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="204" rx="74" ry="7" fill="#b8934a" opacity=".18" />
      <g>
        <rect x="42" y="104" width="136" height="96" fill="url(#rgB)" stroke="#b8934a" strokeWidth="1.5" />
        <rect x="100" y="104" width="20" height="96" fill="url(#rgG)" />
      </g>
      <g className="rg-lid">
        <rect x="32" y="78" width="156" height="30" fill="url(#rgB)" stroke="#b8934a" strokeWidth="1.5" />
        <rect x="100" y="78" width="20" height="30" fill="url(#rgG)" />
        <path d="M110 78C92 52 62 50 66 66C70 80 96 80 110 78Z" fill="none" stroke="url(#rgG)" strokeWidth="6" strokeLinejoin="round" />
        <path d="M110 78C128 52 158 50 154 66C150 80 124 80 110 78Z" fill="none" stroke="url(#rgG)" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="110" cy="78" r="7" fill="url(#rgG)" />
      </g>
      <path className="rg-star" d="M178 42C179 52 183 56 193 57C183 58 179 62 178 72C177 62 173 58 163 57C173 56 177 52 178 42Z" fill="#c9a456" />
    </svg>
  )
}

// ===== 1 · Tres columnas: números dorados, línea que se dibuja y tarjetas que suben =====
export function R1() {
  const ref = useInView()
  return (
    <section className="pr rg1" ref={ref}>
      <Titulo />
      <ul className="rg1-grid">
        {SERVICIOS.map((s, i) => (
          <li key={s.titulo} style={{ '--d': `${400 + i * 160}ms` }}>
            <span className="rg1-line" />
            <span className="rg1-num">0{i + 1}</span>
            <h3>{s.titulo}</h3>
            <p>{s.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ===== 2 · Estuche: caja dorada que se abre y lista de servicios desplegable =====
export function R2() {
  const ref = useInView()
  const [on, setOn] = useState(0)
  return (
    <section className="pr rg2" ref={ref}>
      <div className="rg2-left">
        <Titulo />
        <Caja />
      </div>
      <ul className="rg2-list">
        {SERVICIOS.map((s, i) => (
          <li key={s.titulo} className={on === i ? 'is-on' : ''} style={{ '--d': `${300 + i * 140}ms` }}>
            <button type="button" aria-expanded={on === i} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)}>
              <span className="rg2-n">0{i + 1}</span>
              <span className="rg2-t">{s.titulo}</span>
              <span className="rg2-plus" aria-hidden="true" />
            </button>
            <div className="rg2-body">
              <p>{s.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

// ===== 3 · Etiquetas: tres etiquetas de regalo que cuelgan y se mecen =====
export function R3() {
  const ref = useInView()
  return (
    <section className="pr rg3" ref={ref}>
      <Titulo className="rg3-h" />
      <ul className="rg3-tags">
        {SERVICIOS.map((s, i) => (
          <li key={s.titulo} style={{ '--d': `${500 + i * 180}ms`, '--sw': `${i % 2 ? -1 : 1}` }}>
            <span className="rg3-string" />
            <div className="rg3-tag">
              <span className="rg3-hole" />
              <span className="rg3-num">0{i + 1}</span>
              <h3>{s.titulo}</h3>
              <p>{s.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
