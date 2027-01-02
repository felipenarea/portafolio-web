import type { ComponentProps } from 'react'

// Cita de una persona, para la etiqueta `blockquote` del MDX. La frase va en la letra
// de los títulos y su autor, el último párrafo, en texto secundario.
export default function Quote(props: ComponentProps<'blockquote'>) {
  return (
    <blockquote
      className="my-6 border-l-4 border-label-accent pl-6 font-serif [&>p:first-child]:mt-0 [&>p:last-child]:mt-2 [&>p:last-child]:font-sans [&>p:last-child]:text-base [&>p:last-child]:text-muted-foreground"
      {...props}
    />
  )
}
