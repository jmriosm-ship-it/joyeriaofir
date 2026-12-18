import { useEffect, useRef, useState } from 'react'
import '../components/proposals/proposals.css'
import '../components/proposals/ubicacion.css'
import '../components/proposals/categoria.css'
import './paginas.css'
import useInView from '../hooks/useInView.js'
import { SERVICIOS } from '../data/catalog.js'
import { coloresDe, formatoPrecio, modelosDe, tiposDe, unidadDe, useCatalogo, variantesDe } from '../data/tienda.js'
import { Corazon } from '../components/ui/Paneles.jsx'
import { agregarABolsa, enBolsa } from '../data/bolsa.js'
import { Doble, Migas, Vista } from './comunes.jsx'

// Guía de medidas por categoría (provisional: ajustar con las medidas reales)
const GUIAS = {
  anillos: {
    titulo: 'Guía de tallas',
    texto: 'Mide el contorno de tu dedo con un hilo y compáralo con la tabla, o pásate por el local para que te lo midamos.',
    cab: ['Talla', 'Contorno'],
    filas: [['5', '49,3 mm'], ['6', '51,8 mm'], ['7', '54,4 mm'], ['8', '57,0 mm'], ['9', '59,5 mm']],
  },
  collares: {
    titulo: 'Guía de tallas',
    texto: 'Elige el largo según dónde quieres que caiga el collar.',
    cab: ['Largo', 'Cómo cae'],
    filas: [['40 cm', 'Ajustado al cuello'], ['45 cm', 'Sobre la clavícula'], ['50 cm', 'Sobre el pecho']],
  },
  pulseras: {
    titulo: 'Guía de tallas',
    texto: 'Mide tu muñeca y suma 1 o 2 cm para que quede cómoda.',
    cab: ['Largo', 'Muñeca'],
    filas: [['16 cm', '14 – 15 cm'], ['17 cm', '15 – 16 cm'], ['18 cm', '16 – 17 cm'], ['19 cm', '17 – 18 cm']],
  },
  aretes: {
    titulo: 'Guía de tallas',
    texto: 'El tamaño se mide por el diámetro de la argolla o el largo de la caída.',
    cab: ['Tamaño', 'Medida'],
    filas: [['Pequeño', '8 – 12 mm'], ['Mediano', '13 – 25 mm'], ['Grande', '26 – 40 mm']],
  },
  relojes: {
    titulo: 'Guía de tallas',
    texto: 'Elige el diámetro de la caja según el ancho de tu muñeca.',
    cab: ['Caja', 'Muñeca'],
    filas: [['28 – 32 mm', '14 – 15 cm'], ['34 – 38 mm', '15 – 17 cm'], ['40 – 44 mm', '17 – 19 cm']],
  },
}

// La usa cualquier categoría nueva que todavía no tenga su propia tabla en GUIAS
const GUIA_GENERAL = {
  titulo: 'Guía de tallas',
  texto: 'Escríbenos o pásate por el local y te ayudamos a elegir la medida.',
}

