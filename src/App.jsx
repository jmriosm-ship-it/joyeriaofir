import { Suspense, lazy, useEffect } from 'react'
import useReveal from './hooks/useReveal.js'
import useRoute from './hooks/useRoute.js'
import GoldDefs from './components/art/GoldDefs.jsx'
import Fondo from './components/ui/Fondo.jsx'
import Header from './components/sections/Header.jsx'
import Hero from './components/sections/Hero.jsx'
import Materiales from './components/sections/Materiales.jsx'
import Colecciones from './components/sections/Colecciones.jsx'
import Destacadas from './components/sections/Destacadas.jsx'
import Regalos from './components/sections/Regalos.jsx'
import Nosotros from './components/sections/Nosotros.jsx'
import Ubicacion from './components/sections/Ubicacion.jsx'
import Beneficios from './components/sections/Beneficios.jsx'
import Footer from './components/sections/Footer.jsx'
import Categoria from './pages/Categoria.jsx'
import Producto from './pages/Producto.jsx'
import Legal from './pages/Legal.jsx'
import Bolsa from './pages/Bolsa.jsx'

const Admin = lazy(() => import('./pages/Admin.jsx'))

export default function App() {
  useReveal()
  const r = useRoute()

  // al cambiar de página: arriba del todo; en la principal con ancla, ir a esa sección
  useEffect(() => {
    if (r.view === 'home' && r.hash && r.hash !== '#top') {
      const t = setTimeout(() => document.querySelector(r.hash)?.scrollIntoView(), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [r.view, r.cat, r.id, r.hash])

  if (r.cat === 'admin') {
    return (
      <Suspense fallback={null}>
        <Admin />
      </Suspense>
    )
  }

  return (
    <>
      <GoldDefs />
      <Fondo />
      <a className="skip" href="#colecciones">
        Saltar al contenido
      </a>
      <Header />
      <main>
        {r.view === 'home' && (
          <>
            <Hero />
            <Materiales />
            <Colecciones />
            <Destacadas />
            <Regalos />
            <Nosotros />
            <Ubicacion />
          </>
        )}
        {r.cat === 'legal' ? (
          <Legal id={r.id} />
        ) : r.cat === 'bolsa' ? (
          <Bolsa />
        ) : (
          <>
            {r.view === 'cat' && <Categoria key={r.cat} cat={r.cat} />}
            {r.view === 'prod' && <Producto key={`${r.cat}/${r.id}`} cat={r.cat} id={r.id} />}
          </>
        )}
      </main>
      <Beneficios />
      <Footer />
    </>
  )
}
