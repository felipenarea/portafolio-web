type Props = {
  title: string
  text: string
  action: string
  onAction: () => void
}

// Aviso cuando una búsqueda no encuentra nada: lo explica y ofrece la salida.
export default function EmptyState({ title, text, action, onAction }: Props) {
  return (
    <div className="relative mx-auto max-w-reading py-10">
      <h2>{title}</h2>
      {/* wrap-anywhere: el texto repite lo buscado, que puede no tener espacios. */}
      <p className="mt-2 text-reading wrap-anywhere">{text}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-4 inline-flex min-h-control cursor-pointer items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary-hover active:translate-y-px active:underline motion-reduce:active:translate-y-0"
      >
        <span className="underline-slide">{action}</span>
      </button>
    </div>
  )
}
