import Icon from '../ui/Icon.jsx'
import { BRAND } from '../../config/site.js'
import { NAV_LINKS } from '../../data/catalog.js'

// Diseño 3 · Cápsula: barra flotante separada del borde, con cristal y un botón dorado de acción.
export default function Header3() {
  return (
    <header className="h3">
      <div className="h3-capsule">
        <a className="h3-mark" href="#top" aria-label={`${BRAND} Joyería, inicio`}>
          <span className="h3-gem" aria-hidden="true" />
          <span className="wordmark-name">{BRAND}</span>
        </a>
        <nav className="h3-nav" aria-label="Principal">
          {NAV_LINKS.map((l) => (
            <a key={l.href} className="hlink" href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="h3-right">
          <button className="icon-btn" aria-label="Buscar">
            <Icon name="search" />
          </button>
          <button className="icon-btn" aria-label="Bolsa">
            <Icon name="bag" />
          </button>
          <a className="btn-gold h3-cta" href="#regalos">
            Regalar
          </a>
        </div>
      </div>
    </header>
  )
}
