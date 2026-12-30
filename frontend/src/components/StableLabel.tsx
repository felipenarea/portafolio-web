// Texto de la barra que reserva el ancho del idioma más largo, para que
// nada se mueva al cambiar de idioma. El otro texto va oculto, solo en el CSS.
export default function StableLabel({ text, other }: { text: string; other: string }) {
  return (
    <span className="stable-width" data-other={other}>
      <span className="underline-slide justify-self-start lg:justify-self-center">{text}</span>
    </span>
  )
}
