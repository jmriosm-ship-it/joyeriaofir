import useInView from '../../hooks/useInView.js'
import { MATERIALES } from '../../data/catalog.js'

// ===== 1 · Cinta: los materiales corren como un letrero continuo =====
export function M1() {
  const ref = useInView()
  return (
    <div className="pr m1" ref={ref} aria-label="Materiales y servicios">
      <div className="m1-track">
        {[0, 1].map((k) => (
          <ul key={k} className="m1-set" aria-hidden={k === 1}>
            {MATERIALES.map((m) => (
              <li key={m}>
                {m}
                <span className="m1-gem" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

// ===== 2 · Muestras: cada material como una pieza pequeña para ver y tocar =====
const TICKS = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2
  return [200 + Math.cos(a) * 118, 250 + Math.sin(a) * 118, 200 + Math.cos(a) * 138, 250 + Math.sin(a) * 138]
})

function Swatch({ k }) {
  return (
    <svg viewBox="30 80 340 340" aria-hidden="true">
      {k === 'oro' && <circle cx="200" cy="250" r="160" fill="url(#gold)" />}
      {k === 'plata' && <circle cx="200" cy="250" r="160" fill="url(#silver)" />}
      {k === 'diamantes' && (
        <g strokeLinejoin="round">
          <polygon points="138.4,153.2 261.6,153.2 327.6,214.8 200,351.2 72.4,214.8" fill="url(#gem)" stroke="url(#gold)" strokeWidth="8" />
          <path d="M72.4 214.8H327.6M138.4 153.2L169.2 214.8M261.6 153.2L230.8 214.8M200 153.2L169.2 214.8M200 153.2L230.8 214.8M169.2 214.8L200 351.2M230.8 214.8L200 351.2" fill="none" stroke="url(#gold)" strokeWidth="5" />
        </g>
      )}
      {k === 'perlas' && (
        <>
          <circle cx="200" cy="250" r="150" fill="url(#pearl)" stroke="#d6c8ab" strokeWidth="4" />
          <ellipse cx="156" cy="196" rx="42" ry="24" fill="#fff" opacity=".85" transform="rotate(-32 156 196)" />
        </>
      )}
      {k === 'relojes' && (
        <>
          <circle cx="200" cy="250" r="152" fill="#fff" stroke="url(#gold)" strokeWidth="16" />
          {TICKS.map((t, i) => (
            <line key={i} x1={t[0]} y1={t[1]} x2={t[2]} y2={t[3]} stroke="url(#gold)" strokeWidth={i % 3 === 0 ? 8 : 4} />
          ))}
          <line x1="200" y1="250" x2="200" y2="160" stroke="#1f1b14" strokeWidth="8" strokeLinecap="round" />
          <line x1="200" y1="250" x2="260" y2="282" stroke="#1f1b14" strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      {k === 'grabado' && (
        <>
          <circle cx="200" cy="250" r="156" fill="#faf4e4" stroke="url(#gold)" strokeWidth="6" />
          <text x="200" y="292" textAnchor="middle" fontFamily="'Bodoni Moda', Georgia, serif" fontSize="130" fill="#8f6a2a">
            AR
          </text>
        </>
      )}
    </svg>
  )
}

const CLAVES = ['oro', 'plata', 'diamantes', 'perlas', 'relojes', 'grabado']
const NOMBRES = { oro: 'Oro amarillo', plata: 'Plata 925', diamantes: 'Diamantes', perlas: 'Perlas cultivadas', relojes: 'Relojes', grabado: 'Grabado personalizado' }

export function M2() {
  const ref = useInView()
  return (
    <div className="pr m2" ref={ref} aria-label="Materiales y servicios">
      <ul>
        {CLAVES.map((k, i) => (
          <li key={k} style={{ '--d': `${i * 90}ms` }}>
            <span className="m2-disc">
              <Swatch k={k} />
            </span>
            <span className="m2-name">{NOMBRES[k]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

// ===== 3 · Editorial: los materiales como palabras grandes con un destello que cruza =====
export function M3() {
  const ref = useInView()
  return (
    <div className="pr m3" ref={ref} aria-label="Materiales y servicios">
      <p className="m3-lead">Trabajamos con</p>
      <ul>
        {MATERIALES.map((m, i) => (
          <li key={m}>
            <span className="m3-mask">
              <span className="m3-word" style={{ '--d': `${i * 100}ms` }}>
                {m}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
