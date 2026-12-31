// Lista de etapas numeradas (D30), con el filo en degradado (D24).
type Step = { title: string; text: string; receives?: string; price?: string }

// `labels` nombra los datos opcionales. Viene del MDX, en el idioma de la página.
type Props = { items: Step[]; labels?: { receives: string; price: string } }

export default function Steps({ items, labels }: Props) {
  return (
    // role="list": sin viñetas, Safari deja de anunciarla como lista.
    <ol
      role="list"
      className="draw-edge mt-4 bg-(image:--gradient-edge) bg-size-[4px_100%] bg-top-left bg-no-repeat pl-6"
    >
      {items.map((item, index) => (
        <li key={item.title} className="grid grid-cols-[40px_minmax(0,1fr)] border-t py-4 first:border-t-0">
          {/* El lector de pantalla ya dice el número por ser una lista ordenada. */}
          <span aria-hidden="true" className="font-serif text-subtitle font-medium text-label-accent">
            {index + 1}
          </span>
          <div>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-1 text-reading">{item.text}</p>
            {labels && (
              <dl className="mt-2">
                {(['receives', 'price'] as const).map(
                  (key) =>
                    item[key] && (
                      <div key={key} className="flex flex-wrap gap-x-2">
                        <dt className="text-muted-foreground">{labels[key]}:</dt>
                        <dd>{item[key]}</dd>
                      </div>
                    ),
                )}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
