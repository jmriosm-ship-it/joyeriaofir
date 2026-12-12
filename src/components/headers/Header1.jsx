import Icon from '../ui/Icon.jsx'
import { BRAND } from '../../config/site.js'
import { COLECCIONES } from '../../data/catalog.js'

// Diseño 1 · Maison: cartel de lujo. Anuncio fino, nombre grande al centro, categorías en una segunda fila.
export default function Header1() {
  return (
    <header className="h1">
      <p className="h1-strip">Cada pedido llega en estuche de regalo</p>
      <div className="h1-top">
        <label className="h1-search">
          <Icon name="search" />
          <span className="sr">Buscar</span>
          <input type="search" placeholder="Buscar una joya" />
        </label>
        <a className="wordmark h1-mark" href="#top" aria-label={`${BRAND} Joyería, inicio`}>
          <span className="wordmark-name">{BRAND}</span>
          <span className="wordmark-sub">Joyería</span>
        </a>
        <div className="utils">
          <button className="icon-btn" aria-label="Favoritos">
            <Icon name="heart" />
          </button>
          <button className="icon-btn" aria-label="Bolsa">
            <Icon name="bag" />
          </button>
        </div>
      </div>
      <nav className="h1-nav" aria-label="Categorías">
        {COLECCIONES.map((c) => (
          <a key={c.id} className="hlink" href={`#${c.id}`}>
            {c.nombre}
          </a>
        ))}
        <span className="h1-dot" aria-hidden="true" />
        <a className="hlink hlink-gold" href="#regalos">
          Regalos
        </a>
      </nav>
    </header>
  )
}
