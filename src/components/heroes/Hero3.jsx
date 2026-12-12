import Words from './Words.jsx'

// Portada 3 · Tipográfica: una palabra gigante cuya "o" es un anillo de oro.
// Animación: las letras suben desde una máscara, el anillo cae girando, la línea dorada se dibuja.
function RingO() {
  return (
    <svg className="hv3-o" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="goldO" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="100">
          <stop offset="0" stopColor="#8f6a2a" />
          <stop offset=".35" stopColor="#d9b866" />
          <stop offset=".55" stopColor="#f6e7b2" />
          <stop offset=".8" stopColor="#c19c4f" />
          <stop offset="1" stopColor="#8f6a2a" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="60" r="35" fill="none" stroke="url(#goldO)" strokeWidth="9" />
      <g className="hv3-gem">
        <polygon points="39,2 61,2 72,13 50,32 28,13" fill="#fffefc" stroke="url(#goldO)" strokeWidth="2.6" strokeLinejoin="round" />
        <g stroke="url(#goldO)" strokeWidth="1.2" fill="none" strokeLinejoin="round">
          <path d="M28 13H72M39 2L44 13M61 2L56 13M50 2L44 13M50 2L56 13M44 13L50 32M56 13L50 32" />
        </g>
      </g>
    </svg>
  )
}

const CONTINUACION = [{ t: 'que' }, { t: 'se' }, { t: 'queda', em: true }, { t: 'contigo.' }]

export default function Hero3() {
  return (
    <section className="hv3" id="top">
      <h1 className="display hv3-title" aria-label="Brillo que se queda contigo">
        <span className="hv3-big" aria-hidden="true">
          {'Brill'.split('').map((l, i) => (
            <span key={i} className="hv3-mask">
              <span className="hv3-letter" style={{ '--d': `${i * 80}ms` }}>
                {l}
              </span>
            </span>
          ))}
          <RingO />
        </span>
        <span className="hv3-small" aria-hidden="true">
          <Words parts={CONTINUACION} start={850} />
        </span>
      </h1>
      <div className="hv3-foot hv-fade" style={{ '--d': '1400ms' }}>
        <p className="lead">
          Anillos, aretes, collares, pulseras y relojes en oro y plata, pensados para los momentos que quieres guardar.
        </p>
        <div className="hv-actions">
          <a className="btn-gold" href="#colecciones">
            Ver colecciones
          </a>
          <a className="link-gold" href="#regalos">
            Regalar una joya
          </a>
        </div>
      </div>
    </section>
  )
}
