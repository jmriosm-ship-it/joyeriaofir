import { useSyncExternalStore } from 'react'

// La bolsa del visitante: se guarda en su navegador. Cada línea: { k: 'categoria/id', n: cantidad, nota }
const LLAVE = 'ofir-bolsa'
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
const poner = (nueva) => {
  lista = nueva
  try {
    localStorage.setItem(LLAVE, JSON.stringify(lista))
  } catch {
    /* sin espacio: queda solo en esta visita */
  }
  oyentes.forEach((f) => f())
}

export const useBolsa = () => useSyncExternalStore(suscribir, () => lista)

export const enBolsa = (cat, id) => lista.some((x) => x.k === `${cat}/${id}`)
export const agregarABolsa = (cat, id) => {
  const k = `${cat}/${id}`
  poner(lista.some((x) => x.k === k) ? lista.map((x) => (x.k === k ? { ...x, n: Math.min(x.n + 1, 20) } : x)) : [...lista, { k, n: 1, nota: '' }])
}
export const cambiarLinea = (k, cambio) => poner(lista.map((x) => (x.k === k ? { ...x, ...cambio } : x)))
export const quitarDeBolsa = (k) => poner(lista.filter((x) => x.k !== k))
export const vaciarBolsa = () => poner([])
