import Piece from '../components/art/Piece.jsx'

const tono = (m) => (m.startsWith('Plata') ? 'plata' : m.includes('rosa') ? 'rosa' : 'oro')

// Fotos reales: src/assets/productos/<id>.jpg (pieza) y <id>-2.jpg (puesta).
// Mientras no existan, se muestran dibujos provisionales.
const FOTOS = import.meta.glob('../assets/productos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const buscar = (id, n) => {
  const re = new RegExp('/' + id + (n ? '-2' : '') + '\\.(jpe?g|png|webp)$')
  const k = Object.keys(FOTOS).find((p) => re.test(p))
  return k ? FOTOS[k] : null
}

// Migas de pan: [{ t, href }] y la última sin href es la página actual
export function Migas({ ruta }) {
  return (
    <nav className="cat-crumbs" aria-label="Ruta">
      {ruta.map((r, i) => (
        <span key={r.t} className="cat-crumb">
          {i > 0 && <span aria-hidden="true">/</span>}
          {r.href ? <a href={r.href}>{r.t}</a> : <span aria-current="page">{r.t}</span>}
        </span>
      ))}
    </nav>
  )
}

// Dibujo provisional de la joya, teñido según el metal (se cambia por fotos reales)
export function Joya({ item, kind = 'anillos' }) {
  return (
    <span className={`cat-art ${tono(item.metal)}`}>
      <Piece kind={kind} />
    </span>
  )
}

// Una vista de la pieza: 0 = la joya sola, 1 = puesta / detalle
export function Vista({ item, kind = 'anillos', n = 0 }) {
  const propia = item.fotos?.[n] || buscar(item.id, n)
  const src = propia || (n ? item.fotos?.[0] || buscar(item.id, 0) : null)
  if (src) return <img className={`vista-img ${propia ? (n === 0 ? 'is-pieza' : '') : 'is-zoom'}`} src={src} alt={n ? `${item.nombre}, otra vista` : item.nombre} loading="lazy" />
  return (
    <span className={`vista-art ${n ? 'is-detalle' : ''}`}>
      <Joya item={item} kind={kind} />
    </span>
  )
}

// Doble imagen: al pasar el mouse (o enfocar) se cambia de la pieza a la foto puesta
export function Doble({ item, kind }) {
  return (
    <span className="dbl">
      <span className="dbl-a">
        <Vista item={item} kind={kind} n={0} />
      </span>
      <span className="dbl-b" aria-hidden="true">
        <Vista item={item} kind={kind} n={1} />
      </span>
    </span>
  )
}
