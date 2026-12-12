import '../../pages/paginas.css'
import { SERVICIOS } from '../../data/catalog.js'

const ICONOS = [
  // grabado (pluma)
  <path key="a" d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 7l3 3" />,
  // regalo
  <g key="b">
    <rect x="4" y="9" width="16" height="11" />
    <path d="M3 6h18v3H3zM12 6v14M12 6c-2-3-6-3-5 0M12 6c2-3 6-3 5 0" />
  </g>,
  // mensaje
  <path key="c" d="M4 5h16v11H9l-5 4V5z" />,
  // ubicación
  <g key="d">
    <path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </g>,
]

// Franja de beneficios sobre el pie de página (con lo que ya ofrece la tienda)
export default function Beneficios() {
  const items = [
    ...SERVICIOS.map((s) => ({ t: s.titulo, href: '#regalos' })),
    { t: 'Visítanos en el local', href: '#ubicacion' },
  ]
  return (
    <section className="benef" aria-label="Servicios">
      {items.map((x, i) => (
        <div key={x.t} className="benef-item">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {ICONOS[i]}
          </svg>
          <a href={x.href}>{x.t}</a>
        </div>
      ))}
    </section>
  )
}
