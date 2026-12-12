import { useState } from 'react'
import Icon from '../ui/Icon.jsx'
import Piece from '../art/Piece.jsx'
import { BRAND } from '../../config/site.js'
import { COLECCIONES } from '../../data/catalog.js'

// Diseño 4 · Galería: barra mínima y un menú a pantalla completa con titulares enormes.
export default function Header4({ startOpen = false }) {
  const [open, setOpen] = useState(startOpen)
  const [active, setActive] = useState('anillos')
  return (
    <header className={`h4 ${open ? 'is-open' : ''}`}>
      <div className="h4-bar">
        <button className="h4-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
          <span>{open ? 'Cerrar' : 'Menú'}</span>
        </button>
        <a className="wordmark" href="#top" aria-label={`${BRAND} Joyería, inicio`}>
          <span className="wordmark-name">{BRAND}</span>
          <span className="wordmark-sub">Joyería</span>
        </a>
        <div className="utils">
          <button className="icon-btn" aria-label="Buscar">
            <Icon name="search" />
          </button>
          <button className="icon-btn" aria-label="Bolsa">
            <Icon name="bag" />
          </button>
        </div>
      </div>
      <div className="h4-panel" aria-hidden={!open}>
        <ul className="h4-links">
          {COLECCIONES.map((c) => (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                tabIndex={open ? 0 : -1}
                onMouseEnter={() => setActive(c.id)}
                onFocus={() => setActive(c.id)}
              >
                {c.nombre}
              </a>
            </li>
          ))}
          <li className="h4-sub">
            <a href="#regalos" tabIndex={open ? 0 : -1}>
              Regalos
            </a>
            <a href="#nosotros" tabIndex={open ? 0 : -1}>
              Nosotros
            </a>
          </li>
        </ul>
        <div className="h4-view" aria-hidden="true">
          <div className="arch h4-arch">
            <Piece kind={active} />
          </div>
        </div>
      </div>
    </header>
  )
}
