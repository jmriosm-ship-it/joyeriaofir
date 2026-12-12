import { useState } from 'react'
import '../components/proposals/proposals.css'
import '../components/proposals/ubicacion.css'
import '../components/proposals/categoria.css'
import './paginas.css'
import useInView from '../hooks/useInView.js'
import { formatoPrecio, useCatalogo } from '../data/tienda.js'
import { Doble, Migas } from './comunes.jsx'
import { Corazon } from '../components/ui/Paneles.jsx'

export default function Categoria({ cat }) {
  const ref = useInView()
  const data = useCatalogo().porCat[cat]
  const [f, setF] = useState('Todos')
  const ruta = [
    { t: 'Inicio', href: '#top' },
    { t: 'Colecciones', href: '#colecciones' },
    { t: data?.nombre ?? 'Categoría' },
  ]

  if (!data) {
    return (
      <section className="pr ca1 soon" ref={ref}>
        <Migas ruta={ruta} />
        <h1 className="display ca1-title">Próximamente</h1>
        <p className="lead">Estamos preparando esta colección. Mientras tanto, mira las otras.</p>
        <a className="btn-gold" href="#colecciones">
          Ver colecciones
        </a>
      </section>
    )
  }

  const tipos = ['Todos', ...new Set(data.items.map((a) => a.tipo).filter(Boolean))]
  const lista = data.items.filter((a) => f === 'Todos' || a.tipo === f)
  return (
    <section className="pr ca1" ref={ref}>
      <Migas ruta={ruta} />
      <header className="ca1-head">
        <h1 className="display ca1-title">
          <span className="ca-line">
            <span>{data.nombre}</span>
          </span>
        </h1>
        <p className="lead ca-fade" style={{ '--d': '300ms' }}>
          {data.texto} {data.items.length > 0 ? `${data.items.length} modelos.` : 'Muy pronto tendremos piezas aquí.'}
        </p>
      </header>
      <div className="ca-fade" style={{ '--d': '450ms' }} hidden={tipos.length < 2}>
        <ul className="cat-chips" role="list">
          {tipos.map((t) => (
            <li key={t}>
              <button type="button" className={f === t ? 'is-on' : ''} aria-pressed={f === t} onClick={() => setF(t)}>
                {t}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <ul className="ca1-grid" key={f}>
        {lista.map((a, i) => (
          <li key={a.id} style={{ '--d': `${i * 90}ms`, position: 'relative' }}>
            <a href={`#/${cat}/${a.id}`} className="ca1-card">
              <span className="ca1-media">
                <Doble item={a} kind={cat} />
                <span className="ca1-quick">Ver pieza</span>
              </span>
              <span className="ca1-name">{a.nombre}</span>
              <span className="ca1-meta">
                {[a.tipo, a.metal].filter(Boolean).join(' · ')}
                {a.precio ? ` · ${formatoPrecio(a.precio)}` : ''}
              </span>
            </a>
            <Corazon cat={cat} id={a.id} className="corazon-card" />
          </li>
        ))}
      </ul>
    </section>
  )
}
