# Sitio profesional: alcance MVP

**Estado:** reemplazada el 2026-12-12 por [Sitio profesional: alcance y sprints](2026-12-12-sitio-profesional.md). Se conserva como historial · **Notion:** [tarea](https://app.notion.com/p/43349b9595e18107b763c79e35990a94)

## Problema

**Quién:** responsables técnicos o de producto en startups y agencias que necesitan sumar a alguien que desarrolle por proyecto.

**Cuándo:** reciben el enlace por recomendación, LinkedIn o una propuesta, y en pocos minutos deciden si vale la pena escribir.

**Qué necesitan saber:** qué sabe hacer esta persona, si lo ha hecho antes y cómo trabaja.

**Señal de éxito:** [PENDIENTE: meta propuesta, 2 contactos pertinentes al mes durante los primeros 3 meses]. Se mide con los mensajes guardados y marcados como pertinentes. No hace falta analítica para el MVP.

## Alcance

### Incluye

1. **Inicio**, una sola página con:
   - Propuesta de valor: qué hace, para quién, y un botón hacia el contacto.
   - Servicios.
   - Proyectos destacados.
   - Sobre mí: formación como ingeniero civil informático, forma de trabajo y enlaces a GitHub y LinkedIn.
   - Formulario de contacto.
2. **Página por proyecto**, con problema, rol, decisiones técnicas, resultado y enlaces. Es la prueba principal para un público técnico.
3. **Página de privacidad**: qué datos se guardan, para qué, por cuánto tiempo y cómo pedir que se eliminen.
4. **Recepción de mensajes**: se guardan, se gestionan en el panel de Django y llega un aviso por correo.

### Servicios: de cuatro a tres

Cuatro servicios muy distintos dan imagen de generalista. Se propone agrupar sin perder ninguno:

| Servicio en el sitio | Reúne | Para este público |
|---|---|---|
| Desarrollo de aplicaciones web | Sitios web y sistemas a medida | De la idea a producción, como refuerzo o por proyecto |
| Automatización e integraciones | Automatización | Conectar herramientas y APIs, quitar trabajo manual |
| Consultoría técnica | Consultoría y soporte | Arquitectura, bases de datos, despliegue y mantenimiento |

### Fuera de alcance, y por qué

| Qué | Motivo |
|---|---|
| Blog | Sin un ritmo de publicación parece abandonado. |
| Versión en inglés | Duplica cada texto. Se agrega si aparece demanda. |
| Editor de contenido | Solo edita una persona, que ya usa Git. |
| Agenda de reuniones en línea | Un enlace en la respuesta del correo basta. |
| Precios publicados | Primero hay que definir cómo se cobra. |
| Testimonios | No hay ninguno confirmado, y no se inventan. |
| Modo oscuro | Duplica la revisión visual. Los tokens permiten sumarlo después. |
| Servidor y despliegue | Tiene su propia especificación. |

## Decisiones propuestas

| Decisión | Motivo | Alternativa descartada |
|---|---|---|
| Servicios y proyectos se escriben en archivos tipados dentro de `frontend/` | Cambian poco y quedan en el HTML | Guardarlos en PostgreSQL: agrega API, panel y estados de carga sin beneficio para quien visita |
| HTML generado al compilar, con React Router sobre Vite (`ssr: false` y `prerender`) | Buscadores y vistas previas de enlaces reciben el contenido | SPA pura: entrega una página casi vacía |
| La API solo existe para el contacto | Es lo único dinámico | API para todo el contenido |

Consecuencia: si el servidor de datos falla, el sitio sigue visible y solo se afecta el formulario.

## Modelo de datos

Tabla `contact_message`:

| Campo | Tipo | Nulo | Restricción o índice | Motivo |
|---|---|---|---|---|
| `id` | bigint | No | Clave primaria | Identificador interno |
| `submission_id` | uuid | No | Único | Evita duplicados por doble envío. Lo genera el navegador |
| `name` | varchar(120) | No | No vacío | Saber a quién responder |
| `email` | varchar(254) | No | Formato válido | Responder |
| `company` | varchar(160) | No, puede ir vacío | | Contexto |
| `service` | varchar(32) | No | Valores permitidos: `web_app`, `automation`, `consulting`, `other` | Clasificar |
| `message` | text | No | Entre 20 y 4000 caracteres | La consulta |
| `status` | varchar(16) | No | Valores permitidos: `new`, `relevant`, `not_relevant`, `closed`. Por defecto `new` | Gestionar y medir el éxito |
| `notified_at` | timestamptz | Sí | | Detectar avisos que no salieron |
| `created_at` | timestamptz | No | | Ordenar y aplicar la retención |

No se agregan índices adicionales: con pocos mensajes al mes no los justifica ninguna consulta.

### Datos personales

- Se guardan nombre, correo, empresa y mensaje. Nada más.
- La dirección IP no se guarda con el mensaje. Se usa de forma temporal, hasta una hora, para limitar los envíos.
- Retención propuesta: 12 meses. Un comando programado elimina los mensajes más antiguos.
- El contenido de los mensajes no se escribe en los registros del servidor.
- **Por verificar:** si se opera desde Chile, qué exige la Ley 21.719. Su vigencia estaba fijada para el 1 de diciembre de 2026 y existía un proyecto para postergarla. Hay que confirmarlo en una fuente oficial antes de publicar.

## API

| Método y ruta | Quién puede | Entrada | Respuesta | Errores |
|---|---|---|---|---|
| `POST /api/v1/contact-messages/` | Público, 5 envíos por hora por dirección | `submission_id`, `name`, `email`, `company`, `service`, `message`, `website` (trampa) | `201` sin datos del mensaje. `200` si el `submission_id` ya existía | `400` por campo, `429` por exceso |
| `GET /api/v1/health/` | Público | Ninguna | `200` con estado | `503` si no hay base de datos |

- No existe una ruta para leer mensajes. Solo se ven en el panel de Django, con sesión de administrador.
- `website` es un campo oculto. Si llega con contenido, se responde `201` sin guardar nada.
- El límite usa una caché compartida entre procesos. Con la caché en memoria, cada proceso llevaría su propia cuenta.
- El correo se envía después de guardar. Si falla, el mensaje no se pierde y `notified_at` queda vacío.
- Sitio y API comparten origen mediante Caddy, así que no hace falta abrir CORS.

## Interfaz

| Vista | Cargando | Vacío | Error | Con datos |
|---|---|---|---|---|
| Inicio | No aplica | No aplica | No aplica | Contenido en el HTML |
| Proyecto | No aplica | No aplica | Dirección inexistente: página 404 con enlace a los proyectos | Contenido en el HTML |
| Privacidad | No aplica | No aplica | No aplica | Contenido en el HTML |
| Formulario | Botón desactivado con "Enviando…" | Campos con etiqueta y ayuda | Junto al campo, o aviso general con opción de reintentar. Se conserva lo escrito | Confirmación que reemplaza al formulario |

El formulario muestra, junto al botón, para qué se usan los datos y un enlace a la página de privacidad.

## Casos borde

| Caso | Qué ocurre |
|---|---|
| Campos vacíos o correo inválido | Error en cada campo y foco en el primero |
| Doble clic o reintento tras un corte | El mismo `submission_id` crea un solo mensaje |
| Sin conexión o API caída | Aviso, texto conservado y correo alternativo visible |
| Exceso de envíos | Mensaje claro que indica esperar |
| Robots | Campo trampa y límite de envíos. Sin CAPTCHA mientras baste |
| HTML o enlaces en el mensaje | Se muestran como texto en el panel y en el correo |
| Saltos de línea en el nombre | Se rechazan, para evitar manipular las cabeceras del correo |
| JavaScript desactivado | Se lee todo el contenido y se ve el correo de contacto |

## Cómo se comprueba

| Alcance | Criterio | Prueba |
|---|---|---|
| Inicio | El HTML compilado contiene la propuesta, los servicios y los proyectos sin ejecutar JavaScript | Prueba sobre los archivos generados |
| Proyectos | Cada proyecto tiene página, título y descripción propios | Prueba que recorre todos los proyectos |
| Privacidad | Describe los mismos campos que guarda la tabla | Revisión manual al cambiar el modelo |
| Mensajes | Válido `201` y guardado; inválido `400`; repetido no duplica; trampa no guarda; sexto envío `429` | `pytest` |
| Aviso | Si el correo falla, el mensaje sigue guardado | `pytest` con correo simulado |
| Acceso | Sin sesión de administrador no se ve ningún mensaje | `pytest` |
| Formulario | Un envío real llega al panel y muestra la confirmación | Prueba de extremo a extremo en navegador |
| Calidad | LCP de 2,5 s o menos en móvil y WCAG 2.2 AA | Lighthouse, teclado y capturas a 375 y 1280 px |

## Tareas

Las tres primeras no necesitan servidor, así que el avance no depende de Oracle.

1. **Contenido y dirección visual.** Textos, proyectos elegidos, color de acento y tipografía. Termina sin ningún `[PENDIENTE]`.
2. **Base del frontend e Inicio** con contenido real y HTML generado.
3. **Páginas de proyecto, privacidad y 404.**
4. **Base del backend** con la ruta de salud y sus pruebas. Requiere PostgreSQL en Oracle.
5. **Mensajes de contacto**: tabla, ruta, panel, aviso y retención.
6. **Formulario conectado** y prueba de extremo a extremo.

## Pendientes del autor

1. Elegir de 2 a 4 proyectos. Para cada uno: problema, rol, resultado, y si se puede enlazar el código o una demostración.
2. Confirmar la agrupación en tres servicios.
3. Confirmar la meta de contactos y la retención de 12 meses.
4. Indicar el país desde el que se opera.
5. Elegir el correo público de contacto y el servicio de envío. Se decide en la tarea 5.
