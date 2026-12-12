// Cambia aquí el nombre cuando lo tengas definido.
export const BRAND = 'Ofir'

// Datos del local.
export const LOCAL = {
  direccion: 'Centro Comercial City Gold, Local 113',
  ciudad: 'Ocaña, Norte de Santander',
  telefono: '+57 321 201 9962',
  // Pendiente. Formato: [['Lunes a sábado', '9:00 – 18:00']]. Vacío = no se muestra.
  horario: [],
  // enlace de "Cómo llegar" (Google Maps).
  enlace: 'https://maps.app.goo.gl/TS9evovUnXatBWV66',
  instagram: 'joyeriaofir',
  correo: 'Maryimarquez28@gmail.com',
  nit: '1091592469-1',
}

// WhatsApp de la tienda: solo dígitos con código de país.
export const WHATSAPP = '573212019962'

// Métodos de pago (los números se dan por WhatsApp, no se publican).
// Para usar el logo oficial, guarda el archivo en src/assets/pagos/<id>.svg o .png
export const PAGOS = [
  { id: 'nequi', nombre: 'Nequi', fondo: '#200020', tinta: '#ffffff' },
  { id: 'bancolombia', nombre: 'Bancolombia', fondo: '#fdda24', tinta: '#1f1a14' },
  { id: 'davivienda', nombre: 'Davivienda', fondo: '#d6001c', tinta: '#ffffff' },
  { id: 'crediservir', nombre: 'Crediservir', fondo: '#ffffff', tinta: '#1f1a14' },
]

// Transportadoras entre las que elige el cliente al pedir.
// Los logos están en src/assets/transportadoras/<id>.png; si falta uno se muestra el nombre.
export const TRANSPORTADORAS = [
  { id: 'servientrega', nombre: 'Servientrega' },
  { id: 'coordinadora', nombre: 'Coordinadora' },
  { id: 'interrapidisimo', nombre: 'Interrapidísimo' },
]
