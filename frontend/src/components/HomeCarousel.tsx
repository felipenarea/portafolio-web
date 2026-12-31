import { cn } from 'cn'
import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel'
import { slides } from '../content/slides.ts'
import { texts } from '../content/texts.ts'
import { urlFor, type Lang } from '../lib/urls.ts'
import FeatureCard from './FeatureCard.tsx'
import { useAutoplay } from './useAutoplay.ts'

// Las flechas de shadcn/ui se ajustan desde aquí, sin modificarlas (D19): 48 px,
// debajo de las tarjetas, borde de control y el mismo foco que el resto del sitio.
const arrow =
  'static size-(--spacing-control) translate-y-0 border-input shadow-none focus-visible:ring-0 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ring focus-visible:outline-solid'

// Embla anima con JavaScript: la regla de movimiento reducido de index.css no lo alcanza.
const reducedMotion = { '(prefers-reduced-motion: reduce)': { duration: 0 } }

export default function HomeCarousel({ lang }: { lang: Lang }) {
  const { carousel, slides: copy } = texts[lang]
  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const total = slides.length
  const several = total > 1
  const autoplay = useAutoplay(api, several)

  useEffect(() => {
    if (!api) return
    // Lo deslizado antes de que cargara Embla descuadraría sus posiciones.
    api.rootNode().scrollLeft = 0
    const update = () => setCurrent(api.selectedScrollSnap())
    api.on('select', update).on('reInit', update)
    return () => {
      api.off('select', update).off('reInit', update)
    }
  }, [api])

  if (total === 0) return null

  // Con dos tarjetas en pantallas anchas Embla apaga el bucle: las flechas dan la vuelta igual.
  const previous = () => (api?.canScrollPrev() ? api.scrollPrev() : api?.scrollTo(total - 1))
  const next = () => (api?.canScrollNext() ? api.scrollNext() : api?.scrollTo(0))

  return (
    <Carousel
      setApi={setApi}
      plugins={autoplay.plugins}
      {...autoplay.handlers}
      // containScroll: false centra también la primera y la última cuando no hay bucle.
      opts={{ align: 'center', loop: several, containScroll: false, watchDrag: several, breakpoints: reducedMotion }}
      aria-label={carousel.label}
      aria-roledescription={carousel.role}
      // Sin JavaScript (o antes de que cargue) las tarjetas se deslizan a mano.
      // Desde tablet sale de la columna y ocupa todo el ancho de la ventana.
      // Cierra la cascada de entrada de Inicio (turno 5).
      className={cn('md:mx-[calc(50%-50vw)] [&>[data-slot=carousel-content]]:-my-4 [&>[data-slot=carousel-content]]:py-4 motion-safe:animate-rise motion-safe:stagger-5', !api && '[&>[data-slot=carousel-content]]:overflow-x-auto')}
    >
      {/* Una sola tarjeta no se desliza: se centra a mano. */}
      <CarouselContent className={cn('-mx-2', !several && 'justify-center')}>
        {slides.map(({ page }, index) => {
          const slide = copy[page]

          return (
            <CarouselItem
              key={page}
              aria-roledescription={carousel.slide}
              aria-label={`${index + 1} ${carousel.of} ${total}`}
              // La tarjeta llega al ancho de la cabecera y asoman las vecinas, igual a cada lado.
              className="px-2 md:basis-[min(90%,calc(var(--container-page)-2rem))]"
            >
              <FeatureCard
                label={slide.label}
                title={slide.title}
                text={slide.text}
                link={{ to: urlFor(page, lang), text: slide.link }}
                figure={slide.figure}
                figureLabel={slide.figureLabel}
              />
            </CarouselItem>
          )
        })}
      </CarouselContent>

      {several && (
        <div className={cn('mt-4 flex items-center justify-center gap-4', !api && 'invisible')}>
          {autoplay.available && (
            <Button
              variant="outline"
              size="icon"
              className={cn(arrow, 'rounded-full')}
              aria-label={autoplay.paused ? carousel.play : carousel.pause}
              onClick={autoplay.toggle}
            >
              {autoplay.paused ? <Play /> : <Pause />}
            </Button>
          )}
          <CarouselPrevious className={arrow} aria-label={carousel.previous} disabled={false} onClick={previous} />
          {/* Los cambios automáticos no se anuncian al lector de pantalla. */}
          <p aria-live={autoplay.running ? 'off' : 'polite'} aria-atomic="true" className="text-muted-foreground">
            {current + 1} {carousel.of} {total}
          </p>
          <CarouselNext className={arrow} aria-label={carousel.next} disabled={false} onClick={next} />
        </div>
      )}
    </Carousel>
  )
}
