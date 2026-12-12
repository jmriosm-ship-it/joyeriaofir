import Piece from '../art/Piece.jsx'
import Words from './Words.jsx'
import { COLECCIONES } from '../../data/catalog.js'

// Portada 2 · Vitrina: cinco arcos de distinta altura, uno por colección, como una vitrina de tienda.
// Animación: los arcos suben uno tras otro y cada joya flota a su ritmo.
export default function Hero2() {
  return (
    <section className="hv2" id="top">
      <div className="hv2-head">
        <h1 className="display hv2-title">
          <Words />
        </h1>
        <div className="hv2-side hv-fade" style={{ '--d': '800ms' }}>
          <p className="lead">Anillos, aretes, collares, pulseras y relojes en oro y plata.</p>
          <a className="btn-gold" href="#colecciones">
            Ver colecciones
          </a>
        </div>
      </div>
      <div className="hv2-row">
        {COLECCIONES.map((c, i) => (
          <a key={c.id} href="#colecciones" className="hv2-arch" style={{ '--i': i }}>
            <span className="hv2-frame">
              <Piece kind={c.id} />
            </span>
            <span className="hv2-name">{c.nombre}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
