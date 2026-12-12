import { useEffect, useRef } from 'react'
import './fondo.css'

// Fondo fijo de toda la página: marfil con vetas doradas que respiran, como mármol.
// Decorativo, no recibe clics.
const VETAS = [
  'M-50 120 C 200 60, 320 260, 560 200 S 980 40, 1250 190',
  'M-50 420 C 160 360, 380 520, 620 430 S 1000 300, 1250 460',
  'M-50 700 C 240 640, 420 780, 700 690 S 1040 600, 1250 740',
  'M300 -40 C 380 160, 280 300, 400 480 S 500 760, 560 860',
]

export default function Fondo() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const set = (k, v) => el.style.setProperty(k, v)
    const onMove = (e) => {
      set('--mx', (e.clientX / innerWidth - 0.5).toFixed(3))
      set('--my', (e.clientY / innerHeight - 0.5).toFixed(3))
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => set('--sy', String(scrollY)))
    }
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      removeEventListener('pointermove', onMove)
      removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="fondo" ref={ref} aria-hidden="true">
      <span className="fondo-glow g1" />
      <span className="fondo-glow g2" />
      <span className="fondo-glow g3" />
      <svg className="fondo-veins" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {VETAS.map((d, i) => (
          <path key={i} d={d} style={{ '--d': `${i * -5}s` }} />
        ))}
      </svg>
      <span className="fondo-grain" />
    </div>
  )
}
