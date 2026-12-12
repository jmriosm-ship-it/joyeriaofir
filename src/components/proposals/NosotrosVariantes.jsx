import { useEffect, useRef, useState } from 'react'
import Piece from '../art/Piece.jsx'
import useInView from '../../hooks/useInView.js'

const T1 = 'Joyas para usar'
const T2 = 'todos los días.'
const P1 = 'Creemos que una joya no es para guardar en un cajón. Elegimos piezas con líneas limpias y buen oro para que las lleves a la oficina, a una cena o simplemente porque sí.'
const P2 = 'Escríbenos y te ayudamos a encontrar la talla, el largo y el metal que mejor te queden.'

function Titulo() {
  return (
    <h2 className="display h2 nv-title">
      {[T1, T2].map((l, k) => (
        <span key={k} className="nv-line">
          <span style={{ '--d': `${k * 160}ms` }}>{l}</span>
        </span>
      ))}
    </h2>
  )
}

// ===== 1 · Momentos: la joya cambia según el momento del día =====
const MOMENTOS = [
  { id: 'relojes', t: 'En la oficina', n: 'Líneas limpias que acompañan la jornada.' },
  { id: 'collares', t: 'En una cena', n: 'Un brillo discreto que se nota.' },
  { id: 'aretes', t: 'Porque sí', n: 'Sin motivo, sin ocasión, sin guardarlas.' },
]

export function N1() {
  const ref = useInView()
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  useEffect(() => {
    if (pausa) return
    const id = setInterval(() => setI((x) => (x + 1) % MOMENTOS.length), 3800)
    return () => clearInterval(id)
  }, [pausa])
  const m = MOMENTOS[i]
  return (
    <section className="pr nv1" ref={ref}>
      <div className="nv1-stage" aria-hidden="true">
        <div className="arch nv1-arch">
          <div key={m.id} className="nv1-swap">
            <Piece kind={m.id} />
          </div>
        </div>
        <span className="nv1-ring" />
      </div>
      <div className="nv1-copy">
        <Titulo />
        <p className="lead nv-fade" style={{ '--d': '450ms' }}>
          {P1}
        </p>
        <ul className="nv1-tabs nv-fade" style={{ '--d': '650ms' }} onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
          {MOMENTOS.map((x, k) => (
            <li key={x.id}>
              <button type="button" className={k === i ? 'is-on' : ''} onClick={() => setI(k)} onFocus={() => setI(k)}>
                <span className="nv1-t">{x.t}</span>
                <span className="nv1-n">{x.n}</span>
                {k === i && !pausa && <span key={i} className="nv1-bar" />}
              </button>
            </li>
          ))}
        </ul>
        <p className="lead nv-fade" style={{ '--d': '800ms' }}>
          {P2}
        </p>
      </div>
    </section>
  )
}

// ===== 2 · Manifiesto: el texto se ilumina en dorado palabra por palabra al hacer scroll =====
const PALABRAS = `${P1} ${P2}`.split(' ')

export function N2() {
  const ref = useInView()
  const sec = useRef(null)
  useEffect(() => {
    const el = sec.current
    const ws = el.querySelectorAll('.nv2-w')
    const act = () => {
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height * 0.9)))
      const lit = p * ws.length
      ws.forEach((w, k) => w.classList.toggle('is-lit', k < lit))
    }
    act()
    addEventListener('scroll', act, { passive: true })
    addEventListener('resize', act)
    return () => {
      removeEventListener('scroll', act)
      removeEventListener('resize', act)
    }
  }, [])
  return (
    <section
      className="pr nv2"
      ref={(n) => {
        ref.current = n
        sec.current = n
      }}
    >
      <Titulo />
      <p className="nv2-text">
        {PALABRAS.map((w, k) => (
          <span key={k} className="nv2-w">
            {w}{' '}
          </span>
        ))}
      </p>
      <ul className="nv2-pieces" aria-hidden="true">
        {['relojes', 'aretes', 'pulseras', 'collares'].map((k, n) => (
          <li key={k} style={{ '--d': `${n * 0.9}s` }}>
            <Piece kind={k} />
          </li>
        ))}
      </ul>
    </section>
  )
}

// ===== 3 · Collage: tres arcos superpuestos que flotan y se separan al pasar el mouse =====
export function N3() {
  const ref = useInView()
  return (
    <section className="pr nv3" ref={ref}>
      <div className="nv3-collage" aria-hidden="true">
        {[
          ['anillos', 'a'],
          ['collares', 'b'],
          ['pulseras', 'c'],
        ].map(([k, c], i) => (
          <div key={k} className={`nv3-card ${c}`} style={{ '--d': `${i * 150}ms` }}>
            <div className="arch nv3-arch">
              <Piece kind={k} />
            </div>
          </div>
        ))}
      </div>
      <div className="nv3-copy">
        <Titulo />
        <p className="lead nv-fade" style={{ '--d': '450ms' }}>
          {P1}
        </p>
        <p className="lead nv-fade" style={{ '--d': '650ms' }}>
          {P2}
        </p>
      </div>
    </section>
  )
}
