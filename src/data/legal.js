// Textos legales (Colombia). BORRADOR: la joyería debe confirmarlos y conviene que los revise un abogado.
// Cada sección: [título, [párrafos o listas]]. Un arreglo dentro de los párrafos se muestra como lista.
import { LOCAL } from '../config/site.js'

export const ACTUALIZADO = '7 de diciembre de 2026'

// Los datos del negocio vienen del panel (Configuración); si no hay, los de src/config/site.js.
export const crearLegales = (LOCAL) => {
const quien = `Joyería Ofir, NIT ${LOCAL.nit}, con domicilio en ${LOCAL.direccion}, ${LOCAL.ciudad}, Colombia`
const contacto = `Correo: ${LOCAL.correo}. WhatsApp: ${LOCAL.telefono}. Dirección: ${LOCAL.direccion}, ${LOCAL.ciudad}.`

  return [
  {
    id: 'privacidad',
    titulo: 'Política de privacidad y tratamiento de datos',
    corto: 'Privacidad y datos',
    secciones: [
      ['Responsable del tratamiento', [`${quien}.`, contacto]],
      ['Marco legal', ['Esta política cumple la Ley 1581 de 2012, el Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y las demás normas colombianas sobre protección de datos personales.']],
      ['Qué datos tratamos', [
        'Esta página no tiene registro de usuarios ni formularios y no guarda tus datos. Recibimos datos cuando nos escribes por WhatsApp, correo o Instagram, o cuando compras:',
        ['Nombre y número de teléfono.', 'Dirección, ciudad y datos de quien recibe el envío.', 'Documento de identidad, si se requiere para la factura.', 'Soportes de pago.', 'Datos para personalizar una pieza, como nombres, fechas o medidas.'],
        'No pedimos datos sensibles.',
      ]],
      ['Para qué los usamos', [
        ['Atender consultas y cotizaciones.', 'Preparar, cobrar, entregar y facturar tu pedido.', 'Dar garantía, cambios y servicio posventa.', 'Cumplir obligaciones legales, contables y tributarias.', 'Enviarte novedades o promociones, solo si lo autorizas.'],
      ]],
      ['Autorización', ['Al escribirnos o comprar y entregarnos tus datos, autorizas su tratamiento para las finalidades anteriores. Puedes revocar la autorización cuando quieras, salvo que debamos conservar los datos por una obligación legal o contractual.']],
      ['Tus derechos', [
        ['Conocer, actualizar y rectificar tus datos.', 'Pedir prueba de la autorización que diste.', 'Saber qué uso se les ha dado.', 'Revocar la autorización o pedir que se supriman, cuando proceda.', 'Acceder gratis a tus datos.', 'Presentar quejas ante la Superintendencia de Industria y Comercio (SIC).'],
      ]],
      ['Cómo ejercerlos', [
        `Escríbenos a ${LOCAL.correo} con tu nombre, número de documento, un medio de respuesta y lo que solicitas.`,
        'Las consultas se responden en máximo 10 días hábiles, ampliables en 5. Los reclamos, en máximo 15 días hábiles, ampliables en 8. Si hace falta ampliar el plazo, te informaremos el motivo.',
      ]],
      ['Con quién se comparten', [
        'No vendemos tus datos. Solo se comparten lo necesario con transportadoras, entidades de pago y autoridades que lo exijan según la ley.',
        'WhatsApp, Instagram, Google Maps y las entidades de pago son servicios de terceros con sus propias políticas.',
      ]],
      ['Cookies y servicios externos', [
        'Esta página no usa cookies propias ni herramientas de analítica o publicidad.',
        'Las tipografías se cargan desde Google Fonts, por lo que Google recibe datos técnicos de la conexión, como la dirección IP.',
      ]],
      ['Menores de edad', ['No recogemos de forma intencional datos de menores. Las compras deben hacerlas personas mayores de edad.']],
      ['Seguridad y vigencia', ['Aplicamos medidas razonables para proteger la información. Conservamos los datos mientras sean necesarios para las finalidades descritas o lo exija la ley. Los cambios a esta política se publicarán en esta página.']],
    ],
  },
  {
    id: 'terminos',
    titulo: 'Términos y condiciones',
    corto: 'Términos y condiciones',
    secciones: [
      ['Quiénes somos', [`Esta página pertenece a ${quien}.`, contacto]],
      ['Uso de la página', ['La página es un catálogo. Al usarla aceptas estos términos. No está permitido usarla para fines ilícitos ni intentar alterar su funcionamiento.']],
      ['Cómo se compra', [
        'Los botones «Agregar al carrito» y «Comprar ahora» abren una conversación de WhatsApp. La página no cobra ni confirma pedidos.',
        'La compra se acuerda en el chat: pieza, medida, material, precio, forma de pago, costo y tiempo de envío. El pedido queda en firme cuando la joyería lo confirma.',
      ]],
      ['Productos y precios', [
        'Las fotos e ilustraciones son de referencia. En piezas hechas a mano puede haber pequeñas diferencias de color, peso o tamaño.',
        'La disponibilidad y el precio, en pesos colombianos, son los que se confirmen al momento de la compra. El precio del oro puede cambiar.',
      ]],
      ['Pagos', [
        'Recibimos pagos por Nequi, Bancolombia, Davivienda y Crediservir. Los datos de pago se entregan únicamente por nuestro WhatsApp oficial o en el local.',
        `Antes de pagar, verifica que hablas con el número ${LOCAL.telefono}.`,
      ]],
      ['Envíos', ['Hacemos envíos a todo Colombia. La transportadora, el costo y el plazo se informan antes de que pagues. Al recibir, revisa que el paquete esté en buen estado.']],
      ['Peticiones, quejas y reclamos', [`Escríbenos a ${LOCAL.correo} o al WhatsApp ${LOCAL.telefono}. Como consumidor también puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).`]],
      ['Ley aplicable', ['Estos términos se rigen por las leyes de Colombia, en especial la Ley 1480 de 2011 (Estatuto del Consumidor). Nada en ellos limita los derechos que esa ley te da.']],
    ],
  },
  {
    id: 'garantia',
    titulo: 'Garantía, retracto y devoluciones',
    corto: 'Garantía y devoluciones',
    secciones: [
      ['Garantía legal', [
        'Las piezas tienen la garantía legal de la Ley 1480 de 2011 por calidad, idoneidad y seguridad. El término es el que se informe al momento de la compra; si no se informa, es de un año para productos nuevos, desde la entrega.',
        'La garantía no cubre daños que se demuestre que provienen de mal uso, golpes, contacto con químicos, intervención de terceros o fuerza mayor.',
      ]],
      ['Cómo reclamar la garantía', ['Escríbenos por WhatsApp o visita el local con el comprobante de compra y la pieza, y cuéntanos qué pasó.']],
      ['Derecho de retracto', [
        'Si compraste a distancia (por ejemplo, por WhatsApp con envío), puedes retractarte dentro de los 5 días hábiles siguientes a la entrega.',
        'Debes devolver la pieza sin uso, en las mismas condiciones en que la recibiste; los costos de la devolución corren por tu cuenta. Devolvemos el dinero dentro del plazo máximo que fija la ley.',
        'No aplica en las excepciones del artículo 47 de la Ley 1480, entre ellas las piezas hechas según tus especificaciones o claramente personalizadas (grabados, nombres, medidas especiales) y los bienes de uso personal.',
      ]],
      ['Reversión del pago', [
        'En compras a distancia pagadas con un medio electrónico, puedes pedir la reversión si hubo fraude, no solicitaste la operación, no recibiste el producto, no corresponde a lo pedido o es defectuoso (artículo 51 de la Ley 1480).',
        'Debes presentar la queja al vendedor y avisar a la entidad de pago dentro de los 5 días hábiles siguientes a que conozcas el problema, y devolver el producto cuando corresponda.',
      ]],
    ],
  },
  {
    id: 'derechos',
    titulo: 'Derechos de autor y propiedad intelectual',
    corto: 'Derechos de autor',
    secciones: [
      ['Titularidad', [`El nombre Joyería Ofir, su logo, los textos, fotografías y el diseño de esta página pertenecen a Joyería Ofir o se usan con autorización de sus titulares. Están protegidos por la Ley 23 de 1982, la Decisión Andina 351 de 1993 y las normas de propiedad industrial.`]],
      ['Uso permitido', ['Puedes ver y compartir los enlaces de la página para uso personal. No está permitido copiar, reproducir, modificar o usar con fines comerciales su contenido sin autorización escrita.']],
      ['Marcas de terceros', ['Nequi, Bancolombia, Davivienda, Crediservir, WhatsApp, Instagram y Google Maps son marcas de sus respectivos dueños y se mencionan solo para identificar sus servicios.']],
      ['Reportes', [`Si crees que algún contenido afecta tus derechos, escríbenos a ${LOCAL.correo} y lo revisaremos.`]],
    ],
  },
  ]
}

export const LEGALES = crearLegales(LOCAL)

