import { useEffect, useState } from 'react'
import '../proposals/proposals.css'
import '../proposals/nosotros.css'
import useInView from '../../hooks/useInView.js'
import { useCatalogo } from '../../data/tienda.js'

// Foto del local: guarda la imagen como src/assets/local.jpg (o .jpeg, .png, .webp) y aparece sola.
const FOTOS = import.meta.glob('../../assets/local.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const FOTO = Object.values(FOTOS)[0]

const MOMENTOS = [
  { t: 'En la oficina', n: 'Líneas limpias que acompañan la jornada.' },
  { t: 'En una cena', n: 'Un brillo discreto que se nota.' },
  { t: 'Porque sí', n: 'Sin motivo, sin ocasión, sin guardarlas.' },
]

export default function Nosotros() {
  const ref = useInView()
  const foto = useCatalogo().local.foto || FOTO
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  useEffect(() => {
    if (pausa) return
    const id = setInterval(() => setI((x) => (x + 1) % MOMENTOS.length), 3800)
    return () => clearInterval(id)
  }, [pausa])
  return (
    <section className="pr nv1" id="nosotros" ref={ref}>
      <div className="nv1-stage">
        <div className="arch nv1-arch nv1-photo">
          {foto ? (
            <img src={foto} alt="Nuestro local" loading="lazy" />
          ) : (
            <div className="nv1-empty">
              <span>Foto del local</span>
              <small>src/assets/local.jpg</small>
            </div>
          )}
        </div>
        <span className="nv1-ring" aria-hidden="true" />
      </div>
      <div className="nv1-copy">
        <h2 className="display h2 nv-title">
          {['Joyas para usar', 'todos los días.'].map((l, k) => (
            <span key={k} className="nv-line">
              <span style={{ '--d': `${k * 160}ms` }}>{l}</span>
            </span>
          ))}
        </h2>
        <p className="lead nv-fade" style={{ '--d': '450ms' }}>
          Creemos que una joya no es para guardar en un cajón. Elegimos piezas con líneas limpias y buen oro para que
          las lleves a la oficina, a una cena o simplemente porque sí.
        </p>
        <ul className="nv1-tabs nv-fade" style={{ '--d': '650ms' }} onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
          {MOMENTOS.map((x, k) => (
            <li key={x.t}>
              <button type="button" className={k === i ? 'is-on' : ''} onClick={() => setI(k)} onFocus={() => setI(k)}>
                <span className="nv1-t">{x.t}</span>
                <span className="nv1-n">{x.n}</span>
                {k === i && !pausa && <span key={i} className="nv1-bar" />}
              </button>
            </li>
          ))}
        </ul>
        <p className="lead nv-fade" style={{ '--d': '800ms' }}>
          Escríbenos y te ayudamos a encontrar la talla, el largo y el metal que mejor te queden.
        </p>
      </div>
    </section>
  )
}
