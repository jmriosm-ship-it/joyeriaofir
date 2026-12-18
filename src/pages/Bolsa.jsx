import { useState } from 'react'
import '../components/proposals/proposals.css'
import '../components/proposals/categoria.css'
import './paginas.css'
import './bolsa.css'
import { PAGOS, TRANSPORTADORAS } from '../config/site.js'
import { formatoPrecio, unidadDe, useCatalogo } from '../data/tienda.js'
import { cambiarLinea, quitarDeBolsa, vaciarBolsa } from '../data/bolsa.js'
import { useBolsaPiezas } from '../data/bolsaPiezas.js'
import { Migas, Vista } from './comunes.jsx'

const LOGOS = import.meta.glob('../assets/{pagos,transportadoras}/*.{svg,png,webp,jpg}', { eager: true, import: 'default' })
const logoDe = (carpeta, id) => Object.entries(LOGOS).find(([ruta]) => ruta.includes(`/${carpeta}/${id}.`))?.[1]

const VACIO = { nombre: '', telefono: '', ciudad: '', direccion: '', transportadora: '', pago: '', notas: '' }

export default function Bolsa() {
  const { whatsapp, porCat } = useCatalogo()
  const pesoDe = (p) => {
    const u = unidadDe({ id: p.cat, nombre: porCat[p.cat]?.nombre })
    const extra = [p.tipo ? `Balín ${p.tipo}` : '', p.color ? `Color ${p.color}` : '']
    if (!p.gramos) return extra.filter(Boolean).join(', ')
    const modelo = p.modeloNombre ? `Modelo «${p.modeloNombre}»` : ''
    if (p.forma === 'graduado' && p.intermedios) return [modelo, `centro ${u.etiqueta(p.gramos)}`, `intermedios ${u.etiqueta(p.intermedios)}`, `extremos ${u.etiqueta(p.extremos)}`, ...extra].filter(Boolean).join(', ')
    if (p.forma === 'lados' && p.lados) return [modelo, `centro ${u.etiqueta(p.gramos)}`, `lados ${u.etiqueta(p.lados)} (${p.porLado} a cada lado)`, ...extra].filter(Boolean).join(', ')
    return [modelo, u.etiqueta(p.gramos), p.balines ? `${p.balines} ${p.balines === 1 ? 'balín' : 'balines'}` : '', ...extra].filter(Boolean).join(', ')
  }
  const [f, setF] = useState(VACIO)
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)

  const { piezas, cuantas, cargando } = useBolsaPiezas()
  const total = piezas.reduce((s, p) => s + (p.precio ?? 0) * p.n, 0)
  const sinPrecio = piezas.some((p) => !p.precio)

  const campo = (k) => ({
    value: f[k],
    onChange: (e) => {
      setF({ ...f, [k]: e.target.value })
      if (errores[k]) setErrores({ ...errores, [k]: null })
    },
    'aria-invalid': errores[k] ? true : undefined,
  })
  const elegir = (k, v) => {
    setF({ ...f, [k]: v })
    setErrores({ ...errores, [k]: null })
  }

  const enviar = (e) => {
    e.preventDefault()
    const er = {}
    if (f.nombre.trim().length < 3) er.nombre = 'Escribe tu nombre completo.'
    if (f.telefono.replace(/\D/g, '').length < 7) er.telefono = 'Escribe un teléfono válido.'
    if (!f.ciudad.trim()) er.ciudad = 'Escribe tu ciudad.'
    if (f.direccion.trim().length < 5) er.direccion = 'Escribe la dirección de entrega.'
    if (!f.transportadora) er.transportadora = 'Elige una transportadora.'
    if (!f.pago) er.pago = 'Elige cómo vas a pagar.'
    setErrores(er)
    if (Object.keys(er).length) {
      document.querySelector('.bl [aria-invalid="true"], .bl .bl-err')?.scrollIntoView({ block: 'center' })
      return
    }
    const transp = TRANSPORTADORAS.find((t) => t.id === f.transportadora)?.nombre
    const pago = PAGOS.find((p) => p.id === f.pago)?.nombre
    const lista = piezas
      .map((p, i) => {
        const precio = p.precio ? formatoPrecio(p.precio * p.n) : 'precio por confirmar'
        return `${i + 1}. ${p.item.nombre} (${[p.item.metal, pesoDe(p)].filter(Boolean).join(', ')}) x${p.n} — ${precio}${p.nota.trim() ? `\n   Nota: ${p.nota.trim()}` : ''}`
      })
      .join('\n')
    const texto = [
      'Hola, quiero hacer este pedido:',
      '',
      lista,
      '',
      `Total: ${formatoPrecio(total) || 'por confirmar'}${sinPrecio && total ? ' (más las piezas sin precio)' : ''}`,
      '',
      'DATOS DE ENVÍO',
      `Nombre: ${f.nombre.trim()}`,
      `Teléfono: ${f.telefono.trim()}`,
      `Ciudad: ${f.ciudad.trim()}`,
      `Dirección: ${f.direccion.trim()}`,
      `Transportadora: ${transp}`,
      '',
      `Método de pago: ${pago}`,
      f.notas.trim() ? `Notas: ${f.notas.trim()}` : null,
      '',
      'Quedo atento(a) al número de cuenta para pagar.',
    ]
      .filter((x) => x !== null)
      .join('\n')
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
    setEnviado(true)
  }

  const ruta = [{ t: 'Inicio', href: '#top' }, { t: 'Bolsa' }]

  if (piezas.length === 0 && cargando) return <section className="pr bl" aria-busy="true" />
  if (piezas.length === 0) {
    return (
      <section className="pr bl bl-vacia">
        <Migas ruta={ruta} />
        <h1 className="display">Tu bolsa está vacía</h1>
        <p className="lead">Agrega las piezas que te gusten y envía tu pedido por WhatsApp.</p>
        <a className="btn-gold" href="#colecciones">
          Ver colecciones
        </a>
      </section>
    )
  }

  const opcion = ({ k, id, nombre, logo, estilo }) => (
    <label key={id} className={`bl-opt ${f[k] === id ? 'is-on' : ''}`}>
      <input type="radio" name={k} value={id} checked={f[k] === id} onChange={() => elegir(k, id)} />
      <span className="bl-opt-in" style={!logo && estilo ? estilo : undefined}>
        {logo ? <img src={logo} alt="" /> : null}
        <span className={logo ? 'bl-opt-n' : ''}>{nombre}</span>
      </span>
    </label>
  )

  return (
    <section className="pr bl">
      <Migas ruta={ruta} />
      <h1 className="display bl-title">Tu bolsa</h1>
      <div className="bl-grid">
        <div>
          <ul className="bl-items">
            {piezas.map((p) => (
              <li key={p.k} className="bl-item">
                <a className="bl-th" href={`#/${p.cat}/${p.item.id}`} aria-label={p.item.nombre}>
                  <Vista item={p.item} kind={p.cat} n={0} />
                </a>
                <div className="bl-info">
                  <a className="bl-name display" href={`#/${p.cat}/${p.item.id}`}>
                    {p.item.nombre}
                  </a>
                  <p className="bl-meta">{[p.item.tipo, p.item.metal, pesoDe(p)].filter(Boolean).join(' · ')}</p>
                  <div className="bl-qty" role="group" aria-label={`Cantidad de ${p.item.nombre}`}>
                    <button type="button" aria-label="Menos" onClick={() => (p.n > 1 ? cambiarLinea(p.k, { n: p.n - 1 }) : quitarDeBolsa(p.k))}>
                      −
                    </button>
                    <span aria-live="polite">{p.n}</span>
                    <button type="button" aria-label="Más" disabled={p.n >= 20} onClick={() => cambiarLinea(p.k, { n: p.n + 1 })}>
                      +
                    </button>
                  </div>
                  <label className="bl-f">
                    <span>Nota para esta pieza (talla, grabado…)</span>
                    <input className="bl-in" value={p.nota} maxLength={120} placeholder="Ej: talla 7, grabar «Ana 2026»" onChange={(e) => cambiarLinea(p.k, { nota: e.target.value })} />
                  </label>
                </div>
                <div className="bl-precio">
                  <strong>{p.precio ? formatoPrecio(p.precio * p.n) : 'Por confirmar'}</strong>
                  <button type="button" className="bl-quitar" onClick={() => quitarDeBolsa(p.k)}>
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <form id="pedido" className="bl-form" onSubmit={enviar} noValidate>
            <h2 className="display">Tus datos de envío</h2>
            <label className="bl-f">
              <span>Nombre completo</span>
              <input className="bl-in" autoComplete="name" {...campo('nombre')} />
              {errores.nombre && <small className="bl-err">{errores.nombre}</small>}
            </label>
            <label className="bl-f">
              <span>Teléfono</span>
              <input className="bl-in" type="tel" autoComplete="tel" {...campo('telefono')} />
              {errores.telefono && <small className="bl-err">{errores.telefono}</small>}
            </label>
            <label className="bl-f">
              <span>Ciudad</span>
              <input className="bl-in" autoComplete="address-level2" {...campo('ciudad')} />
              {errores.ciudad && <small className="bl-err">{errores.ciudad}</small>}
            </label>
            <label className="bl-f">
              <span>Dirección</span>
              <input className="bl-in" autoComplete="street-address" {...campo('direccion')} />
              {errores.direccion && <small className="bl-err">{errores.direccion}</small>}
            </label>
            <fieldset className="bl-set">
              <legend>Transportadora</legend>
              <div className="bl-opts">
                {TRANSPORTADORAS.map((t) => (
                  opcion({ k: 'transportadora', id: t.id, nombre: t.nombre, logo: logoDe('transportadoras', t.id) })
                ))}
              </div>
              {errores.transportadora && <small className="bl-err">{errores.transportadora}</small>}
            </fieldset>
            <label className="bl-f">
              <span>Notas (opcional)</span>
              <textarea className="bl-in" rows={3} {...campo('notas')} />
            </label>
          </form>
        </div>

        <aside className="bl-sum">
          <h2 className="display">Resumen</h2>
          <div className="bl-ln">
            <span>{cuantas} {cuantas === 1 ? 'pieza' : 'piezas'}</span>
            <span>{total ? formatoPrecio(total) : '—'}</span>
          </div>
          <div className="bl-ln">
            <span>Envío</span>
            <span>Lo coordinamos contigo</span>
          </div>
          <div className="bl-total">
            <span>Total</span>
            <strong className="display">{total ? formatoPrecio(total) : 'Por confirmar'}</strong>
          </div>
          {sinPrecio && <p className="bl-nota">Hay piezas sin precio publicado: te lo confirmamos por WhatsApp.</p>}

          <fieldset className="bl-set bl-pago">
            <legend>¿Cómo vas a pagar?</legend>
            <div className="bl-opts bl-opts-pago">
              {PAGOS.map((p) => (
                opcion({ k: 'pago', id: p.id, nombre: p.nombre, logo: logoDe('pagos', p.id), estilo: { background: p.fondo, color: p.tinta } })
              ))}
            </div>
            {errores.pago && <small className="bl-err">{errores.pago}</small>}
          </fieldset>

          <button type="submit" form="pedido" className="pp-cta bl-enviar">
            <span>Enviar pedido por WhatsApp</span>
            <span aria-hidden="true">→</span>
          </button>
          <p className="bl-legal">
            Al enviar tu pedido aceptas la <a href="#/legal/privacidad">política de privacidad</a> y los <a href="#/legal/terminos">términos y condiciones</a>.
          </p>
          <p className="bl-legal">No se cobra nada en línea: te enviamos el número de cuenta por WhatsApp y despachamos al confirmar el pago.</p>
          {enviado && (
            <p className="bl-ok" role="status">
              Se abrió WhatsApp con tu pedido. Si no lo ves, pulsa de nuevo el botón.{' '}
              <button type="button" onClick={() => vaciarBolsa()}>
                Ya lo envié: vaciar la bolsa
              </button>
            </p>
          )}
        </aside>
      </div>
    </section>
  )
}
