// Página de comparación: solo para elegir los diseños. No forma parte del sitio.
// Uso: /proposals.html (todo)  ·  ?s=materiales|colecciones|destacada|regalos|nosotros|ubicacion|anillos  ·  &v=1|2|3
/* eslint-disable react-refresh/only-export-components */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './components/proposals/proposals.css'
import GoldDefs from './components/art/GoldDefs.jsx'
import { M1, M2, M3 } from './components/proposals/MaterialesVariantes.jsx'
import { C1, C2, C3 } from './components/proposals/ColeccionesVariantes.jsx'
import { P1, P2, P3 } from './components/proposals/DestacadaVariantes.jsx'
import './components/proposals/regalos.css'
import { R1, R2, R3 } from './components/proposals/RegalosVariantes.jsx'
import './components/proposals/nosotros.css'
import { N1, N2, N3 } from './components/proposals/NosotrosVariantes.jsx'
import './components/proposals/ubicacion.css'
import { U1, U2, U3 } from './components/proposals/UbicacionVariantes.jsx'
import './components/proposals/categoria.css'
import { A1, A2, A3 } from './components/proposals/CategoriaVariantes.jsx'
import Fondo from './components/ui/Fondo.jsx'

const SECCIONES = {
  materiales: [
    ['Cinta', <M1 />],
    ['Muestras', <M2 />],
    ['Editorial', <M3 />],
  ],
  colecciones: [
    ['Inclinadas', <C1 />],
    ['Carrusel', <C2 />],
    ['Lista', <C3 />],
  ],
  regalos: [
    ['Columnas', <R1 />],
    ['Estuche', <R2 />],
    ['Etiquetas', <R3 />],
  ],
  nosotros: [
    ['Momentos', <N1 />],
    ['Manifiesto', <N2 />],
    ['Collage', <N3 />],
  ],
  ubicacion: [
    ['Mapa y tarjeta', <U1 />],
    ['Arco', <U2 />],
    ['Banda', <U3 />],
  ],
  anillos: [
    ['Catálogo', <A1 />],
    ['Editorial', <A2 />],
    ['Vitrina', <A3 />],
  ],
  destacada: [
    ['Foco de luz', <P1 />],
    ['Arco', <P2 />],
    ['Gigante', <P3 />],
  ],
}

const q = new URLSearchParams(location.search)
const s = q.get('s')
const v = Number(q.get('v')) || 0

function Preview() {
  const claves = s && SECCIONES[s] ? [s] : Object.keys(SECCIONES)
  return (
    <>
      <GoldDefs />
      <Fondo />
      {claves.map((k) =>
        SECCIONES[k].map(([nombre, el], i) =>
          v && v !== i + 1 ? null : (
            <div key={k + i} style={{ borderBottom: '1px dashed var(--gold)' }}>
              {!v && (
                <h2 className="display" style={{ fontSize: '1.4rem', padding: '1rem 2rem 0' }}>
                  {k} · {i + 1}. {nombre}
                </h2>
              )}
              {el}
            </div>
          ),
        ),
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
