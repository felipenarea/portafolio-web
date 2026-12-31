import type { MDXContent } from 'mdx/types'
import type { IndexEntry } from '../../components/PageIndex.tsx'
import type { Lang } from '../../lib/urls.ts'

type LegalFile = {
  default: MDXContent
  meta: {
    title: string
    lead: string
    version: string
    indexLabel: string
    indexTitle: string
  }
  tableOfContents: IndexEntry[]
}

const files = import.meta.glob<LegalFile>('./*.mdx', { eager: true })

export type LegalPage = 'privacy' | 'terms'

export const legal: Record<LegalPage, Record<Lang, LegalFile>> = {
  privacy: { es: files['./privacy.es.mdx'], en: files['./privacy.en.mdx'] },
  terms: { es: files['./terms.es.mdx'], en: files['./terms.en.mdx'] },
}
