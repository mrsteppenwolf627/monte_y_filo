# Mantenimiento de la documentación

## Regla permanente

La documentación técnica forma parte del producto. Debe reflejar siempre el estado real del repositorio.

1. **En cada cambio relevante**, el mismo commit actualiza el README y/o el documento de `/docs` afectado.
2. **Al final de cada día de trabajo** se hace una revisión de cierre, aunque no haya habido cambios grandes.

## Qué es un cambio relevante

- Nuevo servicio, herramienta o variable de entorno.
- Cambio de URLs, redirecciones, sitemap, robots o `llms.txt`.
- Nuevo script o cambio de uso de uno existente.
- Cambio de stack, versión mayor de dependencias, adaptador o despliegue.
- Nueva trampa de entorno o lección aprendida (va también a `GUIA-NUEVA-WEB.md`).
- Cambio en reglas de proyecto.
- Nuevas páginas, fichas, títulos, metas o textos editoriales: regenerar el inventario SEO (`npm run build` y `npm run inventario`) en el mismo commit. La regeneración añade los cambios al historial (`docs/inventario-seo.historial.csv`), que se incluye en ese commit.
- Nueva exportación de Search Console: añadirla a `private/seo/gsc.json` y regenerar la versión completa del inventario.

## Revisión de cierre diario (lista)

1. `git log --since="yesterday" --stat` y leer los cambios del día.
2. Comparar con README y `/docs`: ¿algo cambió y no está documentado?
3. Comprobar que `package.json` (scripts), `.env.example` y `vercel.json` coinciden con lo descrito.
4. Añadir lecciones aprendidas a [GUIA-NUEVA-WEB.md](GUIA-NUEVA-WEB.md) (sección «Correcciones y lecciones»).
5. Confirmar que no hay claves, tokens ni datos personales en ningún documento.
6. Commit `docs: revisión de cierre AAAA-MM-DD` y push a `main`. Si no hay cambios, no se hace commit.

## Estilo

Español, técnico, sin contenido editorial. Tablas para listas de comandos y servicios. Rutas de archivo en `código`. Nada de secretos: se nombra la variable, nunca el valor.
