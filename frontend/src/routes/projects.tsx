import { useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import FeatureCard from '../components/FeatureCard.tsx'
import Seo from '../components/Seo.tsx'
import { cases } from '../content/cases/cases.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

export default function Projects() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, pages, projectsPage } = texts[lang]

  return (
    <>
      <Seo title={`${pages.projects} · ${brand}`} description={projectsPage.lead} />

      <header className="veil mx-auto max-w-reading py-10 min-[1200px]:net-header">
        <h1>{pages.projects}</h1>
        <p className="mt-4 text-reading">{projectsPage.lead}</p>
      </header>

      {/* relative: las tarjetas quedan por encima del velo del encabezado. */}
      <ul className="relative grid gap-6 reveal-children">
        {cases[lang].map(({ meta }) => (
          <li key={meta.page}>
            <FeatureCard
              label={meta.label}
              title={meta.title}
              text={meta.teaser ?? meta.summary}
              link={{ to: urlFor(meta.page, lang), text: projectsPage.readCase }}
              figure={meta.figure}
              figureLabel={meta.figureLabel}
            />
          </li>
        ))}
      </ul>

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </>
  )
}
