import { useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl } from '../lib/urls.ts'

export default function NotFound() {
  const { notFound } = texts[langFromUrl(useLocation().pathname)]

  return (
    <div className="mx-auto max-w-reading py-10">
      <title>{notFound}</title>
      <h1>{notFound}</h1>
    </div>
  )
}
