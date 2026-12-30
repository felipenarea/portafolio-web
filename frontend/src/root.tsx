import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation } from 'react-router'
import SiteFooter from './components/SiteFooter.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import './index.css'
import { applySavedTheme } from './lib/theme.ts'
import { langFromUrl } from './lib/urls.ts'

// El molde HTML de todas las páginas.
export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()

  return (
    // El script puede agregar `dark` antes de que React cargue: no es un error.
    <html lang={langFromUrl(pathname)} suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

// Lo que se repite en todas las páginas. <Outlet /> es la página actual.
export default function Root() {
  return (
    <>
      <SiteHeader />
      <main id="content" tabIndex={-1} className="overflow-x-clip">
        <div className="mx-auto max-w-page px-6">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
