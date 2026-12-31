import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router'
import type { LogoId } from '../content/logos.ts'
import TechLogo from './TechLogo.tsx'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible.tsx'

type Props = {
  name: string
  logo: LogoId
  area: string
  summary: string
  level?: string
  projects: { to: string; title: string }[]
  /** La página decide cuál está abierta: solo puede haber una. */
  open: boolean
  onOpenChange: (open: boolean) => void
}

// Tarjeta de una tecnología: se abre y muestra qué se hizo con ella y en qué proyectos.
// En computador tiene alto fijo y el detalle se desplaza. En el teléfono crece.
export default function StackCard({ name, logo, area, summary, level, projects, open, onOpenChange }: Props) {
  return (
    // El cursor se detecta en este contenedor, que no se mueve. Si se detectara en la
    // tarjeta, al subir dejaría de estar bajo el cursor en su borde y temblaría.
    <div className="group/card h-full">
      <Collapsible open={open} onOpenChange={onOpenChange} className="group/panel relative flex flex-col rounded-sm border border-border bg-card pb-4 group-hover/card:border-link group-hover/card:shadow-lg motion-safe:transition motion-safe:duration-200 motion-safe:group-hover/card:-translate-y-2 sm:h-64 sm:pb-0">
        {/* En computador ocupa el espacio libre y se oculta al abrir la tarjeta. */}
        <TechLogo
          logo={logo}
          className="pointer-events-none absolute top-4 right-16 size-10 text-input group-hover/card:text-link motion-safe:transition motion-safe:duration-200 motion-safe:group-hover/card:scale-110 sm:top-auto sm:right-4 sm:bottom-4 sm:size-24 sm:group-data-[state=open]/panel:opacity-0"
        />
        <h2>
          {/* after: el área que se puede presionar es toda la tarjeta. El foco va hacia adentro. */}
          <CollapsibleTrigger className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-sm px-4 pt-4 pb-2 text-left group-hover/card:text-link after:absolute after:inset-0 focus-visible:-outline-offset-3 active:text-link-hover active:underline">
            {name}
            <ChevronDown size={24} aria-hidden="true" className="transition-transform group-data-[state=open]:rotate-180" />
          </CollapsibleTrigger>
        </h2>
        <p className="px-4 text-muted-foreground">{area}</p>
        {/* tabIndex: con el teclado hay que poder llegar al detalle para desplazarlo. */}
        {/* z-10: queda sobre el área presionable, así leer o desplazar no cierra la tarjeta. */}
        <CollapsibleContent
          tabIndex={0}
          role="region"
          aria-label={name}
          className="relative z-10 px-4 pt-4 focus-visible:-outline-offset-3 sm:flex-1 sm:overflow-y-auto sm:pb-4"
        >
          <p>{summary}</p>
          {level && <p className="mt-2 text-muted-foreground">{level}</p>}
          <ul className="mt-2">
            {projects.map((project) => (
              <li key={project.to}>
                <Link viewTransition to={project.to} className="flex min-h-control items-center">
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}
