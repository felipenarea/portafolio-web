import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { langFromUrl, urlFor, type PageId } from '../lib/urls.ts'
import LanguageSwitch from './LanguageSwitch.tsx'
import StableLabel from './StableLabel.tsx'
import ThemeToggle from './ThemeToggle.tsx'

const menuPages: PageId[] = ['projects', 'stack', 'experience', 'howIWork', 'services', 'about']

// Una imagen por tema. CSS muestra la que corresponde.
const logos = [
  { theme: 'claro', width: 745, className: 'dark:hidden' },
  { theme: 'oscuro', width: 713, className: 'hidden dark:block' },
]
const logoHover = 'origin-left group-hover:scale-105 group-focus-visible:scale-105 motion-safe:transition-transform motion-safe:duration-300'

export default function SiteHeader() {
  const { pathname } = useLocation()
  const lang = langFromUrl(pathname)
  const { brand, header, pages } = texts[lang]
  const other = texts[lang === 'es' ? 'en' : 'es']
  // Los logos con texto tienen una copia en inglés.
  const logoLang = lang === 'en' ? '-en' : ''

  // Se guarda en qué dirección se abrió: al cambiar de página, el menú se cierra solo.
  const [openedAt, setOpenedAt] = useState<string | null>(null)
  const open = openedAt === pathname
  const menuButton = useRef<HTMLButtonElement>(null)

  const headerRef = useRef<HTMLElement>(null)

  // Tocar o hacer clic fuera de la cabecera cierra el menú. Solo se escucha mientras está abierto.
  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpenedAt(null)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  // Al cerrar con Escape el foco vuelve al botón: si no, queda en un enlace ya oculto.
  const closeMenu = () => {
    if (!open) return
    setOpenedAt(null)
    menuButton.current?.focus()
  }

  return (
    <header
      ref={headerRef}
      // Abre la cascada de entrada. Como no se vuelve a montar, baja solo en la primera carga.
      className="reading-progress sticky top-0 z-10 border-b bg-background motion-safe:animate-drop"
      onKeyDown={(event) => event.key === 'Escape' && closeMenu()}
      // Al salir con Tab el menú se cierra: abierto taparía el elemento con el foco.
      // Sin destino no se cierra: tocar un hueco del menú, o un enlace en Safari, no da el foco a nada.
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpenedAt(null)
      }}
    >
      <a href="#content" className="sr-only focus:not-sr-only focus:block focus:p-4">
        {header.skip}
      </a>
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-4 px-6 py-2 xl:max-w-none">
        {/* El logo toma el espacio que dejan el menú y los botones. */}
        <div className="flex min-w-0 flex-1 basis-0">
          <Link viewTransition to={urlFor('home', lang)} className="group inline-flex min-h-control min-w-0 items-center">
            {/* Con nombre. Entre 1041 y 1199 px no cabe junto al menú abierto y queda solo el símbolo. */}
            <span className="flex min-w-0 lg:max-xl:hidden">
              {logos.map(({ theme, width, className }) => (
                <img key={theme} loading="lazy" src={`/logo/horizontal-${theme}${logoLang}-web.webp`} alt={brand} width={width} height={192} className={`h-14 w-auto max-w-full object-contain object-left md:h-16 ${logoHover} ${className}`} />
              ))}
            </span>
            <span className="hidden lg:max-xl:flex">
              {logos.map(({ theme, className }) => (
                <img key={theme} loading="lazy" src={`/logo/icono-192-${theme}.png`} alt={brand} width={192} height={192} className={`size-16 ${logoHover} ${className}`} />
              ))}
            </span>
          </Link>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpenedAt(open ? null : pathname)}
          className="min-h-control cursor-pointer rounded-full border border-input px-4 font-semibold hover:bg-card lg:hidden"
        >
          <StableLabel text={header.menu} other={other.header.menu} />
        </button>
        <nav
          id="menu"
          aria-label={header.nav}
          className={`${open ? 'flex motion-safe:max-lg:animate-unfold' : 'hidden'} basis-full flex-col gap-4 pt-4 lg:flex lg:basis-auto lg:flex-row lg:items-center lg:pt-0`}
        >
          <ul className="flex flex-col lg:flex-row lg:gap-4">
            {menuPages.map((page) => (
              <li key={page} className="border-b lg:border-b-0">
                <NavLink viewTransition
                  to={urlFor(page, lang)}
                  className="flex min-h-control items-center text-foreground no-underline aria-[current=page]:text-link"
                >
                  <StableLabel text={pages[page]} other={other.pages[page]} />
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between gap-4">
            <LanguageSwitch />
            <ThemeToggle />
          </div>
          <Link viewTransition
            to={urlFor('contact', lang)}
            className="inline-flex min-h-control items-center justify-center rounded-full bg-primary px-6 text-primary-foreground no-underline hover:bg-primary-hover hover:text-primary-foreground"
          >
            <StableLabel text={pages.contact} other={other.pages.contact} />
          </Link>
        </nav>
      </div>
    </header>
  )
}
