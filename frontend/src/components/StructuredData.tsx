type Props = { data: object }

// Datos para buscadores en formato JSON-LD. No se ven en la página.
export default function StructuredData({ data }: Props) {
  // `<` escapado: ningún texto puede cerrar la etiqueta antes de tiempo.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
