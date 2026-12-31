import type { MDXContent } from 'mdx/types'
import type { IndexEntry } from '../../components/PageIndex.tsx'
import type { Lang } from '../../lib/urls.ts'

type ServicesFile = {
  default: MDXContent
  meta: {
    pageTitle: string
    title: string
    lead: string
    indexLabel: string
    indexTitle: string
    contact: string
    seeGuarantees: string
    guaranteesId: string
  }
  tableOfContents: IndexEntry[]
}

const files = import.meta.glob<ServicesFile>('./*.mdx', { eager: true })

export const services: Record<Lang, ServicesFile> = { es: files['./services.es.mdx'], en: files['./services.en.mdx'] }
