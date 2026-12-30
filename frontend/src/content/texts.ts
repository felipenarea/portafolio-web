import type { Lang } from '../lib/urls.ts'
import { en } from './en.ts'
import { es } from './es.ts'

/** Textos de cada idioma: texts.es, texts.en */
export const texts: Record<Lang, typeof es> = { es, en }
