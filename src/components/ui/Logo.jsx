import './logo.css'

// Logo de Ofir Joyería en vectores (src/assets/logo.svg, trazado del original).
// Se pinta como máscara, así queda nítido a cualquier tamaño y se puede teñir.
// tono: 'ink' (oscuro) | 'gold' (dorado con degradado)
export default function Logo({ tono = 'ink', className = '' }) {
  return <span className={`logo logo-${tono} ${className}`} role="presentation" />
}
