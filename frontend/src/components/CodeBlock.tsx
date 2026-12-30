import type { ComponentProps } from 'react'

type Props = ComponentProps<'pre'> & { 'data-title'?: string; 'data-language'?: string }

// Bloque de código con aspecto de editor. Lo usa todo bloque ``` de un MDX.
export default function CodeBlock({ 'data-title': title, 'data-language': language, className = '', ...props }: Props) {
  return (
    <figure className="mt-6 overflow-hidden rounded-sm border bg-code">
      <figcaption className="flex justify-between gap-4 bg-code-bar px-4 py-2 text-code-muted">
        <span>{title}</span>
        <span>{language}</span>
      </figcaption>
      <pre {...props} className={`code-lines overflow-x-auto py-4 pr-4 ${className}`} />
    </figure>
  )
}