// Botones para elegir un número (de balín o de peso)
function Numeros({ id, titulo, valores, sel, etiqueta, onSel }) {
  return (
    <>
      <p className="pp-pesos-t" id={`${id}-t`}>
        {titulo}
      </p>
      <ul role="radiogroup" aria-labelledby={`${id}-t`}>
        {valores.map((v) => (
          <li key={v.g}>
            <button type="button" role="radio" aria-checked={v.g === sel} className={v.g === sel ? 'is-on' : ''} onClick={() => onSel(v.g)}>
              {etiqueta(v.g)}
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

function Guia({ g, abierta, cerrar, ayuda }) {
  const d = useRef(null)
  useEffect(() => {
    const el = d.current
    if (!el) return
    if (abierta && !el.open) el.showModal()
    if (!abierta && el.open) el.close()
  }, [abierta])
  return (
    <dialog ref={d} className="pp-guia" onClose={cerrar} onClick={(e) => e.target === d.current && cerrar()}>
      <div className="pp-guia-in">
        <h2 className="display">{g.titulo}</h2>
        <p>{g.texto}</p>
        {g.filas && (
          <table>
            <thead>
              <tr>
                {g.cab.map((c) => (
                  <th key={c}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {g.filas.map((f) => (
                <tr key={f[0]}>
                  {f.map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <a className="link-gold" href={ayuda} target="_blank" rel="noopener noreferrer">
          Pedir ayuda por WhatsApp
        </a>
        <button type="button" className="pp-guia-x" aria-label="Cerrar" onClick={cerrar}>
          ×
        </button>
      </div>
    </dialog>
  )
}

function Tambien({ cat, items, actual }) {
  const rail = useRef(null)
  const ir = (d) => rail.current?.scrollBy({ left: d * 300, behavior: 'smooth' })
  const otros = items.filter((x) => x.id !== actual)
  return (
    <section className="pp-more" aria-labelledby="tg">
      <div className="pp-more-head">
        <h2 id="tg" className="pp-more-title">
          También te puede gustar
        </h2>
        <div className="c2-ctrl">
          <button className="c2-btn c2-prev" aria-label="Anterior" onClick={() => ir(-1)}>
            <svg className="ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <button className="c2-btn c2-next" aria-label="Siguiente" onClick={() => ir(1)}>
            <svg className="ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
      <ul className="pp-rail" ref={rail}>
        {otros.map((a) => (
          <li key={a.id}>
            <a href={`#/${cat}/${a.id}`} className="ca1-card">
              <span className="ca1-media">
                <Doble item={a} kind={cat} />
              </span>
              <span className="ca1-name">{a.nombre}</span>
              <span className="ca1-meta">{a.metal}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function Producto({ cat, id }) {
  const ref = useInView()
  const { porCat, local: LOCAL, whatsapp: WHATSAPP, tejido } = useCatalogo()
  const wa = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
  const data = porCat[cat]
  const i = data ? data.items.findIndex((x) => x.id === id) : -1
  const [vista, setVista] = useState(0)
  const [guia, setGuia] = useState(false)
  const [agregada, setAgregada] = useState(false)
  const [gramos, setGramos] = useState(null)
  const [cantidad, setCantidad] = useState(1)
  const [modelo, setModelo] = useState(1)
  const [lados, setLados] = useState(null)
  const [porLado, setPorLado] = useState(1)
  const [medios, setMedios] = useState(null)
  const [extremos, setExtremos] = useState(null)
  const [colorSel, setColorSel] = useState(null)
  const [tipoSel, setTipoSel] = useState(null)

  if (i < 0) {
    return (
      <section className="pr ca1 soon" ref={ref}>
        <h1 className="display ca1-title">No encontramos esta pieza</h1>
        <a className="btn-gold" href={data ? `#/${cat}` : '#colecciones'}>
          Volver
        </a>
      </section>
    )
  }
  const a = data.items[i]
  const med = data.medida
  const variantes = variantesDe(a)
  const unidad = unidadDe({ id: cat, nombre: data.nombre })
  const elegida = variantes.find((v) => v.g === gramos) ?? variantes[0] ?? null
  const lado = variantes.find((v) => v.g === lados) ?? variantes[0] ?? null
  const modelos = unidad.balines ? modelosDe(a) : []
  const idxModelo = modelos[modelo - 1] ? modelo : 1
  const modeloAct = modelos[idxModelo - 1] ?? null
  const forma = modeloAct?.forma ?? 'cantidad'
  const m2 = unidad.balines && forma === 'lados'
  const m3 = unidad.balines && forma === 'graduado'
  const tipos = tiposDe(a)
  const tipo = tipos.find((t) => t === tipoSel) ?? tipos[0] ?? null
  const medio = variantes.find((v) => v.g === medios) ?? variantes[0] ?? null
  const extremo = variantes.find((v) => v.g === extremos) ?? variantes[0] ?? null
  // Modelo 1: un mismo número, de 1 a 14 balines. Modelo 2: un balín al centro y 2 a los lados, cada uno con su número.
  const pesoBolsa = elegida ? (unidad.balines ? (m2 ? `${elegida.g}*${lado.g}x${porLado}*${idxModelo}` : m3 ? `${elegida.g}*${medio.g}x${extremo.g}*${idxModelo}` : `${elegida.g}*${cantidad}*${idxModelo}`) : elegida.g) : undefined
  const precioElegido = !elegida ? 0 : !unidad.balines ? elegida.precio : (m2 ? elegida.precio + 2 * porLado * lado.precio : m3 ? elegida.precio + 2 * medio.precio + 2 * extremo.precio : elegida.precio * cantidad) + tejido
  const resumen = !elegida ? '' : !unidad.balines ? unidad.etiqueta(elegida.g) : m3 ? `${modeloAct.nombre} · centro ${unidad.etiqueta(elegida.g)} · intermedios ${unidad.etiqueta(medio.g)} · extremos ${unidad.etiqueta(extremo.g)}` : m2 ? `${modeloAct.nombre} · centro ${unidad.etiqueta(elegida.g)} · lados ${unidad.etiqueta(lado.g)} (${porLado} a cada lado)` : `${modeloAct ? `${modeloAct.nombre} · ` : ''}${unidad.etiqueta(elegida.g)} · ${cantidad} ${cantidad === 1 ? 'balín' : 'balines'}`
  const colores = coloresDe(a)
  const color = colores.find((c) => c.nombre === colorSel) ?? colores[0] ?? null
  const g = GUIAS[cat] ?? GUIA_GENERAL
  const ruta = [
    { t: 'Inicio', href: '#top' },
    { t: 'Colecciones', href: '#colecciones' },
    { t: data.nombre, href: `#/${cat}` },
    { t: a.nombre },
  ]
  return (
    <section className="pr ca3 pp" ref={ref} key={a.id}>
      <Migas ruta={ruta} />
      <div className="ca3-body">
        <div>
          <div className="ca3-stage">
            <span className="ca3-giant" aria-hidden="true">
              {data.nombre}
            </span>
            <button type="button" key={vista} className="pp-flip" aria-label={vista ? 'Ver la pieza sola' : 'Ver la pieza puesta'} onClick={() => setVista((v) => 1 - v)}>
              <Vista item={a} kind={cat} n={vista} />
              <span className="pp-flip-hint" aria-hidden="true">
                {vista ? 'Ver pieza' : 'Ver puesta'}
              </span>
            </button>
            <Corazon cat={cat} id={a.id} className="corazon-ficha" />
            <span className="ca3-count">
              {String(i + 1).padStart(2, '0')} / {String(data.items.length).padStart(2, '0')}
            </span>
          </div>
          <ul className="ca3-thumbs pp-thumbs" role="list">
            {[0, 1].map((n) => (
              <li key={n}>
                <button type="button" className={vista === n ? 'is-on' : ''} aria-pressed={vista === n} aria-label={n ? 'Foto puesta' : 'Pieza sola'} onClick={() => setVista(n)}>
                  <Vista item={a} kind={cat} n={n} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="pp-info">
          <p className="ub-eyebrow">{a.tipo}</p>
          <h1 className="display ca3-name">{a.nombre}</h1>
          <p className="pp-metal">
            {a.metal}
            {!variantes.length && a.precio ? ` · ${formatoPrecio(a.precio)}` : ''}
          </p>

          {variantes.length > 0 && (
            <div className="pp-pesos">
              {modelos.length > 0 && (
                <>
                  <p className="pp-pesos-t" id="pp-modelo-t">
                    Elige el modelo
                  </p>
                  <ul role="radiogroup" aria-labelledby="pp-modelo-t" className="pp-modelos">
                    {modelos.map((md, k) => (
                      <li key={md.nombre}>
                        <button type="button" role="radio" aria-checked={idxModelo === k + 1} className={idxModelo === k + 1 ? 'is-on' : ''} onClick={() => { setModelo(k + 1); setAgregada(false) }}>
                          {md.nombre}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <Numeros
                id="pp-num"
                titulo={m2 || m3 ? 'Número del balín del centro' : unidad.elige}
                valores={variantes}
                sel={elegida.g}
                etiqueta={unidad.etiqueta}
                onSel={(g) => { setGramos(g); setAgregada(false) }}
              />
              {unidad.balines && modelo === 2 && (
                <Numeros
                  id="pp-lados"
                  titulo="Número de los balines de los lados"
                  valores={variantes}
                  sel={lado.g}
                  etiqueta={unidad.etiqueta}
                  onSel={(g) => { setLados(g); setAgregada(false) }}
                />
              )}
              {m3 && (
                <>
                  <Numeros id="pp-medios" titulo="Número de los 2 balines intermedios (uno a cada lado)" valores={variantes} sel={medio.g} etiqueta={unidad.etiqueta} onSel={(g) => { setMedios(g); setAgregada(false) }} />
                  <Numeros id="pp-extremos" titulo="Número de los 2 balines de los extremos" valores={variantes} sel={extremo.g} etiqueta={unidad.etiqueta} onSel={(g) => { setExtremos(g); setAgregada(false) }} />
                </>
              )}
              {m2 && (
                <Numeros
                  id="pp-porlado"
                  titulo="Balines a cada lado"
                  valores={[{ g: 1 }, { g: 2 }, { g: 3 }]}
                  sel={porLado}
                  etiqueta={(n) => String(n)}
                  onSel={(n) => { setPorLado(n); setAgregada(false) }}
                />
              )}
              {unidad.balines && modelo === 1 && (
                <div className="pp-cant">
                  <p className="pp-pesos-t" id="pp-cant-t">
                    ¿Cuántos balines?
                  </p>
                  <div className="pp-cant-ctl" role="group" aria-labelledby="pp-cant-t">
                    <button type="button" aria-label="Un balín menos" disabled={cantidad <= 1} onClick={() => { setCantidad(cantidad - 1); setAgregada(false) }}>
                      −
                    </button>
                    <output aria-live="polite">{cantidad}</output>
                    <button type="button" aria-label="Un balín más" disabled={cantidad >= unidad.maxCantidad} onClick={() => { setCantidad(cantidad + 1); setAgregada(false) }}>
                      +
                    </button>
                    <small>de 1 a {unidad.maxCantidad}</small>
                  </div>
                </div>
              )}
              <p className="pp-precio" aria-live="polite">
                <span>{resumen}</span> {formatoPrecio(precioElegido)}
              </p>
              {unidad.balines && (
                <p className="pp-unit">
                  {m3 ? `Centro ${formatoPrecio(elegida.precio)} + 2 intermedios de ${formatoPrecio(medio.precio)} + 2 extremos de ${formatoPrecio(extremo.precio)}` : modelo === 2 ? `Centro ${formatoPrecio(elegida.precio)} + ${2 * porLado} laterales de ${formatoPrecio(lado.precio)}` : `${formatoPrecio(elegida.precio)} cada balín`}
                  {tejido > 0 ? ` + ${formatoPrecio(tejido)} del tejido` : ''}
                </p>
              )}
            </div>
          )}

          {tipos.length > 0 && (
            <div className="pp-pesos">
              <p className="pp-pesos-t" id="pp-tipo-t">
                Tipo de balín
              </p>
              <ul role="radiogroup" aria-labelledby="pp-tipo-t" className="pp-modelos">
                {tipos.map((t) => (
                  <li key={t}>
                    <button type="button" role="radio" aria-checked={t === tipo} className={t === tipo ? 'is-on' : ''} onClick={() => { setTipoSel(t); setAgregada(false) }}>
                      {t}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {colores.length > 0 && (
            <div className="pp-pesos">
              <p className="pp-pesos-t" id="pp-color-t">
                Elige el color: <b>{color.nombre}</b>
              </p>
              <ul role="radiogroup" aria-labelledby="pp-color-t" className="pp-colores">
                {colores.map((c) => (
                  <li key={c.nombre}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={c.nombre === color.nombre}
                      aria-label={c.nombre}
                      title={c.nombre}
                      className={c.nombre === color.nombre ? 'is-on' : ''}
                      style={{ '--c': c.hex }}
                      onClick={() => {
                        setColorSel(c.nombre)
                        setAgregada(false)
                      }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          )}

          <details className="pp-details">
            <summary>Ver detalles del producto</summary>
            <p>{a.nota}</p>
            <dl className="ub-hours">
              <div>
                <dt>Material</dt>
                <dd>{a.metal}</dd>
              </div>
              {med && (
                <div>
                  <dt>{med.etiqueta === 'Talla' ? 'Tallas' : 'Largos'}</dt>
                  <dd>{med.guia}</dd>
                </div>
              )}
            </dl>
          </details>

          <div className="pp-buy">
            {agregada ? (
              <a className="pp-cta pp-cta-alt" href="#/bolsa">
                <span>Agregada · Ver bolsa</span>
                <span aria-hidden="true">✓</span>
              </a>
            ) : (
              <button
                type="button"
                className="pp-cta pp-cta-alt"
                onClick={() => {
                  agregarABolsa(cat, a.id, pesoBolsa, color?.nombre, tipo)
                  setAgregada(true)
                }}
              >
                <span>Agregar al carrito</span>
                <span aria-hidden="true">+</span>
              </button>
            )}
            <button
              type="button"
              className="pp-cta"
              onClick={() => {
                if (!enBolsa(cat, a.id, pesoBolsa, color?.nombre, tipo)) agregarABolsa(cat, a.id, pesoBolsa, color?.nombre, tipo)
                location.hash = '#/bolsa'
              }}
            >
              <span>Comprar ahora</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="pp-box">
            <p className="pp-box-t">Pruébatela en el local</p>
            <p>
              {LOCAL.direccion}, {LOCAL.ciudad}
            </p>
            <a className="link-gold" href="#ubicacion">
              Cómo llegar
            </a>
          </div>

          <ul className="pp-perks">
            <li>
              <button type="button" onClick={() => setGuia(true)}>
                {g.titulo}
              </button>
            </li>
            {SERVICIOS.map((s) => (
              <li key={s.titulo}>
                <a href={wa(`Hola, quiero saber más sobre: ${s.titulo} (${a.nombre}).`)} target="_blank" rel="noopener noreferrer">
                  {s.titulo}
                </a>
              </li>
            ))}
          </ul>
          <Guia g={g} abierta={guia} cerrar={() => setGuia(false)} ayuda={wa('Hola, necesito ayuda con la medida de una pieza.')} />
        </div>
      </div>
      <Tambien cat={cat} items={data.items} actual={a.id} />
    </section>
  )
}
