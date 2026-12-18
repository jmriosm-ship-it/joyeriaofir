// Datos vivos de la tienda: categorías, productos y configuración.
// - Con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (archivo .env) se leen y guardan en Supabase.
// - Sin ellas funciona en MODO DEMO: se guarda solo en este navegador (localStorage).
// Si no hay nada guardado, se parte de los datos de ejemplo de catalog.js y site.js.
import { useMemo, useSyncExternalStore } from 'react'
import { CATEGORIAS } from './catalog.js'
import { LOCAL, WHATSAPP } from '../config/site.js'

const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
export const MODO = URL && KEY ? 'supabase' : 'demo'
const LLAVE = 'ofir-tienda-v1'

// ---------- Semilla (datos de ejemplo) ----------
const horarioTexto = (LOCAL.horario ?? []).map(([d, h]) => `${d}: ${h}`).join('\n')

export const CONFIG_BASE = {
  whatsapp: WHATSAPP,
  telefono: LOCAL.telefono,
  correo: LOCAL.correo,
  instagram: LOCAL.instagram,
  nit: LOCAL.nit,
  direccion: LOCAL.direccion,
  ciudad: LOCAL.ciudad,
  horario: horarioTexto,
  enlace: LOCAL.enlace,
  foto: '',
  // Lo que cuesta tejer una manilla: se suma una vez a cada manilla
  tejido: '10000',
}

const semilla = () => ({
  categorias: [],
  productos: [],
  config: { ...CONFIG_BASE },
})

// ---------- Estado ----------
const leerLocal = () => {
  try {
    const t = JSON.parse(localStorage.getItem(LLAVE))
    return t?.productos ? { ...t, config: { ...CONFIG_BASE, ...t.config } } : null
  } catch {
    return null
  }
}

let estado = { ...(MODO === 'demo' ? leerLocal() : null) ?? semilla(), cargando: MODO === 'supabase', error: null }
const oyentes = new Set()
const suscribir = (f) => {
  oyentes.add(f)
  return () => oyentes.delete(f)
}
const poner = (parcial) => {
  estado = { ...estado, ...parcial }
  if (MODO === 'demo') {
    try {
      localStorage.setItem(LLAVE, JSON.stringify({ categorias: estado.categorias, productos: estado.productos, config: estado.config }))
    } catch {
      estado = { ...estado, error: 'No hay espacio para guardar más fotos en modo demo.' }
    }
  }
  oyentes.forEach((f) => f())
}

export const useTienda = () => useSyncExternalStore(suscribir, () => estado)

// Catálogo listo para la página pública (solo lo visible)
export function useCatalogo() {
  const t = useTienda()
  return useMemo(() => {
    const categorias = t.categorias.filter((c) => c.visible).sort((a, b) => a.orden - b.orden)
    const porCat = Object.fromEntries(
      categorias.map((c) => [
        c.id,
        {
          nombre: c.nombre,
          texto: c.texto,
          foto: c.foto || null,
          medida: CATEGORIAS[c.id]?.medida ?? null,
          items: t.productos.filter((p) => p.categoria === c.id && p.visible).sort((a, b) => a.orden - b.orden),
        },
      ]),
    )
    const c = t.config
    const local = {
      direccion: c.direccion,
      ciudad: c.ciudad,
      telefono: c.telefono,
      horario: c.horario,
      enlace: c.enlace,
      instagram: c.instagram,
      correo: c.correo,
      nit: c.nit,
      foto: c.foto,
    }
    return { categorias, porCat, local, whatsapp: c.whatsapp, tejido: Number(c.tejido) || 0 }
  }, [t.categorias, t.productos, t.config])
}

export const formatoPrecio = (n) => (n ? `$ ${Number(n).toLocaleString('es-CO')}` : '')

// Pesos y precios de una pieza que se vende por gramos: [{ g: 3, precio: 10000000 }, ...]
export const variantesDe = (p) =>
  (p?.variantes ?? [])
    .filter((v) => Number(v?.g) > 0 && Number(v?.precio) > 0)
    .map((v) => ({ g: Number(v.g), precio: Number(v.precio) }))
    .sort((a, b) => a.g - b.g)
