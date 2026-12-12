// Contenido de ejemplo: edítalo aquí sin tocar los componentes.

export const NAV_LINKS = [
  { label: 'Colecciones', href: '#colecciones' },
  { label: 'Piezas', href: '#piezas' },
  { label: 'Regalos', href: '#regalos' },
  { label: 'Nosotros', href: '#nosotros' },
]

export const MATERIALES = ['Oro amarillo', 'Plata 925', 'Diamantes', 'Perlas cultivadas', 'Relojes', 'Grabado personalizado']

export const COLECCIONES = [
  { id: 'anillos', nombre: 'Anillos', nota: 'Solitarios y alianzas' },
  { id: 'aretes', nombre: 'Aretes', nota: 'Gotas, argollas y topos' },
  { id: 'collares', nombre: 'Collares', nota: 'Cadenas finas y perlas' },
  { id: 'pulseras', nombre: 'Pulseras', nota: 'Rivières y esclavas' },
  { id: 'relojes', nombre: 'Relojes', nota: 'Clásicos y de vestir' },
]

export const SERVICIOS = [
  { titulo: 'Grabado a tu medida', texto: 'Una fecha, un nombre o unas iniciales dentro de la pieza.' },
  { titulo: 'Empaque de regalo', texto: 'Cada joya viaja en su estuche, lista para entregar.' },
  { titulo: 'Asesoría por mensaje', texto: 'Te ayudamos a elegir talla, largo y metal sin presiones.' },
]

// Categorías iniciales y la medida que se elige en cada una (la guía de tallas).
// Los productos ya no viven aquí: se crean en el panel (/#/admin).
export const CATEGORIAS = {
  anillos: {
    texto: 'Solitarios, alianzas y piezas con piedras.',
    medida: { etiqueta: 'Talla', opciones: ['5', '6', '7', '8', '9'], guia: 'Del 5 al 9' },
  },
  aretes: { texto: 'Gotas, argollas y topos.', medida: null },
  collares: {
    texto: 'Cadenas finas, dijes y perlas.',
    medida: { etiqueta: 'Largo', opciones: ['40 cm', '45 cm', '50 cm'], guia: '40, 45 y 50 cm' },
  },
  pulseras: {
    texto: 'Rivières, esclavas y cadenas.',
    medida: { etiqueta: 'Largo', opciones: ['16 cm', '17 cm', '18 cm', '19 cm'], guia: 'De 16 a 19 cm' },
  },
  relojes: { texto: 'Clásicos y de vestir.', medida: null },
}
