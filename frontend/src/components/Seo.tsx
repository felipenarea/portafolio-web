import { useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { siteUrl } from '../lib/links.ts'
import { langFromUrl, langs, pageFromUrl, urlFor } from '../lib/urls.ts'

// Formato que pide Open Graph: idioma_PAÍS.
const ogLocale = { es: 'es_CL', en: 'en_US' } as const

type Props = { title: string; description: string; type?: 'website' | 'article' }

// Lo que leen buscadores y redes en cada página. React lleva estas etiquetas al <head>.
export default function Seo({ title, description, type = 'website' }: Props) {
  const { pathname } = useLocation()
  const lang = langFromUrl(pathname)
  const isRoot = pathname === '/'
  const page = pageFromUrl(pathname) ?? 'home'
  const url = siteUrl + (isRoot ? '/' : urlFor(page, lang))
  // A quien no lee español ni inglés: la raíz elige idioma; las demás páginas, en inglés (D50).
  const fallback = siteUrl + (page === 'home' ? '/' : urlFor(page, 'en'))

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {langs.map((code) => (
        <link key={code} rel="alternate" hrefLang={code} href={siteUrl + urlFor(page, code)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={fallback} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={texts[lang].brand} />
      <meta property="og:locale" content={ogLocale[lang]} />
      <meta property="og:locale:alternate" content={ogLocale[lang === 'es' ? 'en' : 'es']} />
      {/* Falta og:image, con su ancho, alto y texto alternativo: es la tarea TAR-68. */}
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
