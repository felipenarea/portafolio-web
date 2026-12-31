import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import HomeCarousel from '../components/HomeCarousel.tsx'
import { cv } from '../content/cv.ts'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Fila con una columna angosta a la izquierda; en el teléfono, apilada.
const row = 'grid gap-2 md:grid-cols-4 md:items-baseline md:gap-6'
const label = 'font-semibold text-label-accent'
const textLink = 'inline-flex min-h-control items-center'
const primaryButton =
  'inline-flex min-h-control items-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground'

export default function Home() {
  const lang = langFromUrl(useLocation().pathname)
  const { home } = texts[lang]
  const { intro, business, degree, current } = home

  return (
    <div className="mx-auto max-w-reading">
      <title>{home.pageTitle}</title>
      <meta name="description" content={home.lead} />

      <div className="veil py-10">
        <h1 className="max-w-[14em]">{home.title}</h1>
        <p className="mt-4 mb-10 max-w-reading text-reading">{home.lead}</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link to={urlFor('projects', lang)} className={primaryButton}>
            <span className="underline-slide">{home.seeProjects}</span>
          </Link>
          {cv[lang] ? (
            <a href={cv[lang]} download className={textLink}>
              {home.downloadCv}
            </a>
          ) : (
            <Link to={urlFor('experience', lang)} className={textLink}>
              {home.downloadCv}
            </Link>
          )}
        </div>
      </div>

      <HomeCarousel lang={lang} />

      <section className="mt-16">
        <h2 className="mb-4 max-w-reading">{intro.title}</h2>
        <p className="max-w-reading text-reading">{intro.text}</p>
        <p className="mt-4 mb-6 max-w-reading text-reading">{intro.example}</p>
        <Link to={urlFor('contact', lang)} className={primaryButton}>
          <span className="underline-slide">{intro.action}</span>
        </Link>
      </section>

      <section className="mt-16">
        <h2 className="mb-6">{business.title}</h2>
        <dl>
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

      <section className="mt-16">
        <h2 className="mb-6">{degree.title}</h2>
        <p className="max-w-reading text-reading">{degree.text}</p>
      </section>

      <section className="mt-16">
        <h2 className="mb-6">{current.title}</h2>
        <p className="max-w-reading text-reading">{current.text}</p>
        <p className="mt-2 text-muted-foreground">{current.date}</p>
      </section>

      <ContactBand />
    </div>
  )
}
