import { siteIdentity } from '../lib/structured-data.ts'
import type { Lang } from '../lib/urls.ts'

// Datos estructurados: le dicen a Google de quién es el sitio. No se ven en la página.
export default function SiteIdentity({ lang }: { lang: Lang }) {
  // `<` se escapa para que ningún texto pueda cerrar la etiqueta <script>.
  const json = JSON.stringify(siteIdentity(lang)).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
