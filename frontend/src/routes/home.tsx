import {
  Banknote, Bot, Briefcase, Building2, ChartSpline, ChevronDown, Clock, Code, Globe,
  HeartPulse, LayoutDashboard, Palette, Sigma, Store, type LucideIcon,
} from 'lucide-react'
import { Link, useLocation } from 'react-router'
import ContactBand from '../components/ContactBand.tsx'
import { NetworkBackground, RulesDrawing } from '../components/HomeArt.tsx'
import HomeCarousel from '../components/HomeCarousel.tsx'
import PageIndex from '../components/PageIndex.tsx'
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

// Un ícono por fila, en el mismo orden que los textos (D67). No son texto: se asignan aquí.
const fieldIcons = [Building2, Banknote, HeartPulse, Store]
const aiIcons = [Bot, LayoutDashboard, ChartSpline, Palette]
const degreeIcons = [Clock, Globe, Code, Sigma, Briefcase]
const iconBox =
  'inline-flex size-10 shrink-0 items-center justify-center rounded-sm border border-link text-link group-hover:bg-link group-hover:text-background motion-safe:transition motion-safe:duration-200 motion-safe:group-hover:scale-110'

// Lista de un nombre y su explicación, separados por una línea.
function TermList({ items, icons }: { items: { name: string; text: string }[]; icons?: LucideIcon[] }) {
  return (
    <dl>
      {items.map(({ name, text }, index) => {
        const Icon = icons?.[index]
        return (
          <div key={name} className={`group ${row} ${Icon ? 'md:grid-cols-[13rem_minmax(0,1fr)] md:items-start' : ''} border-t py-6 first:border-t-0 first:pt-0`}>
            <dt className={`${label} flex flex-col items-start gap-2 md:flex-row md:items-center`}>
              {Icon && (
                <span className={iconBox}>
                  <Icon size={24} aria-hidden="true" />
                </span>
              )}
              {name}
            </dt>
            <dd className={`text-reading ${Icon ? '' : 'md:col-span-3'}`}>{text}</dd>
          </div>
        )
      })}
    </dl>
  )
}

export default function Home() {
  const lang = langFromUrl(useLocation().pathname)
  const { home } = texts[lang]
  const { rules, fields, needs, aiUses, whenAi, withAi, degree } = home
  // El índice sale de los mismos títulos que las secciones.
  const index = Object.entries({ rules, fields, needs, aiUses, whenAi, withAi, degree }).map(([id, { title }]) => ({ id, value: title }))
  const section = (id: string) => ({ id, className: 'mt-16 scroll-mt-24 first:mt-0 reveal-children' })

  return (
    <>
      <Seo title={home.pageTitle} description={home.description} />
      <SiteIdentity lang={lang} />

      <div className="mx-auto max-w-reading">

      {/* Entrada en cascada (D66). El turno 0 es la cabecera y el 5, el carrusel.
          El título y la bajada usan slide: visibles desde el primer cuadro (LCP). */}
      <div className="veil py-10 min-[1200px]:min-h-120 min-[1200px]:py-16 motion-safe:before:animate-appear">
        <p className={`mb-2 ${label} motion-safe:animate-rise motion-safe:stagger-1`}>{home.jobTitle}</p>
        <h1 className="max-w-[14em] motion-safe:animate-slide motion-safe:stagger-2">{home.title}</h1>
        <p className="mt-4 mb-10 max-w-reading text-reading motion-safe:animate-slide motion-safe:stagger-3">{home.lead}</p>
        <div className="flex flex-wrap items-center gap-4 motion-safe:animate-rise motion-safe:stagger-4">
          <Link viewTransition to={urlFor('projects', lang)} className={primaryButton}>
            <span className="underline-slide">{home.seeProjects}</span>
          </Link>
          {cv[lang] ? (
            <a href={cv[lang]} download className={textLink}>
              {home.downloadCv}
            </a>
          ) : (
            <Link viewTransition to={urlFor('experience', lang)} className={textLink}>
              {home.downloadCv}
            </Link>
          )}
        </div>
        <NetworkBackground />
      </div>

      <HomeCarousel lang={lang} />
      </div>

      {/* Las mismas columnas que «Cómo trabajo»: índice a un lado y lectura al centro. */}
      <div className="relative mt-10 with-index">
        <PageIndex label={home.indexLabel} title={home.indexTitle} entries={index} />
        <div>

      <section {...section('rules')}>
        <h2 className="mb-4">{rules.title}</h2>
        <RulesDrawing />
        <p className="text-reading">{rules.text}</p>
        <p className="mt-4 text-reading">{rules.result}</p>
        <p className="mt-4 mb-6 text-reading font-semibold">{rules.closing}</p>
        <Link viewTransition to={urlFor('contact', lang)} className={primaryButton}>
          <span className="underline-slide">{rules.action}</span>
        </Link>
      </section>

      <section {...section('fields')}>
        <h2 className="mb-4">{fields.title}</h2>
        <p className="mb-10 text-reading">{fields.intro}</p>
        <TermList items={fields.items} icons={fieldIcons} />
        <h3 className="mt-6 text-reading font-semibold">{fields.transferTitle}</h3>
        <p className="mt-2 text-reading">{fields.transfer}</p>
        <p className="mt-4 text-reading">{fields.growth}</p>
      </section>

      <section {...section('needs')}>
        <h2 className="mb-4">{needs.title}</h2>
        <p className="mb-10 text-reading">{needs.intro}</p>
        {needs.items.map(({ question, answer }) => (
          // details nativo: parte cerrado, funciona sin JavaScript y la respuesta queda en el HTML.
          <details key={question} className="group border-t">
            <summary className="flex min-h-control cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-reading font-semibold">{question}</h3>
              <ChevronDown size={24} aria-hidden="true" className="shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
            </summary>
            <p className="pb-4 text-reading motion-safe:animate-unfold">{answer}</p>
          </details>
        ))}
        <Link viewTransition to={urlFor('services', lang)} className={textLink}>
          {needs.action}
        </Link>
      </section>

      <section {...section('aiUses')}>
        <h2 className="mb-4">{aiUses.title}</h2>
        <p className="mb-10 text-reading">{aiUses.intro}</p>
        <TermList items={aiUses.items} icons={aiIcons} />
      </section>

      <section {...section('whenAi')}>
        <h2 className="mb-4">{whenAi.title}</h2>
        <p className="mb-10 text-reading">{whenAi.intro}</p>
        <TermList items={whenAi.items} />
      </section>

      <section {...section('withAi')}>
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
        <Link viewTransition to={urlFor('howIWork', lang)} className={textLink}>
          {withAi.action}
        </Link>
      </section>

      <section {...section('degree')}>
        <h2 className="mb-4">{degree.title}</h2>
        <p className="mb-10 text-reading">{degree.text}</p>
        <TermList items={degree.items} icons={degreeIcons} />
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

        </div>
      </div>

      <div className="mx-auto max-w-reading">
        <ContactBand />
      </div>
    </>
  )
}
