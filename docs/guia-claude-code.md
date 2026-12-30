# Guía para trabajar con Claude Code

Referencia rápida de las herramientas. El tutorial, con la teoría, los motivos y un ejemplo completo, está en Notion: [Cómo trabajar con Claude en este proyecto](https://app.notion.com/p/43449b9595e181a19247cb30d21fd663).

**El acuerdo:** tú programas y decides. Claude enseña, da pistas, revisa y hace lo repetitivo. El reparto exacto está en la skill `mentor`, en `.claude/skills/`, que no se versiona.

## 1. La idea que explica casi todo

Claude no recuerda conversaciones anteriores por sí solo. En cada mensaje relee todo lo que hay en la sesión: instrucciones, archivos abiertos, resultados de comandos y lo conversado. Eso es el **contexto**.

De ahí salen las dos reglas principales:

1. **Lo que está en el contexto se paga en cada mensaje.** Una sesión larga cuesta más por turno, aunque la pregunta sea corta. Parte se cobra más barata gracias a la caché, pero no es gratis.
2. **Lo que no está en el contexto ni en los archivos, Claude no lo sabe.** Si importa, escríbelo en el repositorio.

Trabajar bien consiste en dar el contexto justo: ni de menos, porque adivina, ni de más, porque se distrae y gastas.

## 2. Qué herramienta usar para cada cosa

| Herramienta | Qué es | Cuándo se carga | Úsala para |
|---|---|---|---|
| Tu mensaje | La petición | Una vez, y queda en la sesión | Qué quieres y cómo se comprueba |
| `CLAUDE.md` | Reglas del proyecto | Siempre | Lo que vale en toda sesión |
| Skills | Instrucciones especializadas | La descripción siempre, el contenido solo al usarla | Procedimientos y criterios por área |
| Modo plan | Analiza sin modificar | Cuando lo activas | Cambios de varios archivos o con dudas |
| Permisos | Lo que puede y no puede hacer | Siempre | Reglas que no admiten excepciones |
| Hooks | Comandos automáticos ante un evento | Al ocurrir el evento | Formatear o comprobar sin depender de Claude |
| Subagentes | Claudes auxiliares con contexto propio | Cuando se lanzan | Búsquedas muy amplias o una revisión independiente |
| Conectores (MCP) | Acceso a servicios como Notion | Nombres al inicio, detalle al usarlos | Leer y escribir fuera del repositorio |

La diferencia más importante: **`CLAUDE.md` y las skills orientan; los permisos y los hooks obligan.** Por eso el bloqueo de lectura de `.env` está en `.claude/settings.json` y no solo escrito como consejo. Ese bloqueo cubre la lectura directa, no cualquier programa que abra el archivo: revisa los comandos antes de aprobarlos.

### Lo que ya tiene este proyecto

| Skill | Para qué |
|---|---|
| `mentor` | Quién escribe qué, escalera de pistas y revisión sin reescribir |
| `documentar-decisiones` | Registrar decisiones y mantener Notion |
| `despliegue` | Docker, Caddy, GitHub Actions y Oracle para este proyecto |
| `feature-planner` | Definir una función antes de programarla |
| `django-postgres-backend` | Reglas propias del backend |
| `frontend-design-system` | Reglas propias de la interfaz |
| `grill-me` y `grilling` | Cuestionar una decisión hasta que quede clara (Matt Pocock) |
| `tdd` | Escribir primero la prueba (Matt Pocock) |
| `frontend-design` | Proponer direcciones visuales con carácter (Anthropic) |
| `django-expert` | Referencia de Django y DRF (Vinta Software) |
| `supabase-postgres-best-practices` | Referencia de PostgreSQL (Supabase) |
| `vercel-react-best-practices` | Rendimiento en React (Vercel) |
| `web-design-guidelines` | Revisión de accesibilidad e interfaz (Vercel) |

Además usas `flujo-notion`, una skill personal que vale para todos tus proyectos: aprobación de requisitos, tareas, horas, etapas y páginas de cliente. Vive en `~/.claude/skills/`, fuera de este repositorio.

Claude las activa según lo que pidas. También puedes llamarlas por su nombre, por ejemplo `/feature-planner formulario de contacto`.

Las propias (`mentor`, `documentar-decisiones`, `despliegue`, `feature-planner`, `django-postgres-backend` y `frontend-design-system`) mandan sobre las demás. El estilo de respuesta Learning también está activo en el proyecto. El origen y la versión de las externas están en `.claude/THIRD_PARTY.md`, que no se versiona.

## 3. El ciclo de trabajo

### Explorar → Planificar → Construir → Comprobar → Guardar

1. **Explorar.** "Lee cómo funciona X y explícamelo. No cambies nada."
2. **Planificar.** Pide un plan y discútelo. Corregir una frase del plan es mucho más barato que corregir diez archivos.
3. **Construir.** Una tarea pequeña por vez. Lo central lo escribes tú; si te atascas, pide una pista.
4. **Comprobar.** Pide la evidencia: resultado de los tests o captura de pantalla.
5. **Guardar.** Revisa los cambios, haz commit y abre el pull request. Empieza cuando declares terminada la planificación.

**Cuándo saltarte el plan:** si puedes describir el cambio exacto en una frase, pídelo directamente.

### Tu parte no se delega

Decide el alcance, lee los cambios antes de aceptarlos y asegúrate de poder explicar cada pieza. Es un proyecto de portafolio: te preguntarán por él en una entrevista.

## 4. Cómo pedir las cosas

Un buen pedido tiene cuatro partes: **qué quieres, dónde, qué límites hay y cómo se comprueba.**

| En vez de | Escribe |
|---|---|
| "Haz el formulario de contacto" | "Usa `feature-planner` para el formulario de contacto. Quiero nombre, correo y mensaje. Sin archivos adjuntos. No escribas código todavía." |
| "No funciona" | "Al enviar el formulario con el correo vacío aparece un error 500. Creo que falta validar en el serializer. Dame una pista para comprobarlo, no la solución." |
| "Mejora el diseño" | "En la sección de servicios a 375 px el título se corta. Corrígelo sin cambiar la versión de escritorio y muéstrame capturas de ambas." |
| "Revisa todo el código" | "Revisa solo los cambios de esta rama. Busca errores y problemas de permisos, no estilo." |

Frases útiles:

- "Antes de empezar, hazme las preguntas que necesites."
- "Dame dos opciones, tu recomendación y qué pierdo con ella."
- "Explícame este archivo como si tuviera que defenderlo en una entrevista."
- "¿Qué parte de esto no comprobaste?"

## 5. Gastar menos tokens

De mayor a menor efecto:

1. **Una tarea por sesión.** Al cambiar de tema, abre una sesión nueva o usa `/clear`. Es el hábito que más ahorra.
2. **Reinicia en lugar de insistir.** Si dos correcciones no funcionaron, empieza de nuevo con un pedido mejor que incluya lo aprendido. Los intentos fallidos siguen ocupando contexto.
3. **Señala el archivo.** "En `backend/apps/contact/views.py`…" evita que busque en todo el proyecto.
4. **Pega solo lo necesario.** El error y las líneas cercanas, no el registro completo.
5. **Elige el modelo según la tarea.** Opus para arquitectura y problemas difíciles; Sonnet para cambios claros y acotados. Un nivel de esfuerzo menor también reduce el gasto en tareas simples.
6. **Interrumpe pronto.** Si va por mal camino, detenlo en el primer minuto.
7. **Mantén `CLAUDE.md` corto.** Se carga siempre. La documentación aconseja menos de 200 líneas. Lo que sea de un área va en una skill.
8. **No acumules skills ni conectores.** Desactiva los que no uses. Con `gh`, Claude trabaja con GitHub sin necesitar otro conector.
9. **Usa subagentes con criterio.** Mantienen limpio tu contexto, pero cada uno gasta sus propios tokens. Varios a la vez multiplican el consumo.

Si una sesión larga debe continuar, usa `/compact` e indica qué conservar: `/compact conserva las decisiones de la API y los tests pendientes`.

**Para medir:** `/context` muestra qué ocupa espacio y `/usage` el consumo. Si tu versión de la aplicación no los muestra, pregunta "¿en qué se fueron mis tokens en esta sesión?".

**En qué no ahorrar:** en el plan ni en las comprobaciones. Rehacer sale más caro.

## 6. Seguridad

- Nunca pegues contraseñas, tokens ni claves en el chat. Escríbelos tú en `.env`.
- Lee cada permiso antes de aceptarlo, en especial si borra, publica o instala.
- Revisa una skill antes de instalarla: son instrucciones que Claude seguirá. Las de este proyecto se revisaron buscando scripts y comandos sospechosos, y están fijadas a una versión.
- El repositorio es público. Antes del primer `push`, revisa qué archivos se suben.

## 7. Cómo se conecta con Notion

| Dónde | Qué vive ahí |
|---|---|
| Notion | Backlog, requisitos, etapas, estado de cada proyecto y estándares de diseño |
| Repositorio | Código, especificaciones, decisiones técnicas y el HTML de referencia del diseño |

Cada dato tiene un solo lugar; en el otro va un enlace.

Un hook en tu configuración personal (`~/.claude/settings.json`) rechaza las escrituras de Claude en Notion si no cargó `flujo-notion` en la sesión. Solo cubre el conector de Notion: lo que tú edites en la aplicación no pasa por él.

Ejemplos:

- "Lee la tarea TAR-3 del Backlog en Notion y prepara el plan."
- "Terminé la TAR-3 en 6 horas y confirmo sus criterios. Ciérrala y enlaza el pull request."

## 8. Base de datos

Desarrollo y producción usan PostgreSQL en Oracle, en bases separadas. El motivo está en [D2](https://app.notion.com/p/43449b9595e181a7b226f9b20a3130e5).

- **Las tablas las crea Django** con migraciones. No las crees a mano: el código y la base dejarían de coincidir.
- **El puerto 5432 no se abre a internet.** Para entrar a la base del servidor se usa un túnel SSH.
- **Desarrollo y producción** tienen bases y usuarios distintos.

## Rutina diaria

1. Elige **una** tarea de "Esta semana" que no esté bloqueada, pásala a "En curso" y anota el inicio.
2. Abre una sesión nueva y pide el plan.
3. Corrige el plan y apruébalo.
4. Escribe tu parte en pasos pequeños, con una comprobación en cada uno.
5. Pide revisión: "dime qué mirar, no lo corrijas".
6. Haz commit, abre el pull request, marca los criterios cumplidos, anota las horas y qué aprendiste, y mueve la tarea.
7. ¿Claude repitió un error que ya habías corregido? Añade una línea a `CLAUDE.md` o a la skill correspondiente. Si no se repitió, no agregues nada.

## Plan de práctica

Es la vista "Ruta de aprendizaje" del [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49): cada tarea indica quién escribe y qué practicas.

## Fuentes

Documentación oficial:

- [Buenas prácticas de Claude Code](https://code.claude.com/docs/en/best-practices)
- [Gestión de costos](https://code.claude.com/docs/en/costs)
- [Memoria y CLAUDE.md](https://code.claude.com/docs/en/memory)
- [Skills](https://code.claude.com/docs/en/skills)

Experiencias de la comunidad, que son opiniones y no mediciones:

- [Consejos de un miembro del equipo de Claude Code, en Hacker News](https://news.ycombinator.com/item?id=46256606)
- [Separar planificación y ejecución, en Hacker News](https://news.ycombinator.com/item?id=47106686)
