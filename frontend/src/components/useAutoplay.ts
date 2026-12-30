// Avance automático del carrusel (D51). El complemento de Embla solo cuenta el tiempo:
// cuándo corre se decide aquí, para que ningún evento suyo deshaga la pausa del botón.
import Autoplay from 'embla-carousel-autoplay'
import { useEffect, useState, useSyncExternalStore, type FocusEvent } from 'react'
import type { CarouselApi } from '@/components/ui/carousel'

const DELAY = 7000
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

function watchMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION)
  query.addEventListener('change', onChange)
  return () => query.removeEventListener('change', onChange)
}

export function useAutoplay(api: CarouselApi, several: boolean) {
  // En un estado para que la lista no cambie entre dibujos y Embla no se reinicie.
  // Al ocultar la pestaña, el complemento ya se detiene y reanuda solo.
  const [plugins] = useState(() => [Autoplay({ delay: DELAY, playOnInit: false, stopOnFocusIn: false })])
  const [paused, setPaused] = useState(false) // pedida con el botón, se mantiene
  const [pointed, setPointed] = useState(false) // cursor encima o dedo apoyado
  const [focused, setFocused] = useState(false) // foco del teclado dentro
  const reducedMotion = useSyncExternalStore(
    watchMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  )
  const available = several && !reducedMotion
  const running = available && !paused && !pointed && !focused

  useEffect(() => {
    if (!api) return
    const apply = () => {
      const autoplay = api.plugins().autoplay
      if (running) autoplay?.play()
      else autoplay?.stop()
    }
    apply()
    // Embla se reinicia al cambiar el ancho, y el reloj queda detenido.
    api.on('reInit', apply)
    return () => {
      api.off('reInit', apply)
    }
  }, [api, running])

  return {
    plugins,
    available,
    paused,
    running,
    toggle() {
      // Quien pide reanudar quiere que avance, aunque su foco siga dentro.
      if (paused) setFocused(false)
      setPaused(!paused)
    },
    handlers: {
      onPointerEnter: () => setPointed(true),
      onPointerLeave: () => setPointed(false),
      onFocus: (event: FocusEvent) => {
        // :focus-visible distingue el teclado del clic.
        if (event.target.matches(':focus-visible')) setFocused(true)
      },
      onBlur: (event: FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
      },
    },
  }
}
