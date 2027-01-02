import { texts } from '../content/texts.ts'
import { linkedIn, siteUrl } from './links.ts'
import { urlFor, type Lang } from './urls.ts'

const personId = `${siteUrl}/#person`

// Temas que el autor domina y puede respaldar con algo publicado en el sitio.
// TODO(human): escribe de 3 a 6 temas en cada idioma, en el mismo orden.
const topics: Record<Lang, string[]> = {
  es: [],
  en: [],
}

/** Quién es el autor y cómo se llama el sitio, en el vocabulario de schema.org. */
export function siteIdentity(lang: Lang) {
  const { brand, home } = texts[lang]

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

/** Qué servicios ofrece el autor. Apunta a la misma persona que declara Inicio. */
export function servicesOffered(lang: Lang, offers: string[]) {
  const { brand, home } = texts[lang]

  return {
    '@context': 'https://schema.org',
    '@graph': offers.map((name) => ({
      '@type': 'Service',
      name,
      url: siteUrl + urlFor('services', lang),
      // Se repiten nombre y título: un buscador puede leer esta página sin haber leído Inicio.
      provider: { '@type': 'Person', '@id': personId, name: brand, jobTitle: home.jobTitle, url: `${siteUrl}/` },
    })),
  }
}
