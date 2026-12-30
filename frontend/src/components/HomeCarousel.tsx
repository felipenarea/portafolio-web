import { cn } from 'cn'
import { Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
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
      className={cn('md:mx-[calc(50%-50vw)]', !api && '[&>[data-slot=carousel-content]]:overflow-x-auto')}
    >
      {/* Una sola tarjeta no se desliza: se centra a mano. */}
      <CarouselContent className={cn('-mx-2', !several && 'justify-center')}>
        {slides.map(({ page, image }, index) => {
          const slide = copy[page]

          return (
            <CarouselItem
              key={page}
              aria-roledescription={carousel.slide}
              aria-label={`${index + 1} ${carousel.of} ${total}`}
              // La tarjeta llega al ancho de la cabecera y asoman las vecinas, igual a cada lado.
              className="px-2 md:basis-[min(90%,calc(var(--container-page)-2rem))]"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card md:flex-row">
                {(image || slide.figure) && (
                  <div className="flex flex-col justify-center md:w-2/5">
                    {image && (
                      <img
                        src={image}
                        alt={slide.imageAlt}
                        width={1200}
                        height={630}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        // Al costado del texto, la imagen llena el alto de la tarjeta y se recorta a los lados.
                        className="h-auto w-full md:min-h-0 md:flex-1 md:object-cover"
                      />
                    )}
                    {slide.figure && (
                      // La cifra del caso principal es uno de los lugares del degradado (D23).
                      <div className="flex grow flex-col justify-center bg-brand p-6 text-on-gradient md:px-10">
                        <p className="font-serif text-title">{slide.figure}</p>
                        <p>{slide.figureLabel}</p>
                      </div>
                    )}
                  </div>
                )}
                <div className="flex flex-col items-start p-6 md:flex-1 md:justify-center md:p-10">
                  <p className="font-semibold text-label-accent">{slide.label}</p>
                  <h2 className="mt-2 mb-4">{slide.title}</h2>
                  <p className="max-w-reading text-reading">{slide.text}</p>
                  <Link to={urlFor(page, lang)} className="mt-2 inline-flex min-h-control items-center">
                    {slide.link}
                  </Link>
                </div>
              </article>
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
