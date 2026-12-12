// Página de comparación: solo para elegir el encabezado. No forma parte del sitio.
/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/headers/headers.css'
import GoldDefs from './components/art/GoldDefs.jsx'
import Header1 from './components/headers/Header1.jsx'
import Header2 from './components/headers/Header2.jsx'
import Header3 from './components/headers/Header3.jsx'
import Header4 from './components/headers/Header4.jsx'

const OPCIONES = [
  { n: 1, nombre: 'Maison', nota: 'Nombre grande al centro, categorías en una segunda fila. Lujo clásico y calmado.', el: <Header1 />, alto: 300 },
  { n: 2, nombre: 'Vitrina', nota: 'Al pasar el mouse por Colecciones se abre un panel con todas las joyas. Pasa el mouse para probarlo.', el: <Header2 startOpen />, alto: 520 },
  { n: 3, nombre: 'Cápsula', nota: 'Barra flotante con cristal y un botón dorado de Regalar siempre a la vista.', el: <Header3 />, alto: 260 },
  { n: 4, nombre: 'Galería', nota: 'Barra mínima y un menú a pantalla completa con letras enormes. Pasa el mouse por los nombres.', el: <Header4 startOpen />, alto: 640 },
]

function Preview() {
  return (
    <>
      <GoldDefs />
      <main style={{ maxWidth: 1400, margin: '0 auto', padding: '2rem' }}>
        <h1 className="display h2" style={{ marginBottom: '2rem' }}>
          Cuatro encabezados
        </h1>
        {OPCIONES.map((o) => (
          <section key={o.n} style={{ marginBottom: '3.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              <h2 className="display" style={{ fontSize: '1.8rem' }}>
                {o.n}. {o.nombre}
              </h2>
              <p className="muted" style={{ margin: 0 }}>{o.nota}</p>
            </div>
            <div
              style={{
                border: '1px solid var(--line)',
                minHeight: o.alto,
                background: 'repeating-linear-gradient(180deg, #fff 0 38px, #faf6ea 38px 40px)',
                position: 'relative',
              }}
            >
              {o.el}
            </div>
          </section>
        ))}
      </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
