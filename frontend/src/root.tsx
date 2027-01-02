import type { ReactNode } from 'react'
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLocation, type Location } from 'react-router'
import { NetworkBackground } from './components/HomeArt.tsx'
import SiteFooter from './components/SiteFooter.tsx'
import SiteHeader from './components/SiteHeader.tsx'
import './index.css'
import { applySavedTheme } from './lib/theme.ts'
import { langFromUrl, pageFromUrl, type PageId } from './lib/urls.ts'

// Un enlace a una sección (#…) crea una entrada sin clave propia. Todas compartían «default», y
// React Router devolvía a la posición guardada en vez de ir a la sección. Con una clave nueva
// cada vez no encuentra ninguna, y va a la sección.
const scrollKey = ({ key, hash }: Location) => (key === 'default' && hash ? `${hash}-${Math.random()}` : key)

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
        {/* Cuadro blanco: se lee sobre cualquier color de pestaña, sin depender del tema del navegador. */}
        <link rel="icon" type="image/png" sizes="192x192" href="/logo/icono-fn-192.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/logo/icono-fn-96.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/logo/icono-fn-48.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo/icono-fn-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo/icono-fn-16.png" />
        <link rel="apple-touch-icon" href="/logo/icono-telefono-180.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration getKey={scrollKey} />
        <Scripts />
      </body>
    </html>
  )
}

// Páginas sin la red alrededor del título. Sus cabeceras tampoco llevan net-header.
const withoutNetwork: (PageId | undefined)[] = ['privacy', 'terms', 'contact']

// Lo que se repite en todas las páginas. <Outlet /> es la página actual.
export default function Root() {
  const { pathname } = useLocation()

  return (
    <>
      <SiteHeader />
      <main id="content" tabIndex={-1} className="relative overflow-x-clip">
        {/* Está fuera de la página para que no se vuelva a construir al navegar. */}
        {!withoutNetwork.includes(pageFromUrl(pathname)) && (
          // Es solo dibujo: sin pointer-events-none se queda con los clics de lo que tapa.
          <div className="pointer-events-none absolute inset-x-0 top-0 h-120">
            <NetworkBackground />
          </div>
        )}
        <div className="mx-auto max-w-page px-6">
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
