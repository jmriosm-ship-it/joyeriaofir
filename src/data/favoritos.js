import { useSyncExternalStore } from 'react'

// Favoritos del visitante: se guardan en su navegador como "categoria/id".
const LLAVE = 'ofir-favoritos'
const leer = () => {
  try {
    const v = JSON.parse(localStorage.getItem(LLAVE))
    return Array.isArray(v) ? v : []
  } catch {
    return []
  }
}
let lista = leer()
const oyentes = new Set()
const suscribir = (f) => {
  oyentes.add(f)
  return () => oyentes.delete(f)
}

export const useFavoritos = () => useSyncExternalStore(suscribir, () => lista)

export function alternarFavorito(cat, id) {
  const k = `${cat}/${id}`
  lista = lista.includes(k) ? lista.filter((x) => x !== k) : [...lista, k]
  try {
    localStorage.setItem(LLAVE, JSON.stringify(lista))
  } catch {
    /* sin espacio: queda solo en esta visita */
  }
  oyentes.forEach((f) => f())
}