// Los relojes no se venden por gramos; el resto (anillos, collares, aretes...) sí
export const vendePorGramos = (cat) => !/reloj/i.test(`${cat?.id ?? ''} ${cat?.nombre ?? ''}`)
// Modelos de una manilla (los nombra quien administra, hasta 10). La forma dice cómo se arma y se cobra:
// cantidad = un solo número, de 1 a 14 balines · lados = centro + lados · graduado = centro, intermedios y extremos
export const FORMAS = [
  { id: 'cantidad', nombre: 'Un solo número, de 1 a 14 balines' },
  { id: 'lados', nombre: 'Centro y lados (1 a 3 balines a cada lado)' },
  { id: 'graduado', nombre: 'Graduado: centro, intermedios y extremos' },
]
export const modelosDe = (p) =>
  (p?.modelos ?? [])
    .filter((m) => String(m?.nombre ?? '').trim())
    .slice(0, 10)
    .map((m) => ({ nombre: String(m.nombre).trim(), forma: FORMAS.some((f) => f.id === m.forma) ? m.forma : 'cantidad' }))
// Tipos de balín (por ejemplo liso o diamantado): solo para escoger, no cambian el precio
export const tiposDe = (p) => (p?.tipos ?? []).map((t) => String(t ?? '').trim()).filter(Boolean)
// Colores de una pieza: [{ nombre: 'Rosado', hex: '#f4a6c1' }, ...]
export const coloresDe = (p) => (p?.colores ?? []).filter((c) => String(c?.nombre ?? '').trim()).map((c) => ({ nombre: String(c.nombre).trim(), hex: c.hex || '#cccccc' }))
export const etiquetaGramos = (g) => `${String(g).replace('.', ',')} g`

// Qué se elige en cada categoría: las manillas se venden por balines (1 a 12); lo demás, por gramos
export const unidadDe = (cat) => {
  if (/manilla/i.test(`${cat?.id ?? ''} ${cat?.nombre ?? ''}`)) {
    return {
      balines: true,
      max: 12,
      maxCantidad: 14,
      elige: 'Elige el número de balín',
      titulo: 'Números de balín y precios (manillas)',
      campo: 'Número de balín',
      precioCampo: 'Precio por balín (COP)',
      ejemplo: 'Ej. 8',
      crear: 'Crear números del 1 al 12',
      decimal: false,
      etiqueta: (n) => `Nº ${n}`,
    }
  }
  return {
    balines: false,
    max: 10,
    elige: 'Elige el peso',
    titulo: 'Pesos y precios (si se vende por gramos)',
    campo: 'Gramos',
    ejemplo: 'Ej. 3',
    crear: 'Crear de 1 a 10 g',
    decimal: true,
    etiqueta: etiquetaGramos,
  }
}
// Lo que se ve en tarjetas y listas: el precio, o "Desde $X" si tiene pesos
export const textoPrecio = (p) => {
  const v = variantesDe(p)
  return v.length ? `Desde ${formatoPrecio(Math.min(...v.map((x) => x.precio)))}` : formatoPrecio(p?.precio)
}

// ---------- Supabase (carga perezosa: la página pública no lo descarga sin llaves) ----------
let cliente
export async function supabase() {
  if (MODO !== 'supabase') return null
  if (!cliente) {
    const { createClient } = await import('@supabase/supabase-js')
    cliente = createClient(URL, KEY)
  }
  return cliente
}

export async function cargar() {
  if (MODO !== 'supabase') return
  try {
    const sb = await supabase()
    const [c, p, g] = await Promise.all([
      sb.from('categorias').select('*').order('orden'),
      sb.from('productos').select('*').order('orden'),
      sb.from('config').select('datos').eq('id', 1).maybeSingle(),
    ])
    const fallo = c.error || p.error || g.error
    if (fallo) throw fallo
    const vacio = c.data.length === 0 && p.data.length === 0
    poner({
      categorias: vacio ? estado.categorias : c.data,
      productos: vacio ? estado.productos : p.data,
      config: { ...CONFIG_BASE, ...(g.data?.datos ?? {}) },
      baseVacia: vacio,
      cargando: false,
      error: null,
    })
  } catch (e) {
    poner({ cargando: false, error: `No se pudo leer la base de datos: ${e.message}` })
  }
}
if (MODO === 'supabase') cargar()

