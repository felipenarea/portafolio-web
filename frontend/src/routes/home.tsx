import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Fila con una columna angosta a la izquierda; en el teléfono, apilada.
const row = 'grid gap-2 md:grid-cols-4 md:items-baseline md:gap-16'
const label = 'font-semibold text-label-accent'
const textLink = 'inline-flex min-h-control items-center'

export default function Home() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, home } = texts[lang]
  const { mainCase, also, business, degree, current } = home

  return (
    <>
      <title>{brand}</title>

      <div className="veil py-10 md:py-24">
        <h1 className="max-w-[14em]">{home.title}</h1>
        <p className="mt-4 mb-10 max-w-reading text-reading">{home.lead}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link
            to={urlFor('projects', lang)}
            className="inline-flex min-h-control items-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground"
          >
            <span className="underline-slide">{home.seeProjects}</span>
          </Link>
          <Link to={urlFor('experience', lang)} className={textLink}>
            {home.downloadCv}
          </Link>
        </div>
      </div>

      <article className="grid overflow-hidden rounded-sm bg-card md:grid-cols-3">
        <div className="flex flex-col justify-center gap-2 bg-brand p-6 text-on-gradient md:p-10">
          <p className="font-serif text-title">{mainCase.figure}</p>
          <p>{mainCase.figureLabel}</p>
        </div>
        <div className="p-6 md:col-span-2 md:p-10">
          <p className={label}>{mainCase.label}</p>
          <h2 className="mt-2 mb-4">{mainCase.title}</h2>
          <p className="max-w-reading text-reading">{mainCase.text}</p>
          <Link to={urlFor('buildingCodeCase', lang)} className={`${textLink} mt-2`}>
            {mainCase.link}
          </Link>
        </div>
      </article>

      <section className="mt-16 md:mt-24">
        <h2 className="mb-6">{also.title}</h2>
        <div className={row}>
          <p className={label}>{also.label}</p>
          <div className="md:col-span-3">
            <h3 className="font-serif text-subtitle font-medium">{also.heading}</h3>
            <p className="mt-2 max-w-reading text-reading">{also.text}</p>
            <p className="mt-2 text-muted-foreground">{also.meta}</p>
          </div>
        </div>
      </section>

      <section className={`${row} mt-16 md:mt-24`}>
        <h2>{business.title}</h2>
        <dl className="md:col-span-3">
          {[
            [business.construction, business.constructionText],
            [business.retail, business.pending],
            [business.finance, business.pending],
          ].map(([area, text]) => (
            <div key={area} className={`${row} border-t py-6 first:border-t-0 first:pt-0`}>
              <dt className={label}>{area}</dt>
              <dd className="max-w-reading text-reading md:col-span-3">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-16 md:mt-24">
        <h2 className="mb-6">{degree.title}</h2>
        <p className="max-w-reading text-reading">{degree.text}</p>
      </section>

      <section className="mt-16 md:mt-24">
        <h2 className="mb-6">{current.title}</h2>
        <p className="max-w-reading text-reading">{current.text}</p>
        <p className="mt-2 text-muted-foreground">{current.date}</p>
      </section>

      <ContactBand />
    </>
  )
}
