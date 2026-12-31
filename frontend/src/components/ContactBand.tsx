import { Link, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

// Cierre con degradado, uno de los lugares permitidos (D23).
export default function ContactBand() {
  const lang = langFromUrl(useLocation().pathname)
  const { contactBand } = texts[lang]

  return (
    <div className="reveal my-16 flex flex-wrap items-center justify-between gap-4 rounded-sm bg-brand p-6 text-on-gradient md:p-10">
      <h2>{contactBand.title}</h2>
      <Link viewTransition
        to={urlFor('contact', lang)}
        className="inline-flex min-h-control items-center rounded-full bg-on-gradient px-6 text-gradient-start no-underline hover:text-gradient-start"
      >
        <span className="underline-slide">{contactBand.action}</span>
      </Link>
    </div>
  )
}
