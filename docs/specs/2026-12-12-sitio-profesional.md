# Sitio profesional: alcance y sprints

**Estado:** aprobada el 2026-12-12 · **Reemplaza a:** [alcance del 2026-12-11](2026-12-11-sitio-profesional.md) · **Notion:** [proyecto](https://app.notion.com/p/43349b9595e1814985e7c217c91101bc) y [requisitos](https://app.notion.com/p/43349b9595e18127840feb5fd22c1f64)

El código empieza cuando el autor declare terminada la planificación.

## Narración

Un sitio bilingüe que presenta a un ingeniero que entiende el negocio, diseña el sistema y lo construye. Convence con pocos casos contados a fondo, incluidos los errores, y el propio sitio es una de las pruebas.

## Problema

| Público | Qué necesita saber | Prioridad |
|---|---|---|
| Empresas medianas o grandes, con equipo de desarrollo de más de 5 personas. Sobre todo finanzas, retail y consultoría | Qué ha construido, cómo razona y cómo trabaja con otras áreas | Principal |
| Quien busca apoyo técnico o un socio para un proyecto | Si entiende su problema y cómo contactarlo | Secundaria |

Desde el 31 de diciembre de 2026 (D62) también se orienta a empresas pequeñas y medianas que buscan un consultor informático independiente.

**Tono:** carta de presentación personal.

**Señales de éxito**, desde que exista el dominio:

| Plazo | Meta |
|---|---|
| 30 días | Todas las páginas indexadas |
| 60 días | Primer resultado al buscar el nombre del autor |
| 90 días | Apariciones en 10 búsquedas que no incluyan su nombre |
| Cada mes | 2 contactos pertinentes. Es la métrica principal |

## Sprints

Cada sprint termina con su trabajo de computador y de teléfono. El detalle de tareas está en el [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49).

| Sprint | Versiones | Resultado |
|---|---|---|
| 1 | V1 y V1.5 | Sitio completo, accesible por IP y oculto a buscadores |
| 2 | V2 y V2.5 | Dominio, buscadores, analítica y correo propio. Primeras visitas |
| 3 | V3 y V3.5 | Agenda, cobros, blog, demostraciones y métricas públicas |
| Fuera de los sprints | V4 | Asistente de IA local |

**Móvil:** desde la V1 todo se lee y funciona en el teléfono, con una sola columna como base. Las versiones ",5" agregan la experiencia pensada para móvil. Es un solo sitio y un solo código.

## Alcance del sprint 1

| Página | Contenido |
|---|---|
| Inicio | Propuesta de valor, [presentación y carrusel](2026-12-30-presentacion-y-carrusel.md) (D51), rubros, preguntas que resuelve, criterio para usar IA (D65), CV y contacto. Sin "Actualmente" (D64). Solo lo más relevante |
| Proyectos y una página por caso | Situación, rol, restricciones, decisión difícil, lo que salió mal, resultado y qué haría distinto. Cada proyecto lista sus tecnologías |
| Stack | Tarjetas con buscador. Cada una se abre y muestra un resumen y enlaces a sus proyectos. El nivel de uso es opcional |
| Trayectoria | Empleadores, estudios, certificaciones y CV descargable |
| Cómo trabajo | Método, equipos multidisciplinarios, errores y emergencias |
| Servicios | Compromisos, problemas y soluciones, tres pasos desde la conversación gratuita, cómo se cobra sin cifras y restricciones al final (D25, D80) |
| Sobre mí | Historia, ubicación y aspiraciones |
| Contacto | Formulario clasificado por motivo |
| Privacidad | Datos, plazos y derechos |

Todas existen en español e inglés. Al cambiar de idioma cambian también botones, errores, títulos para buscadores y correos automáticos.

### Contenido

- **Casos a fondo:** el lenguaje para normativas de construcción (trabajo de título), este sitio y, si se confirma que puede contarse, una migración a la nube que falló.
- **Sin fichas breves (D53):** el proyecto universitario de predicción clínica, con crédito al equipo, se cuenta como un caso más. Los trabajos de retail y finanzas, solo si se confirma que pueden contarse.
- **Regla de publicación:** ningún trabajo hecho para terceros se publica sin que el autor confirme que se puede. Cambiarle los datos no basta: también se protege el diseño y la regla de negocio.
- **No se publica:** teléfono, dirección ni documento de identidad. Tampoco logros o certificaciones sin confirmar.

### Agregar un proyecto

Un proyecto nuevo son dos archivos, uno por idioma, que declaran:

| Campo | Obligatorio | Valores |
|---|---|---|
| `title`, `summary`, `slug` | Sí | Texto |
| `kind` | Sí | `company`, `personal`, `university` |
| `status` | Sí | `active`, `finished`, `archived` |
| `featured` | Sí | Verdadero o falso |
| `technologies` | Sí | Identificadores del catálogo de tecnologías |

La compilación falla si falta un idioma o si una tecnología no existe en el catálogo. La página Stack se arma con estos datos: no hay una segunda lista que mantener.

## Alcance de los sprints 2 y 3

| Sprint | Función | Regla principal |
|---|---|---|
| 2 | Dominio `felipenarea.dev` | Se compra y conecta antes de compartir el enlace |
| 2 | Buscadores | Se retira el bloqueo, se registra en Search Console y cada página declara su equivalente en el otro idioma |
| 2 | Umami | Visitas, origen, duración y acciones. Solo el autor entra al panel |
| 2 | Correo con dominio | Recibe todo, siempre con copia al correo personal |
| 3 | Agenda | Necesita su propia especificación. Reglas abajo |
| 3 | Cobros de servicios | Necesita su propia especificación |
| 3 | Blog | Se abre con 3 artículos listos. El artículo nace en el sitio y se comparte a mano en LinkedIn |
| 3 | Revisor de normas | Demostración con una norma de ejemplo. Después, un conciliador de movimientos |
| 3 | Métricas públicas | Opcional: velocidad, cabeceras de seguridad y dependencias. Nunca ataques ni detalles del servidor |

### Reglas ya acordadas de la agenda

- Ofrece horas entre las 8:00 y las 22:00 de Chile, menos lo ocupado en Google Calendar.
- El autor administra su tiempo solo en Google Calendar. El sitio lee y no tiene pantalla para editar bloques.
- Nunca se muestra ni se guarda el motivo de una hora ocupada.
- La solicitud queda pendiente y llega por correo. El evento se crea solo si el autor la aprueba, y entonces se confirma a quien la pidió.

## Fuera de alcance, y por qué

| Qué | Motivo |
|---|---|
| Editor de contenido | Solo edita una persona, que ya usa Git |
| Panel propio de métricas | Umami cubre las visitas y el administrador de Django los contactos |
| Leer publicaciones desde LinkedIn | LinkedIn no acepta solicitudes para ese permiso |
| Teléfono y WhatsApp | Un enlace de WhatsApp muestra el número. Se retomará con un número exclusivo |
| Página por tecnología | Quedarían casi vacías. Las tarjetas cumplen la misma función |
| Simulador de carga | Idea guardada en el backlog |
| Asistente de IA | V4. En 2 núcleos sin tarjeta gráfica hay que medir antes si es útil |

## Modelo de datos

La base guarda los contactos y, desde el sprint 3, las solicitudes de reunión, incluidas las que se empiezan y no se envían (D42). El contenido vive en archivos. La tabla de solicitudes se define en la especificación de la agenda.

Tabla `contact_message`:

| Campo | Tipo | Nulo | Restricción o índice | Motivo |
|---|---|---|---|---|
| `id` | bigint | No | Clave primaria | Identificador interno |
| `submission_id` | uuid | No | Único | Evita duplicados por doble envío |
| `reason` | varchar(32) | No | `job_offer`, `project`, `collaboration`, `conversation`, `other` | Clasificar |
| `locale` | varchar(2) | No | `es`, `en` | Responder en su idioma y analizar |
| `source` | varchar(120) | No, puede ir vacío | Solo el dominio de origen | Saber desde dónde llegó |
| `status` | varchar(16) | No | `new`, `relevant`, `not_relevant`, `closed` | Gestionar y medir |
| `created_at` | timestamptz | No | | Ordenar y calcular plazos |
| `notified_at` | timestamptz | Sí | | Detectar avisos que no salieron |
| `name` | varchar(120) | Sí | Dato personal | Saber a quién responder |
| `email` | varchar(254) | Sí | Dato personal | Responder |
| `company` | varchar(160) | Sí | Dato personal | Contexto, opcional |
| `message` | text | Sí | Dato personal. Entre 20 y 4000 caracteres | La consulta |
| `anonymized_at` | timestamptz | Sí | Si es nulo, nombre, correo y mensaje son obligatorios | Distinguir un registro anonimizado de uno incompleto |

### Datos personales

- A los 24 meses se vacían nombre, correo, empresa y mensaje. El resto se conserva para análisis.
- Los avisos por correo copian el mensaje. Esas copias se borran también a los 24 meses, en las dos cuentas (D26).
- Si la persona lo pide, la anonimización se hace antes.
- Los respaldos se conservan 30 días, así que un dato borrado desaparece de ellos en ese plazo.
- La dirección IP no se guarda con el mensaje. El contador de envíos usa un resumen cifrado de ella que caduca en una hora.
- El contenido de los mensajes no se escribe en los registros del servidor.
- La página de privacidad explica qué se guarda, para qué, por cuánto tiempo, qué se conserva sin identidad y cómo ejercer los derechos de acceso, rectificación, eliminación y oposición.
- **Por verificar antes del sprint 2:** la fecha de vigencia de la Ley 21.719. Una [firma de abogados](https://www.eguigurenyabogados.cl/newsletter/modificaciones-prorroga-regimen-ley-datos-personales) indica que la Ley 21.855 la postergó al 15 de octubre de 2027: falta confirmarlo en LeyChile. Se diseña como si ya rigiera.

## API

| Método y ruta | Quién puede | Entrada | Respuesta | Errores |
|---|---|---|---|---|
| `POST /api/v1/contact-messages/` | Público, 3 envíos aceptados por hora por conexión | `submission_id`, `reason`, `locale`, `source`, `name`, `email`, `company`, `message`, `website` (trampa) | `201` sin datos del mensaje. `200` si el `submission_id` ya existía | `400` por campo, `429` por exceso |
| `GET /api/v1/health/` | Público | Ninguna | `200` con estado | `503` si no hay base de datos |

- No existe una ruta para leer mensajes. Solo se ven en el administrador de Django.
- Un error de validación o un reintento con el mismo `submission_id` no consume intentos.
- `website` es un campo oculto. Si llega con contenido, se responde `201` sin guardar nada.
- El correo se envía después de guardar. Si falla, el mensaje no se pierde.

## Interfaz

Dirección visual elegida: **Argumento**, en tema claro y oscuro (D20), con la paleta Vino a coral (D21), una escala cerrada de medidas (D22), el degradado en tres lugares (D23) y una versión sutil que acompaña la lectura (D24). Se ve en el [HTML de referencia](../diseno/sitio-profesional.html). Es solo referencia visual: los textos se terminan y se deciden en el sitio (D47). El detalle de cada pieza está en [Diseño del sitio](https://app.notion.com/p/43449b9595e181b1bafac2b380c1f68a).

| Vista | Cargando | Vacío | Error | Con datos |
|---|---|---|---|---|
| Páginas de contenido | No aplica | No aplica | Dirección inexistente: página 404 en el idioma de la ruta | Contenido en el HTML |
| Stack | No aplica | La búsqueda no encuentra nada: lo dice y ofrece limpiarla | No aplica | Tarjetas |
| Formulario | Botón desactivado con "Enviando…" | Campos con etiqueta y ayuda | Junto al campo, o aviso general. Se conserva lo escrito | Confirmación que reemplaza al formulario |

**Tarjetas de Stack:** en computador tienen alto fijo y desplazamiento propio, accesible con teclado. En el teléfono crecen al abrirse.

## Casos borde

| Caso | Qué ocurre |
|---|---|
| Doble clic o reintento tras un corte | El mismo `submission_id` crea un solo mensaje |
| Cuarto envío en una hora | `429`, con aviso y el correo de contacto como alternativa. Una oficina entera puede compartir conexión |
| Sin conexión o API caída | Aviso, texto conservado y correo visible. El resto del sitio sigue funcionando |
| Idioma del navegador no reconocido | La raíz lleva a inglés |
| Cambio de idioma dentro de un caso | Lleva al mismo caso, no al inicio |
| HTML o saltos de línea en el nombre | El HTML se muestra como texto y los saltos se rechazan |
| JavaScript desactivado | Se lee todo el contenido y se ve el correo |

## Cómo se comprueba

| Alcance | Criterio | Prueba |
|---|---|---|
| Contenido | El HTML compilado contiene los textos sin ejecutar JavaScript | Prueba sobre los archivos generados |
| Idiomas | Cada página existe en ambos y no queda texto sin traducir | La compilación falla si falta una clave o un archivo |
| Stack | Cada enlace de una tecnología lleva a un proyecto que la declara | Prueba que recorre todas |
| Mensajes | Válido `201`, inválido `400`, repetido no duplica, trampa no guarda, cuarto envío `429` | `pytest` |
| Aviso | Si el correo falla, el mensaje sigue guardado | `pytest` con correo simulado |
| Anonimización | A los 24 meses no queda ningún dato personal y se conserva el motivo | `pytest` con fecha simulada |
| Acceso | Sin sesión de administrador no se ve ningún mensaje | `pytest` |
| Oculto en la V1 | Todas las respuestas piden no indexar | Petición con `curl` |
| Calidad | LCP de 2,5 s o menos en móvil y WCAG 2.2 AA | Lighthouse, teclado y capturas a 375 y 1280 px |

## Pendientes del autor

1. Confirmar que la migración, el conciliador y el relato del desacuerdo se pueden publicar. Se confirma al escribir cada relato en el sitio (D47). El HTML del diseño ya tiene estos relatos como borrador.
2. Confirmar que el código del trabajo de título se puede publicar. La memoria y el código ya están ubicados.
3. Comprobar que el dominio esté libre.
4. Escribir con sus palabras los motivos que siguen pendientes en los documentos de decisión de Notion.
5. Aprobar la especificación del [servidor y el despliegue](2026-12-12-servidor-y-despliegue.md), y responder sus dos decisiones pendientes.
6. Antes de publicar Servicios: consultar qué puede ofrecer según su situación laboral, y definir plazo de garantía, propiedad del código y límites del preproyecto gratuito.
