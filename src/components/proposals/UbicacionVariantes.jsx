import useInView from '../../hooks/useInView.js'
import { LOCAL } from '../../config/site.js'

const LINK = LOCAL.enlace || '#ubicacion'

// Mapa estilizado en dorado (reemplazable por un mapa real). El pin está en (520, 250).
function Mapa({ ruta = true }) {
  return (
    <svg className="ub-map" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="800" height="500" fill="#fbf4e0" />
      <path d="M-20 360 C 120 320, 200 420, 340 380 S 600 300, 820 380 L 820 430 C 600 350, 480 450, 340 430 S 120 370, -20 410Z" fill="#f1e4bd" opacity=".8" />
      <rect x="610" y="70" width="130" height="95" rx="10" fill="#efe3bd" />
      <rect x="70" y="60" width="110" height="80" rx="10" fill="#efe3bd" />
      <g fill="none" stroke="#d9c07a" strokeLinecap="round">
        <path d="M0 150 L800 120" strokeWidth="9" />
        <path d="M0 290 L800 270" strokeWidth="9" />
        <path d="M200 0 L240 500" strokeWidth="9" />
        <path d="M560 0 L520 500" strokeWidth="9" />
        <path d="M0 60 L800 40M0 220 L800 200M0 440 L800 470M360 0 L380 500M700 0 L680 500M80 0 L100 500" strokeWidth="3.5" />
        <path d="M0 360 L800 340M120 0 L140 500M440 0 L450 500M620 0 L600 500" strokeWidth="2" opacity=".7" />
      </g>
      {ruta && <path className="ub-route" d="M80 470 L100 290 L520 275 L520 250" fill="none" stroke="#9a7430" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 11" pathLength="1" />}
      <g className="ub-pin" transform="translate(520 250)">
        <circle className="ub-r1" r="14" fill="none" stroke="#b8934a" strokeWidth="2" />
        <circle className="ub-r2" r="14" fill="none" stroke="#b8934a" strokeWidth="2" />
        <g className="ub-drop">
          <path d="M0 0C-20 -22 -22 -44 0 -52C22 -44 20 -22 0 0Z" fill="#b8934a" stroke="#7a5c1f" strokeWidth="1.5" />
          <circle cy="-33" r="8" fill="#fffdf6" />
        </g>
      </g>
    </svg>
  )
}

function Horario() {
  return (
    <dl className="ub-hours">
      {LOCAL.horario.map(([d, h]) => (
        <div key={d}>
          <dt>{d}</dt>
          <dd>{h}</dd>
        </div>
      ))}
    </dl>
  )
}

function Botones() {
  return (
    <div className="ub-actions">
      <a className="btn-gold" href={LINK}>
        Cómo llegar
      </a>
      <a className="link-gold" href={`tel:${LOCAL.telefono.replace(/\s/g, '')}`}>
        {LOCAL.telefono}
      </a>
    </div>
  )
}

// ===== 1 · Mapa grande con tarjeta flotante =====
export function U1() {
  const ref = useInView()
  return (
    <section className="pr ub1" id="ubicacion" ref={ref}>
      <div className="ub1-frame">
        <Mapa />
        <div className="ub1-card">
          <p className="ub-eyebrow">Visítanos</p>
          <h2 className="display ub1-h">Ven a probártelas.</h2>
          <p className="ub-addr">
            {LOCAL.direccion}
            <br />
            {LOCAL.ciudad}
          </p>
          <Horario />
          <Botones />
        </div>
      </div>
    </section>
  )
}

// ===== 2 · Información a la izquierda y mapa en un arco a la derecha =====
export function U2() {
  const ref = useInView()
  return (
    <section className="pr ub2" id="ubicacion" ref={ref}>
      <div className="ub2-copy">
        <p className="ub-eyebrow">Nuestro local</p>
        <h2 className="display h2 ub2-h">
          <span className="ub-line">
            <span>Te esperamos</span>
          </span>
          <span className="ub-line">
            <span style={{ '--d': '140ms' }}>en persona.</span>
          </span>
        </h2>
        <p className="lead ub-fade" style={{ '--d': '400ms' }}>
          {LOCAL.direccion}, {LOCAL.ciudad}
        </p>
        <div className="ub-fade" style={{ '--d': '550ms' }}>
          <Horario />
        </div>
        <div className="ub-fade" style={{ '--d': '700ms' }}>
          <Botones />
        </div>
      </div>
      <div className="ub2-arch">
        <Mapa />
      </div>
    </section>
  )
}

// ===== 3 · Banda de mapa a todo el ancho con panel de cristal =====
export function U3() {
  const ref = useInView()
  return (
    <section className="pr ub3" id="ubicacion" ref={ref}>
      <div className="ub3-band">
        <Mapa />
        <div className="ub3-glass">
          <div>
            <p className="ub-eyebrow">Dónde estamos</p>
            <p className="ub3-addr display">{LOCAL.direccion}</p>
            <p className="muted">{LOCAL.ciudad}</p>
          </div>
          <Horario />
          <Botones />
        </div>
      </div>
    </section>
  )
}
