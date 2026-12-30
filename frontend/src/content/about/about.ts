import type { MDXContent } from 'mdx/types'
import type { Lang } from '../../lib/urls.ts'

type AboutFile = { default: MDXContent; meta: { title: string; lead: string } }

const files = import.meta.glob<AboutFile>('./*.mdx', { eager: true })

export const about: Record<Lang, AboutFile> = { es: files['./about.es.mdx'], en: files['./about.en.mdx'] }
