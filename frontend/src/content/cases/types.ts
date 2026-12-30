import type { PageId } from '../../lib/urls.ts'

/** Datos que cada caso declara al comienzo de su archivo MDX. */
export type CaseMeta = {
  /** Su dirección, definida en lib/urls.ts. */
  page: PageId
  label: string
  title: string
  summary: string
  context: string
  year: string
  role: string
  technologies: string
  /** Texto de la tarjeta, si debe ser distinto del resumen. */
  teaser?: string
  /** Cifra destacada de la tarjeta, y qué mide. */
  figure?: string
  figureLabel?: string
}
