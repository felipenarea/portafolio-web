import { Link } from 'react-router'

type Props = {
  label: string
  title: string
  text: string
  link: { to: string; text: string }
  figure?: string
  figureLabel?: string
}

// Tarjeta destacada: la usan el carrusel de Inicio y la lista de Proyectos.
export default function FeatureCard({ label, title, text, link, figure, figureLabel }: Props) {
  return (
    // El cursor se detecta en este contenedor, que no se mueve: si no, la tarjeta temblaría en su borde.
    <div className="group/card h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card group-hover/card:border-link group-hover/card:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:group-hover/card:-translate-y-2 md:flex-row">
        {figure && (
          // La cifra de una tarjeta es uno de los lugares del degradado (D23, D54, D61).
          <div className="flex flex-col justify-center bg-brand p-6 text-on-gradient md:w-2/5 md:px-10">
            <p className="font-serif text-title">{figure}</p>
            <p>{figureLabel}</p>
          </div>
        )}
        <div className="flex flex-col items-start p-6 md:flex-1 md:justify-center md:p-10">
          <p className="font-semibold text-label-accent">{label}</p>
          <h2 className="mt-2 mb-4">{title}</h2>
          <p className="max-w-reading text-reading">{text}</p>
          <Link viewTransition to={link.to} className="mt-2 inline-flex min-h-control items-center">
            {link.text}
          </Link>
        </div>
      </article>
    </div>
  )
}
