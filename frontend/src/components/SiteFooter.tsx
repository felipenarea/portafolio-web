import { Link, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor } from '../lib/urls.ts'

export default function SiteFooter() {
  const lang = langFromUrl(useLocation().pathname)
  const { footer, pages } = texts[lang]

  return (
    <footer className="border-t py-10">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-4 px-6">
        <p className="mr-auto basis-full sm:basis-auto">{footer.location}</p>
        {(['contact', 'privacy'] as const).map((page) => (
          <Link key={page} to={urlFor(page, lang)} className="inline-flex min-h-control items-center">
            {pages[page]}
          </Link>
        ))}
      </div>
    </footer>
  )
}
