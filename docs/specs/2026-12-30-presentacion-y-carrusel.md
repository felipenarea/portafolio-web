# Presentación y carrusel en Inicio

**Estado:** aprobada el 2026-12-30 · **Notion:** [ficha](https://app.notion.com/p/44649b9595e181d9aa2cf9432251ae72) y [decisión D51](https://app.notion.com/p/44649b9595e181dc88efdbc46ee015da) · **Amplía:** [alcance del sitio](2026-12-12-sitio-profesional.md)

## Problema

Quien llega a Inicio lee un título y dos bloques fijos, y no encuentra una presentación que lo invite a actuar ni una forma de recorrer el resto del sitio. Se resuelve si Inicio presenta al autor, pide una acción y muestra, en el orden que el autor elija, sus proyectos y páginas.

## Alcance

**Incluye:**

1. Una sección de presentación, aparte del encabezado, con el texto del autor y un llamado a la acción hacia Contacto. En español e inglés.
2. Un carrusel que reemplaza los bloques "Caso principal" y "También". Cada tarjeta lleva a un proyecto o a una página.
3. Una lista única que dice qué tarjetas aparecen y en qué orden.
4. Avance automático con botón de pausa, flechas, teclado y deslizamiento con el dedo. Usa el componente Carousel de shadcn/ui.
5. Una imagen opcional en cada tarjeta. Mientras no existan las definitivas, se programa con las de prueba de `frontend/public/images/tarjetas/`.

**Fuera de alcance, y por qué:**

| Qué | Motivo |
|---|---|
| Vista previa al compartir un enlace | Ya es un requisito del sprint 2, "Verse bien al compartir un enlace". Las imágenes de las tarjetas, de 1200×630, quedan listas para reutilizarse ahí |
| Carrusel en otras páginas | Solo Inicio lo necesita hoy |
| Editar las tarjetas desde un panel | Solo edita el autor, que usa Git |

## Modelo de datos

No aplica: no hay tablas ni datos personales.

La lista de tarjetas vive en `frontend/src/content/`. Cada tarjeta declara:

| Campo | Obligatorio | Contenido |
|---|---|---|
| `page` | Sí | Identificador de una página de `lib/urls.ts`, de donde sale la dirección |
| `label`, `title`, `text`, `link` | Sí, en los dos idiomas | Textos de la tarjeta |
| `draft` | No | La página aún no tiene contenido: la tarjeta solo se ve en desarrollo |
| `figure`, `figureLabel` | No, van con los textos porque cambian con el idioma | Cifra destacada con el degradado, como "8 de 8" del caso principal |
| `image` | No | Archivo de `frontend/public/images/`, en PNG, JPG o WebP de 1200×630, el formato que sirve también para compartir |
| `imageAlt` | Si hay imagen, en los dos idiomas | Texto alternativo |

Si falta un texto en un idioma, la compilación falla.

Se usa una lista explícita y no el campo `featured` de cada proyecto, porque el carrusel también muestra páginas y el autor decide el orden.

## API

No aplica.

## Interfaz

**Componente:** Carousel de shadcn/ui, que funciona sobre la librería Embla, con su complemento de avance automático. Sus piezas viven en `frontend/src/components/ui/` y no se modifican (D19): se ajustan desde quien las usa.

Orden de Inicio: encabezado, carrusel, presentación, negocios, título profesional, "Actualmente" y contacto.

| Vista | Cargando | Vacío | Error | Con datos |
|---|---|---|---|---|
| Presentación | No aplica | No aplica | No aplica | Texto en el HTML y botón hacia Contacto |
| Carrusel | No aplica | Sin tarjetas, la sección no se muestra | No aplica | Una tarjeta visible a 375 px; desde tablet ocupa todo el ancho de la ventana, con una tarjeta al centro y el borde de las vecinas |

**Movimiento:**

- Avanza cada 7 segundos y vuelve a la primera después de la última.
- Se detiene con el botón de pausa, al pasar el cursor, al entrar con el teclado, al tocarlo y con la pestaña oculta.
- La pausa pedida con el botón se mantiene hasta que la persona lo reactive.
- Las otras pausas son temporales: cuando terminan, vuelve a contar 7 segundos. En el teléfono, al levantar el dedo.
- Con movimiento reducido no avanza solo y el cambio de tarjeta no se anima.
- Sin JavaScript no avanza solo: todas las tarjetas están en el HTML y se deslizan a mano. Embla no lo resuelve solo, así que hay que permitir el desplazamiento hasta que cargue.

## Casos borde

| Caso | Qué ocurre |
|---|---|
| Una sola tarjeta | No hay flechas, pausa ni avance |
| Tarjeta hacia una página sin construir | Se marca `draft`: se ve al programar y no en el sitio publicado |
| Tarjeta sin imagen | El texto ocupa todo el ancho |
| Imágenes pesadas | Las que no se ven se cargan después, para no afectar la carga en el teléfono |
| Textos de largo distinto | Todas las tarjetas tienen el alto de la más alta, para que la página no salte |
| Cambio de idioma | Mismas tarjetas y orden, con sus textos y direcciones |
| Lector de pantalla | Anuncia la posición ("2 de 4"). No anuncia los cambios automáticos |

## Cómo se comprueba

| Alcance | Criterio | Prueba |
|---|---|---|
| Presentación | El texto y el botón están en el HTML compilado en los dos idiomas | Búsqueda en los archivos generados |
| Carrusel | Se recorre completo con teclado, flechas y dedo | Prueba manual a 375 y 1280 px, con capturas |
| Lista | Cambiar el orden o agregar una tarjeta no toca componentes | Agregar una tarjeta de prueba |
| Movimiento | Se pausa en los cinco casos y no avanza con movimiento reducido | Prueba manual con la preferencia activada |
| Calidad | Sin errores nuevos de accesibilidad ni de compilación | Lighthouse, `npm run build` y `npm run lint` |

## Tareas

Las 6 tareas (21 horas base) viven en el [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49), con sus dependencias y fechas. Requisitos: [presentación](https://app.notion.com/p/44649b9595e181199d20e6d32a8278b2) y [carrusel](https://app.notion.com/p/44649b9595e181998251fb0dc9b82c8f).

**Reparto:** el autor escribe los textos y el código; Claude da pistas y revisa.
