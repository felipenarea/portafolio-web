import type { MDXComponents } from 'mdx/types'
import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import PageIndex from '../components/PageIndex.tsx'
import ResponsiveTable from '../components/ResponsiveTable.tsx'
import Steps from '../components/Steps.tsx'
import { services } from '../content/services/services.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Steps,
  ResponsiveTable,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
}

export default function Services() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, pages } = texts[lang]
  const { default: Body, meta, tableOfContents } = services[lang]

  return (
    <article>
      <title>{`${pages.services} · ${brand}`}</title>
      <meta name="description" content={meta.lead} />

      <header className="veil mx-auto max-w-reading py-10">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <Link
            to={`${urlFor('contact', lang)}?motivo=project`}
            className="inline-flex min-h-control items-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground"
          >
            <span className="underline-slide">{meta.contact}</span>
          </Link>
          <a href={`#${meta.guaranteesId}`} className="inline-flex min-h-control items-center">
            {meta.seeGuarantees}
          </a>
        </div>
      </header>

      {/* Las mismas columnas que un caso: índice a un lado y lectura al centro. */}
      <div className="relative mx-auto mt-10 grid max-w-reading gap-10 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,var(--container-reading))_minmax(0,1fr)]">
        <PageIndex label={meta.indexLabel} title={meta.indexTitle} entries={tableOfContents} />
        <div>
          <Body components={mdxStyles} />
        </div>
      </div>

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </article>
  )
}
