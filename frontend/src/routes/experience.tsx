import type { MDXComponents } from 'mdx/types'
import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import Entry from '../components/Entry.tsx'
import Seo from '../components/Seo.tsx'
import { cv } from '../content/cv.ts'
import { experience } from '../content/experience/experience.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Entry,
  h2: (props) => <h2 className="mt-16 mb-2 first:mt-10" {...props} />,
  p: (props) => <p className="mt-2 text-reading" {...props} />,
  // Solo las listas escritas con guiones: un <ul> escrito a mano en el MDX conserva sus clases.
  ul: (props) => <ul className="mt-4 list-disc pl-6 text-reading" {...props} />,
  li: (props) => <li className="mt-2" {...props} />,
  a: ({ href = '', children }) => (
    <Link viewTransition to={href} className="inline-flex min-h-control items-center">
      {children}
    </Link>
  ),
}

export default function Experience() {
  const lang = langFromUrl(useLocation().pathname)
  const { home } = texts[lang]
  const { default: Body, meta } = experience[lang]

  return (
    <article className="mx-auto max-w-reading">
      <Seo title={meta.pageTitle} description={meta.lead} />

      <header className="veil py-10 min-[1200px]:net-header">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
        {cv[lang] && (
          <a href={cv[lang]} download className="mt-6 inline-flex min-h-control items-center">
            {home.downloadCv}
          </a>
        )}
      </header>

      {/* relative: el texto queda por encima del velo del encabezado. */}
      <div className="relative reveal-children">
        <Body components={mdxStyles} />
      </div>

      <ContactBand />
    </article>
  )
}
