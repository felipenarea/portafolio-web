import { Link, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Para quien llega con un enlace roto: dice qué pasó y ofrece por dónde seguir.
export default function NotFound() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, notFoundPage } = texts[lang]

  return (
    <div className="mx-auto max-w-reading py-16 min-[1200px]:net-header">
      <title>{`${notFoundPage.title} · ${brand}`}</title>
      <p className="font-semibold text-label-accent">{notFoundPage.label}</p>
      <h1 className="mt-2">{notFoundPage.title}</h1>
      <p className="mt-4 text-reading">{notFoundPage.lead}</p>
      <div className="mt-6 flex flex-wrap items-center gap-6">
        <Link viewTransition
          to={urlFor('home', lang)}
          className="inline-flex min-h-control items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground active:translate-y-px active:underline motion-reduce:active:translate-y-0"
        >
          <span className="underline-slide">{notFoundPage.home}</span>
        </Link>
        <Link viewTransition to={urlFor('projects', lang)} className="inline-flex min-h-control items-center">
          {notFoundPage.projects}
        </Link>
      </div>
    </div>
  )
}
