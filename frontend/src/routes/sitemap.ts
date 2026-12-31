import { siteUrl } from '../lib/links.ts'
import { langs, pageIds, urlFor } from '../lib/urls.ts'

// Mapa del sitio. Se genera al compilar desde urls.ts: una página nueva aparece sola.
export function loader() {
  const urls = langs.flatMap((lang) => pageIds.map((page) => `  <url><loc>${siteUrl}${urlFor(page, lang)}</loc></url>`))
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')

  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
