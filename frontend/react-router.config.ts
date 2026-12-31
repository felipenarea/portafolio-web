import type { Config } from '@react-router/dev/config'
import { langs, pageIds, urlFor } from './src/lib/urls.ts'

export default {
  appDirectory: 'src',
  // Sin servidor de React: el resultado son archivos que sirve Caddy.
  ssr: false,
  prerender: ['/', '/sitemap.xml', '/robots.txt', ...langs.flatMap((lang) => pageIds.map((page) => urlFor(page, lang)))],
} satisfies Config
