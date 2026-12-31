import { Link, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, langs, urlInLanguage } from '../lib/urls.ts'

export default function LanguageSwitch() {
  const { pathname } = useLocation()
  const current = langFromUrl(pathname)

  return (
    <ul className="flex gap-2" aria-label={texts[current].header.language}>
      {langs.map((lang) => (
        <li key={lang}>
          <Link viewTransition
            to={urlInLanguage(pathname, lang)}
            lang={lang}
            hrefLang={lang}
            aria-label={texts[lang].languageName}
            aria-current={lang === current ? 'true' : undefined}
            className="inline-flex min-h-control min-w-control items-center justify-center text-foreground no-underline aria-current:text-link aria-current:underline"
          >
            {/* El idioma actual ya va subrayado: solo el otro se anima. */}
            <span className={lang === current ? undefined : 'underline-slide'}>{lang.toUpperCase()}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
