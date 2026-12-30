// Tema claro u oscuro. El sitio llega en claro (D18) y recuerda lo que se elija.
const KEY = 'theme'

/** Se ejecuta en el <head>, antes de pintar, para que no parpadee en claro. */
export const applySavedTheme = `try{if(localStorage.getItem('${KEY}')==='dark')document.documentElement.classList.add('dark')}catch{}`

/** index.css cambia todos los colores cuando <html> tiene la clase `dark`. */
export function isDark(): boolean {
  return document.documentElement.classList.contains('dark')
}

export function setDark(dark: boolean): void {
  document.documentElement.classList.toggle('dark', dark)
  try {
    localStorage.setItem(KEY, dark ? 'dark' : 'light')
  } catch {
    // Sin almacenamiento el tema cambia igual, pero no se recuerda.
  }
}

/** Avisa a React cuando cambia la clase de <html>. */
export function watchTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['class'] })
  return () => observer.disconnect()
}
