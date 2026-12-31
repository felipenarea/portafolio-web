// Sistema distribuido (D71): a la izquierda, muchas piezas sueltas (el negocio); a la derecha,
// una arquitectura ordenada; dos puentes se encienden al usarse.
// Las coordenadas son píxeles de un lienzo de 1232 × 480: 280 a cada lado de la columna de 672.

// Malla de la izquierda: x, y, radio.
const mesh = [
  [24, 122, 5], [78, 94, 8], [140, 118, 4], [34, 198, 9], [100, 172, 5],
  [180, 164, 13], [64, 256, 4], [126, 238, 8], [210, 248, 5], [30, 332, 6],
  [92, 316, 11], [160, 322, 5], [204, 378, 8], [70, 386, 4], [232, 116, 7],
]
const meshLinks = [
  [0, 1], [1, 2], [0, 3], [1, 4], [3, 4], [2, 5], [4, 5], [3, 6], [4, 7], [5, 7], [5, 8],
  [7, 8], [6, 10], [9, 10], [7, 10], [10, 11], [8, 11], [11, 12], [10, 13], [2, 14], [5, 14], [9, 13],
]
// Uniones de la derecha: entrada, servicios, datos y cola.
const archLinks = [
  'M1017 250L1094 148', 'M1017 250H1104', 'M1017 250L1090 362', 'M1094 148L1190 198',
  'M1104 250L1190 198', 'M1104 250L1190 332', 'M1090 362L1190 332', 'M1094 148L1162 104',
]
const request = 'M180 164C200 60 250 26 340 26H880C960 26 1005 110 1017 250'
const response = 'M1090 362C1060 440 1000 456 890 456H330C220 456 130 420 92 316'

// Cada puente se usa una vez por ciclo, en segundos. Debe coincidir con --animate-net-glow.
const bridgeCycle = 12

// Las uniones se trazan una tras otra y las señales parten al terminar.
const linkStep = 0.06
const signalsStart = 2

// d, duración de la vuelta y espera extra, en segundos.
const leftSignals: [string, number, number][] = [
  ['M24 122L78 94L100 172L180 164', 2.6, 0],
  ['M30 332L92 316L126 238L180 164', 2.8, 1.1],
  ['M204 378L160 322L210 248L180 164', 3, 2],
]
const archSignals: [string, number, number][] = [
  ['M1017 250L1094 148L1190 198', 2.2, 1.5],
  ['M1017 250L1090 362L1190 332', 2.4, 2.6],
  ['M1094 148L1162 104', 1.8, 3],
]

const origin = 'origin-center [transform-box:fill-box]'
const link = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }
const shape = 'fill-background stroke-current [stroke-width:2.5]'

function Draw({ d, index }: { d: string; index: number }) {
  return (
    <path
      {...link}
      d={d}
      pathLength={1}
      strokeDasharray="1 1"
      className="opacity-45 motion-safe:animate-net-line"
      style={{ animationDelay: `${index * linkStep}s` }}
    />
  )
}

function Signals({ list }: { list: [string, number, number][] }) {
  return list.map(([d, duration, wait]) => (
    <path
      key={d}
      {...link}
      d={d}
      pathLength={100}
      strokeWidth={5}
      strokeLinecap="round"
      strokeDasharray="4 200"
      className="hidden motion-safe:block motion-safe:animate-net-signal"
      style={{ animationDuration: `${duration}s`, animationDelay: `${signalsStart + wait}s` }}
    />
  ))
}

// Puente entre los dos sistemas. Apagado casi siempre, para no quitarle el foco al título:
// se enciende mientras lo cruza una señal. Con movimiento reducido queda tenue y fijo.
function Bridge({ d, wait }: { d: string; wait: number }) {
  const style = { animationDelay: `${signalsStart + wait}s` }
  return (
    <>
      <path {...link} d={d} className="opacity-0 motion-safe:animate-net-glow motion-reduce:opacity-20" style={style} />
      <path
        {...link}
        d={d}
        pathLength={100}
        strokeWidth={5}
        strokeLinecap="round"
        strokeDasharray="4 200"
        className="opacity-0 motion-safe:animate-net-pulse"
        style={style}
      />
    </>
  )
}

// Anillo de puntos que gira alrededor de un nodo principal.
function Ring({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <circle {...link} cx={x} cy={y} r={r} strokeDasharray="6 10" className={`${origin} opacity-60 motion-safe:animate-net-spin`} />
  )
}

function Halo({ x, y, r, wait }: { x: number; y: number; r: number; wait: number }) {
  return (
    <circle
      {...link}
      cx={x}
      cy={y}
      r={r}
      strokeWidth={2}
      className={`${origin} opacity-0 motion-safe:animate-net-halo`}
      style={{ animationDelay: `${signalsStart + wait}s` }}
    />
  )
}

