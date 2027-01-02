import type { MDXComponents } from 'mdx/types'
import { useLocation } from 'react-router'
import CodeBlock from '../components/CodeBlock.tsx'
import ContactBand from '../components/ContactBand.tsx'
import Figure from '../components/Figure.tsx'
import PageIndex from '../components/PageIndex.tsx'
import Seo from '../components/Seo.tsx'
import { cases } from '../content/cases/cases.ts'
import { technologies } from '../content/technologies.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, pageFromUrl } from '../lib/urls.ts'

// Cómo se ve cada etiqueta que sale del MDX.
const mdxStyles: MDXComponents = {
  Figure,
  h2: (props) => <h2 className="mt-16 mb-4 scroll-mt-24 first:mt-0" {...props} />,
  p: (props) => <p className="mt-4 max-w-reading text-reading" {...props} />,
  table: (props) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left" {...props} />
    </div>
  ),
  th: (props) => <th className="border-b py-4 pr-4 text-left align-top font-semibold" {...props} />,
  td: (props) => <td className="border-b py-4 pr-4 align-top" {...props} />,
  pre: CodeBlock,
}

export default function CasePage() {
  const { pathname } = useLocation()
  const lang = langFromUrl(pathname)
  const { caseFacts, caseIndex } = texts[lang]
  const { default: Body, meta, tableOfContents } = cases[lang].find((item) => item.meta.page === pageFromUrl(pathname))!
  const facts = {
    context: meta.context,
    year: meta.year,
    role: meta.role,
    technologies: meta.technologies.map((id) => technologies[id].name).join(', '),
  }

  return (
    // data-reading enciende la línea de avance de la cabecera.
    <article data-reading>
      <Seo title={meta.title} description={meta.summary} type="article" />

      <header className="veil mx-auto max-w-reading py-6 md:py-10 min-[1200px]:pt-0">
        {/* Solo el título y el resumen van dentro de la red. Su línea inferior pasa
            a una altura fija, así que la ficha empieza debajo, mida lo que mida. */}
        <div className="min-[1200px]:net-header">
          <p className="font-semibold text-label-accent">{meta.label}</p>
          <h1 className="mt-2 max-w-[15em]">{meta.title}</h1>
          <p className="mt-4 max-w-reading text-reading">{meta.summary}</p>
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-6 border-y py-6 md:grid-cols-4 min-[1200px]:mt-0">
          {(['context', 'year', 'role', 'technologies'] as const).map((fact) => (
            <div key={fact}>
              <dt className="text-muted-foreground">{caseFacts[fact]}</dt>
              <dd className="font-semibold">{facts[fact]}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mt-10 with-index">
        <PageIndex label={caseIndex.label} title={caseIndex.title} entries={tableOfContents} />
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
