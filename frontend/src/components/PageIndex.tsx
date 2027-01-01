import { useEffect, useState } from 'react'

export type IndexEntry = { id?: string; value: string }

type Props = { label: string; title: string; entries: IndexEntry[] }

// Altura, en px, hasta la que sube un título al hacer clic en el índice, con algo de holgura
const readingLine = 160

// La sección que se está leyendo: el último título que llegó bajo el encabezado.
// Uno que recién asoma abajo no cuenta, o al hacer clic quedaría marcado el siguiente.
// Recibe los id separados por espacios,
// porque un arreglo nuevo en cada dibujado reiniciaría el efecto.
function useCurrentSection(ids: string) {
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const update = () => {
      // Al fondo de la página, las últimas secciones ya no pueden subir: ahí vale todo lo visible,
      // y gana la del enlace que se siguió
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const line = atEnd ? window.innerHeight : readingLine
      const reached = ids.split(' ').filter((id) => {
        const title = document.getElementById(id)
        return title !== null && title.getBoundingClientRect().top <= line
      })
      const target = decodeURIComponent(window.location.hash.slice(1))
      setCurrent(atEnd && reached.includes(target) ? target : reached.at(-1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [ids])

  return current
}

// Índice de una página larga: columna fija en computador, plegable en teléfono y tablet.
export default function PageIndex({ label, title, entries }: Props) {
  const current = useCurrentSection(entries.map((entry) => entry.id).join(' '))
  const list = (
    <ol>
      {entries.map((entry) => (
        <li key={entry.id} className="border-t first:border-t-0">
          <a
            href={`#${entry.id}`}
            aria-current={entry.id === current ? 'location' : undefined}
            className="flex min-h-control items-center rounded-sm px-3 text-muted-foreground no-underline hover:text-link hover:underline aria-[current=location]:bg-brand aria-[current=location]:font-semibold aria-[current=location]:text-on-gradient aria-[current=location]:hover:text-on-gradient lg:whitespace-nowrap"
          >
            {entry.value}
          </a>
        </li>
      ))}
    </ol>
  )

  return (
    <nav aria-label={label}>
      <details className="border-b lg:hidden">
        <summary className="min-h-control cursor-pointer py-4 font-semibold">{title}</summary>
        {list}
      </details>
      <div className="sticky top-24 hidden lg:block">{list}</div>
    </nav>
  )
}
