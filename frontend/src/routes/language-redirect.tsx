import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import Seo from '../components/Seo.tsx'
import SiteIdentity from '../components/SiteIdentity.tsx'
import { texts } from '../content/texts.ts'
import { langs, urlFor, type Lang } from '../lib/urls.ts'

/** Primer idioma del navegador que el sitio tenga; si ninguno, inglés. */
function preferredLang(): Lang {
  const match = navigator.languages
    .map((tag) => tag.slice(0, 2))
    .find((code): code is Lang => langs.includes(code as Lang))
  return match ?? 'en'
}

// La dirección `/`: lleva a /es/ o /en/.
export default function LanguageRedirect() {
  const navigate = useNavigate()

  // navigator no existe al compilar: solo se lee ya en el navegador.
  useEffect(() => {
    navigate(urlFor('home', preferredLang()), { replace: true })
  }, [navigate])

  // Sin JavaScript quedan los dos enlaces.
  return (
    <div className="mx-auto max-w-reading py-10">
      <Seo title={texts.en.home.pageTitle} description={texts.en.home.description} />
      <SiteIdentity lang="en" />
      <ul>
        {langs.map((lang) => (
          <li key={lang}>
            <Link viewTransition to={urlFor('home', lang)} lang={lang}>
              {texts[lang].languageName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
