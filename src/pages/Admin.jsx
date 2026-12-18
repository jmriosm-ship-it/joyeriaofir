import { useEffect, useRef, useState } from 'react'
import './admin.css'
import Logo from '../components/ui/Logo.jsx'
import { Doble } from './comunes.jsx'
import {
  MODO,
  borrarProducto,
  FORMAS,
  coloresDe,
  modelosDe,
  tiposDe,
  textoPrecio,
  unidadDe,
  variantesDe,
  vendePorGramos,
  guardarCategorias,
  guardarConfig,
  guardarProducto,
  nuevoId,
  restablecerDemo,
  subirFoto,
  supabase,
  useTienda,
} from '../data/tienda.js'

const MATERIALES = ['Oro 18k', 'Oro amarillo', 'Oro rosa', 'Plata 925']
const ETIQUETA = ['Pieza', 'Puesta', 'Otra', 'Otra']
const mismo = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const slug = (t) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function Aviso({ tipo = 'ok', children }) {
  return (
    <p className={`adm-aviso is-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  )
}

function Interruptor({ on, onChange, etiqueta }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={etiqueta} className={`adm-switch ${on ? 'on' : ''}`} onClick={() => onChange(!on)} />
}

// ---------- Productos ----------
function Productos({ t }) {
  const { productos, categorias } = t
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(null)
  const [orig, setOrig] = useState(null)
  const [d, setD] = useState(null)
  const [msg, setMsg] = useState(null)
  const [ocupado, setOcupado] = useState(false)
  const archivo = useRef(null)

  const abrir = (p) => {
    setSel(p.id)
    setOrig(p)
    setD({ ...p, fotos: [...(p.fotos ?? [])] })
    setMsg(null)
  }
  const nuevo = () => {
    if (categorias.length === 0) return setMsg({ tipo: 'error', t: 'Primero crea una categoría en la pestaña Categorías.' })
    const p = { id: null, categoria: categorias[0]?.id ?? '', nombre: '', tipo: '', metal: 'Oro 18k', nota: '', precio: null, visible: true, orden: productos.length, fotos: [] }
    setSel('nuevo')
    setOrig(p)
    setD(p)
    setMsg(null)
  }
  const cerrar = () => {
    setSel(null)
    setD(null)
  }
  const cambia = (k, v) => setD((x) => ({ ...x, [k]: v }))
  const sucio = d && !mismo(d, orig)

  const ponerFotos = async (lista) => {
    setOcupado(true)
    setMsg(null)
    try {
      for (const f of lista) {
        if (d.fotos.length >= 4) break
        const url = await subirFoto(f)
        setD((x) => ({ ...x, fotos: [...x.fotos, url].slice(0, 4) }))
      }
    } catch (e) {
      setMsg({ tipo: 'error', t: e.message })
    }
    setOcupado(false)
  }

  const guardar = async () => {
    if (!d.nombre.trim()) return setMsg({ tipo: 'error', t: 'Ponle un nombre al producto.' })
    if (!d.categoria) return setMsg({ tipo: 'error', t: 'Elige una categoría.' })
    // pesos y precios: se limpian, se validan y se ordenan
    let variantes
    if (!vendePorGramos(categorias.find((c) => c.id === d.categoria))) variantes = []
    else if (d.variantes?.length) {
      // los pesos sin precio se descartan al guardar; un precio sin gramos es un error
      const filas = d.variantes.filter((v) => Number(v.precio) > 0)
      const g = filas.map((v) => Number(String(v.g).replace(',', '.')))
      const mal = filas.findIndex((v, i) => !(g[i] > 0) || !(Number(v.precio) > 0))
      if (mal >= 0) return setMsg({ tipo: 'error', t: `En «${unidad.titulo.split(' (')[0]}» la fila ${mal + 1} tiene precio pero no ${unidad.campo.toLowerCase()}.` })
      if (new Set(g).size !== g.length) return setMsg({ tipo: 'error', t: `En «${unidad.titulo.split(' (')[0]}» hay un valor repetido.` })
      variantes = filas.map((v, i) => ({ g: g[i], precio: Number(v.precio) })).sort((a, b) => a.g - b.g)
    }
    setOcupado(true)
    try {
      const colores = coloresDe(d)
      const modelos = modelosDe(d)
      const tipos = tiposDe(d)
      const p = { ...d, nombre: d.nombre.trim(), id: d.id ?? nuevoId(d.nombre), ...(variantes ? { variantes } : {}), colores, modelos, tipos }
      await guardarProducto(p)
      setSel(p.id)
      setOrig(p)
      setD(p)
      setMsg({ tipo: 'ok', t: 'Guardado. Ya se ve en la página.' })
    } catch (e) {
      setMsg({ tipo: 'error', t: `No se pudo guardar: ${e.message}` })
    }
    setOcupado(false)
  }

  const eliminar = async () => {
    if (!window.confirm(`¿Eliminar «${d.nombre}»? No se puede deshacer. Si solo quieres quitarlo de la página, ocúltalo.`)) return
    setOcupado(true)
    try {
      if (d.id) await borrarProducto(d.id)
      cerrar()
    } catch (e) {
      setMsg({ tipo: 'error', t: `No se pudo eliminar: ${e.message}` })
    }
    setOcupado(false)
  }

  const lista = productos.filter((p) => p.nombre.toLowerCase().includes(q.toLowerCase()))
  const tipos = [...new Set(productos.filter((p) => p.categoria === d?.categoria).map((p) => p.tipo).filter(Boolean))]
  const cat = categorias.find((c) => c.id === d?.categoria)
  const unidad = unidadDe(cat)

  return (
    <div className={`adm-work ${d ? 'is-editando' : ''}`}>
      <div className="adm-col adm-lista">
        <div className="adm-lista-h">
          <button type="button" className="adm-btn" onClick={nuevo}>
            + Nuevo producto
          </button>
          <input className="adm-in" placeholder="Buscar…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar producto" />
        </div>
        {lista.length === 0 && <p className="adm-vacio">Aún no hay productos. Crea el primero.</p>}
        {lista.map((p) => (
          <button type="button" key={p.id} className={`adm-li ${sel === p.id ? 'sel' : ''} ${p.visible ? '' : 'off'}`} onClick={() => abrir(p)}>
            <span className="adm-li-img">{p.fotos?.[0] ? <img src={p.fotos[0]} alt="" /> : null}</span>
            <span>
              <b>{p.nombre}</b>
              <small>
                {categorias.find((c) => c.id === p.categoria)?.nombre ?? '—'} · {textoPrecio(p) || 'sin precio'}
                {p.visible ? '' : ' · oculto'}
              </small>
            </span>
          </button>
        ))}
      </div>

      {d ? (
        <>
          <div className="adm-col adm-form">
            <button type="button" className="adm-volver" onClick={cerrar}>
              ← Volver a la lista
            </button>
            <p className="adm-eyebrow">{sel === 'nuevo' ? 'Nuevo producto' : 'Editando'}</p>
            <h1 className="adm-h1">{d.nombre || 'Sin nombre'}</h1>

            <section className="adm-sec">
              <h4>Fotos</h4>
              <div className="adm-fotos">
                {d.fotos.map((f, i) => (
                  <div className="adm-foto" key={f.slice(-24) + i}>
                    <img src={f} alt="" />
                    <b>{ETIQUETA[i]}</b>
                    <button type="button" aria-label={`Quitar foto ${i + 1}`} onClick={() => cambia('fotos', d.fotos.filter((_, j) => j !== i))}>
                      ×
                    </button>
                  </div>
                ))}
                {d.fotos.length < 4 && (
                  <button type="button" className="adm-drop" disabled={ocupado} onClick={() => archivo.current?.click()}>
                    {ocupado ? 'Subiendo…' : `＋ Foto ${d.fotos.length === 0 ? 'de la pieza' : d.fotos.length === 1 ? 'puesta' : 'extra'}`}
                  </button>
                )}
              </div>
              <input ref={archivo} type="file" accept="image/*" multiple hidden onChange={(e) => ponerFotos([...e.target.files]).then(() => (e.target.value = ''))} />
              <p className="adm-nota">La primera es la de la tarjeta. La segunda aparece al pasar el mouse o tocar la pieza.</p>
            </section>

            <section className="adm-sec">
              <h4>Datos</h4>
              <label className="adm-f">
                <span>Nombre</span>
                <input className="adm-in" value={d.nombre} onChange={(e) => cambia('nombre', e.target.value)} />
              </label>
              <div className="adm-g2">
                <label className="adm-f">
                  <span>Precio (COP)</span>
                  <input
                    className="adm-in"
                    inputMode="numeric"
                    placeholder="Sin precio"
                    value={d.precio ? Number(d.precio).toLocaleString('es-CO') : ''}
                    onChange={(e) => cambia('precio', e.target.value.replace(/\D/g, '') || null)}
                  />
                </label>
                <label className="adm-f">
                  <span>Categoría</span>
                  <select className="adm-in" value={d.categoria} onChange={(e) => cambia('categoria', e.target.value)}>
                    {categorias.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.nombre}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="adm-g2">
                <label className="adm-f">
                  <span>Material</span>
                  <input className="adm-in" list="adm-mat" value={d.metal} onChange={(e) => cambia('metal', e.target.value)} />
                  <datalist id="adm-mat">
                    {MATERIALES.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </label>
                <label className="adm-f">
                  <span>Tipo</span>
                  <input className="adm-in" list="adm-tipos" value={d.tipo} placeholder="Ej. Solitarios" onChange={(e) => cambia('tipo', e.target.value)} />
                  <datalist id="adm-tipos">
                    {tipos.map((m) => (
                      <option key={m} value={m} />
                    ))}
                  </datalist>
                </label>
              </div>
              <label className="adm-f">
                <span>Descripción</span>
                <textarea className="adm-in" rows={3} value={d.nota} onChange={(e) => cambia('nota', e.target.value)} />
              </label>
            </section>

            {vendePorGramos(cat) && (
            <section className="adm-sec">
              <h4>{unidad.titulo}</h4>
              <p className="adm-nota">
                {unidad.balines ? 'Agrega cada número de balín con su precio por balín (por ejemplo, el número 8 = $20.000 cada uno). En la página el cliente elige el número y cuántos balines quiere (de 1 a 14), y el precio se multiplica solo. ' : 'Agrega cada peso con su precio. En la página el cliente elige y ve ese precio. '}En la bolsa y en el pedido sale el precio de lo que eligió. Lo que dejes sin precio no se guarda. Si agregas opciones, el campo «Precio» de arriba ya no se usa.
              </p>
              {(d.variantes ?? []).map((v, i) => (
                <div className="adm-var" key={i}>
                  <label className="adm-f">
                    <span>{unidad.campo}</span>
                    <input className="adm-in" inputMode={unidad.decimal ? 'decimal' : 'numeric'} placeholder={unidad.ejemplo} value={v.g ?? ''} onChange={(e) => cambia('variantes', d.variantes.map((x, j) => (j === i ? { ...x, g: e.target.value.replace(unidad.decimal ? /[^\d.,]/g : /\D/g, '') } : x)))} />
                  </label>
                  <label className="adm-f">
                    <span>{unidad.precioCampo ?? 'Precio (COP)'}</span>
                    <input
                      className="adm-in"
                      inputMode="numeric"
                      placeholder="Ej. 10.000.000"
                      value={v.precio ? Number(v.precio).toLocaleString('es-CO') : ''}
                      onChange={(e) => cambia('variantes', d.variantes.map((x, j) => (j === i ? { ...x, precio: e.target.value.replace(/\D/g, '') || null } : x)))}
                    />
                  </label>
                  <button type="button" className="adm-x" aria-label={`Quitar el peso ${v.g || i + 1}`} onClick={() => cambia('variantes', d.variantes.filter((_, j) => j !== i))}>
                    ×
                  </button>
                </div>
              ))}
              <div className="adm-var-acc">
                <button type="button" className="adm-btn is-claro" onClick={() => cambia('variantes', [...(d.variantes ?? []), { g: '', precio: null }])}>
                  {unidad.balines ? '+ Agregar número' : '+ Agregar peso'}
                </button>
                <button
                  type="button"
                  className="adm-btn is-claro"
                  onClick={() => {
                    const hay = new Set((d.variantes ?? []).map((v) => Number(String(v.g).replace(',', '.'))))
                    const nuevas = Array.from({ length: unidad.max }, (_, k) => k + 1).filter((g) => !hay.has(g)).map((g) => ({ g: String(g), precio: null }))
                    cambia('variantes', [...(d.variantes ?? []), ...nuevas].sort((a, b) => Number(String(a.g).replace(',', '.')) - Number(String(b.g).replace(',', '.'))))
                  }}
                >
                  {unidad.crear}
                </button>
                {variantesDe(d).length > 0 && <small className="adm-nota">{variantesDe(d).map((v) => unidad.etiqueta(v.g)).join(' · ')}</small>}
              </div>
            </section>
            )}

            {unidad.balines && (
              <>
                <section className="adm-sec">
                  <h4>Modelos de la manilla (hasta 10)</h4>
                  <p className="adm-nota">Ponles el nombre que quieras (por ejemplo «Medio a los lados» o «Puntas») y elige cómo se arma cada uno. El cliente los ve como botones y el precio sale de los números de balín de arriba.</p>
                  {(d.modelos ?? []).map((m, i) => (
                    <div className="adm-modelo" key={i}>
                      <label className="adm-f">
                        <span>Nombre del modelo</span>
                        <input className="adm-in" placeholder="Ej. Medio a los lados" value={m.nombre ?? ''} onChange={(e) => cambia('modelos', d.modelos.map((x, j) => (j === i ? { ...x, nombre: e.target.value } : x)))} />
                      </label>
                      <label className="adm-f">
                        <span>Cómo se arma</span>
                        <select className="adm-in" value={m.forma ?? 'cantidad'} onChange={(e) => cambia('modelos', d.modelos.map((x, j) => (j === i ? { ...x, forma: e.target.value } : x)))}>
                          {FORMAS.map((f) => (
                            <option key={f.id} value={f.id}>
                              {f.nombre}
                            </option>
                          ))}
                        </select>
                      </label>
                      <button type="button" className="adm-x" aria-label={`Quitar el modelo ${m.nombre || i + 1}`} onClick={() => cambia('modelos', d.modelos.filter((_, j) => j !== i))}>
                        ×
                      </button>
                    </div>
                  ))}
                  <div className="adm-var-acc">
                    <button type="button" className="adm-btn is-claro" disabled={(d.modelos ?? []).length >= 10} onClick={() => cambia('modelos', [...(d.modelos ?? []), { nombre: '', forma: 'cantidad' }])}>
                      + Agregar modelo
                    </button>
                    <small className="adm-nota">{(d.modelos ?? []).length} de 10</small>
                  </div>
                </section>

                <section className="adm-sec">
                  <h4>Tipos de balín (opcional)</h4>
                  <p className="adm-nota">Si hay dos o más tipos de balín (por ejemplo «Liso» y «Diamantado»), agrégalos. El cliente escoge uno; el precio es el mismo.</p>
                  {(d.tipos ?? []).map((t, i) => (
                    <div className="adm-color" key={i}>
                      <label className="adm-f">
                        <span>Nombre del tipo</span>
                        <input className="adm-in" placeholder="Ej. Diamantado" value={t ?? ''} onChange={(e) => cambia('tipos', d.tipos.map((x, j) => (j === i ? e.target.value : x)))} />
                      </label>
                      <span />
                      <button type="button" className="adm-x" aria-label={`Quitar el tipo ${t || i + 1}`} onClick={() => cambia('tipos', d.tipos.filter((_, j) => j !== i))}>
                        ×
                      </button>
                    </div>
                  ))}
                  <div className="adm-var-acc">
                    <button type="button" className="adm-btn is-claro" onClick={() => cambia('tipos', [...(d.tipos ?? []), ''])}>
                      + Agregar tipo
                    </button>
                  </div>
                </section>
              </>
            )}

            <section className="adm-sec">
              <h4>Colores (opcional)</h4>
              <p className="adm-nota">Si la pieza viene en varios colores, agrégalos aquí. En la página el cliente elige uno y le llega en el pedido de WhatsApp.</p>
              {(d.colores ?? []).map((c, i) => (
                <div className="adm-color" key={i}>
                  <label className="adm-f">
                    <span>Nombre del color</span>
                    <input className="adm-in" placeholder="Ej. Rosado" value={c.nombre ?? ''} onChange={(e) => cambia('colores', d.colores.map((x, j) => (j === i ? { ...x, nombre: e.target.value } : x)))} />
                  </label>
                  <label className="adm-f">
                    <span>Tono</span>
                    <input className="adm-tono" type="color" value={c.hex || '#cccccc'} onChange={(e) => cambia('colores', d.colores.map((x, j) => (j === i ? { ...x, hex: e.target.value } : x)))} />
                  </label>
                  <button type="button" className="adm-x" aria-label={`Quitar el color ${c.nombre || i + 1}`} onClick={() => cambia('colores', d.colores.filter((_, j) => j !== i))}>
                    ×
                  </button>
                </div>
              ))}
              <div className="adm-var-acc">
                <button type="button" className="adm-btn is-claro" onClick={() => cambia('colores', [...(d.colores ?? []), { nombre: '', hex: '#e8a0bf' }])}>
                  + Agregar color
                </button>
              </div>
            </section>

            <section className="adm-sec adm-fila">
              <div>
                <b>Visible en la página</b>
                <small>Si lo ocultas, deja de verse pero no se borra.</small>
              </div>
              <Interruptor on={d.visible} onChange={(v) => cambia('visible', v)} etiqueta="Visible en la página" />
            </section>

            {msg && <Aviso tipo={msg.tipo}>{msg.t}</Aviso>}
            <div className="adm-barra">
              {sel !== 'nuevo' ? (
                <button type="button" className="adm-btn is-claro is-peligro" onClick={eliminar} disabled={ocupado}>
                  Eliminar
                </button>
              ) : (
                <span />
              )}
              <div className="adm-acciones">
                <button type="button" className="adm-btn is-claro" onClick={() => setD(orig)} disabled={!sucio || ocupado}>
                  Descartar
                </button>
                <button type="button" className="adm-btn" onClick={guardar} disabled={!sucio || ocupado}>
                  {ocupado ? 'Guardando…' : 'Guardar y publicar'}
                </button>
              </div>
            </div>
          </div>

          <aside className="adm-col adm-prev" aria-label="Vista previa">
            <p className="adm-eyebrow">Así se verá en la página</p>
            <a className="ca1-card adm-tarjeta" href="#/admin" onClick={(e) => e.preventDefault()}>
              <span className="ca1-media">
                <Doble item={d} kind={d.categoria} />
              </span>
              <span className="ca1-name">{d.nombre || 'Nombre del producto'}</span>
              <span className="ca1-meta">
                {[d.tipo, d.metal].filter(Boolean).join(' · ')}
                {textoPrecio(d) ? ` · ${textoPrecio(d)}` : ''}
              </span>
            </a>
            <p className="adm-nota">
              {cat ? `Saldrá en «${cat.nombre}».` : ''} {d.visible ? '' : 'Ahora está oculto.'}
            </p>
          </aside>
        </>
      ) : (
        <div className="adm-col adm-centro">
          <p className="adm-eyebrow">Productos</p>
          <h1 className="adm-h1">Elige un producto o crea uno nuevo</h1>
          <p className="adm-nota">{categorias.length === 0 ? 'Primero crea una categoría en la pestaña Categorías (por ejemplo Anillos). Después podrás agregar productos.' : 'Aquí cambias las fotos, el precio, el nombre y si se ve en la página.'}</p>
        </div>
      )}
    </div>
  )
}

// ---------- Categorías ----------
function Categorias({ t }) {
  const [lista, setLista] = useState(() => t.categorias.map((c) => ({ ...c })))
  const [msg, setMsg] = useState(null)
  const [ocupado, setOcupado] = useState(false)
  const [subiendo, setSubiendo] = useState(null)
  const fotoCat = async (i, f) => {
    if (!f) return
    setSubiendo(i)
    try {
      const url = await subirFoto(f)
      setLista((l) => l.map((c, j) => (j === i ? { ...c, foto: url } : c)))
    } catch (e) {
      setMsg({ tipo: 'error', t: e.message })
    }
    setSubiendo(null)
  }
  const sucio = !mismo(lista, t.categorias)
  const cuantos = (id) => t.productos.filter((p) => p.categoria === id).length
  const cambia = (i, k, v) => setLista((l) => l.map((c, j) => (j === i ? { ...c, [k]: v } : c)))
  const mover = (i, d) =>
    setLista((l) => {
      const o = [...l]
      const j = i + d
      if (j < 0 || j >= o.length) return l
      ;[o[i], o[j]] = [o[j], o[i]]
      return o.map((c, n) => ({ ...c, orden: n }))
    })

  const guardar = async () => {
    if (lista.some((c) => !c.nombre.trim())) return setMsg({ tipo: 'error', t: 'Todas las categorías necesitan nombre.' })
    const usados = new Set(lista.filter((c) => !c._nueva).map((c) => c.id))
    const final = lista.map((c, i) => {
      if (!c._nueva) return { ...c, orden: i }
      let id = slug(c.nombre) || 'categoria'
      while (usados.has(id)) id += '-2'
      usados.add(id)
      return { id, nombre: c.nombre.trim(), texto: c.texto, orden: i, visible: c.visible, ...(c.foto ? { foto: c.foto } : {}) }
    })
    setOcupado(true)
    try {
      await guardarCategorias(final)
      setLista(final)
      setMsg({ tipo: 'ok', t: 'Categorías guardadas.' })
    } catch (e) {
      setMsg({ tipo: 'error', t: `No se pudo guardar: ${e.message}` })
    }
    setOcupado(false)
  }

  return (
    <div className="adm-simple">
      <p className="adm-eyebrow">Catálogo</p>
      <h1 className="adm-h1">Categorías</h1>
      <p className="adm-nota">{lista.length === 0 ? 'Aún no hay categorías. Crea la primera con «Nueva categoría» (por ejemplo Anillos) y luego agrega productos. ' : ''}Cambia el orden con las flechas. Una categoría oculta no aparece en el menú ni en la página.</p>
      {lista.map((c, i) => (
        <div className="adm-cat" key={c.id ?? `n${i}`}>
          <div className="adm-mover">
            <button type="button" aria-label="Subir" onClick={() => mover(i, -1)} disabled={i === 0}>
              ↑
            </button>
            <button type="button" aria-label="Bajar" onClick={() => mover(i, 1)} disabled={i === lista.length - 1}>
              ↓
            </button>
          </div>
          <label className="adm-f">
            <span>Nombre</span>
            <input className="adm-in" value={c.nombre} onChange={(e) => cambia(i, 'nombre', e.target.value)} />
          </label>
          <label className="adm-f adm-f-ancho">
            <span>Descripción</span>
            <input className="adm-in" value={c.texto ?? ''} onChange={(e) => cambia(i, 'texto', e.target.value)} />
          </label>
          <div className="adm-f adm-f-ancho adm-cat-foto">
            <span>Foto del arco en la página de inicio (opcional)</span>
            {c.foto ? (
              <div className="adm-foto adm-foto-cat">
                <img src={c.foto} alt="" />
                <button type="button" aria-label="Quitar foto" onClick={() => cambia(i, 'foto', '')}>
                  ×
                </button>
              </div>
            ) : (
              <label className="adm-drop adm-drop-ancho">
                {subiendo === i ? 'Subiendo…' : '＋ Subir foto'}
                <input type="file" accept="image/*" hidden onChange={(e) => fotoCat(i, e.target.files[0]).then(() => (e.target.value = ''))} />
              </label>
            )}
          </div>
          <div className="adm-cat-fin">
            <small>{c._nueva ? 'Nueva' : `${cuantos(c.id)} productos`}</small>
            <Interruptor on={c.visible} onChange={(v) => cambia(i, 'visible', v)} etiqueta={`Mostrar ${c.nombre}`} />
            <button
              type="button"
              className="adm-x"
              aria-label={`Quitar ${c.nombre}`}
              disabled={!c._nueva && cuantos(c.id) > 0}
              title={!c._nueva && cuantos(c.id) > 0 ? 'Tiene productos: muévelos o ocúltala' : 'Quitar'}
              onClick={() => setLista((l) => l.filter((_, j) => j !== i))}
            >
              ×
            </button>
          </div>
        </div>
      ))}
      {msg && <Aviso tipo={msg.tipo}>{msg.t}</Aviso>}
      <div className="adm-barra">
        <button type="button" className="adm-btn is-claro" onClick={() => setLista((l) => [...l, { id: null, _nueva: true, nombre: '', texto: '', orden: l.length, visible: true }])}>
          + Nueva categoría
        </button>
        <button type="button" className="adm-btn" onClick={guardar} disabled={!sucio || ocupado}>
          {ocupado ? 'Guardando…' : 'Guardar'}
        </button>
      </div>
    </div>
  )
}

// ---------- Configuración ----------
const CAMPOS = [
  ['Contacto', [['whatsapp', 'WhatsApp (solo números, con 57)', '573001234567'], ['telefono', 'Teléfono que se muestra', '+57 300 123 4567'], ['correo', 'Correo'], ['instagram', 'Instagram (sin @)']]],
  ['Local', [['direccion', 'Dirección'], ['ciudad', 'Ciudad'], ['enlace', 'Enlace de Google Maps'], ['nit', 'NIT']]],
]

function Configuracion({ t }) {
  const [c, setC] = useState({ ...t.config })
  const [msg, setMsg] = useState(null)
  const [ocupado, setOcupado] = useState(false)
  const archivo = useRef(null)
  const sucio = !mismo(c, t.config)

  const guardar = async () => {
    setOcupado(true)
    try {
      await guardarConfig({ ...c, whatsapp: c.whatsapp.replace(/\D/g, '') })
      setMsg({ tipo: 'ok', t: 'Guardado. Los cambios ya se ven en la página.' })
    } catch (e) {
      setMsg({ tipo: 'error', t: `No se pudo guardar: ${e.message}` })
    }
    setOcupado(false)
  }
  const foto = async (f) => {
    if (!f) return
    setOcupado(true)
    try {
      setC((x) => ({ ...x, foto: '' }))
      const url = await subirFoto(f)
      setC((x) => ({ ...x, foto: url }))
    } catch (e) {
      setMsg({ tipo: 'error', t: e.message })
    }
    setOcupado(false)
  }

  return (
    <div className="adm-simple">
      <p className="adm-eyebrow">Tienda</p>
      <h1 className="adm-h1">Configuración</h1>
      {CAMPOS.map(([titulo, campos]) => (
        <section className="adm-sec" key={titulo}>
          <h4>{titulo}</h4>
          <div className="adm-g2">
            {campos.map(([k, et, ph]) => (
              <label className="adm-f" key={k}>
                <span>{et}</span>
                <input className="adm-in" value={c[k] ?? ''} placeholder={ph} onChange={(e) => setC({ ...c, [k]: e.target.value })} />
              </label>
            ))}
          </div>
        </section>
      ))}
      <section className="adm-sec">
        <h4>Manillas</h4>
        <label className="adm-f">
          <span>Precio del tejido (COP)</span>
          <input className="adm-in" inputMode="numeric" placeholder="Ej. 10.000" value={c.tejido ? Number(c.tejido).toLocaleString('es-CO') : ''} onChange={(e) => setC({ ...c, tejido: e.target.value.replace(/\D/g, '') })} />
          <small className="adm-nota">Se suma una vez a cada manilla, además del precio de los balines. Déjalo vacío si no lo cobras.</small>
        </label>
      </section>
      <section className="adm-sec">
        <h4>Horario</h4>
        <label className="adm-f">
          <span>Una línea por fila</span>
          <textarea className="adm-in" rows={3} placeholder={'Lunes a sábado: 9:00 – 18:00\nDomingos: 10:00 – 14:00'} value={c.horario ?? ''} onChange={(e) => setC({ ...c, horario: e.target.value })} />
        </label>
      </section>
      <section className="adm-sec">
        <h4>Foto del local (el arco de «Nosotros»)</h4>
        <p className="adm-nota">Es la foto que aparece en el arco de la página de inicio. Mientras no subas una, se ve el anillo dorado.</p>
        {c.foto ? (
          <div className="adm-foto adm-foto-local">
            <img src={c.foto} alt="Foto del local" />
            <button type="button" aria-label="Quitar foto" onClick={() => setC({ ...c, foto: '' })}>
              ×
            </button>
          </div>
        ) : (
          <button type="button" className="adm-drop adm-drop-ancho" disabled={ocupado} onClick={() => archivo.current?.click()}>
            {ocupado ? 'Subiendo…' : '＋ Subir foto del local'}
          </button>
        )}
        <input ref={archivo} type="file" accept="image/*" hidden onChange={(e) => foto(e.target.files[0]).then(() => (e.target.value = ''))} />
      </section>
      {msg && <Aviso tipo={msg.tipo}>{msg.t}</Aviso>}
      <div className="adm-barra">
        <span className="adm-nota">Se publica al guardar</span>
        <button type="button" className="adm-btn" onClick={guardar} disabled={!sucio || ocupado}>
          {ocupado ? 'Guardando…' : 'Guardar cambios'}
        </button>
      </div>
    </div>
  )
}

// ---------- Entrada con contraseña (solo con base de datos real) ----------
function Entrar({ listo }) {
  const [correo, setCorreo] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [ocupado, setOcupado] = useState(false)
  const enviar = async (e) => {
    e.preventDefault()
    setOcupado(true)
    setError('')
    const { error: er } = await (await supabase()).auth.signInWithPassword({ email: correo, password: clave })
    setOcupado(false)
    if (er) setError('Correo o contraseña incorrectos.')
    else listo()
  }
  return (
    <form className="adm-login" onSubmit={enviar}>
      <Logo className="adm-logo" />
      <h1 className="adm-h1">Panel de la tienda</h1>
      <label className="adm-f">
        <span>Correo</span>
        <input className="adm-in" type="email" autoComplete="username" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
      </label>
      <label className="adm-f">
        <span>Contraseña</span>
        <input className="adm-in" type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} required />
      </label>
      {error && <Aviso tipo="error">{error}</Aviso>}
      <button className="adm-btn" disabled={ocupado}>
        {ocupado ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  )
}

export default function Admin() {
  const t = useTienda()
  const [tab, setTab] = useState('productos')
  const [sesion, setSesion] = useState(MODO === 'demo' ? true : null)

  useEffect(() => {
    const titulo = document.title
    document.title = 'Panel · Ofir Joyería'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.append(meta)
    if (MODO === 'supabase') supabase().then((sb) => sb.auth.getSession().then(({ data }) => setSesion(!!data.session)))
    return () => {
      meta.remove()
      document.title = titulo
    }
  }, [])

  const salir = async () => {
    if (MODO === 'supabase') {
      await (await supabase()).auth.signOut()
      setSesion(false)
    } else location.hash = '#top'
  }

  if (sesion === null) return <div className="adm adm-centrado">Cargando…</div>
  if (!sesion) return <div className="adm adm-centrado"><Entrar listo={() => setSesion(true)} /></div>

  return (
    <div className="adm">
      <header className="adm-bar">
        <Logo className="adm-logo" />
        <nav aria-label="Secciones del panel">
          {[['productos', 'Productos'], ['categorias', 'Categorías'], ['config', 'Configuración']].map(([id, nombre]) => (
            <button key={id} type="button" className={tab === id ? 'on' : ''} aria-current={tab === id ? 'page' : undefined} onClick={() => setTab(id)}>
              {nombre}
            </button>
          ))}
        </nav>
        <div className="adm-r">
          <a href="#top">Ver página ↗</a>
          <button type="button" onClick={salir}>
            Salir
          </button>
        </div>
      </header>

      {MODO === 'demo' && (
        <Aviso tipo="demo">
          Modo demo: lo que cambies se guarda solo en este navegador y no se publica. Falta conectar la base de datos.{' '}
          <button type="button" onClick={() => window.confirm('¿Volver a los datos de ejemplo?') && restablecerDemo()}>
            Restablecer ejemplo
          </button>
        </Aviso>
      )}
      {t.error && <Aviso tipo="error">{t.error}</Aviso>}

      <main className="adm-main">
        {t.cargando ? <p className="adm-vacio">Cargando datos…</p> : null}
        {!t.cargando && tab === 'productos' && <Productos t={t} />}
        {!t.cargando && tab === 'categorias' && <Categorias t={t} />}
        {!t.cargando && tab === 'config' && <Configuracion t={t} />}
      </main>
    </div>
  )
}
