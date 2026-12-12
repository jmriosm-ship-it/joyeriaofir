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

export const DESTACADAS = [
  {
    id: 'anillos',
    nombre: 'Solitario Alba',
    texto: 'Un diamante central sobre una banda delgada de oro. Es la pieza para decir lo importante sin gritarlo.',
    detalle: ['Oro amarillo', 'Diamante central', 'Tallas del 5 al 9'],
  },
  {
    id: 'collares',
    nombre: 'Collar Luna',
    texto:
      'Cadena fina con una perla suspendida. Se lleva sola a diario o junto a otras cadenas en una noche especial.',
    detalle: ['Oro amarillo', 'Perla cultivada', 'Largo ajustable'],
  },
]

export const SERVICIOS = [
  { titulo: 'Grabado a tu medida', texto: 'Una fecha, un nombre o unas iniciales dentro de la pieza.' },
  { titulo: 'Empaque de regalo', texto: 'Cada joya viaja en su estuche, lista para entregar.' },
  { titulo: 'Asesoría por mensaje', texto: 'Te ayudamos a elegir talla, largo y metal sin presiones.' },
]

// Anillos de ejemplo (nombres y materiales de muestra: reemplazar por el catálogo real).
export const ANILLOS = [
  // De prueba, con fotos del Instagram de la joyería
  { id: 'anillo-grados', nombre: 'Anillo de grado', tipo: 'De grado', metal: 'Oro 18k', nota: 'Personalizado con tu nombre, promoción y colores favoritos.' },
  { id: 'anillo-ancho', nombre: 'Anillo ancho con piedras', tipo: 'Con piedras', metal: 'Oro 18k', nota: 'Pieza de prueba: falta la descripción de la joyería.' },
  { id: 'anillo-solitario', nombre: 'Solitario delgado', tipo: 'Solitarios', metal: 'Oro 18k', nota: 'Pieza de prueba: falta la descripción de la joyería.' },
  { id: 'alba', nombre: 'Solitario Alba', tipo: 'Solitarios', metal: 'Oro amarillo', nota: 'Diamante central sobre banda delgada.' },
  { id: 'luna', nombre: 'Alianza Luna', tipo: 'Alianzas', metal: 'Oro amarillo', nota: 'Banda lisa, de uso diario.' },
  { id: 'brisa', nombre: 'Solitario Brisa', tipo: 'Solitarios', metal: 'Plata 925', nota: 'Línea limpia con una sola piedra.' },
  { id: 'nube', nombre: 'Alianza Nube', tipo: 'Alianzas', metal: 'Plata 925', nota: 'Perfil suave, cómoda para todo el día.' },
  { id: 'aurora', nombre: 'Anillo Aurora', tipo: 'Con piedras', metal: 'Oro rosa', nota: 'Tres piedras en línea.' },
  { id: 'cielo', nombre: 'Anillo Cielo', tipo: 'Con piedras', metal: 'Oro amarillo', nota: 'Halo de pequeñas piedras.' },
]

const p = (id, nombre, tipo, metal, nota) => ({ id, nombre, tipo, metal, nota })

