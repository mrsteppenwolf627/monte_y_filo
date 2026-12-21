# Arquitectura de URLs, SEO técnico y GEO

## Principio: la URL replica las migas de pan

Desde el commit `87a7efc` (2026-12-20) las URLs son jerárquicas:

```
/<tema>                          hub del tema
/<tema>/<subtema>                subhub
/<tema>/<subtema>/<guía>         guía (satélite del subhub)
/<tema>/<subtema>/directorio     directorio de modelos (solo español)
/en/<tema>/<subtema>/<guía>      inglés: mismo patrón con slugs en inglés
```

Los slugs de tema y subtema salen de `content/clusters.ts`. Las URLs se construyen **siempre** con los helpers de `src/lib/urls.ts` (`guideHref`, `dirHref`). `/guias`, `/equipo`, `/herramientas`, `/ebooks`, `/descargas` siguen como índices de sección.

### Por qué se cambió

La primera versión usaba `/guias/<slug>` y `/equipo/<slug>`: una estructura plana que no comunicaba a buscadores ni a modelos de lenguaje a qué tema pertenecía cada guía. La pirámide `tema/subtema/guía` refuerza la autoridad temática, coincide con las migas y con el enlazado interno, y evita URLs con una sola palabra repetida. **Es la estructura que se debe usar desde el primer día en cualquier web nueva** (ver [GUIA-NUEVA-WEB.md](GUIA-NUEVA-WEB.md)).

### Redirecciones

45 redirecciones `301` (`"statusCode": 301`; con `"permanent": true` Vercel emite 308) en `vercel.json` (`/guias/x`, `/en/guides/x`, `/equipo/x` → URL nueva). Reglas:

- Toda URL que haya podido indexarse se redirige con 301 antes de borrarse.
- Se redirige directamente al destino final, sin cadenas.
- Los enlaces internos se actualizan al destino nuevo (no dependen de la redirección).

## Páginas de revisión con `noindex`

`/prototipo/...` (hoy solo `/prototipo/nudos/as-de-guia`) no está en el registro de páginas: no entra en sitemap, `llms.txt` ni búsqueda y `Base.astro` emite `<meta name="robots" content="noindex">` (propiedad `noindex`). No se bloquea en `robots.txt` para que el buscador pueda leer el `noindex`. Antes de publicar una ficha de nudos hay que registrarla en `src/lib/pages.ts` y pasarla por la puerta de indexación por lotes. Ver [NUDOS.md](NUDOS.md).

## Metadatos por página (`src/layouts/Base.astro`)

- `<title>`: `título | marca` si cabe en 60 caracteres; si no, solo el título (que debe medir como máximo 60).
- `<meta name="description">`: 120–160 caracteres. Las descripciones propias viven en `content/seo-meta.ts` (clave `idioma:page.key`) y se aplican por encima del texto por defecto y de `DESC` en `src/lib/pages.ts`. Un test (`tests/seo-editorial.test.ts`) comprueba el rango.
- `canonical` absoluto, y `hreflang` para cada idioma existente de la misma `key` (con `x-default`).
- `robots`: `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1`. Las páginas 404 y de búsqueda llevan `noindex`.
- Un único `<h1>` por página.

## Datos estructurados (JSON-LD)

`Organization` y `WebSite` en portada, `BreadcrumbList` en todas las páginas con migas, `Article` en guías, `CollectionPage`/`ItemList` en hubs y directorios, `FAQPage` donde hay preguntas y respuestas, `WebApplication` en herramientas, `Offer` en ebooks.

## Sitemap, robots y llms.txt (generados, no a mano)

- `/sitemap.xml` (`src/pages/sitemap.xml.ts`): todas las páginas indexables de `allPages()`, con `lastmod` (campo `updated`) y `xhtml:link hreflang`. Excluye la búsqueda.
- `/robots.txt` (`robots.txt.ts`): permite explícitamente buscadores y bots de respuesta (OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Claude-User, Perplexity-User, Google-Extended, Applebot-Extended, Bingbot, Googlebot), bloquea `/api/` y declara el sitemap.
- `/llms.txt` (`llms.txt.ts`): resumen del sitio y lista de páginas con título y descripción, por secciones y por idioma.

## GEO (optimización para motores de respuesta)

Prácticas aplicadas:

1. Acceso abierto a los rastreadores de IA en `robots.txt` y `llms.txt` generado.
2. Contenido citable: respuestas directas al inicio, datos con fuente y normativa citada, `FAQPage`, `Organization` con identidad clara.
3. Titulares y descripciones que responden a la consulta, no a la marca.
4. Fechas de actualización visibles y en `lastmod`.

## Rendimiento (Core Web Vitals)

- HTML estático servido desde el CDN de Vercel, sin JavaScript en páginas de contenido salvo las herramientas.
- `srcset` con variantes de 640 px, dimensiones explícitas, imagen principal con prioridad alta.
- Fuentes autoalojadas con `fallbacks` del sistema.
- GA4 solo tras consentimiento.

## Contenido propio por tipo de página y diferenciación de keywords

Cada tipo de página compite por una intención distinta, y eso debe verse en la keyword, el título, el H1, la meta y el texto:

| Tipo | Intención | Ejemplo de keyword (cocina) |
|---|---|---|
| Subhub | Navegacional / categoría: mapa de la categoría | `tipos de cuchillos de cocina` |
| Guía | Informacional: responde una pregunta | `qué cuchillos de cocina necesito` |
| Directorio | Comercial: comparar modelos | `comprar cuchillos de cocina` |
| Ficha de modelo | Comercial: un modelo concreto | nombre del modelo |

El texto propio de hubs, subhubs, directorios, herramientas, ebooks e índices está en `content/editorial/` y lo pinta `src/components/Editorial.astro` (con JSON-LD `FAQPage` desde `faqLd`). Umbrales: ≥ 600 palabras en hubs, subhubs, directorios, portada e índices; ≥ 500 en herramientas y ebooks; ≥ 5.000 en guías. Las keywords asignadas están en `scripts/inventario-seo.manual.json`; si dos URLs comparten keyword, el inventario lo marca como canibalización.

## Control de calidad automático

`scripts/check-site.mjs` revisa el HTML construido: título único, descripción, canonical correcto, hreflang sin roturas, un solo `h1`, enlaces internos sin romper, páginas huérfanas y coherencia con el sitemap. Detalles en [SCRIPTS-Y-CALIDAD.md](SCRIPTS-Y-CALIDAD.md). Además, `npm run inventario:check` (tras el build) regenera el [inventario SEO](INVENTARIO-SEO.md) y falla si queda alguna página fina, meta fuera de rango, título largo o keyword repetida.

## Indexación y Search Console

- La propiedad es de **dominio** y está verificada con DNS. El sitemap se envía en Search Console y se reenvía tras cambios grandes de estructura.
- **Límite de solicitud de indexación manual: unas 10 URL al día** por propiedad. En una web con ~100 páginas hay que priorizar: portada y hubs primero, guías pilar después, resto por orden de valor. Se lleva un registro de lo solicitado y lo pendiente.
- Antes de gastar cuota, comprobar con Inspección de URL si ya figura «La URL está en Google».
- La API de Indexing de Google no sirve para este tipo de contenido. Para Bing y otros se usa IndexNow (ver [SERVICIOS-E-INFRAESTRUCTURA.md](SERVICIOS-E-INFRAESTRUCTURA.md)).
- La cuenta de Google con acceso a la propiedad debe ser la que la verificó. Comprobarlo antes de empezar: entrar con otra cuenta da un falso «sin acceso».
