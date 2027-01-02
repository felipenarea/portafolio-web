// Todas las direcciones del sitio (D50). De aquí salen las rutas, el HTML que se
// genera al compilar y el cambio de idioma. Una página nueva se agrega aquí.
export const langs = ['es', 'en'] as const
export type Lang = (typeof langs)[number]

export const pageUrls = {
  home: { es: '', en: '' },
  projects: { es: 'proyectos', en: 'projects' },
  buildingCodeCase: { es: 'proyectos/lenguaje-de-normas', en: 'projects/building-code-language' },
  freebreathCase: { es: 'proyectos/freebreath', en: 'projects/freebreath' },
  siteCase: { es: 'proyectos/este-sitio', en: 'projects/this-site' },
  stack: { es: 'stack', en: 'stack' },
  experience: { es: 'trayectoria', en: 'experience' },
  howIWork: { es: 'como-trabajo', en: 'how-i-work' },
  services: { es: 'servicios', en: 'services' },
  about: { es: 'sobre-mi', en: 'about' },
  contact: { es: 'contacto', en: 'contact' },
  privacy: { es: 'privacidad', en: 'privacy' },
  terms: { es: 'terminos', en: 'terms' },
} satisfies Record<string, Record<Lang, string>>

export type PageId = keyof typeof pageUrls
export const pageIds = Object.keys(pageUrls) as PageId[]

/** Dirección de una página, siempre con `/` final: urlFor('stack', 'es') → '/es/stack/' */
export function urlFor(page: PageId, lang: Lang): string {
  const name = pageUrls[page][lang]
  return name ? `/${lang}/${name}/` : `/${lang}/`
}

/** Idioma de una dirección. Fuera de `/es/` se usa inglés. */
export function langFromUrl(url: string): Lang {
  return url.split('/')[1] === 'es' ? 'es' : 'en'
}

/** Página de una dirección, con o sin `/` final. `undefined` si no existe. */
export function pageFromUrl(url: string): PageId | undefined {
  const clean = url.replace(/\/?$/, '/')
  return pageIds.find((page) => langs.some((lang) => urlFor(page, lang) === clean))
}

/** Dirección de la misma página en otro idioma. La usa el selector ES / EN. */
export function urlInLanguage(url: string, lang: Lang): string {
  // Las direcciones están traducidas: se pasa por el nombre interno de la página.
  // Si la dirección no existe (404), se va al inicio del otro idioma.
  const page = pageFromUrl(url) ?? 'home'
  return urlFor(page, lang)
}
