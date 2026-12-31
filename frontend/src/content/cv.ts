import type { Lang } from '../lib/urls.ts'

// Ruta del PDF público en cada idioma, dentro de `public/`. El repositorio es público:
// el PDF no puede llevar teléfono, dirección ni datos de empleadores que no se publican.
// Sin archivo, Trayectoria no muestra el botón e Inicio enlaza a Trayectoria.
export const cv: Partial<Record<Lang, string>> = {
  es: '/cv/Felipe_Narea_CV.pdf',
  en: '/cv/Felipe_Narea_Resume.pdf',
}
