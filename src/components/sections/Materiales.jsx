import '../proposals/proposals.css'
import useInView from '../../hooks/useInView.js'
import { MATERIALES } from '../../data/catalog.js'

// Cinta: los materiales corren como un letrero continuo
export default function Materiales() {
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
