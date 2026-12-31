import { Link, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'
import LinkedInIcon from './LinkedInIcon.tsx'

const linkedIn = 'https://www.linkedin.com/in/felipe-narea-gago-9b3b81200/'
const linkClass = 'inline-flex min-h-control items-center text-primary-foreground hover:text-primary-foreground active:text-primary-foreground'

export default function SiteFooter() {
  const lang = langFromUrl(useLocation().pathname)
  const { brand, footer, pages } = texts[lang]
  const other = texts[lang === 'es' ? 'en' : 'es']
  // Los logos con texto tienen una copia en inglés.
  const logoLang = lang === 'en' ? '-en' : ''

  return (
    <footer className="bg-primary py-10 text-primary-foreground">
      <div className="mx-auto max-w-page px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="flex flex-col items-center gap-4 self-center md:mr-auto md:self-auto">
            {/* En blanco: el fondo del pie es azul en claro y rojo en oscuro, y el logo a color se pierde. */}
            <img src={`/logo/vertical-oscuro${logoLang}-web.webp`} alt={footer.logoAlt} width={440} height={480} className="h-48 w-auto brightness-0 invert" />
            <p>{footer.location}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6">
            {(['contact', 'privacy', 'terms'] as const).map((page) => (
              <li key={page}>
                <Link to={urlFor(page, lang)} className={linkClass}>
                  <span className="stable-width" data-other={other.pages[page]}>
                    <span>{pages[page]}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <a href={linkedIn} target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn" className={`${linkClass} min-w-control justify-center`}>
                <LinkedInIcon />
              </a>
            </li>
          </ul>
        </div>
        {/* El año se calcula solo; puede diferir del HTML compilado hasta la próxima compilación. */}
        <p className="mt-6 border-t border-primary-foreground/30 pt-6" suppressHydrationWarning>
          {`© ${new Date().getFullYear()} ${brand}. ${footer.rights}`}
        </p>
      </div>
    </footer>
  )
}
