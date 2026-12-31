import { useEffect, useState } from 'react'

export type IndexEntry = { id?: string; value: string }

type Props = { label: string; title: string; entries: IndexEntry[] }

// El último título que ya apareció en la pantalla. Recibe los id separados por espacios,
// porque un arreglo nuevo en cada dibujado reiniciaría el efecto.
function useCurrentSection(ids: string) {
  const [current, setCurrent] = useState<string>()

  useEffect(() => {
    const update = () =>
      setCurrent(
        ids.split(' ').findLast((id) => {
          const title = document.getElementById(id)
          return title !== null && title.getBoundingClientRect().top < window.innerHeight
        }),
      )
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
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
            className="flex min-h-control items-center border-l-4 border-l-transparent pl-2 text-muted-foreground no-underline hover:text-link hover:underline aria-[current=location]:border-l-link aria-[current=location]:text-link lg:whitespace-nowrap"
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
