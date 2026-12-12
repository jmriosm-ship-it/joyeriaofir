import Piece from '../art/Piece.jsx'
import Words from './Words.jsx'

// Portada 4 · Sello: un anillo dentro de un sello dorado con texto que gira lento alrededor.
// Animación: los círculos se dibujan, el texto aparece y gira, el anillo flota en el centro.
export default function Hero4() {
  return (
    <section className="hv4" id="top">
      <div className="hv4-copy">
        <h1 className="display hv4-title">
          <Words />
        </h1>
        <p className="lead hv-fade" style={{ '--d': '800ms' }}>
          Anillos, aretes, collares, pulseras y relojes en oro y plata, pensados para los momentos que quieres guardar.
        </p>
        <div className="hv-actions hv-fade" style={{ '--d': '950ms' }}>
          <a className="btn-gold" href="#colecciones">
            Ver colecciones
          </a>
          <a className="link-gold" href="#regalos">
            Regalar una joya
          </a>
        </div>
      </div>
      <div className="hv4-seal" aria-hidden="true">
        <svg className="hv4-ring-text" viewBox="0 0 500 500">
          <defs>
            <path id="seal-path" d="M250,250 m-208,0 a208,208 0 1,1 416,0 a208,208 0 1,1 -416,0" />
          </defs>
          <circle className="draw d1" cx="250" cy="250" r="244" fill="none" stroke="#b8934a" strokeWidth="1" />
          <circle className="draw d2" cx="250" cy="250" r="176" fill="none" stroke="#b8934a" strokeWidth="1" />
          <text className="seal-text" fill="#7a5c1f" fontSize="15" letterSpacing="5" fontFamily="Jost, sans-serif" fontWeight="500">
            <textPath href="#seal-path" textLength="1300" lengthAdjust="spacing">
              AUREA JOYERÍA ◆ ORO Y PLATA ◆ BRILLO QUE SE QUEDA CONTIGO ◆
            </textPath>
          </text>
        </svg>
        <div className="hv4-core">
          <div className="hv4-float">
            <Piece kind="anillos" />
          </div>
        </div>
      </div>
    </section>
  )
}
