# Scripts, pruebas y calidad

## Scripts de `npm`

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo en el puerto 3000 |
| `npm run build` | `astro build`; antes ejecuta `prebuild` (`scripts/printables.mjs`) |
| `npm run start` | Vista previa del build (`astro preview`) |
| `npm run type-check` | `astro check` (TypeScript y Astro) |
| `npm test` | Vitest, 2 procesos como máximo |
| `npm run check:site` | Puerta de calidad sobre `dist/client` (requiere build previo) |
| `npm run validate` | `type-check` + `test` + `build` + `check:site` |
| `npm run printables` | Genera los PDF imprimibles de `public/descargas` |
| `npm run ebooks` | Genera ebooks completos y muestras en PDF (requiere Chrome) |
| `npm run indexnow` | Envía el sitemap de producción a IndexNow |

## Scripts de `/scripts`

| Script | Uso | Notas |
|---|---|---|
| `printables.mjs` | Genera PDF A4 con `pdf-lib` desde `content/downloads.ts` | Fecha fija para que los PDF sean reproducibles |
| `ebooks.mjs` | Guías en español → HTML con tipografía incrustada → Chrome sin interfaz → PDF | Salida completa en `private/ebooks` (ignorada por git); muestra gratuita en `public/muestras` |
| `check-site.mjs` | Revisa el HTML construido | Ver abajo |
| `check-length.mjs` | Informe de palabras por guía; marca las que no llegan a 5.000 | Norma permanente |
| `indexnow.mjs` | `SITE=https://dominio node scripts/indexnow.mjs` | Lee la clave de `public/<clave>.txt` |
| `responsive.mjs` | Crea variantes `-640.webp` | Idempotente |
| `ingest-image.mjs` | `node scripts/ingest-image.mjs <id>` | Convierte la última descarga de Gemini a WebP y anota medidas. Prefijo `cover-` guarda una portada |
| `ingest-product.mjs` | `node scripts/ingest-product.mjs <id-producto>` | Igual, para imágenes de producto (máx. 1200 px) |
| `figures-manifest.mjs` | Lista de figuras por guía (prompt, alt, pie) | Es datos, no se ejecuta solo |
| `apply-figures.mjs` | Regenera `content/figures.ts` e inserta `<Fig/>` en las guías | Idempotente; solo usa imágenes existentes |
| `videos.mjs` | `add ID…` y `check` de vídeos de YouTube con oEmbed | Guarda en `content/videos.json`; `check` falla si hay vídeos rotos |
| `append-section.mjs`, `rewrite-guide.mjs` | Utilidades para ampliar o reescribir guías por trozos | Úsense con revisión del resultado |

## Puerta de calidad `check-site.mjs`

Trabaja sobre `dist/client` ya construido, sin levantar servidor. Falla (código de salida 1) si encuentra:

- URL del sitemap sin página, o página indexable fuera del sitemap;
- título ausente o repetido; descripción ausente o corta;
- `canonical` distinto de la URL pública esperada;
- `hreflang` que apunta a una página inexistente;
- una página sin un único `<h1>`;
- enlaces internos rotos o a archivos inexistentes;
- páginas huérfanas (ningún enlace interno las alcanza).

Es la red de seguridad de cualquier cambio de arquitectura de URLs.

## Pruebas (`tests/core.test.ts`)

Solo lógica pura, sin red: normativa de cuchillos (límites de longitud, automáticas, puñales), cálculo del ángulo de afilado, suma del peso de mochila, generación de rutas por idioma, validación de entradas de la API, y afiliación (etiqueta en todos los enlaces e ids de producto únicos). Los textos legales calculados por herramienta deben tener test.

## Build

```powershell
npm run validate
```

En un entorno sin acceso a la red de fuentes, `fontsource` puede fallar al descargar; no es un error de la web. Compilación de prueba para producción:

```bash
VERCEL= PUBLIC_SITE_URL=https://bushcraftespana.com npm run build
```
