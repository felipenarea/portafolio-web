import type { MDXComponents } from 'mdx/types'
import { useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import PageIndex from '../components/PageIndex.tsx'
import ResponsiveTable from '../components/ResponsiveTable.tsx'
import Seo from '../components/Seo.tsx'
import Steps from '../components/Steps.tsx'
import { method } from '../content/method/method.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Steps,
  ResponsiveTable,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
}

export default function HowIWork() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, pages } = texts[lang]
  const { default: Body, meta, tableOfContents } = method[lang]

  return (
    <article>
      <Seo title={`${pages.howIWork} · ${brand}`} description={meta.lead} />

      <header className="veil mx-auto max-w-reading py-10">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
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
