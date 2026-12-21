# Flujo de trabajo y despliegue

## Ciclo normal de un cambio

1. Editar contenido o código.
2. `npm run validate` (tipos, tests, build y puerta de calidad).
3. Commit con mensaje descriptivo y `git push` a `main` (o rama + PR).
4. Vercel despliega solo. Comprobar el despliegue y, si cambian URLs, probar las redirecciones.
5. Si hay contenido nuevo: `npm run indexnow` y solicitud de indexación en Search Console de lo prioritario.
6. **Actualizar README y `/docs` en el mismo commit** (ver [MANTENIMIENTO-DE-LA-DOCUMENTACION.md](MANTENIMIENTO-DE-LA-DOCUMENTACION.md)).

## Añadir una guía

1. Crear `content/guides/es/<slug>.mdx` con frontmatter válido (`cluster` y `sub` existentes).
2. Mínimo 5.000 palabras con contenido real y verificado (`node scripts/check-length.mjs`).
3. Enlaces internos con `guideHref`; en MDX, no escribir rutas `/guias/…` a mano.
4. Definir sus 3 figuras en `scripts/figures-manifest.mjs`, generarlas, ingerirlas y ejecutar `apply-figures` y `responsive`.
5. Si tiene versión inglesa: mismo `key` en `content/guides/en`.
6. `npm run validate`.

## Añadir un tema o subtema

Editar `content/clusters.ts` (slug, nombre, título, introducción por idioma). Un subtema solo aparece si tiene al menos una guía o un directorio en ese idioma. Si cambia un slug existente, **añadir 301 en `vercel.json`**.

## Entornos y trampas conocidas

- **Fin de línea en Windows**: los `.mdx` y `.astro` del clon local pueden estar en CRLF. En herramientas de Linux, usar `git -c core.autocrlf=input` para no generar diferencias falsas.
- **Fuentes bloqueadas en contenedores**: `fontsource` no descarga sin red libre. El build en la nube puede mostrar fallos de fuentes que no existen en Vercel.
- **Variables públicas se leen al compilar**: `PUBLIC_*` (por ejemplo `PUBLIC_PURCHASES_ENABLED`) exige un nuevo despliegue para tener efecto.
- **Claves secretas**: nunca pegarlas en chats, issues, commits ni documentación. Se cargan solo en Vercel.
- **Cuentas de Google distintas**: la propiedad de Search Console pertenece a una cuenta concreta; otra cuenta ve «sin acceso». Confirmar la cuenta antes de diagnosticar.
- **Cuota de indexación manual**: ~10 URL/día. Planificar el orden.
- **Entornos efímeros**: el trabajo no confirmado en un contenedor en la nube se pierde. Commit y push al terminar cada bloque.
- **Sin push desde algunos entornos**: si el entorno no puede empujar, se trabaja en una rama y se abre un PR para fusionar.
- **Chrome compartido**: una automatización de navegador no se puede usar en dos tareas a la vez.
- **Generación de imágenes con IA**: usar un solo chat por tarea, con foto real del fabricante como referencia, y revisar que el modelo generado se parece al producto real.

## Reglas de proyecto

- Commit y push en cada cambio grande y al terminar cada tarea.
- Guías de mínimo 5.000 palabras.
- Sin claves ni secretos en el repositorio.
- Nada se publica en canales externos (KDP, stores, etc.) sin aprobación expresa.
- Documentación al día (ver abajo).
