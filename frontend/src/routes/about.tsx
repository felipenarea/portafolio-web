import type { MDXComponents } from 'mdx/types'
import { useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import PageIndex from '../components/PageIndex.tsx'
import Quote from '../components/Quote.tsx'
import Seo from '../components/Seo.tsx'
import { about } from '../content/about/about.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 text-reading" {...props} />,
  blockquote: Quote,
  a: (props) => <a className="inline-flex min-h-control items-center" {...props} />,
}

export default function About() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand } = texts[lang]
  const { default: Body, meta, tableOfContents } = about[lang]

  return (
    <article>
      <Seo title={`${meta.title} · ${brand}`} description={meta.lead} />

      {/* En columna el símbolo queda arriba del título; desde md, a su derecha. */}
      <header className="veil mx-auto flex max-w-reading flex-col-reverse items-start gap-4 py-10 md:flex-row md:items-center md:justify-between md:gap-10 min-[1200px]:net-header">
        <div>
          <h1>{meta.title}</h1>
          <p className="mt-4 text-reading">{meta.lead}</p>
        </div>
        {/* Decorativo: el nombre ya está en el texto. */}
        <img loading="lazy" src="/logo/simbolo-claro.webp" alt="" width={1024} height={1024} className="size-32 shrink-0 md:size-48 dark:hidden" />
        <img loading="lazy" src="/logo/simbolo-oscuro.webp" alt="" width={1024} height={1024} className="hidden size-32 shrink-0 md:size-48 dark:block" />
      </header>

      {/* Las mismas columnas que Cómo trabajo: índice a un lado y lectura al centro. */}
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