// Piezas de ejemplo (nombres y materiales de muestra: reemplazar por el catálogo real).
const ARETES = [
  p('gota', 'Aretes Gota', 'Gotas', 'Oro amarillo', 'Caída suave con una piedra al centro.'),
  p('argolla', 'Argollas Clásicas', 'Argollas', 'Oro amarillo', 'Argolla fina de uso diario.'),
  p('topo', 'Topos Brillo', 'Topos', 'Plata 925', 'Un solo punto de luz, discretos.'),
  p('perla', 'Aretes Perla', 'Gotas', 'Plata 925', 'Perla cultivada sobre base lisa.'),
  p('rocio', 'Aretes Rocío', 'Con piedras', 'Oro rosa', 'Pequeñas piedras en línea.'),
  p('sol', 'Argollas Sol', 'Argollas', 'Oro rosa', 'Perfil redondeado y ligero.'),
]
const COLLARES = [
  p('hilo', 'Collar Hilo', 'Cadenas', 'Oro amarillo', 'Cadena fina con cierre de mosquetón.'),
  p('estrella', 'Collar Estrella', 'Dijes', 'Oro amarillo', 'Dije pequeño que se lleva a diario.'),
  p('rio', 'Collar Río', 'Cadenas', 'Plata 925', 'Eslabones lisos y pulidos.'),
  p('perlita', 'Collar Perlita', 'Perlas', 'Plata 925', 'Una perla sobre cadena delgada.'),
  p('alma', 'Collar Alma', 'Dijes', 'Oro rosa', 'Dije de corazón, grabable.'),
  p('lazo', 'Collar Lazo', 'Perlas', 'Oro amarillo', 'Hilo de perlas con broche dorado.'),
]
const PULSERAS = [
  p('pulsera-balines', 'Pulsera de balines', 'Tejidas', 'Oro 18k', 'Tejida en hilo rojo con balines en oro 18k.'),
  p('rivera', 'Pulsera Rivière', 'Rivières', 'Oro amarillo', 'Línea continua de piedras.'),
  p('esclava', 'Esclava Clásica', 'Esclavas', 'Oro amarillo', 'Placa lisa para grabar un nombre.'),
  p('cadena', 'Pulsera Cadena', 'Cadenas', 'Plata 925', 'Eslabón fino y ajustable.'),
  p('brote', 'Pulsera Brote', 'Con dijes', 'Plata 925', 'Tres dijes pequeños.'),
  p('rosa', 'Pulsera Rosa', 'Rivières', 'Oro rosa', 'Piedras pequeñas en oro rosa.'),
  p('trama', 'Esclava Trama', 'Esclavas', 'Oro rosa', 'Trama tejida, cómoda y firme.'),
]
const RELOJES = [
  p('clasico', 'Reloj Clásico', 'De vestir', 'Oro amarillo', 'Caja delgada y esfera marfil.'),
  p('noche', 'Reloj Noche', 'De vestir', 'Plata 925', 'Esfera oscura, correa de acero.'),
  p('dia', 'Reloj Día', 'Clásicos', 'Oro amarillo', 'Esfera con numeración romana.'),
  p('brillo', 'Reloj Brillo', 'Con piedras', 'Oro rosa', 'Bisel con pequeñas piedras.'),
  p('lino', 'Reloj Lino', 'Clásicos', 'Plata 925', 'Líneas simples, uso diario.'),
  p('aro', 'Reloj Aro', 'Clásicos', 'Oro rosa', 'Caja redonda y brazalete fino.'),
]

// Categorías con página propia. Las que no estén aquí muestran "Próximamente".
export const CATEGORIAS = {
  anillos: {
    nombre: 'Anillos',
    texto: 'Solitarios, alianzas y piezas con piedras, en oro y plata.',
    items: ANILLOS,
    medida: { etiqueta: 'Talla', opciones: ['5', '6', '7', '8', '9'], guia: 'Del 5 al 9' },
  },
  aretes: {
    nombre: 'Aretes',
    texto: 'Gotas, argollas y topos, en oro y plata.',
    items: ARETES,
    medida: null,
  },
  collares: {
    nombre: 'Collares',
    texto: 'Cadenas finas, dijes y perlas.',
    items: COLLARES,
    medida: { etiqueta: 'Largo', opciones: ['40 cm', '45 cm', '50 cm'], guia: '40, 45 y 50 cm' },
  },
  pulseras: {
    nombre: 'Pulseras',
    texto: 'Rivières, esclavas y cadenas.',
    items: PULSERAS,
    medida: { etiqueta: 'Largo', opciones: ['16 cm', '17 cm', '18 cm', '19 cm'], guia: 'De 16 a 19 cm' },
  },
  relojes: {
    nombre: 'Relojes',
    texto: 'Clásicos y de vestir.',
    items: RELOJES,
    medida: null,
  },
}
