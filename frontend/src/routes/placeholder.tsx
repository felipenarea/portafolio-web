import { useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, pageFromUrl } from '../lib/urls.ts'

// Provisional: muestra solo el título de las páginas que aún no se construyen.
export default function Placeholder() {
  const { pathname } = useLocation()
  const { pages } = texts[langFromUrl(pathname)]
  const title = pages[pageFromUrl(pathname) ?? 'home']

  return (
    <div className="mx-auto max-w-reading py-10">
      <title>{title}</title>
      <h1>{title}</h1>
    </div>
  )
}
