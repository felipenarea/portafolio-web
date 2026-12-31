import type { MDXComponents } from 'mdx/types'
import { useLocation } from 'react-router'
import PageIndex from '../components/PageIndex.tsx'
import ResponsiveTable from '../components/ResponsiveTable.tsx'
import Seo from '../components/Seo.tsx'
import { legal, type LegalPage } from '../content/legal/legal.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

const mdxStyles: MDXComponents = {
  ResponsiveTable,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
}

// Privacidad y Términos comparten forma: solo cambia el texto.
export default function Legal() {
  const { pathname } = useLocation()
  const lang = langFromUrl(pathname)
  const page: LegalPage = pathname.startsWith(urlFor('terms', lang).replace(/\/$/, '')) ? 'terms' : 'privacy'
  const { brand } = texts[lang]
  const { default: Body, meta, tableOfContents } = legal[page][lang]

  return (
    <article>
      <Seo title={`${meta.title} · ${brand}`} description={meta.lead} />

      <header className="veil mx-auto max-w-reading py-10">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
        <p className="mt-4 text-muted-foreground">{meta.version}</p>
      </header>

      <div className="relative mx-auto mt-10 grid max-w-reading gap-10 lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,var(--container-reading))_minmax(0,1fr)]">
        <PageIndex label={meta.indexLabel} title={meta.indexTitle} entries={tableOfContents} />
        <div>
          <Body components={mdxStyles} />
        </div>
      </div>
    </article>
  )
}
