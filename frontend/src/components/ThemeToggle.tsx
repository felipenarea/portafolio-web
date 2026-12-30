import { Contrast } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { useLocation } from 'react-router'
import { texts } from '../content/texts.ts'
import { isDark, setDark, watchTheme } from '../lib/theme.ts'
import { langFromUrl } from '../lib/urls.ts'

export default function ThemeToggle() {
  const { header } = texts[langFromUrl(useLocation().pathname)]

  // Al compilar no hay navegador: el HTML se genera como si fuera claro.
  const dark = useSyncExternalStore(watchTheme, isDark, () => false)

  return (
    <button
      type="button"
      onClick={() => setDark(!dark)}
      aria-label={dark ? header.useLight : header.useDark}
      className="inline-flex min-h-control min-w-control cursor-pointer items-center justify-center rounded-full border border-input hover:bg-card"
    >
      <Contrast size={20} aria-hidden="true" />
    </button>
  )
}
