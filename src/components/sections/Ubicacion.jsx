import '../proposals/proposals.css'
import '../proposals/ubicacion.css'
import useInView from '../../hooks/useInView.js'
import { useCatalogo } from '../../data/tienda.js'

// Mapa real de Google (sin llave): busca la dirección del local que se edita en el panel.
function Mapa({ local }) {
  const lugar = [local.direccion.replace(/,?\s*(local|oficina|piso)\s*\S+/i, ''), local.ciudad].filter(Boolean).join(', ')
  return (
    <iframe
      className="ub-map ub-real"
      title="Mapa: cómo llegar al local"
      src={`https://www.google.com/maps?q=${encodeURIComponent(lugar)}&z=17&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  )
}

// Mapa grande con tarjeta flotante
export default function Ubicacion() {
  const ref = useInView()
  const LOCAL = useCatalogo().local
  const LINK = LOCAL.enlace || '#ubicacion'
  return (
    <section className="pr ub1" id="ubicacion" ref={ref}>
      <div className="ub1-frame">
        <Mapa local={LOCAL} />
        <div className="ub1-card">
          <p className="ub-eyebrow">Visítanos</p>
          <h2 className="display ub1-h">Ven a probártelas.</h2>
          <p className="ub-addr">
            {LOCAL.direccion}
            <br />
            {LOCAL.ciudad}
          </p>
          {LOCAL.horario?.trim() && (
            <p className="ub-addr">
              {LOCAL.horario.split("\n").map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </p>
          )}
          <div className="ub-actions">
            <a className="btn-gold" href={LINK} {...(LOCAL.enlace ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
              Cómo llegar
            </a>
            <a className="link-gold" href={`tel:${LOCAL.telefono.replace(/\s/g, '')}`}>
              {LOCAL.telefono}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
