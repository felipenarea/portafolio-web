# Animaciones del sitio

**Estado:** aprobada el 31-12-2026 (D66) · **Notion:** [requisito](https://app.notion.com/p/44749b9595e181a29211f3a803d08775), por aprobar

## Problema

El sitio se ve quieto frente a otros sitios de freelancers chilenos. Lo nota quien llega a Inicio por primera vez, antes de leer. Se resuelve si la entrada, el desplazamiento y el cambio de página tienen movimiento visible sin atrasar la lectura.

## Referencias revisadas (31-12-2026)

| Sitio | Movimiento observado | Qué se toma |
|---|---|---|
| alvarocofre.dev | Las piezas suben al entrar. Define además un cursor que parpadea, un punto que late y un brillo en insignias | La entrada escalonada |
| geekdev.cl | Símbolos flotando, cinta de logos en movimiento, efecto glitch, indicador de bajar y apariciones al desplazar | Solo las apariciones al desplazar |
| budokadev.com y josecortesia.cl | No se midió su movimiento, solo se miró la primera pantalla | Nada |

Símbolos flotantes, glitch y brillos quedan fuera: el sistema de diseño los prohíbe y compiten con el texto, que es el protagonista (D20).

## Alcance

- Incluye:
  1. **Entrada al cargar:** la cabecera baja, el velo aparece y título, bajada, botones y carrusel suben en cascada.
  2. **Aparición al bajar:** secciones, filas, etapas y tarjetas entran al llegar a la pantalla. El filo de las etapas se dibuja.
  3. **Línea de avance de lectura** en la cabecera. Ya está aprobada en D24 y falta construirla.
  4. **Transición entre páginas** con un fundido corto.
  5. **Detalles:** respuesta al presionar botones, tarjetas que suben con el cursor y menú del teléfono que se despliega.
- Fuera de alcance, y por qué:
  - Cambios de estructura o de texto: pedido expreso del autor.
  - Librerías de animación (Motion, GSAP, AOS): suman peso y CSS alcanza para todo lo de arriba.
  - Cifras que cuentan desde cero: muestran por un momento un dato que no es real.
  - Pantalla de bloques grises al cargar: las páginas llegan ya generadas, así que habría que atrasar el contenido a propósito.

## Enfoque técnico

Solo CSS, con clases sobre los elementos que ya existen. Sin envoltorios nuevos.

- Entrada: la animación `rise`, que ya existe en `index.css`, con retraso escalonado.
- Desplazamiento: `animation-timeline: view()` y `scroll()` dentro de `@supports`. Si el navegador no lo admite, el contenido se ve sin animar.
- Entre páginas: la propiedad `viewTransition` de los enlaces de React Router.

No se usa `IntersectionObserver` con contenido oculto: sin JavaScript la página quedaría en blanco.

### Valores nuevos (amplían la escala de D22, requieren aprobación)

| Uso | Valor |
|---|---|
| Respuesta a una acción | 200 ms |
| Entrada | 500 ms |
| Separación de la cascada | 60 ms |
| Distancia de subida | 24 px |

## Modelo de datos

No aplica.

## API

No aplica.

## Interfaz

Las vistas no cargan datos: cargando, vacío y error no aplican.

| Vista | Movimiento |
|---|---|
| Todas | Cabecera, transición entre páginas, apariciones al bajar y detalles |
| Inicio | Además, cascada de entrada |
| Casos | Además, línea de avance de lectura |
| Stack | Conserva la cascada de D55 |

## Casos borde

- Movimiento reducido: no se anima nada. La regla general de `index.css` ya existe y se comprueba en cada pieza.
- Sin JavaScript o en un navegador sin animaciones por desplazamiento: todo el contenido visible.
- Contenido más corto que la pantalla: no puede quedar a medio aparecer.
- Al volver atrás o llegar a un ancla: lo que ya está a la vista se ve completo.
- Imprimir la página: nada queda transparente.

## Cómo se comprueba

| Punto | Criterio | Prueba |
|---|---|---|
| Entrada | La cascada se ve y el título se pinta desde el primer cuadro (solo se desplaza, no parte transparente) | Captura y Lighthouse móvil con LCP de 2,5 s o menos |
| Aparición al bajar | Ningún bloque queda invisible al final de cada página | Recorrido a 375 y 1280 px |
| Línea de avance | Llega al 100 % al final del caso | Prueba manual |
| Entre páginas | Fundido sin parpadeo | Prueba manual en Chrome |
| Detalles | Todo utilizable con teclado, foco visible | Recorrido con Tab |
| Sin cambios de texto ni estructura | El texto de cada página generada es idéntico antes y después | Comparación de `npm run build` |
| Calidad | Sin errores nuevos | `npm run build` y `npm run lint` |

## Tareas

Viven en el [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49), relacionadas con el requisito.