// Un servicio: hexágono con su núcleo.
function Service({ x, y, r, index, fails }: { x: number; y: number; r: number; index: number; fails?: boolean }) {
  const h = r * 0.87
  return (
    <g className={fails ? 'motion-safe:animate-net-down' : undefined}>
      <g className={`${origin} motion-safe:animate-net-node`} style={{ animationDelay: `${index * linkStep + 0.3}s` }}>
        <path className={shape} d={`M${x - r} ${y}l${r / 2} ${-h}h${r}l${r / 2} ${h}l${-r / 2} ${h}h${-r}z`} />
        <circle cx={x} cy={y} r={r / 3} fill="currentColor" />
      </g>
    </g>
  )
}

// Una base de datos: cilindro.
function Database({ x, y }: { x: number; y: number }) {
  return (
    <path
      className={`${shape} ${origin} motion-safe:animate-net-node`}
      style={{ animationDelay: '0.8s' }}
      d={`M${x - 20} ${y - 20}v38c0 14 40 14 40 0v-38c0-14-40-14-40 0c0 14 40 14 40 0M${x - 20} ${y}c0 14 40 14 40 0`}
    />
  )
}

function Mesh() {
  return (
    <>
      {meshLinks.map(([a, b], index) => (
        <Draw key={`${a}-${b}`} index={index} d={`M${mesh[a][0]} ${mesh[a][1]}L${mesh[b][0]} ${mesh[b][1]}`} />
      ))}
      {mesh.map(([x, y, r], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={r}
          fill="currentColor"
          className={`${origin} motion-safe:animate-net-node`}
          style={{ animationDelay: `${index * linkStep + 0.2}s` }}
        />
      ))}
      <Ring x={180} y={164} r={22} />
      <Signals list={leftSignals} />
      <Halo x={180} y={164} r={14} wait={2.4} />
    </>
  )
}

function Architecture() {
  return (
    <>
      {archLinks.map((d, index) => (
        <Draw key={d} index={index} d={d} />
      ))}
      <path {...link} d="M1190 218V312" strokeDasharray="4 6" className="opacity-45" />
      {/* Cuando un servicio cae, otro enlace lo cubre. */}
      <path {...link} d="M1090 362L1190 198" strokeDasharray="4 6" className="opacity-0 motion-safe:animate-net-alt" />
      <Signals list={archSignals} />
      <Ring x={1017} y={250} r={34} />
      <Service x={1017} y={250} r={22} index={0} />
      <Service x={1094} y={148} r={26} index={2} />
      <Service x={1104} y={250} r={18} index={4} fails />
      <Service x={1090} y={362} r={22} index={6} />
      <Database x={1190} y={198} />
      <Database x={1190} y={332} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} className={shape} x={1134 + i * 17} y={92} width={11} height={24} rx={2} />
      ))}
      <Halo x={1017} y={250} r={22} wait={1.6} />
      <Halo x={1190} y={198} r={20} wait={3} />
    </>
  )
}

// Desde xl se ve completo y centrado sobre la columna, por detrás y sin pasar por el texto.
// Más angosto, solo la arquitectura, bajo los botones.
// El autor la quiere constante y sin control de pausa: no cumple WCAG 2.2.2 (D70).
// Con movimiento reducido queda quieta.
export function NetworkBackground() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 1232 480"
        width={1232}
        height={480}
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 hidden max-w-none -translate-x-1/2 -translate-y-1/2 text-link xl:block print:hidden"
      >
        {/* La petición va por arriba y, medio ciclo después, vuelve la respuesta. */}
        <Bridge d={request} wait={0} />
        <Bridge d={response} wait={bridgeCycle / 2} />
        <Mesh />
        <Architecture />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="970 80 250 310"
        className="pointer-events-none mx-auto mt-6 h-auto w-full max-w-72 text-link xl:hidden print:hidden"
      >
        <Architecture />
      </svg>
    </>
  )
}

// Edificio, gráfico y código, unidos por una misma línea. pathLength="1" permite trazarlos.
const strokes = [
  'M10 110H60V40L110 10L160 40V110',
  'M78 54H92V66H78ZM128 54H142V66H128Z',
  'M95 110V80H125V110',
  'M160 110H240V75H265V110M278 110V55H303V110M316 110V30H341V110',
  'M236 57L272 35L298 41L345 9M330 9H345V24',
  'M341 110H592',
  'M470 33L430 65L470 97M530 33L570 65L530 97M512 23L488 110',
]

export function RulesDrawing() {
  return (
    <svg aria-hidden="true" viewBox="0 0 600 120" className="trace pointer-events-none mb-6 h-auto w-full text-link">
      {strokes.map((d) => (
        <path key={d} d={d} pathLength={1} fill="none" stroke="currentColor" strokeWidth={2} />
      ))}
    </svg>
  )
}
