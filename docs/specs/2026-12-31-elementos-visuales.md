# Elementos visuales de Inicio

**Estado:** aprobada el 31-12-2026 (D67) · **Notion:** [requisito](https://app.notion.com/p/44749b9595e1813f83efde5b33245555), por aprobar

## Problema

Inicio es casi solo texto. A primera vista no se nota que su autor trabaja en informática, tecnología y negocios. Se resuelve si las tres áreas se reconocen sin leer los párrafos.

## Alcance

- Incluye, elegido por el autor el 31-12-2026:
  - **A. Fondo animado:** un sistema distribuido a los dos lados del encabezado, sin pasar por el texto, solo desde 1200 px de ancho (D71).
  - **C. Ilustración propia:** un dibujo de línea que junta un edificio, un gráfico y código, y se traza al aparecer. Va en la sección "Antes de programar, entiendo las reglas".
  - **D. Íconos en movimiento:** íconos de Lucide en las listas de rubros, usos de IA y carrera, que aparecen al bajar y responden al cursor.
- Fuera de alcance, y por qué:
  - Ventana de código que se escribe sola: el autor no la eligió.
  - Cambios en los textos actuales.
  - Las demás páginas: primero se valida en Inicio.

## Decisiones que hay que registrar

- El fondo animado y la ilustración son adornos que el sistema de diseño no contempla (D20, D24).
- El sistema se construye una vez y las señales siguen sin parar, sin botón de pausa (D70, D71). No cumple WCAG 2.2.2; con movimiento reducido queda quieto.

## Enfoque técnico

- SVG dentro de la página y animación con CSS. Sin `canvas` ni librerías nuevas.
- Colores desde los tokens, para los dos temas.
- Adornos con `aria-hidden` y `pointer-events: none`.
- Los íconos no son texto: se asignan en el componente, no en `es.ts` ni `en.ts`.

## Modelo de datos

No aplica.

## API

No aplica.

## Interfaz

Las piezas no cargan datos: cargando, vacío y error no aplican.

| Pieza | Computador | Teléfono |
|---|---|---|
| Fondo | Detrás del encabezado, más denso hacia la derecha | Menos puntos |
| Ilustración | Junto al inicio de la sección, a todo el ancho de la columna | La misma, reducida |
| Íconos | Junto al nombre de cada fila | Sobre el nombre |

## Casos borde

- Movimiento reducido: todo se ve dibujado y quieto.
- Sin JavaScript: todo visible.
- Tema oscuro: las líneas se distinguen sin competir con el texto.
- El texto sobre el fondo mantiene contraste de 4,5:1.

## Cómo se comprueba

| Punto | Criterio | Prueba |
|---|---|---|
| Fondo | No pasa por detrás del texto y con movimiento reducido queda quieto | Capturas a 375 y 1280 px, dos temas |
| Ilustración | Se traza completa y queda visible | Prueba manual, con y sin movimiento reducido |
| Íconos | Cada fila de las tres listas tiene el suyo | Recorrido en los dos idiomas |
| Calidad | LCP de 2,5 s o menos en móvil, sin errores nuevos | Lighthouse, `npm run build` y `npm run lint` |

## Tareas

Viven en el [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49), relacionadas con el requisito. Dependen de los valores de movimiento de [Animaciones](2026-12-31-animaciones.md).
