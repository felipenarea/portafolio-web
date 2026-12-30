import { logos, type LogoId } from '../content/logos.ts'

type Props = { logo: LogoId; className?: string }

// Toma el color del texto (currentColor), así que cambia con el tema. Es un adorno:
// el nombre de la tecnología ya está escrito al lado.
export default function TechLogo({ logo, className }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={logos[logo]} />
    </svg>
  )
}
