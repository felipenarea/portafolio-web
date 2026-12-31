import { texts } from '../content/texts.ts'
import { linkedIn, siteUrl } from './links.ts'
import type { Lang } from './urls.ts'

// Temas que el autor domina y puede respaldar con algo publicado en el sitio.
// TODO(human): escribe de 3 a 6 temas en cada idioma, en el mismo orden.
const topics: Record<Lang, string[]> = {
  es: [],
  en: [],
}

/** Quién es el autor y cómo se llama el sitio, en el vocabulario de schema.org. */
export function siteIdentity(lang: Lang) {
  const { brand, home } = texts[lang]
  const personId = `${siteUrl}/#person`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: brand,
        url: `${siteUrl}/`,
        inLanguage: ['es', 'en'],
        publisher: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: brand,
        alternateName: 'Felipe Narea Gago',
        url: `${siteUrl}/`,
        jobTitle: home.jobTitle,
        description: home.description,
        address: { '@type': 'PostalAddress', addressLocality: 'Santiago', addressCountry: 'CL' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad Técnica Federico Santa María' },
        knowsLanguage: ['es', 'en'],
        // Una lista vacía no dice nada: se omite.
        ...(topics[lang].length > 0 && { knowsAbout: topics[lang] }),
        sameAs: [linkedIn],
      },
    ],
  }
}
