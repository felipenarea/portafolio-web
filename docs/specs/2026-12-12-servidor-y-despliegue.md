# Servidor y despliegue

**Estado:** borrador, falta la aprobación del autor · **Notion:** [tarea TAR-16](https://app.notion.com/p/43449b9595e181f995f2dd3641ece5c4) · **Parte de:** [D2, D7 y D8](../decisions/0002-decisiones-del-sitio.md)

Este documento dice qué corre en el servidor, qué puertos están abiertos, cómo se publica una versión y cómo se recupera el sitio. No contiene la dirección IP ni secretos: van en un archivo `.env` fuera del repositorio.

## Problema

El autor necesita publicar el sitio y guardar mensajes de contacto en un servidor que administra una sola persona. Tres cosas pueden salir mal: que alguien entre a la base de datos, que una versión con errores deje el sitio caído o que el servidor se pierda.

El problema está resuelto cuando se cumplen los requisitos REQ-6 (base sin acceso desde internet), REQ-8 (recuperación desde un respaldo externo) y REQ-41 (publicar y volver a la versión anterior).

## Alcance

- **Incluye:** servidor, red, HTTPS con la IP, base de desarrollo y de producción, publicación a mano, vuelta atrás, respaldo y restauración.
- **Sprint 2:** dominio, Umami y publicación desde GitHub Actions con aprobación.
- **Fuera de alcance:**

| Qué | Por qué |
|---|---|
| Publicar sin interrupción | Unos segundos de corte no afectan a un sitio de este tamaño |
| Un segundo servidor encendido | Supera el límite gratuito |
| Kubernetes u otro orquestador | Resuelve problemas de varias máquinas, y aquí hay una |
| Panel propio de monitoreo | Los registros de Docker alcanzan para tres servicios |

## El recorrido de una petición

```text
Navegador ──443──> Caddy ──┬── páginas: archivos HTML ya compilados
                           └── /api/ ──> Django ──> PostgreSQL

Computador del autor ──22, túnel SSH──> PostgreSQL (solo 127.0.0.1)
```

Caddy es el servidor web: recibe todo lo que llega de internet y maneja el certificado HTTPS. Django solo atiende la API y el panel. PostgreSQL nunca habla con internet.

## Servidor

| Elemento | Valor |
|---|---|
| Máquina | Oracle Ampere A1: ARM64, 2 OCPU y 12 GB. Es el [máximo gratuito](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm) |
| IP | Pública y reservada, para que no cambie al reiniciar |
| Acceso | SSH solo con clave. Sin contraseña y sin entrar como `root` |
| Actualizaciones | Los parches de seguridad del sistema se instalan solos |

### Puertos

En Oracle hay dos cortafuegos: el de la red virtual y el del sistema operativo. Ante un puerto que no responde, se revisan ambos.

| Puerto | Abierto a | Para |
|---|---|---|
| 22 | Internet, solo con clave | Administración y túnel |
| 80 | Internet | Redirigir a HTTPS y validar el certificado |
| 443 | Internet | El sitio |
| 5432 | Nadie. Se publica en `127.0.0.1` | PostgreSQL, por túnel SSH |

Docker abre los puertos que publica aunque el cortafuegos del sistema los bloquee. Por eso el 5432 se publica en `127.0.0.1:5432`, nunca como `5432`.

## Servicios

Docker Compose levanta tres contenedores en el sprint 1. Los límites de memoria son un punto de partida: se ajustan después de medir.

| Servicio | Contiene | Memoria máxima | Se considera sano si |
|---|---|---|---|
| `caddy` | Servidor web y páginas compiladas | 256 MB | Responde la página de inicio |
| `api` | Django | 1 GB | `GET /api/v1/health/` responde `200` |
| `db` | PostgreSQL | 2 GB | `pg_isready` responde |

- Todos se reinician solos si fallan y limitan el tamaño de sus registros.
- Dos volúmenes guardan lo que no se puede perder: los datos de PostgreSQL y los certificados de Caddy.
- Nunca se ejecuta `docker compose down -v` en el servidor: la opción `-v` borra los datos.

### Bases de datos

| Base | Usuario | Permisos |
|---|---|---|
| Desarrollo | Propio | Dueño de su base. Puede crear bases, porque Django crea una temporal para las pruebas |
| Producción | Propio | Solo su base |

El usuario de desarrollo no puede leer la base de producción.

## HTTPS sin dominio

Durante el sprint 1 se entra por la dirección IP. Let's Encrypt [entrega certificados para direcciones IP](https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability) solo con el perfil `shortlived`, que dura [160 horas](https://letsencrypt.org/docs/profiles/), poco más de seis días. Caddy los renueva solo.

- El perfil se declara con la opción [`profile`](https://caddyserver.com/docs/caddyfile/directives/tls) del emisor ACME. Caddy la marca como experimental: la versión de Caddy se fija y se prueba antes de actualizarla.
- Todas las respuestas llevan `X-Robots-Tag: noindex` hasta conectar el dominio.
- **Por comprobar en la tarea TAR-85:** que Caddy pida bien un certificado para una IP. La documentación consultada no muestra ese caso.

## Publicar una versión

Las imágenes se compilan en GitHub Actions para ARM64, porque el computador del autor es x86-64. Se guardan en el registro de contenedores de GitHub y llevan como etiqueta el identificador del commit, nunca `latest`.

Pasos, dos veces a mano en el sprint 1 y después desde GitHub Actions con aprobación del autor:

1. Anotar la etiqueta que está publicada. Es el punto de retorno.
2. Hacer un respaldo de la base.
3. Descargar las imágenes nuevas.
4. Aplicar las migraciones, como paso aparte.
5. Levantar los contenedores con la etiqueta nueva.
6. Comprobar la API, una página en cada idioma y un envío del formulario.

### Volver atrás

Se repite el paso 5 con la etiqueta anterior. La base no retrocede sola, así que se sigue una regla: **una migración no borra ni renombra algo que la versión anterior usa.** Si hay que borrar una columna, primero se publica el código que deja de usarla, y en otra versión se borra.

| Patrón | Antipatrón que evita | Costo |
|---|---|---|
| Expandir y después contraer | Una migración que impide volver atrás | Quitar una columna toma dos versiones |

## Respaldo

| Qué | Cómo |
|---|---|
| Contenido | Copia de la base de producción con `pg_dump` |
| Frecuencia | Diaria, de madrugada |
| Destino | Google Drive del autor, cifrada antes de salir del servidor |
| Plazo | 30 días. Las antiguas se borran solo si la copia del día terminó bien |
| Si falla | Llega un correo al autor |

La clave de cifrado y el archivo `.env` se guardan en el gestor de contraseñas del autor. Si estuvieran solo en el servidor, se perderían junto con él y la copia no serviría.

### Restaurar

1. Crear la máquina y abrir los puertos 22, 80 y 443.
2. Instalar Docker y clonar el repositorio.
3. Copiar el `.env` desde el gestor de contraseñas.
4. Descargar y descifrar la última copia.
5. Levantar `db`, restaurar la copia y levantar el resto.
6. Hacer las comprobaciones del paso 6 de publicación.

Los pasos con sus comandos exactos quedan en `infra/README.md` cuando se escriba el código.

## Casos borde

| Caso | Qué ocurre |
|---|---|
| Se reinicia el servidor | Los contenedores vuelven solos |
| La migración falla | Se detiene la publicación. Sigue la versión anterior |
| La versión nueva no pasa la comprobación | Se vuelve a la etiqueta anterior |
| El disco se llena | Se evita limitando los registros y borrando imágenes antiguas. Se conservan las tres últimas |
| No se renueva el certificado | El navegador muestra una advertencia en menos de una semana. Se revisa el registro de Caddy |
| No hay conexión a Google Drive | El respaldo falla y llega el correo |
| Oracle recupera la máquina por inactividad | Puede hacerlo si durante 7 días el procesador, la red y la memoria [están bajo el 20 %](https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm). Se sigue "Restaurar" |
| Oracle no tiene máquinas disponibles al crearla | Es un error conocido de la capa gratuita. Se reintenta más tarde |

## Cómo se comprueba

| Requisito | Criterio | Prueba |
|---|---|---|
| REQ-6 | El puerto 5432 no responde desde otra red | Intento de conexión desde el teléfono, sin la red de la casa |
| REQ-6 | El túnel funciona | Conexión a la base de desarrollo con el túnel abierto |
| REQ-6 | Desarrollo no lee producción | Consulta con el usuario de desarrollo, que debe fallar |
| REQ-41 | Cada imagen lleva su commit | Lista de etiquetas en el registro |
| REQ-41 | Se puede volver atrás | Una vuelta real a la versión anterior, siguiendo los pasos |
| REQ-8 | Hay copias diarias de 30 días | Lista de archivos en Google Drive |
| REQ-8 | La copia sirve | Restauración completa, con un mensaje de prueba que reaparece |

## Orden de las tareas

Las horas, las fechas y las dependencias están en el [Backlog](https://app.notion.com/p/43349b9595e1815fab34fd8865c00b49).

| Orden | Tarea |
|---|---|
| 1 | TAR-3. Crear el servidor en Oracle Cloud |
| 2 | TAR-4. Preparar PostgreSQL con una base de desarrollo y otra de producción |
| 3 | TAR-22 y TAR-84. Escribir los Dockerfile del backend y del frontend |
| 4 | TAR-24. Compilar las imágenes ARM64 con GitHub Actions |
| 5 | TAR-23 y TAR-85. Escribir el Compose de producción y el Caddyfile |
| 6 | TAR-39. Hacer los dos primeros despliegues a mano |
| 7 | TAR-25 y TAR-86. Automatizar la copia diaria y restaurarla |
| 8 | TAR-45. Desplegar desde GitHub Actions con aprobación, en el sprint 2 |

## Decisiones que faltan

1. **¿Cómo entra el autor al panel de Django?** Recomendación: solo por túnel SSH. El panel muestra datos personales, y así deja de estar expuesto a internet. El costo es que no se puede abrir con facilidad desde el teléfono. La alternativa es dejarlo público, con contraseña larga y límite de intentos.
2. **¿Dónde se prueba la restauración completa?** REQ-8 pide un servidor nuevo, pero el límite gratuito alcanza para una sola máquina de este tamaño. Recomendación: borrar y recrear el servidor en el sprint 1, cuando todavía no hay mensajes reales. La alternativa es restaurar solo la base, en una base vacía del mismo servidor: es más rápido, pero no prueba los pasos 1 a 3.
