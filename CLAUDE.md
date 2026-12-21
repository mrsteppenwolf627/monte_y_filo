# Instrucciones para sesiones de Claude en este repositorio

- Documentación técnica: `README.md` y `docs/`. Toda sesión que cambie arquitectura, URLs, servicios, scripts o flujo **debe actualizarlos en el mismo commit** y hacer una revisión de cierre al terminar el día (ver `docs/MANTENIMIENTO-DE-LA-DOCUMENTACION.md`).
- Nunca escribir claves, tokens ni correos personales en el repositorio ni en la documentación.
- Enlaces internos a guías: usar `guideHref`/`dirHref` de `src/lib/urls.ts`.
- Antes de dar algo por hecho: `npm run validate`.
- Commit y push en cada cambio grande.
