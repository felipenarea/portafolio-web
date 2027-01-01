# Red en los títulos y sección actual en el índice

**Estado:** aprobada el 31-12-2026 (D72) · **Notion:** [requisito](https://app.notion.com/p/44749b9595e181778241fe6b1ed1e26e), por aprobar

## Problema

La red de Inicio desaparece al cambiar de página y el sitio pierde su continuidad. En las páginas con índice no se sabe en qué parte se está sin mirar la barra de desplazamiento. Se resuelve si la red acompaña a los títulos al navegar y el índice marca la sección en pantalla.

## Alcance

- Incluye:
  - La red de Inicio alrededor del título en todas las páginas, salvo Privacidad, Términos y Contacto.
  - La red no se vuelve a construir al cambiar de página. El fundido actual se mantiene.
  - En todos los índices existentes, se destaca el último título que llegó bajo el encabezado. Al fondo de la página, el de la sección elegida. Incluye Privacidad y Términos.
- Fuera de alcance, y por qué:
  - La red en teléfono y tableta: sigue apareciendo solo desde 1200 px (D70).
  - Índices nuevos en Proyectos, Stack, Sobre mí y Trayectoria: no se pidieron.
  - Cambios en los textos.

## Enfoque técnico

- La red se monta una sola vez en `root.tsx`, fuera de la página. Así React no la desmonta al navegar.
- Se funde con el resto de la página, sin `view-transition-name` propio: una capa aparte la sacaba de debajo del velo y producía un destello al navegar (corregido el 1 de enero de 2027).
- Todas las cabeceras con red reservan el mismo alto y usan la columna de lectura. La red queda del mismo tamaño y en el mismo lugar, sin tapar contenido.
- El título y la bajada quedan centrados en el alto reservado.
- El índice marca su enlace con `aria-current="location"`. Los estilos salen de ese atributo.

No se ajusta la red al alto de cada título: cambiaría de tamaño entre páginas y se perdería la continuidad.

## Modelo de datos

No aplica.

## API

No aplica.

## Interfaz

Nada carga datos: cargando, vacío y error no aplican.

| Pieza | Computador (desde 1200 px) | Teléfono y tableta |
|---|---|---|
| Red | A los lados del título | No aparece |
| Índice | La sección actual va sobre el degradado (D73) | Se destaca al abrir el índice plegado |

## Casos borde

- Movimiento reducido: la red queda quieta y no hay fundido.
- Sin JavaScript: la red se ve y el índice no destaca nada.
- Antes de que el primer título llegue bajo el encabezado: el índice no destaca nada.
- Sección más alta que la pantalla: sigue destacada hasta que el título siguiente llegue bajo el encabezado.
- Entrar por un enlace a una sección: el índice marca según lo que se ve.
- Accesibilidad: la red en movimiento constante no cumple WCAG 2.2.2 (D70), y ahora en más páginas.

## Cómo se comprueba

| Punto | Criterio | Prueba |
|---|---|---|
| Red | Aparece en las páginas incluidas y no en las tres excluidas | Recorrido en los dos idiomas a 1280 px |
| Continuidad | Al navegar no parpadea ni se reconstruye | Revisión en Chrome |
| Espacio | No pasa por detrás de textos ni tarjetas, sin desplazamiento horizontal | Capturas a 1199, 1200 y 1280 px, dos temas |
| Índice | Destaca la sección que se lee | Recorrido de cada página con índice |
| Calidad | Sin errores nuevos | `npm run build` y `npm run lint` |

## Tareas

Propuesta. Aprobada la especificación, viven en el Backlog.

| Orden | Tarea | Depende de | Horas base | Cómo se comprueba |
|---|---|---|---|---|
| 1 | Compartir la red entre páginas | Ninguna | 3 | Navegación sin reconstrucción |
| 2 | Igualar las cabeceras | 1 | 2 | Capturas |
| 3 | Destacar la sección en el índice | Ninguna | 2 | Recorrido |
| 4 | Comprobar el conjunto | 2 y 3 | 1 | Tabla anterior |
