import { Fragment } from 'react'

// Titular de la portada, palabra por palabra.
const TITULO = [{ t: 'Brillo' }, { t: 'que' }, { t: 'se' }, { t: 'queda', em: true }, { t: 'contigo.' }]

// Cada palabra aparece con un retraso escalonado (la animación vive en heroes.css).
export default function Words({ parts = TITULO, start = 150, step = 90 }) {
  return parts.map((p, i) => (
    <Fragment key={p.t}>
      <span className="word" style={{ '--d': `${start + i * step}ms` }}>
        {p.em ? <em>{p.t}</em> : p.t}
      </span>{' '}
    </Fragment>
  ))
}
