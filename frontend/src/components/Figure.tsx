type Props = {
  src: string
  /** Describe lo que se ve, para quien no puede verlo y para los buscadores. */
  alt: string
  caption: string
  /** Tamaño real del archivo: reserva el espacio y evita que la página salte al cargar. */
  width: number
  height: number
  /** Para fotos: el mismo archivo en varios anchos, y cuánto ocupa en pantalla. */
  srcSet?: string
  sizes?: string
}

export default function Figure({ caption, alt, ...image }: Props) {
  return (
    <figure className="mt-6">
      {/* lazy: solo se descarga al acercarse. No usarlo en la imagen que se ve al entrar. */}
      <img {...image} alt={alt} loading="lazy" decoding="async" className="h-auto w-full rounded-sm border" />
      <figcaption className="mt-2 text-muted-foreground">{caption}</figcaption>
    </figure>
  )
}
