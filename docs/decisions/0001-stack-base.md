# 0001: Stack base

**Estado:** aceptada · **Fecha:** 2026-12-11

## Contexto

Primer proyecto de un portafolio desarrollado por una persona. El equipo local tiene 16 GB de RAM y un procesador de 2 núcleos. El servidor es la capa gratuita de Oracle Cloud: Ampere A1 con 2 OCPU y 12 GB. Todavía no hay dominio.

## Decisiones

| Tema | Elección | Alternativa descartada | Motivo |
|---|---|---|---|
| API | Django REST Framework | Django Ninja | Ecosistema más maduro y más presente en ofertas de trabajo. `drf-spectacular` cubre OpenAPI. |
| Componentes | shadcn/ui | Mantine, HeroUI | El código queda en el repositorio y se adapta a un diseño propio con Tailwind. |
| Proxy | Caddy | Nginx | HTTPS automático con menos configuración. |
| Base de datos | PostgreSQL en la instancia de Oracle | Neon, Supabase, Docker local | Aligera el equipo local y evita otro proveedor. |
| Compilación | GitHub Actions para ARM64 | Compilar en el servidor | Reserva la memoria del servidor para la aplicación. |

## Consecuencias

- Los respaldos, las actualizaciones y la seguridad de PostgreSQL son responsabilidad propia. Los respaldos deben guardarse fuera de la instancia.
- Sin conexión a internet no hay base de datos de desarrollo.
- Los tests contra la base remota serán más lentos. Si molesta, se ejecutarán en la integración continua con un PostgreSQL temporal.
- Desarrollo y producción comparten servidor: usan bases y usuarios distintos, y una consulta pesada en desarrollo puede afectar al sitio.
- Oracle puede retirar instancias gratuitas inactivas. El servidor debe poder recrearse desde el repositorio y un respaldo.
- Sin dominio, HTTPS usa un certificado de Let's Encrypt para la dirección IP, que dura unos 6 días y se renueva solo. Conviene reservar la IP pública.
- El sitio necesita un dominio antes de mostrarse a clientes.
- El frontend debe entregar HTML ya generado para que los buscadores lean el contenido. La forma de hacerlo se decide en la especificación del sitio.

## Referencias

- [Recursos siempre gratuitos de Oracle](https://docs.oracle.com/en-us/iaas/Content/FreeTier/resourceref.htm)
- [Certificados para direcciones IP de Let's Encrypt](https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability)
- [Directiva `tls` de Caddy](https://caddyserver.com/docs/caddyfile/directives/tls)