// ---------- Acciones del panel ----------
const reemplazar = (lista, item) => (lista.some((x) => x.id === item.id) ? lista.map((x) => (x.id === item.id ? item : x)) : [...lista, item])

export async function guardarProducto(p) {
  const fila = { ...p, precio: p.precio ? Number(p.precio) : null }
  // Si la base aún no tiene la columna de pesos y no hay pesos, no se envía el campo
  const conocido = estado.productos.find((x) => x.id === p.id)
  if (!fila.variantes?.length && !(conocido && 'variantes' in conocido)) delete fila.variantes
  for (const campo of ['colores', 'modelos', 'tipos']) {
    if (!fila[campo]?.length && !(conocido && campo in conocido)) delete fila[campo]
  }
  if (MODO === 'supabase') {
    const { error } = await (await supabase()).from('productos').upsert(fila)
    if (error) throw error
  }
  poner({ productos: reemplazar(estado.productos, fila) })
}

export async function borrarProducto(id) {
  if (MODO === 'supabase') {
    const { error } = await (await supabase()).from('productos').delete().eq('id', id)
    if (error) throw error
  }
  poner({ productos: estado.productos.filter((x) => x.id !== id) })
}

export async function guardarCategorias(lista) {
  if (MODO === 'supabase') {
    const sb = await supabase()
    const quitar = estado.categorias.filter((c) => !lista.some((x) => x.id === c.id)).map((c) => c.id)
    if (quitar.length) {
      const { error } = await sb.from('categorias').delete().in('id', quitar)
      if (error) throw error
    }
    const { error } = await sb.from('categorias').upsert(lista)
    if (error) throw error
  }
  poner({ categorias: lista })
}

export async function guardarConfig(c) {
  if (MODO === 'supabase') {
    const { error } = await (await supabase()).from('config').upsert({ id: 1, datos: c })
    if (error) throw error
  }
  poner({ config: c })
}

// Sube los datos de ejemplo a una base vacía
export async function importarEjemplo() {
  const s = semilla()
  const sb = await supabase()
  for (const [tabla, filas] of [['categorias', s.categorias], ['productos', s.productos]]) {
    const { error } = await sb.from(tabla).upsert(filas)
    if (error) throw error
  }
  const { error } = await sb.from('config').upsert({ id: 1, datos: s.config })
  if (error) throw error
  poner({ ...s, baseVacia: false })
}

// Reduce la foto antes de guardarla (más rápida y ocupa menos)
function reducir(archivo, lado, calidad) {
  return new Promise((ok, mal) => {
    const img = new Image()
    const u = globalThis.URL.createObjectURL(archivo)
    img.onload = () => {
      const k = Math.min(1, lado / Math.max(img.width, img.height))
      const cv = document.createElement('canvas')
      cv.width = Math.round(img.width * k)
      cv.height = Math.round(img.height * k)
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height)
      globalThis.URL.revokeObjectURL(u)
      cv.toBlob((b) => (b ? ok(b) : mal(new Error('No se pudo procesar la foto'))), 'image/jpeg', calidad)
    }
    img.onerror = () => mal(new Error('Ese archivo no es una imagen'))
    img.src = u
  })
}

// Devuelve la dirección de la foto ya guardada
export async function subirFoto(archivo) {
  if (MODO === 'supabase') {
    const blob = await reducir(archivo, 1400, 0.85)
    const sb = await supabase()
    const ruta = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`
    const { error } = await sb.storage.from('fotos').upload(ruta, blob, { contentType: 'image/jpeg' })
    if (error) throw error
    return sb.storage.from('fotos').getPublicUrl(ruta).data.publicUrl
  }
  const blob = await reducir(archivo, 800, 0.75)
  return new Promise((ok) => {
    const r = new FileReader()
    r.onload = () => ok(r.result)
    r.readAsDataURL(blob)
  })
}

export const nuevoId = (nombre) =>
  `${nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'pieza'}-${Math.random().toString(36).slice(2, 6)}`

export function restablecerDemo() {
  localStorage.removeItem(LLAVE)
  poner({ ...semilla() })
}
