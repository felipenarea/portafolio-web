import type { MDXComponents } from 'mdx/types'
import { useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import PageIndex from '../components/PageIndex.tsx'
import Seo from '../components/Seo.tsx'
import Steps from '../components/Steps.tsx'
import { method } from '../content/method/method.ts'
import { langFromUrl } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Steps,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
  // La cita va en la letra de los títulos y su autor, el último párrafo, en texto secundario.
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-4 border-label-accent pl-6 font-serif [&>p:first-child]:mt-0 [&>p:last-child]:mt-2 [&>p:last-child]:font-sans [&>p:last-child]:text-base [&>p:last-child]:text-muted-foreground"
      {...props}
    />
  ),
}

export default function HowIWork() {
  const lang = langFromUrl(useLocation().pathname)
  const { default: Body, meta, tableOfContents } = method[lang]

  return (
    <article>
      <Seo title={meta.pageTitle} description={meta.lead} />

      <header className="veil mx-auto max-w-reading py-10 min-[1200px]:net-header">
        <h1>{meta.title}</h1>
        <p className="mt-4 text-reading">{meta.lead}</p>
      </header>

      {/* Las mismas columnas que un caso: índice a un lado y lectura al centro. */}
      <div className="relative mt-10 with-index">
        <PageIndex label={meta.indexLabel} title={meta.indexTitle} entries={tableOfContents} />
        <div className="reveal-children">
          <Body components={mdxStyles} />
        </div>
      </div>

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </article>
  )
}
