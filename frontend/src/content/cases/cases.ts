import type { MDXContent } from 'mdx/types'
import type { IndexEntry } from '../../components/PageIndex.tsx'
import type { Lang } from '../../lib/urls.ts'
import * as buildingCodeEn from './building-code.en.mdx'
import * as buildingCodeEs from './building-code.es.mdx'
import type { CaseMeta } from './types.ts'

type CaseFile = { default: MDXContent; meta: CaseMeta; tableOfContents: IndexEntry[] }

// Record<Lang, …> obliga a tener los dos idiomas: si falta uno, no compila.
export const buildingCode: Record<Lang, CaseFile> = { es: buildingCodeEs, en: buildingCodeEn }
