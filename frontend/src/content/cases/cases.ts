import type { MDXContent } from 'mdx/types'
import type { IndexEntry } from '../../components/PageIndex.tsx'
import type { Lang } from '../../lib/urls.ts'
import type { CaseMeta } from './types.ts'

export type CaseFile = { default: MDXContent; meta: CaseMeta; tableOfContents: IndexEntry[] }

// Todos los casos viven en esta carpeta: nombre.es.mdx y nombre.en.mdx.
const files = import.meta.glob<CaseFile>('./*.mdx', { eager: true })

const required = ['page', 'label', 'title', 'summary', 'context', 'year', 'role', 'technologies'] as const

// Orden de la lista: del más nuevo al más antiguo y, en el mismo año, por título.
// Negativo pone `a` antes.
function compareCases(a: CaseFile, b: CaseFile): number {
  return b.meta.year.localeCompare(a.meta.year) || a.meta.title.localeCompare(b.meta.title)
}

function fail(message: string): never {
  // React Router oculta el error al compilar: se escribe antes en la consola.
  console.error(`[casos] ${message}`)
  throw new Error(message)
}

// Si falta un dato o un idioma, se lanza un error. Las páginas se generan al
// compilar, así que la compilación falla y dice qué falta.
function load(lang: Lang): CaseFile[] {
  const other: Lang = lang === 'es' ? 'en' : 'es'

  return Object.entries(files)
    .filter(([file]) => file.endsWith(`.${lang}.mdx`))
    .map(([file, content]) => {
      const pair = file.replace(`.${lang}.mdx`, `.${other}.mdx`)
      if (!(pair in files)) fail(`Falta el archivo ${pair}`)
      for (const key of required) {
        if (!content.meta?.[key]) fail(`Falta "${key}" en ${file}`)
      }
      return content
    })
    .sort(compareCases)
}

export const cases: Record<Lang, CaseFile[]> = { es: load('es'), en: load('en') }
