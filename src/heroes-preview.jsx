// Página de comparación: solo para elegir la portada. No forma parte del sitio.
/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/heroes/heroes.css'
import GoldDefs from './components/art/GoldDefs.jsx'
import Hero1 from './components/heroes/Hero1.jsx'
import Hero2 from './components/heroes/Hero2.jsx'
import Hero3 from './components/heroes/Hero3.jsx'
import Hero4 from './components/heroes/Hero4.jsx'

const OPCIONES = [
  { n: 1, nombre: 'Escaparate', el: <Hero1 /> },
  { n: 2, nombre: 'Vitrina', el: <Hero2 /> },
  { n: 3, nombre: 'Tipográfica', el: <Hero3 /> },
  { n: 4, nombre: 'Sello', el: <Hero4 /> },
]

// Con ?n=2 muestra solo esa portada (sirve para capturas).
const solo = Number(new URLSearchParams(location.search).get('n')) || 0

function Preview() {
  return (
    <>
      <GoldDefs />
      {OPCIONES.filter((o) => !solo || o.n === solo).map((o) => (
        <section key={o.n} id={`p${o.n}`} style={{ borderBottom: '1px dashed var(--gold)' }}>
          {!solo && (
            <h2 className="display" style={{ fontSize: '1.6rem', padding: '1rem 2rem 0' }}>
              {o.n}. {o.nombre}
            </h2>
          )}
          {o.el}
        </section>
      ))}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
