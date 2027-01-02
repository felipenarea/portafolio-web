import type { MDXContent } from 'mdx/types'
import type { IndexEntry } from '../../components/PageIndex.tsx'
import type { Lang } from '../../lib/urls.ts'

type MethodFile = {
  default: MDXContent
  meta: { pageTitle: string; title: string; lead: string; indexLabel: string; indexTitle: string }
  tableOfContents: IndexEntry[]
}

const files = import.meta.glob<MethodFile>('./*.mdx', { eager: true })

export const method: Record<Lang, MethodFile> = { es: files['./method.es.mdx'], en: files['./method.en.mdx'] }
