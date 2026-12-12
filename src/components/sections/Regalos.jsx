import '../proposals/proposals.css'
import '../proposals/regalos.css'
import useInView from '../../hooks/useInView.js'
import { SERVICIOS } from '../../data/catalog.js'

const TITULO = ['Hay', 'regalos', 'que', 'se', 'guardan', 'toda', 'la', 'vida.']

// Etiquetas: tres etiquetas de regalo que cuelgan y se mecen
export default function Regalos() {
  const ref = useInView()
  return (
    <section className="pr rg3" id="regalos" ref={ref}>
      <h2 className="display h2 rg-title rg3-h">
        {TITULO.map((w, i) => (
          <span key={i} className="rg-mask">
            <span className="rg-word" style={{ '--d': `${i * 70}ms` }}>
              {w}
            </span>
          </span>
        ))}
      </h2>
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
