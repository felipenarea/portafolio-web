import { siteIdentity } from '../lib/structured-data.ts'
import type { Lang } from '../lib/urls.ts'
import StructuredData from './StructuredData.tsx'

// Le dice a Google de quién es el sitio.
export default function SiteIdentity({ lang }: { lang: Lang }) {
  return <StructuredData data={siteIdentity(lang)} />
}
