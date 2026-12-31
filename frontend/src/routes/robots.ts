import { siteUrl } from '../lib/links.ts'

// Permite leer todo. No indexar la V1 lo pide el servidor con X-Robots-Tag: si se
// bloqueara aquí, los buscadores no llegarían a leer esa instrucción.
export function loader() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
