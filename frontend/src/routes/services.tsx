import type { MDXComponents } from 'mdx/types'
import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import PageIndex from '../components/PageIndex.tsx'
import ResponsiveTable from '../components/ResponsiveTable.tsx'
import Seo from '../components/Seo.tsx'
import Steps from '../components/Steps.tsx'
import StructuredData from '../components/StructuredData.tsx'
import { services } from '../content/services/services.ts'
import { servicesOffered } from '../lib/structured-data.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Steps,
  ResponsiveTable,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc pl-6 text-reading" {...props} />,
  li: (props) => <li className="mt-2" {...props} />,
  a: ({ href = '', children }) => (
    <Link viewTransition to={href}>
      {children}
    </Link>
  ),
}

export default function Services() {
  const lang = langFromUrl(useLocation().pathname)
  const { default: Body, meta, tableOfContents } = services[lang]

  return (
    <article>
      <Seo title={meta.pageTitle} description={meta.description} />
      <StructuredData data={servicesOffered(lang, meta.offers)} />

      <header className="veil mx-auto max-w-reading py-10 min-[1200px]:net-header">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
        <div className="mt-6">
          <Link viewTransition
            to={`${urlFor('contact', lang)}?motivo=project`}
            className="inline-flex min-h-control items-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground"
          >
            <span className="underline-slide">{meta.contact}</span>
          </Link>
        </div>
      </header>

      {/* Las mismas columnas que un caso: índice a un lado y lectura al centro. */}
      <div className="relative mt-10 with-index">
        <PageIndex label={meta.indexLabel} title={meta.indexTitle} entries={tableOfContents} />
        <div className="reveal-children">
          {/* Lo que se gana y lo poco que se arriesga, antes que todo lo demás (D80). */}
          <dl className="grid gap-x-10 gap-y-6 md:grid-cols-2">
            {meta.promises.map(({ name, text }) => (
              <div key={name} className="border-t pt-4">
                <dt className="font-serif text-subtitle font-medium">{name}</dt>
                <dd className="mt-1 text-reading">{text}</dd>
              </div>
            ))}
          </dl>
          <Body components={mdxStyles} />
        </div>
      </div>

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </article>
  )
}
