# Trayectoria con responsabilidades y logros

**Estado:** aprobada el 01-01-2027 (D74) · **Notion:** [requisito](https://app.notion.com/p/43449b9595e1818d8d25f66b7fe99a1f), corregido el 01-01-2027

## Problema

Trayectoria dice dónde trabajó el autor, pero no qué logró. Quien la lee debe descargar el CV para saberlo. Se resuelve si, sin salir de la página, se entiende qué hizo en cada empleo, con qué resultado y con qué tecnologías (D74).

## Alcance

- Incluye:
  - Bajada con el título profesional, la especialidad y los rubros.
  - Cada empleo con una línea de responsabilidad, de uno a cuatro logros y sus tecnologías.
  - Logros con el método XYZ: qué se logró, cuánto o con qué efecto, y cómo. Si no hubo medición, se describe lo construido, sin afirmar una mejora.
  - El trabajo de título, contado como logro y enlazado a su caso.
  - Idiomas. Una tecnología usada solo en ensayos se nombra dentro del logro donde se usó, y el texto lo dice.
  - Título de la pestaña con "Ingeniero Civil Informático" (D62).
  - Los mismos datos en español e inglés.
  - Los dos CV en PDF, con los mismos cargos, logros y tecnologías (D76).
  - FreeBreath, el proyecto de la Feria de Software, y una sección breve con las tecnologías de uso académico o de microproyectos, que dice ese nivel (D76).
  - El certificado Front-End de Meta, con el estado "En curso".
- Fuera de alcance, y por qué:
  - Un caso a fondo sobre la migración a la nube: necesita su propia especificación.
  - Filtros, pestañas o logros plegables: son cuatro empleos y esconderían lo importante.

## Contenido

Los textos y su respaldo están en Notion, en [Experiencia profesional](https://app.notion.com/p/44849b9595e181e7a1f1d0522ed929be). Entran al repositorio cuando el autor los aprueba, porque es público.

Reglas:

- Una idea por logro y cinco líneas como máximo en computador. Eran dos hasta el 01-01-2027, cuando el autor decidió conservar los textos aprobados.
- Tercera persona del singular, formal y en presente, también en los empleos terminados (D77).
- Una estimación dice quién la hizo. Lo hecho en equipo se dice.
- Solo fechas, sin calcular años de experiencia.
- Cada palabra clave aparece dentro de un logro o de las tecnologías de un empleo, nunca en una lista suelta para buscadores. La excepción es "Otras tecnologías", que indica el nivel de uso (D76).

## Enfoque técnico

- Los textos van en `experience.es.mdx` y `experience.en.mdx`, con listas y párrafos de Markdown dentro de `<Entry>`.
- `experience.tsx` agrega el estilo de `ul` a `mdxStyles`.
- `meta` suma `pageTitle`, como ya hace Servicios, y el tipo de `experience.ts` lo exige en los dos idiomas.

`Entry` no cambia. Una propiedad nueva para las tecnologías obligaría a traducir su etiqueta dentro del componente, y un párrafo de Markdown resuelve lo mismo.

## Modelo de datos

No aplica.

## API

No aplica.

## Interfaz

Nada carga datos: cargando, vacío y error no aplican.

| Pieza | Computador | Teléfono |
|---|---|---|
| Empleo | Fechas a la izquierda y detalle a la derecha, como ahora | Fechas sobre el cargo, en una columna |
| Logros | Lista con viñetas | Igual, sin desplazamiento horizontal |
| Tecnologías | Un párrafo al final del empleo | Igual |

## Casos borde

- Empleo sin logros aprobados: muestra cargo, empresa y fechas.
- Lista larga de tecnologías: pasa a la línea siguiente.
- Nombres en inglés dentro del texto en español, como cargos o cursos: se marcan con `lang="en"` cuando son frases.
- El CV conserva datos que la página no muestra, como el debate y las habilidades. Los cargos, logros y tecnologías de cada empleo coinciden (D76).

## Cómo se comprueba

| Punto | Criterio | Prueba |
|---|---|---|
| Logros | Cada uno tiene su fila en "Experiencia profesional", aprobada por el autor | Comparación línea por línea |
| Empleo actual | No aparecen herramientas internas, funciones de la plataforma ni cifras | Lectura del autor en los dos idiomas |
| Idiomas | Los dos archivos tienen los mismos empleos, logros y tecnologías | Comparación de los dos MDX |
| Título | La pestaña muestra el `pageTitle` de cada idioma | HTML generado por `npm run build` |
| Diseño | Sin desplazamiento horizontal | Captura a 375 y 1280 px |
| Código | Sin errores | `npm run lint` y `npm run build` |

## Tareas

Están en el Backlog de Notion, enlazadas desde el [requisito](https://app.notion.com/p/43449b9595e1818d8d25f66b7fe99a1f).
