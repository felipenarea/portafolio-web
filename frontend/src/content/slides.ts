// Tarjetas del carrusel de Inicio, en el orden en que se muestran (D51).
// Los textos de cada una están en es.ts y en.ts, bajo `slides`, con la misma clave.
import type { PageId } from '../lib/urls.ts'
import type { es } from './es.ts'

export type Slide = {
  page: keyof typeof es.slides & PageId
  /** Ruta dentro de public/, de 1200×630 en PNG, JPG o WebP. */
  image?: string
  /** La página aún no tiene contenido: la tarjeta solo se ve en desarrollo. */
  draft?: boolean
}

const all: Slide[] = [
  { page: 'buildingCodeCase' },
  { page: 'projects', image: '/images/tarjetas/prueba-2.png', draft: true },
  { page: 'experience', image: '/images/tarjetas/prueba-3.png', draft: true },
  { page: 'services', image: '/images/tarjetas/prueba-4.png', draft: true },
]

export const slides = all.filter((slide) => import.meta.env.DEV || !slide.draft)
