export type IndexEntry = { id?: string; value: string }

type Props = { label: string; title: string; entries: IndexEntry[] }

// Índice de una página larga: columna fija en computador, plegable en teléfono y tablet.
export default function PageIndex({ label, title, entries }: Props) {
  const list = (
    <ol>
      {entries.map((entry) => (
        <li key={entry.id} className="border-t first:border-t-0">
          <a href={`#${entry.id}`} className="flex min-h-control items-center text-muted-foreground no-underline hover:text-link hover:underline lg:whitespace-nowrap">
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
