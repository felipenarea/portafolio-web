import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor, type PageId } from '../lib/urls.ts'
import LanguageSwitch from './LanguageSwitch.tsx'
import ThemeToggle from './ThemeToggle.tsx'

const menuPages: PageId[] = ['projects', 'stack', 'experience', 'howIWork', 'services', 'about']

export default function SiteHeader() {
  const { pathname } = useLocation()
  const lang = langFromUrl(pathname)
  const { brand, header, pages } = texts[lang]

  // Se guarda en qué dirección se abrió: al cambiar de página, el menú se cierra solo.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname

  return (
    <header
      className="sticky top-0 z-10 border-b bg-background"
      onKeyDown={(event) => event.key === 'Escape' && setOpenedAt(null)}
    >
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:p-4">
        {header.skip}
      </a>
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-4 px-6 py-4">
        <Link to={urlFor('home', lang)} className="mr-auto inline-flex min-h-control items-center text-foreground no-underline">
          {brand}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenedAt(open ? null : pathname)}
          className="min-h-control cursor-pointer rounded-full border border-input px-4 font-semibold hover:bg-card lg:hidden"
        >
          {header.menu}
        </button>
        <nav
          id="menu"
          aria-label={header.nav}
          className={`${open ? 'flex' : 'hidden'} basis-full flex-col gap-4 pt-4 lg:flex lg:basis-auto lg:flex-row lg:items-center lg:pt-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-4">
            {menuPages.map((page) => (
              <li key={page} className="border-b lg:border-b-0">
                <NavLink
                  to={urlFor(page, lang)}
                  className="flex min-h-control items-center text-foreground no-underline aria-[current=page]:text-link"
                >
                  <span className="underline-slide">{pages[page]}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
          <Link
            to={urlFor('contact', lang)}
            className="inline-flex min-h-control items-center justify-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground"
          >
            <span className="underline-slide">{pages.contact}</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
