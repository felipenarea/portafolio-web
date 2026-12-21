# Reporte de fallos y reto oculto

**Estado:** descartada el 13 de diciembre de 2026 (D43). No se construye · **Notion:** [proyecto](https://app.notion.com/p/43349b9595e1814985e7c217c91101bc) · **Decisiones:** D27, D28 y D29 en [0002](../decisions/0002-decisiones-del-sitio.md) · **Sprint:** 3

## Problema

Quien revisa el sitio con ojo técnico no tiene cómo mostrar lo que encontró, ni el autor cómo enterarse de en qué se equivocó. No es una función principal: es un guiño para quien mira con atención.

**Se resolvió si** existe un camino claro y privado para reportar, con reglas, y un reto que se descubre explorando.

## Alcance

**Incluye:**

- `/.well-known/security.txt` según [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116), con `Contact`, `Expires`, `Preferred-Languages` y `Policy`.
- Una página corta de reglas en español e inglés, enlazada desde `security.txt` y desde el reto.
- Un reto oculto, solo en el navegador y con datos falsos.

**Fuera de alcance, y por qué:**

| Qué | Motivo |
|---|---|
| Recompensas en dinero | Es un sitio personal |
| Tabla de reconocimientos | Sin reportes quedaría vacía. Se retoma con el primero |
| Servicio vulnerable aparte | Descartado en D27 |
| Endpoint o tabla nueva | El reporte llega por correo (D28) |
| Enlace en el menú o en Inicio | No es lo principal |

## Reglas que verá quien pruebe

**Se puede:** revisar el sitio, sus cabeceras, su código público y la API con solicitudes hechas a mano.

**No se puede:**

- Saturar el servidor ni hacer pruebas automáticas masivas.
- Leer, copiar o cambiar datos de otras personas. Si aparecen, se detiene y se avisa.
- Engañar al autor o a terceros (ingeniería social).
- Atacar a Oracle, Google u otro proveedor.
- Publicar el fallo antes de que se corrija o de acordar una fecha.

**El autor se compromete a:** confirmar la recepción en un plazo definido, avisar cuando esté corregido y no tomar acciones contra quien respete las reglas.

## Reto oculto

El repositorio es público: cualquiera puede leer la solución en el código. El reto debe seguir siendo interesante aun así.

<!-- TODO(human): diseña el reto. Responde en pocas líneas: dónde está la primera pista, qué pasos hay que seguir y qué ve la persona al resolverlo. -->

## Modelo de datos

No aplica: no hay tablas ni campos nuevos.

Los correos de reportes tienen datos personales. Su plazo de borrado está **por decidir**: D26 solo cubre las copias de los contactos.

## API

No aplica: no hay rutas nuevas. `security.txt` es un archivo estático que entrega Caddy.

| Ruta | Quién puede |
|---|---|
| `GET /.well-known/security.txt` | Público |
| Página de reglas | Público |

## Interfaz

| Vista | Cargando | Vacío | Error | Con datos |
|---|---|---|---|---|
| Página de reglas | No aplica | No aplica | No aplica | Contenido en el HTML |
| Reto | Depende del diseño | Depende del diseño | Un intento fallido no rompe la página | Mensaje final con enlace a las reglas |

## Casos borde

| Caso | Qué ocurre |
|---|---|
| `security.txt` vencido | La integración continua avisa antes de la fecha de `Expires` |
| Reporte inventado o automático | Se responde solo si trae pasos para reproducirlo |
| Alguien satura el servidor | Está fuera de las reglas. El límite de envíos (D5) protege solo el formulario |
| JavaScript desactivado | Las reglas se leen igual. El reto puede no funcionar |
| El correo de reportes cae en spam | Se prueba desde una cuenta externa antes de publicar |

## Cómo se comprueba

| Criterio | Prueba |
|---|---|
| `security.txt` se entrega como texto y no ha vencido | `curl` y una prueba que lee `Expires` |
| Las reglas existen en ambos idiomas | La compilación falla si falta un archivo |
| El correo de contacto recibe | Mensaje enviado desde una cuenta externa |
| El reto se puede completar y no usa datos reales | Recorrido a mano en computador y teléfono |

## Antes de publicar

- **Política de Oracle, por verificar:** según un resumen de búsqueda, Oracle pide avisar antes de hacer pruebas de seguridad sobre recursos propios. No se pudo leer el texto oficial, y falta saber cómo aplica a una invitación abierta. El autor debe leer la [política](https://www.oracle.com/corporate/security-practices/testing/).
- Restauración de un respaldo probada (D8).
- El administrador de Django protegido y revisado.

## Tareas

1. Leer la política de Oracle y anotar lo que exige.
2. Revisar la seguridad del sitio antes de invitar a otros.
3. Escribir las reglas en español e inglés.
4. Publicar `security.txt` y su comprobación de vencimiento.
5. Construir el reto oculto.
