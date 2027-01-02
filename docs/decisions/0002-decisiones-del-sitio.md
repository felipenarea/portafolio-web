# 0002: Decisiones del sitio

**Estado:** aceptada · **Fecha:** 2026-12-12 · **Complementa a:** [0001](0001-stack-base.md)

## Contexto

El objetivo cambió: el sitio se dirige primero a empresas con equipo de desarrollo y después a quien busca apoyo técnico. Suma inglés, agenda, analítica y blog, repartidos en tres [sprints](../specs/2026-12-12-sitio-profesional.md). El análisis de opciones de cada decisión está en [Notion](https://app.notion.com/p/43349b9595e1814985e7c217c91101bc).

## Decisiones

| # | Tema | Elección | Alternativa descartada | Motivo |
|---|---|---|---|---|
| D1 | Contenido | MDX, un archivo por idioma | Tablas en PostgreSQL | Cambia poco, se escribe como un artículo y queda visible aunque caiga la API |
| D2 | Base de desarrollo | En Oracle, separada de producción, por túnel SSH | Contenedor local | El equipo local tiene pocos recursos |
| D3 | Usuario de Django | Propio, basado en `AbstractUser` | El incluido en Django | Cambiarlo después de la primera migración es costoso |
| D4 | Contrato de la API | Tipos de TypeScript generados desde OpenAPI | Tipos a mano | Un cambio incompatible falla al compilar y no en producción |
| D5 | Abuso del formulario | 3 envíos por hora y conexión, contados en el servidor, con la caché en PostgreSQL | Contador en el navegador, o Redis | El navegador se puede saltar, y Redis es otro servicio que mantener |
| D6 | Correo | Cuenta dedicada por SMTP. Con dominio, buzón propio con copia al personal | Enviar directo desde el servidor | Sin dominio, terminaría en spam |
| D7 | Despliegue | Dos veces a mano y después GitHub Actions con aprobación | Automatizar desde el inicio | Para arreglar una automatización hay que conocer los pasos |
| D8 | Respaldos | Copia diaria cifrada a Google Drive, conservada 30 días | Solo Oracle | Perder la cuenta de Oracle no debe significar perder los datos |
| D9 | Idiomas | Rutas `/es/` y `/en/`. Textos de interfaz en archivos de traducción | Traducir en el navegador | Los buscadores necesitan una dirección por idioma |
| D10 | Analítica | Umami en el servidor, desde el sprint 2 | Analítica propia | Cubre lo necesario sin construir un panel |
| D11 | Agenda | Google Calendar es la única fuente de disponibilidad | Editar horarios en el sitio | Dos copias de la agenda terminan contradiciéndose |
| D12 | Datos de contacto | Anonimizar a los 24 meses | Borrar todo, o conservarlo todo | Permite analizar el historial sin acumular datos personales |
| D13 | Móvil | Una columna como base y mejoras propias en cada versión ",5" | Un sitio móvil aparte | Un solo código y nada ilegible desde la V1 |
| D14 | Blog | El artículo nace en el sitio y se comparte a mano en LinkedIn | Leer las publicaciones desde LinkedIn | LinkedIn no permite leerlas |
| D15 | Teléfono | No se publica. Se retoma con un número exclusivo | Enlace de WhatsApp | El enlace muestra el número |
| D16 | Dirección visual. **Reemplazada por D20** | "Argumento": portada oscura, lectura clara y casos que abren con una pregunta | Una pieza interactiva o un plano en la portada | El texto es el producto, y la pregunta muestra cómo se razona |
| D17 | Valores de diseño | En el código, como variables CSS | Notion o Figma como fuente | Cada cambio se hace una vez y queda en Git |
| D18 | Temas | Botón para cambiar entre claro y oscuro, en la V1.5. Se llega en claro | Tema fijo, o seguir la preferencia del sistema | Pendiente de escribir por el autor |
| D19 | Componentes | Ajustar los tokens de shadcn/ui, componer encima y verlos en una página interna, solo en desarrollo | Storybook, o editar cada componente | No suma dependencias a un sitio pequeño |
| D20 | Dirección visual en dos temas | "Argumento" se mantiene. La portada sigue al tema: todo claro o todo oscuro | Portada siempre oscura, o tres combinaciones | Pendiente de escribir por el autor |
| D21 | Colores y degradado | Vino a coral, con azul tinta en los botones del tema claro. Degradado solo en la cifra del caso principal y en el cierre de contacto | Petróleo y ámbar, índigo, o un degradado de azul a coral | Una transición que no pase por grises ni cafés, y el blanco como protagonista del tema claro |
| D22 | Letra, espacios, radios y anchos | Cuatro tamaños de letra, siete espacios, dos radios y dos anchos | Los nueve tamaños de la maqueta, o un solo radio | Con pocos tamaños la jerarquía se entiende, y los botones se reconocen por su forma |
| D23 | Lugares del degradado. **Amplía D21** | La cifra del caso principal, el panel de resultado de cada caso y el cierre de contacto | Solo los dos lugares de D21, o también títulos y bordes | Señala la prueba, el resultado y la invitación a escribir |
| D24 | Degradado sutil. **Amplía D23** | Velo en los encabezados, filo en las listas de etapas y línea de avance de lectura | Solo los tres lugares de D23, o un fondo intenso en toda la página | Invita a seguir leyendo sin perder el minimalismo |
| D25 | Cuándo se publica Servicios | Página informativa en el sprint 1, y cobros en el sprint 3 | Todo en el sprint 3, o la página en el sprint 2 | Pendiente de escribir por el autor |
| D26 | Copias de los contactos en el correo | Se borran a los 24 meses, en las dos cuentas | Conservarlas sin plazo, o que el aviso solo enlace al panel | Un solo plazo para todo, igual al que promete la página de privacidad |
| D27 | Easter egg: qué se puede atacar | (Reemplazada por D43) El sitio real, con reglas, y un reto oculto con datos falsos | Solo un reto aislado, o un servicio vulnerable aparte | Permite recibir errores verdaderos sin exponer a quienes escribieron |
| D28 | Reporte de fallos | (Reemplazada por D43) `security.txt`, correo y página de reglas | El formulario de contacto, o issues en GitHub | El reporte es privado y no cambia la base de datos |
| D29 | Cuándo sale el easter egg | (Reemplazada por D43) Sprint 3 | Sprint 2, o solo en el backlog | Primero se comprueba que el sitio aguanta y que un respaldo se restaura |
| D30 | Piezas parecidas | Se unen las que comparten estructura: `Row`, `Steps` y `ResponsiveTable`. `Row` se retiró con D79 | Un componente por cada uso | Un cambio se hace una sola vez |
| D31 | Estándares de diseño | Base de datos en Notion, con plantillas por parte y relación con cada proyecto | Una página por proyecto | Mantener la consistencia entre proyectos |
| D32 | Estimación del tiempo | Horas por tarea, con un margen de 25 % o más. El requisito suma sus tareas | Estimar cada requisito | Dejar tiempo para problemas no previstos |
| D33 | Diseño en el repositorio. **Reemplazada por D34** | Copia del HTML con textos de ejemplo | Copia completa, con los borradores reales | Lo que Git publica una vez queda en el historial |
| D34 | Versión única del diseño. **Reemplazada por D47** | Un solo HTML en el repositorio, con los textos reales | Dos copias: una de ejemplo y otra privada | Será la base de los textos del sitio final, y reduce el consumo de tokens |
| D35 | Aprobación de requisitos y tareas | (Para las tareas, reemplazada por D44) El autor aprueba a mano. Lo aprobado cambia solo con la etiqueta "Corregido" y un historial. Aprobación es solo la revisión del texto. El Estado de un requisito es solo el avance y se calcula desde sus tareas | Texto invariable, sin correcciones | Mantener la transparencia |
| D36 | Etapas de un proyecto | Base Etapas en Notion, relacionada con el proyecto y sus tareas. Horas, fechas y avance se calculan | Columna de opciones en el Backlog, con una tabla copiada a mano | Cada dato en un solo lugar, y una base que sirve para cualquier proyecto |
| D37 | Qué ve un cliente | Una página de seguimiento por cliente. Las bases quedan privadas | Invitarlo a las bases, o un portal externo | Las bases reúnen datos de todos los proyectos |
| D38 | Bloqueo de un requisito | Bloqueado solo si todas sus tareas pendientes están bloqueadas. Cambia una regla de D35 | Bloqueado mientras no termine un requisito del que depende | Coincide con el plan de tareas |
| D39 | Procedimiento de Notion | Un hook personal rechaza las escrituras si la skill `flujo-notion` no está cargada | Confiar en la descripción de la skill | No depende de que Claude se acuerde |
| D40 | Señal al pasar el cursor | Ningún estado se comunica solo con color. La barra de navegación y los botones suman un subrayado animado. Falta definir la señal del resto de los controles | Exceptuar el cursor encima de la regla | Mantener la regla |
| D41 | Estructura de los cobros de un proyecto | Presupuesto por etapa, con el preproyecto gratis. El sitio lo explica sin cifras | Presupuesto único, o cobro por horas | Calza con poder detenerse al final de cualquier etapa (propuesto por Claude) |
| D42 | Qué guarda la base de datos | Contactos y solicitudes de reunión, incluidas las no enviadas | Solo contactos, o solo las solicitudes enviadas | Reservar la hora mientras se completa y saber quién se interesó |
| D43 | Reporte de fallos de seguridad y reto oculto | Se descartan los dos. Reemplaza a D27, D28 y D29 | Mantenerlos en el sprint 3 | "Es demasiado específico y probablemente no sea utilizado por usuarios" |
| D44 | Qué se aprueba | Solo los requisitos. Una tarea se puede empezar cuando su requisito está aprobado. Reemplaza a D35 en lo que toca a las tareas | Aprobar también cada tarea | "Su aprobacion depende exlusivamente del requisito que dependen. no necesita ese campo" |
| D45 | Etapa de una tarea | La define su requisito, que se desarrolla íntegramente en una etapa; la tarea la calcula sola | Elegirla o copiarla en cada tarea | Cada etapa entrega requisitos completos (propuesto por Claude) |
| D46 | Cómo se genera el HTML de cada página | Al compilar con Vite (generación estática); pieza aún no elegida | React sin HTML generado, cambiar de herramienta, generar en servidor | "prefiero la solucion B ya que es muy importante tener previsualizacion al compartir una pagina" |
| D47 | Los textos se deciden en el sitio y el HTML queda como referencia. Reemplaza a D34 | Los textos se terminan y se deciden en el sitio. El HTML de diseño es solo referencia visual | El HTML como fuente de los textos, o descartarlo | "No voy a seguir con el diseño en html, de ahora en adelante vamos a terminar de complementar y decidir los textos sobre la página misma. Nos sirve como referencia." |
| D48 | Cómo se centralizan los estilos | Los valores de diseño y las etiquetas HTML generales en `index.css`. Cada pieza lleva sus clases de Tailwind en su componente, sin un CSS propio | Un archivo CSS por componente, o CSS Modules | "mi objetivo es poder tener los estilos de cada clase centralizado. Así si quiero cambiar el estilo por completo, no debo revisar cada archivo" |
| D49 | Con qué se generan las rutas y el HTML | React Router en su última versión, en modo framework | `vite-react-ssg`, que usa React Router 6 | Versión actual de una librería muy extendida, sin una pieza aparte para generar el HTML (propuesto por Claude) |
| D50 | Formato de las direcciones | Traducidas en cada idioma bajo `/es/` y `/en/`, en minúsculas, con guion, sin tildes y con `/` final. La raíz lleva al idioma del navegador, y si no a inglés | Las mismas palabras en los dos idiomas | Se entienden al compartirlas y ayudan a los buscadores (propuesto por Claude) |
| D51 | Carrusel en Inicio | Carrusel de shadcn/ui en lugar de los bloques "Caso principal" y "También", con avance automático y pausa, también al poner el cursor. Al levantar el dedo vuelve a avanzar a los 7 segundos | Carrusel manual, o los bloques fijos | "que sirva como carta de presentacion de las distintas paginas como trayectoria, servicio, etc. ademas de los proyectos que quiera exponer" |
| D52 | Columna centrada y carrusel a todo el ancho | Columna de 672 px al centro, 64 px entre secciones, índice plegado desde 1040 px y carrusel al ancho de la ventana desde tablet. Ajusta D22 | La columna de 560 px pegada a la izquierda, con 96 px entre secciones | "Son demasiado grandes los espacios entre elementos en escritorio y tablet" y "la columna deberia estar centrada" |
| D53 | Todos los proyectos se cuentan a fondo | No hay fichas breves: cada proyecto tiene su página y sus archivos están en una sola carpeta | Casos a fondo y fichas breves | "Solo van a haber proyectos a fondo, no existen fichas breves" |
| D54 | La cifra con degradado va en toda tarjeta de caso. **Amplía D23** | Toda tarjeta de caso con una cifra la muestra sobre el degradado | La cifra solo en el caso principal | "Pone lo del 93% de precision en la tarjeta izquierda como el proyecto de tesis" |
| D55 | Siluetas de logos y movimiento en las tarjetas de Stack | Cada tarjeta lleva el logo en silueta, según el tema. Las librerías usan el de su lenguaje. Las tarjetas entran en cascada, suben con el cursor y solo una se abre a la vez | Iconos de concepto de Lucide | "que sea de estetica de silueta simplemente. Ademas algo de movimiento a la pagina, un hoover sobre la carta completa que sea notable" |
| D56 | Sobre mí sin fotografías | La página Sobre mí se publica sin fotos y sin espacios reservados para ellas | Los dos espacios opcionales del diseño | "No incluire foto sobre mi" |
| D57 | Cómo trabajo en generalidades | La página cuenta cómo actúa el autor, sin casos específicos de trabajos anteriores | Contar un desacuerdo y una emergencia reales, sin nombres | "Prefiero no contar casos especificos, solo generalidades que sean buena forma de publicitarme" |
| D58 | Logo propio | Logo FN en flor, con una versión para fondo claro y otra para oscuro, en la cabecera, el pie y la pestaña | Seguir con el logo provisional | Motivo pendiente: el autor lo escribe |
| D59 | Correo público | contacto@felipenarea.dev, con el dominio propio | Cuenta nueva de Gmail | La dirección se conserva aunque cambie el proveedor (motivo propuesto por Claude, aceptado por el autor) |
| D60 | Condiciones de los servicios. **D80 cambia la garantía a 90 días y quita el máximo mensual** | Preproyecto gratis de 1 hora, hasta 4 al mes. Garantía de 180 días. El código es del cliente cuando está pagado, y se pueden reutilizar piezas genéricas | 2 o 1 preproyectos al mes; 30, 60 o 90 días; otras formas de propiedad | Motivo pendiente: el autor lo escribe |
| D61 | Resultado en cada tarjeta de Inicio. **Amplía D23 y D54** | Toda tarjeta del carrusel muestra un resultado sobre el degradado, sin imágenes | Imágenes definitivas en cada tarjeta | "debe ser llamativo para entregar confianza y expertis y logros especificos" |
| D62 | Público y título que se prioriza | "Ingeniero Civil Informático". Además de los equipos de desarrollo y sus líderes, el sitio se orienta a quien busca un consultor informático independiente, con foco en empresas pequeñas y medianas | Priorizar "desarrollador backend y full stack" | Motivo pendiente: el autor lo escribe |
| D63 | CV descargable. **Reemplazada por D76** | Se publica como lo usa el autor | Quitarlo hasta igualarlo con Trayectoria | "es el mejor resumen que tengo" |
| D64 | "Actualmente" en Inicio | Se quita el bloque | Actualizar su texto | "Actualmente no me gusta nada, quitalo" |
| D65 | Secciones de Inicio | Reglas del negocio, rubros, preguntas que resuelve, qué puede hacer la IA, cuándo usarla, trabajo en pareja con IA y el título explicado para quien lo lee desde Europa. Los títulos de Inicio y Servicios parten con lo que se busca, y ambas páginas dicen "consultor informático". "Primero entiendo el problema" pasa a Cómo trabajo | Mantener los negocios con textos pendientes; mostrar un ejemplo específico de una regla | "Quiero Mensajes contundentes y no excederme con el texto" |
| D66 | Movimiento en todo el sitio. **Amplía D40 y D55** | Entrada en cascada, aparición al desplazarse, línea de avance de lectura, fundido entre páginas y respuesta de los controles, solo con CSS. Duraciones de 200 y 500 ms, separación de 60 ms y subida de 24 px | Pantalla de bloques grises al cargar, o una librería de animación | "quiero mayor movimiento y dinamismo". La técnica es una propuesta de Claude que el autor aceptó: no atrasa la lectura |
| D67 | Fondo animado, ilustración e íconos en Inicio | Red de puntos tras el título, que se detiene a los 5 segundos; dibujo de línea en la sección de reglas, e íconos en las listas de rubros, IA y carrera | Ventana de código que se escribe sola, o esquemas con cajas | "agregar algunos elementos que sirvan para demostrar mi area informatica, tecnologia y negocios" |
| D68 | Índice y acordeón en Inicio, índices del sitio y fondo. **Modifica D67** | Índice bajo el carrusel; preguntas en acordeón cerrado; índices en una línea por título, con separador, usando el margen izquierdo; red que se mueve en V sin parar, con control de pausa | Títulos partidos con la lectura centrada; un trazo que recorre la red | "que se eviten saltos de linea para un mismo titulo y un separador entre titulo" |
| D69 | Letra de los títulos | Se conserva Literata con tamaño óptico, 126 KB | La versión solo con grosor, 58 KB | El autor no lo indicó: "Déjala así" |
| D70 | Red de Inicio. **Modifica D68** | Se construye al cargar y transmite señales sin parar, fuera del texto y sin botón de pausa | La red en V, nodos que siguen el cursor, y detenerla antes de 5 segundos | "La animacion A debe ser constante" y "no necesito el boton". Se acepta que no cumple WCAG 2.2.2 |
| D71 | Dibujo del encabezado de Inicio. **Modifica D70** | Sistema distribuido asimétrico: malla a la izquierda, arquitectura a la derecha y dos puentes que se encienden solo al pasar una señal. Bajo 1200 px de ancho no se muestra | Red única a la derecha, núcleo con satélites, dibujos sueltos a la izquierda | "algo de asimetria estaria bien, aunque manteniendo un equilibrio visual" |
| D72 | La red acompaña los títulos de todo el sitio. **Modifica D71** | En todas las páginas salvo Privacidad, Términos y Contacto, con cabeceras más altas para mantener su tamaño | Encoger la red en cada página | "Agrandemos las cabeceras para mantener el tamaño del grafo-red" |
| D73 | La sección actual del índice va sobre el degradado. **Modifica D23** | La entrada actual de todo índice se rellena con el degradado | Barra lateral y color de enlace | "me gustaria que rellene el espacio del titulo con el degradado establecido para destacarlo" |
| D74 | Trayectoria muestra logros específicos, solo profesionales | Cada empleo puede mostrar responsabilidades, logros y tecnologías con datos específicos, sin información interna de las empresas | Función en general sin cifras, o logros sin cifras | "mantener informacion de logros estrictamente profesional" |
| D75 | Cuántas tareas pueden estar en curso | Sin máximo | Máximo de dos tareas a la vez | La regla "es anticuada" |
| D76 | El CV coincide con Trayectoria. **Reemplaza D63** | Los dos CV usan los cargos, logros y tecnologías de la página. Las tecnologías de uso académico o de microproyectos se muestran con ese nivel | Publicar el CV como lo usaba el autor | "para coincidir lo que dice trayectoria" |
| D77 | Voz de Trayectoria y del CV | Tercera persona del singular, formal y en presente, también en los empleos terminados | Primera persona en pasado, o pasado en los empleos terminados | "como estaba el CV original" |
| D78 | Cómo trabajo responde preguntas e incluye una recomendación. **Complementa D57** | El método en cinco pasos y nueve preguntas con respuestas breves, sin tablas. Una frase de una carta de recomendación, publicada con permiso | Conservar los temas y mejorar la redacción, o separar empresas y clientes independientes | "respuestas cortas o textos directos a responder dudas comunes" |
| D79 | Sobre mí es un relato personal. **Complementa D56** | Abre con "Qué me mueve" y "Hacia dónde voy", y sigue en primera persona. De la familia solo se cuenta la influencia profesional de su padre, con una cita suya. Lleva el índice lateral de las páginas largas, y se retira `Row`, que quedó sin uso | Conservar cinco bloques de datos, o usar los títulos "Misión" y "Visión" | "quiero algo bien construido" y "vela por ser genuino" |
| D80 | Servicios se ordena para convencer. **Cambia D60 y complementa D25 y D41** | Abre con cuatro compromisos y una tabla de problemas y soluciones. Las cinco etapas pasan a tres pasos. Las restricciones van al final. La garantía baja a 90 días, se quita el máximo de preproyectos al mes y se explica el cobro: precio cerrado por etapa, anticipo y pago según el avance | Conservar las cinco etapas, o decir los límites al principio | "son los primeros parrafos o tablas las que convencen" |
| D81 | La tarjeta de la memoria destaca "4 normas" | La cifra de las tarjetas pasa de "8 de 8" a "4 normas", con el texto "de construcción que el computador revisa en un modelo 3D", en los dos idiomas | Conservar "8 de 8 pruebas", o destacar "7,95 m" | Buscaba un título "más atracitvo". La cifra elegida la propuso Claude |
| D82 | El carrusel muestra el caso del sitio en lugar de la tarjeta de Proyectos | Se quita la tarjeta que destacaba el 93 % de FreeBreath y entra la del caso de este sitio, con "81 decisiones registradas" | Conservar la tarjeta de Proyectos | El autor indicó el cambio; falta que escriba el motivo |

## Patrones

Un patrón se usa solo si resuelve un problema presente. Cada decisión futura anota el patrón, el antipatrón que evita y lo que cuesta.

| Patrón | Dónde | Antipatrón que evita |
|---|---|---|
| Fuente única de verdad | Stack armada desde los proyectos, y agenda desde Google Calendar | Listas paralelas que se contradicen |
| Contrato verificado | Tipos generados | Frontend y backend que cambian por separado |
| Limitación de frecuencia en el servidor | Formulario | Confiar en el navegador para la seguridad |
| Idempotencia | `submission_id` | Mensajes duplicados por reintentos |
| Anonimización | Contactos antiguos | Acumular datos personales "por si acaso" |

## Consecuencias

- El servidor debe existir antes de empezar el backend, porque ahí vive la base de desarrollo.
- El usuario de desarrollo necesita permiso para crear bases: Django crea una temporal en cada ejecución de las pruebas.
- El límite por conexión puede afectar a una oficina que comparte salida a internet. Por eso el aviso ofrece el correo.
- El contador de DRF no es atómico: dos envíos simultáneos podrían pasar ambos. Con este volumen se acepta.
- La V1 pide no indexar. Ese bloqueo se retira en el sprint 2, y olvidarlo dejaría al sitio fuera de los buscadores.
- Un dominio `.dev` exige HTTPS en los navegadores. Caddy lo resuelve.
- La imagen oficial de Umami no permite servirlo bajo una subruta: irá en un subdominio.
- La autorización de Google Calendar vence a los 7 días si la aplicación queda en modo de prueba. Debe pasar a producción.
- El HTML del diseño tiene información personal (D34) y entró al primer commit con relatos aún sin confirmar, de modo que quedó en el historial público. Desde D47 es solo referencia: cada relato se confirma al escribirlo en el sitio.

## Referencias

- [Límites de frecuencia en DRF](https://www.django-rest-framework.org/api-guide/throttling/)
- [Sitios en varios idiomas, Google](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)
- [Imagen de Umami](https://github.com/umami-software/umami/pkgs/container/umami)
- [Audiencia y vencimiento de permisos, Google Cloud](https://support.google.com/cloud/answer/15549945?hl=en)
- [Permisos de LinkedIn](https://learn.microsoft.com/en-us/linkedin/marketing/lms-faq?view=li-lms-2025-11)
