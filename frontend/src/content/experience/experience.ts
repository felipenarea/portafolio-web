import type { MDXContent } from 'mdx/types'
import type { Lang } from '../../lib/urls.ts'

type ExperienceFile = { default: MDXContent; meta: { pageTitle: string; title: string; lead: string } }

const files = import.meta.glob<ExperienceFile>('./*.mdx', { eager: true })

export const experience: Record<Lang, ExperienceFile> = { es: files['./experience.es.mdx'], en: files['./experience.en.mdx'] }
