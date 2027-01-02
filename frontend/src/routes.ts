import { index, route, type RouteConfig } from '@react-router/dev/routes'
import { langs, pageIds, urlFor, type PageId } from './lib/urls.ts'

// Páginas ya construidas. Las demás usan la provisional.
const files: Partial<Record<PageId, string>> = {
  home: 'routes/home.tsx',
  projects: 'routes/projects.tsx',
  stack: 'routes/stack.tsx',
  about: 'routes/about.tsx',
  experience: 'routes/experience.tsx',
  howIWork: 'routes/how-i-work.tsx',
  buildingCodeCase: 'routes/case.tsx',
  freebreathCase: 'routes/case.tsx',
  siteCase: 'routes/case.tsx',
  contact: 'routes/contact.tsx',
  services: 'routes/services.tsx',
  privacy: 'routes/legal.tsx',
  terms: 'routes/legal.tsx',
}

export default [
  index('routes/language-redirect.tsx'),
  ...langs.flatMap((lang) =>
    pageIds.map((page) =>
      route(
        urlFor(page, lang),
        files[page] ?? 'routes/placeholder.tsx',
        { id: `${lang}-${page}` },
      ),
    ),
  ),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('robots.txt', 'routes/robots.ts'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig
