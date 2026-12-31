// Tabla que en el teléfono y la tablet se apila, sin desplazamiento horizontal (D30).
// La primera columna es el encabezado de cada fila.
type Props = { caption: string; head: string[]; rows: string[][] }

const cell = 'text-left align-top md:border-b md:py-4 md:pr-4 max-md:block max-md:pb-2'

export default function ResponsiveTable({ caption, head, rows }: Props) {
  return (
    // Los role repiten lo que la tabla ya es: al apilarla con CSS, Safari lo pierde.
    <table role="table" className="mt-6 w-full border-collapse max-md:block">
      <caption className="pb-2 text-left font-semibold max-md:block">{caption}</caption>
      <thead role="rowgroup" className="max-md:sr-only">
        <tr role="row">
          {head.map((title) => (
            <th key={title} role="columnheader" scope="col" className={`${cell} font-semibold text-muted-foreground`}>
              {title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup" className="max-md:block">
        {rows.map(([first, ...rest]) => (
          <tr key={first} role="row" className="max-md:block max-md:border-b max-md:py-4">
            <th role="rowheader" scope="row" className={`${cell} font-semibold`}>
              {first}
            </th>
            {rest.map((value, index) => (
              <td key={head[index + 1]} role="cell" className={cell}>
                {/* Apilada, cada dato lleva el nombre de su columna. */}
                <span aria-hidden="true" className="block text-muted-foreground md:hidden">
                  {head[index + 1]}
                </span>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
