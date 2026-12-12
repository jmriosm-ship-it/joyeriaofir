// Datos vivos de la tienda: categorías, productos y configuración.
// - Con VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (archivo .env) se leen y guardan en Supabase.
// - Sin ellas funciona en MODO DEMO: se guarda solo en este navegador (localStorage).
// Si no hay nada guardado, se parte de los datos de ejemplo de catalog.js y site.js.
import { useMemo, useSyncExternalStore } from 'react'
import { COLECCIONES, CATEGORIAS } from './catalog.js'
import { LOCAL, WHATSAPP } from '../config/site.js'

const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
export const MODO = URL && KEY ? 'supabase' : 'demo'
const LLAVE = 'ofir-tienda-v1'

// ---------- Semilla (datos de ejemplo) ----------
// Las fotos de src/assets/productos/<id>.jpg y <id>-2.jpg se asignan a su producto.
const FOTOS = import.meta.glob('../assets/productos/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' })
const fotosDe = (id) =>
  [id, id + '-2'].map((n) => Object.entries(FOTOS).find(([ruta]) => new RegExp('/' + n + '\\.(jpe?g|png|webp)$').test(ruta))?.[1]).filter(Boolean)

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
}

const semilla = () => ({
  categorias: COLECCIONES.map((c, i) => ({
    id: c.id,
    nombre: c.nombre,
    texto: CATEGORIAS[c.id]?.texto ?? c.nota,
    orden: i,
    visible: true,
  })),
  productos: Object.entries(CATEGORIAS).flatMap(([cat, d]) =>
    d.items.map((p, i) => ({
      id: p.id,
      categoria: cat,
      nombre: p.nombre,
      tipo: p.tipo,
      metal: p.metal,
      nota: p.nota,
      precio: null,
      visible: true,
      orden: i,
      fotos: fotosDe(p.id),
    })),
  ),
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
    return { categorias, porCat, local, whatsapp: c.whatsapp }
  }, [t.categorias, t.productos, t.config])
}

export const formatoPrecio = (n) => (n ? `$ ${Number(n).toLocaleString('es-CO')}` : '')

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
