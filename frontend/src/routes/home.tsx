import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import HomeCarousel from '../components/HomeCarousel.tsx'
import Seo from '../components/Seo.tsx'
import SiteIdentity from '../components/SiteIdentity.tsx'
import { cv } from '../content/cv.ts'
import { texts } from '../content/texts.ts'
import { degreeAgreements, degreePlan } from '../lib/links.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Fila con una columna angosta a la izquierda; en el teléfono, apilada.
const row = 'grid gap-2 md:grid-cols-4 md:items-baseline md:gap-6'
const label = 'font-semibold text-label-accent'
const textLink = 'inline-flex min-h-control items-center'
const primaryButton =
  'inline-flex min-h-control items-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground'

// Lista de un nombre y su explicación, separados por una línea.
function TermList({ items }: { items: { name: string; text: string }[] }) {
  return (
    <dl>
      {items.map(({ name, text }) => (
        <div key={name} className={`${row} border-t py-6 first:border-t-0 first:pt-0`}>
          <dt className={label}>{name}</dt>
          <dd className="text-reading md:col-span-3">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

export default function Home() {
  const lang = langFromUrl(useLocation().pathname)
  const { home } = texts[lang]
  const { rules, fields, needs, aiUses, whenAi, withAi, degree } = home

  return (
    <div className="mx-auto max-w-reading">
      <Seo title={home.pageTitle} description={home.description} />
      <SiteIdentity lang={lang} />

      <div className="veil py-10">
        <p className={`mb-2 ${label}`}>{home.jobTitle}</p>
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
        <h2 className="mb-4">{rules.title}</h2>
        <p className="text-reading">{rules.text}</p>
        <p className="mt-4 text-reading">{rules.result}</p>
        <p className="mt-4 mb-6 text-reading font-semibold">{rules.closing}</p>
        <Link to={urlFor('contact', lang)} className={primaryButton}>
          <span className="underline-slide">{rules.action}</span>
        </Link>
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{fields.title}</h2>
        <p className="mb-10 text-reading">{fields.intro}</p>
        <TermList items={fields.items} />
        <h3 className="mt-6 text-reading font-semibold">{fields.transferTitle}</h3>
        <p className="mt-2 text-reading">{fields.transfer}</p>
        <p className="mt-4 text-reading">{fields.growth}</p>
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{needs.title}</h2>
        <p className="mb-10 text-reading">{needs.intro}</p>
        {needs.items.map(({ question, answer }) => (
          <div key={question} className="border-t py-4">
            <h3 className="text-reading font-semibold">{question}</h3>
            <p className="mt-1 text-reading">{answer}</p>
          </div>
        ))}
        <Link to={urlFor('services', lang)} className={textLink}>
          {needs.action}
        </Link>
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{aiUses.title}</h2>
        <p className="mb-10 text-reading">{aiUses.intro}</p>
        <TermList items={aiUses.items} />
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{whenAi.title}</h2>
        <p className="mb-10 text-reading">{whenAi.intro}</p>
        <TermList items={whenAi.items} />
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{withAi.title}</h2>
        <p className="text-reading">{withAi.text}</p>
        <ul className="mt-4 list-disc pl-6 text-reading">
          {withAi.items.map(({ name, text }) => (
            <li key={name} className="mt-2">
              <strong>{name}</strong> {text}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-reading">{withAi.proof}</p>
        <Link to={urlFor('howIWork', lang)} className={textLink}>
          {withAi.action}
        </Link>
      </section>

      <section className="mt-16">
        <h2 className="mb-4">{degree.title}</h2>
        <p className="mb-10 text-reading">{degree.text}</p>
        <TermList items={degree.items} />
        <p className="mt-4 text-reading font-semibold">{degree.closing}</p>
        <div className="flex flex-wrap gap-x-6">
          <a href={degreePlan} className={textLink}>
            {degree.source}
          </a>
          <a href={degreeAgreements} className={textLink}>
            {degree.agreements}
          </a>
        </div>
      </section>

      <ContactBand />
    </div>
  )
}
