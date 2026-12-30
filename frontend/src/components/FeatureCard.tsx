import { Link } from 'react-router'

type Props = {
  label: string
  title: string
  text: string
  link: { to: string; text: string }
  figure?: string
  figureLabel?: string
  image?: string
  imageAlt?: string
  eager?: boolean
}

// Tarjeta destacada: la usan el carrusel de Inicio y la lista de Proyectos.
export default function FeatureCard({ label, title, text, link, figure, figureLabel, image, imageAlt, eager }: Props) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card md:flex-row">
      {(image || figure) && (
        <div className="flex flex-col justify-center md:w-2/5">
          {image && (
            <img
              src={image}
              alt={imageAlt}
              width={1200}
              height={630}
              loading={eager ? 'eager' : 'lazy'}
              // Al costado del texto, la imagen llena el alto de la tarjeta y se recorta a los lados.
              className="h-auto w-full md:min-h-0 md:flex-1 md:object-cover"
            />
          )}
          {figure && (
            // La cifra de una tarjeta de caso es uno de los lugares del degradado (D23, D54).
            <div className="flex grow flex-col justify-center bg-brand p-6 text-on-gradient md:px-10">
              <p className="font-serif text-title">{figure}</p>
              <p>{figureLabel}</p>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-col items-start p-6 md:flex-1 md:justify-center md:p-10">
        <p className="font-semibold text-label-accent">{label}</p>
        <h2 className="mt-2 mb-4">{title}</h2>
        <p className="max-w-reading text-reading">{text}</p>
        <Link to={link.to} className="mt-2 inline-flex min-h-control items-center">
          {link.text}
        </Link>
      </div>
    </article>
  )
}
