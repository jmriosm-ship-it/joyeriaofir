import { useEffect, useRef, useState } from 'react'
import '../proposals/categoria.css'
import '../../pages/paginas.css'
import './paneles.css'
import Icon from './Icon.jsx'
import { Vista } from '../../pages/comunes.jsx'
import { formatoPrecio, useCatalogo } from '../../data/tienda.js'
import { alternarFavorito, useFavoritos } from '../../data/favoritos.js'

// Panel lateral: un <dialog> que entra por la derecha.
function Panel({ abierto, onCerrar, titulo, children }) {
  const d = useRef(null)
  useEffect(() => {
    const el = d.current
    if (abierto && !el.open) el.showModal()
    if (!abierto && el.open) el.close()
  }, [abierto])
  return (
    <dialog ref={d} className="pn" aria-label={titulo} onClose={onCerrar} onClick={(e) => e.target === d.current && onCerrar()}>
      <div className="pn-in">
        <header className="pn-head">
          <h2 className="display">{titulo}</h2>
          <button type="button" className="icon-btn" aria-label="Cerrar" onClick={onCerrar}>
            <Icon name="close" />
          </button>
        </header>
        {abierto && children}
      </div>
    </dialog>
  )
}

function Fila({ p, onIr }) {
  return (
    <li>
      <a className="pn-row" href={`#/${p.categoria}/${p.id}`} onClick={onIr}>
        <span className="pn-thumb">
          <Vista item={p} kind={p.categoria} n={0} />
        </span>
        <span className="pn-txt">
          <span className="pn-name">{p.nombre}</span>
          <span className="pn-meta">{[p.tipo, p.metal, formatoPrecio(p.precio)].filter(Boolean).join(' · ')}</span>
        </span>
      </a>
    </li>
  )
}

const quitar = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export function Buscador({ abierto, onCerrar }) {
  const { categorias, porCat } = useCatalogo()
  const [q, setQ] = useState('')
  const todos = categorias.flatMap((c) => porCat[c.id].items.map((p) => ({ ...p, catNombre: c.nombre })))
  const t = quitar(q.trim())
  const res = t ? todos.filter((p) => quitar([p.nombre, p.tipo, p.metal, p.catNombre].filter(Boolean).join(' ')).includes(t)) : []
  return (
    <Panel abierto={abierto} onCerrar={onCerrar} titulo="Buscar">
      <input className="pn-input" type="search" autoFocus placeholder="Anillo, oro, solitario…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar piezas" />
      {!t && (
        <>
          <p className="pn-vacio">Escribe lo que buscas o elige una colección.</p>
          <ul className="pn-chips">
            {categorias.map((c) => (
              <li key={c.id}>
                <a href={`#/${c.id}`} onClick={onCerrar}>
                  {c.nombre}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      {t && res.length === 0 && <p className="pn-vacio">No encontramos «{q.trim()}». Prueba con otra palabra o escríbenos por WhatsApp.</p>}
      {res.length > 0 && (
        <ul className="pn-list">
          {res.map((p) => (
            <Fila key={p.categoria + p.id} p={p} onIr={onCerrar} />
          ))}
        </ul>
      )}
    </Panel>
  )
}

export function Favoritos({ abierto, onCerrar }) {
  const { categorias, porCat } = useCatalogo()
  const favs = useFavoritos()
  const lista = categorias.flatMap((c) => porCat[c.id].items).filter((p) => favs.includes(`${p.categoria}/${p.id}`))
  return (
    <Panel abierto={abierto} onCerrar={onCerrar} titulo="Tus favoritos">
      {lista.length === 0 ? (
        <p className="pn-vacio">Aún no guardas ninguna pieza. Toca el corazón en la que te guste y la encuentras aquí.</p>
      ) : (
        <ul className="pn-list">
          {lista.map((p) => (
            <Fila key={p.categoria + p.id} p={p} onIr={onCerrar} />
          ))}
        </ul>
      )}
    </Panel>
  )
}

// Corazón para marcar una pieza como favorita
export function Corazon({ cat, id, className = '' }) {
  const on = useFavoritos().includes(`${cat}/${id}`)
  return (
    <button
      type="button"
      className={`corazon ${on ? 'is-on' : ''} ${className}`}
      aria-pressed={on}
      aria-label={on ? 'Quitar de favoritos' : 'Guardar en favoritos'}
      onClick={() => alternarFavorito(cat, id)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
      </svg>
    </button>
  )
}
