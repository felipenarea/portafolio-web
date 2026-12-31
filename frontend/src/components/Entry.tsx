import type { ReactNode } from 'react'

// Un cargo o un estudio: las fechas en una columna angosta y, en el teléfono, sobre el título.
export default function Entry({ date, title, place, children }: { date: string; title: string; place?: string; children?: ReactNode }) {
  return (
    <div className="grid gap-2 border-t py-6 first-of-type:border-t-0 md:grid-cols-4 md:items-baseline md:gap-6">
      <p className="text-muted-foreground">{date}</p>
      <div className="md:col-span-3">
        <h3>{title}</h3>
        {place && <p className="mt-1 text-muted-foreground">{place}</p>}
        {children}
      </div>
    </div>
  )
}
