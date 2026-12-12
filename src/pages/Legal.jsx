import './legal.css'
import { ACTUALIZADO, crearLegales } from '../data/legal.js'
import { useCatalogo } from '../data/tienda.js'
import { Migas } from './comunes.jsx'

export default function Legal({ id }) {
  const LEGALES = crearLegales(useCatalogo().local)
  const doc = LEGALES.find((d) => d.id === id) ?? LEGALES[0]
  return (
    <article className="legal">
      <Migas ruta={[{ t: 'Inicio', href: '#top' }, { t: doc.corto }]} />
      <h1 className="display">{doc.titulo}</h1>
      <p className="legal-fecha">Última actualización: {ACTUALIZADO}</p>
      <nav className="legal-nav" aria-label="Documentos legales">
        {LEGALES.map((d) => (
          <a key={d.id} href={`#/legal/${d.id}`} aria-current={d.id === doc.id ? 'page' : undefined}>
            {d.corto}
          </a>
        ))}
      </nav>
      {doc.secciones.map(([titulo, bloques]) => (
        <section key={titulo}>
          <h2>{titulo}</h2>
          {bloques.map((b, i) =>
            Array.isArray(b) ? (
              <ul key={i}>
                {b.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{b}</p>
            ),
          )}
        </section>
      ))}
    </article>
  )
}
