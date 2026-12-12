// Ilustración de joya según el tipo. Reemplazable por fotografías reales.
import Ring from './Ring.jsx'
import Earrings from './Earrings.jsx'
import Necklace from './Necklace.jsx'
import Bracelet from './Bracelet.jsx'
import Watch from './Watch.jsx'

const PIEZAS = {
  relojes: Watch,
  anillos: Ring,
  aretes: Earrings,
  collares: Necklace,
  pulseras: Bracelet,
}

export default function Piece({ kind }) {
  const Art = PIEZAS[kind] ?? Bracelet
  return <Art />
}
