import { useId, type Ref } from 'react'

type Props = {
  label: string
  placeholder: string
  value: string
  onChange: (value: string) => void
  /** Cuántos resultados hay. Un lector de pantalla lo anuncia al cambiar. */
  count: string
  ref?: Ref<HTMLInputElement>
}

export default function StackSearch({ label, placeholder, value, onChange, count, ref }: Props) {
  const id = useId()

  return (
    // relative: el campo queda por encima del velo del encabezado.
    <div className="relative mx-auto max-w-reading">
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        type="search"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 block min-h-control w-full rounded-sm border border-input bg-background px-4 placeholder:text-muted-foreground hover:border-foreground"
      />
      <p role="status" className="mt-2 text-muted-foreground">
        {count}
      </p>
    </div>
  )
}
