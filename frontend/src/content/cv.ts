import type { Lang } from '../lib/urls.ts'

// Ruta del PDF público en cada idioma, dentro de `public/`. Se publica como lo usa el
// autor (D63), pero nunca con teléfono ni dirección: el repositorio es público.
// Sin archivo, Trayectoria no muestra el botón e Inicio enlaza a Trayectoria.
export const cv: Partial<Record<Lang, string>> = {
  es: '/cv/Felipe_Narea_CV.pdf',
  en: '/cv/Felipe_Narea_Resume.pdf',
}
