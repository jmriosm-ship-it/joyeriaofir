import { useState } from 'react'
import Icon from '../ui/Icon.jsx'
import Piece from '../art/Piece.jsx'
import { BRAND } from '../../config/site.js'
import Logo from '../ui/Logo.jsx'
import { Buscador, Favoritos } from '../ui/Paneles.jsx'
import { useFavoritos } from '../../data/favoritos.js'
import { useBolsa } from '../../data/bolsa.js'
import { NAV_LINKS } from '../../data/catalog.js'
import { useCatalogo, useTienda } from '../../data/tienda.js'

// Diseño 2 · Vitrina: megamenú a todo el ancho con las piezas dibujadas.
// En pantallas pequeñas el megamenú se cambia por un menú desplegable.
export default function Header2({ startOpen = false, sticky = false }) {
  const COLECCIONES = useCatalogo().categorias
  const hayPiezas = useTienda().productos.some((p) => p.visible)
  const enlaces = NAV_LINKS.filter((l) => l.href !== '#colecciones' && (l.href !== '#piezas' || hayPiezas))
  const [open, setOpen] = useState(startOpen)
  const [drawer, setDrawer] = useState(false)
  const [panel, setPanel] = useState(null)
  const nFav = useFavoritos().length
  const nBolsa = useBolsa().reduce((s, x) => s + x.n, 0)
  const close = () => {
    setOpen(false)
    setDrawer(false)
  }
  const tab = open ? 0 : -1

  return (
    <header className={`hd2 ${sticky ? 'is-sticky' : ''}`} onMouseLeave={() => setOpen(false)}>
      <div className="h2-bar">
        <button
          className="icon-btn h2-menu-btn"
          aria-label={drawer ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={drawer}
          onClick={() => setDrawer((d) => !d)}
        >
          <Icon name={drawer ? 'close' : 'menu'} />
        </button>

        <nav className="h2-nav" aria-label="Principal">
          {COLECCIONES.length > 0 && (
          <button
            className={`hlink h2-trigger ${open ? 'is-on' : ''}`}
            aria-expanded={open}
            onMouseEnter={() => setOpen(true)}
            onClick={() => setOpen((o) => !o)}
          >
            Colecciones <Icon name="chevron" />
          </button>
          )}
          {enlaces.map((l) => (
            <a key={l.href} className="hlink" href={l.href} onMouseEnter={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="wordmark" href="#top" aria-label={`${BRAND} Joyería, inicio`} onClick={close}>
          <Logo className="hd2-logo" />
        </a>

        <div className="utils">
          <button className="icon-btn" aria-label="Buscar" onClick={() => setPanel('buscar')}>
            <Icon name="search" />
          </button>
          <button className="icon-btn h2-heart ico-badge" aria-label={`Favoritos${nFav ? `, ${nFav}` : ''}`} onClick={() => setPanel('favoritos')}>
            <Icon name="heart" />
            {nFav > 0 && <span className="fav-cuenta" aria-hidden="true">{nFav}</span>}
          </button>
          <button className="icon-btn ico-badge" aria-label={`Bolsa${nBolsa ? `, ${nBolsa}` : ''}`} onClick={() => { location.hash = '#/bolsa' }}>
            <Icon name="bag" />
            {nBolsa > 0 && <span className="fav-cuenta" aria-hidden="true">{nBolsa}</span>}
          </button>
        </div>
      </div>

      <div className={`h2-mega ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="h2-mega-grid">
          {COLECCIONES.map((c) => (
            <a key={c.id} className="h2-tile" href={`#/${c.id}`} tabIndex={tab} onClick={close}>
              <span className="h2-tile-art">
                {c.foto ? <img src={c.foto} alt="" loading="lazy" /> : <Piece kind={c.id} />}
              </span>
              <span className="h2-tile-name">{c.nombre}</span>
              <span className="h2-tile-note">{c.texto}</span>
            </a>
          ))}
          <div className="h2-side">
            <p className="h2-side-title">Para regalar</p>
            {['Aniversario', 'Cumpleaños', 'Graduación'].map((o) => (
              <a key={o} className="hlink" href="#regalos" tabIndex={tab} onClick={close}>
                {o}
              </a>
            ))}
            <a className="btn-gold h2-cta" href="#regalos" tabIndex={tab} onClick={close}>
              Ver todos los regalos
            </a>
          </div>
        </div>
      </div>

      <nav className={`h2-drawer ${drawer ? 'is-open' : ''}`} aria-label="Menú móvil" aria-hidden={!drawer}>
        {COLECCIONES.map((c) => (
          <a key={c.id} href={`#/${c.id}`} tabIndex={drawer ? 0 : -1} onClick={close}>
            {c.nombre}
          </a>
        ))}
        <div className="h2-drawer-sub">
          {enlaces.map((l) => (
            <a key={l.href} href={l.href} tabIndex={drawer ? 0 : -1} onClick={close}>
              {l.label}
            </a>
          ))}
        </div>
      </nav>
      <Buscador abierto={panel === 'buscar'} onCerrar={() => setPanel(null)} />
      <Favoritos abierto={panel === 'favoritos'} onCerrar={() => setPanel(null)} />
    </header>
  )
}
