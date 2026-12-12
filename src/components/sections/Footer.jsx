import '../../pages/paginas.css'
import Logo from '../ui/Logo.jsx'
import { BRAND, PAGOS } from '../../config/site.js'
import { SERVICIOS } from '../../data/catalog.js'
import { useCatalogo } from '../../data/tienda.js'
import { LEGALES } from '../../data/legal.js'

const LOGOS = import.meta.glob('../../assets/pagos/*.{svg,png,webp,jpg}', { eager: true, import: 'default' })
const logoDe = (id) => Object.entries(LOGOS).find(([ruta]) => ruta.includes(`/${id}.`))?.[1]

const fuera = { target: '_blank', rel: 'noopener noreferrer' }

export default function Footer() {
  const { categorias, local: LOCAL, whatsapp: WHATSAPP } = useCatalogo()
  return (
    <footer className="footer">
      <div className="foot-cols">
        <div>
          <Logo className="foot-logo" />
          <p className="muted small">Joyas en oro 18k. Envíos a todo el país.</p>
        </div>
        <nav aria-label="Colecciones">
          <h3>Explorar</h3>
          <ul>
            {categorias.map((c) => (
              <li key={c.id}>
                <a href={`#/${c.id}`}>{c.nombre}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3>Servicios</h3>
          <ul>
            {SERVICIOS.map((s) => (
              <li key={s.titulo}>
                <a href="#regalos">{s.titulo}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Visítanos</h3>
          <ul>
            <li>{LOCAL.direccion}</li>
            <li>{LOCAL.ciudad}</li>
            <li>
              <a href={`https://wa.me/${WHATSAPP}`} {...fuera}>
                WhatsApp {LOCAL.telefono}
              </a>
            </li>
            <li>
              <a href={`https://www.instagram.com/${LOCAL.instagram}/`} {...fuera}>
                Instagram @{LOCAL.instagram}
              </a>
            </li>
            <li>
              <a href={`mailto:${LOCAL.correo}`}>{LOCAL.correo}</a>
            </li>
            <li>
              <a href={LOCAL.enlace} {...fuera}>
                Cómo llegar
              </a>
            </li>
          </ul>
        </div>
      </div>
      <ul className="foot-legal" role="list" aria-label="Información legal">
        {LEGALES.map((d) => (
          <li key={d.id}>
            <a href={`#/legal/${d.id}`}>{d.corto}</a>
          </li>
        ))}
      </ul>
      <p className="foot-base">
        © {new Date().getFullYear()} {BRAND} Joyería · NIT {LOCAL.nit}. Todos los derechos reservados.
      </p>
      <div className="foot-pagos">
        <h3>Métodos de pago</h3>
        <ul role="list">
          {PAGOS.map((p) => {
            const logo = logoDe(p.id)
            return (
              <li key={p.id} style={logo ? undefined : { background: p.fondo, color: p.tinta }}>
                {logo ? <img src={logo} alt={p.nombre} /> : p.nombre}
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
