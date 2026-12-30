import type { ReactNode } from 'react'

// Fila de contenido (D30): el subtítulo en una columna angosta a la izquierda y,
// en el teléfono, apilado sobre el texto.
export default function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-4 border-t py-10 first:border-t-0 md:grid-cols-4 md:items-baseline md:gap-6">
      <h2>{title}</h2>
      <div className="md:col-span-3">{children}</div>
    </section>
  )
}
