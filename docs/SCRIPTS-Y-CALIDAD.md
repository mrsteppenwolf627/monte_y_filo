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
| `npm run inventario` | Regenera el inventario SEO y GEO (ver [Inventario SEO](#inventario-seo)) desde `dist/client` (requiere build previo, Python 3, `beautifulsoup4` y `openpyxl`) |
| `npm run inventario:check` | Igual, pero sale con error si queda alguna incidencia (fina, meta, título, canibalización) |

## Scripts de `/scripts`

| Script | Uso | Notas |
|---|---|---|
| `printables.mjs` | Genera PDF A4 con `pdf-lib` desde `content/downloads.ts` | Fecha fija para que los PDF sean reproducibles |
| `ebooks.mjs` | Guías en español → HTML con tipografía incrustada → Chrome sin interfaz → PDF | Salida completa en `private/ebooks` (ignorada por git); muestra gratuita en `public/muestras` |
| `check-site.mjs` | Revisa el HTML construido | Ver abajo |
| `inventario-seo.py` | `python3 -I scripts/inventario-seo.py [--check]` | Lee el HTML construido y genera el inventario SEO. Keyword, intención y definición de cada URL salen de `scripts/inventario-seo.manual.json`; las URL nuevas reciben una keyword inferida del H1 que conviene revisar a mano |
| `check-length.mjs` | Informe de palabras por guía; marca las que no llegan a 5.000 | Norma permanente |
| `indexnow.mjs` | `SITE=https://dominio node scripts/indexnow.mjs` | Lee la clave de `public/<clave>.txt` |
| `responsive.mjs` | Crea variantes `-640.webp` | Idempotente |
| `ingest-image.mjs` | `node scripts/ingest-image.mjs <id>` | Convierte la última descarga de Gemini a WebP y anota medidas. Prefijo `cover-` guarda una portada |
| `ingest-product.mjs` | `node scripts/ingest-product.mjs <id-producto>` | Igual, para imágenes de producto (máx. 1200 px) |
| `figures-manifest.mjs` | Lista de figuras por guía (prompt, alt, pie) | Es datos, no se ejecuta solo |
| `apply-figures.mjs` | Regenera `content/figures.ts` e inserta `<Fig/>` en las guías | Idempotente; solo usa imágenes existentes |
| `videos.mjs` | `add ID…` y `check` de vídeos de YouTube con oEmbed | Guarda en `content/videos.json`; `check` falla si hay vídeos rotos |
| `append-section.mjs`, `rewrite-guide.mjs` | Utilidades para ampliar o reescribir guías por trozos | Úsense con revisión del resultado |

## Inventario SEO

`scripts/inventario-seo.py` lee el HTML construido, los datos manuales y el historial de git. No se edita ninguna salida a mano.

| Salida | Contenido |
|---|---|
| `docs/INVENTARIO-SEO.md` | Índice, resumen por tipo y estado de calidad |
| `docs/inventario/*.md` | Análisis de cada URL, repartido por tema porque GitHub no muestra archivos de más de 512 KB |
| `docs/inventario-seo.csv` y `.xlsx` | Resumen por URL y una hoja por dimensión (keywords, encabezados, enlaces, imágenes, schema, historial) |
| `docs/inventario-seo.estado.json` | Fotografía de la última regeneración; sirve para detectar cambios. No se borra |
| `docs/inventario-seo.historial.csv` | Registro acumulativo: fecha, URL, campo, valor anterior y nuevo |
| `private/seo/inventario/` | Versión completa en un solo documento, con volúmenes, dificultad y Search Console. Ignorada por git |

El repositorio es público: los datos comerciales y de Search Console no se escriben en `docs/`. La versión completa solo se genera si existe `private/seo/keywords.json`. Archivos de entrada privados:

- `private/seo/keywords.json`: volumen y dificultad por keyword, investigación por URL y autocompletado, con su fecha.
- `private/seo/gsc.json`: `indexacion` (estado por URL) y `mediciones`, una lista a la que se añade una entrada por exportación y no se sustituye ninguna: `{fecha, periodo, paginas: {url: {clics, impresiones, ctr, posicion}}, consultas: [{url, consulta, clics, impresiones, posicion}]}`. En `consultas`, `url` vacía significa total del sitio. `otras_urls` recoge las URLs antiguas que Google aún muestra, con `redirige_a`.

En Windows, `python3` puede ser el acceso directo a Microsoft Store y `npm run inventario` falla. En ese caso se ejecuta con la ruta del intérprete: `<ruta>/python.exe -I scripts/inventario-seo.py --check`.

## Puerta de calidad `check-site.mjs`

Trabaja sobre `dist/client` ya construido, sin levantar servidor. Falla (código de salida 1) si encuentra:

- URL del sitemap sin página, o página indexable fuera del sitemap;
- título ausente o repetido; descripción ausente o corta;
- `canonical` distinto de la URL pública esperada;
- `hreflang` que apunta a una página inexistente;
- una página sin un único `<h1>`;
- enlaces internos rotos o a archivos inexistentes;
- JSON-LD no válido, preguntas de `FAQPage` que no están visibles, o `Product` sin `offers`, `review` ni `aggregateRating`;
- páginas huérfanas (ningún enlace interno las alcanza).

Es la red de seguridad de cualquier cambio de arquitectura de URLs.

## Pruebas (`tests/`)

`tests/seo-editorial.test.ts` comprueba que cada hub, subhub, directorio, herramienta y ebook tiene texto propio con preguntas frecuentes, que los enlaces internos de ese texto son rutas bien formadas, que no hay precios, que las metas de `content/seo-meta.ts` miden 120–160 y que el selector de cuchillo responde como describe su página.

### Pruebas de lógica (`tests/core.test.ts`)

Solo lógica pura, sin red: normativa de cuchillos (límites de longitud, automáticas, puñales), cálculo del ángulo de afilado, suma del peso de mochila, generación de rutas por idioma, validación de entradas de la API, y afiliación (etiqueta en todos los enlaces e ids de producto únicos). Los textos legales calculados por herramienta deben tener test.

## Build

```powershell
npm run validate
```

En un entorno sin acceso a la red de fuentes, `fontsource` puede fallar al descargar; no es un error de la web. Compilación de prueba para producción:

```bash
VERCEL= PUBLIC_SITE_URL=https://bushcraftespana.com npm run build
```
