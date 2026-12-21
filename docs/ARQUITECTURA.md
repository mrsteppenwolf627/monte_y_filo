# Arquitectura técnica

## Visión general

Sitio **estático** generado por Astro. No hay base de datos de contenido: todo el contenido y la estructura viven en el repositorio (MDX y archivos TypeScript/JSON en `content/`). Solo cuatro rutas se ejecutan en servidor (`/api/*`), y solo cuando hace falta (suscripción, contador de eventos, cobro y entrega de ebooks).

```
content/*.ts, *.json, guides/*.mdx ─┐
src/config, src/i18n               ─┼─> src/lib/pages.ts (registro de páginas) ─> [...path].astro ─> vistas ─> dist/client/*.html
src/content.config.ts (Zod)        ─┘                                          └> sitemap, llms.txt, robots, índice de búsqueda
```

## Configuración de Astro (`astro.config.mjs`)

- `output: "static"`, `trailingSlash: "never"`, `build.format: "file"` (cada página sale como `ruta.html`, sin carpetas).
- `adapter`: `@astrojs/vercel` si existe la variable `VERCEL`; en caso contrario `@astrojs/node` (modo `standalone`) para desarrollo local.
- En Vercel, `PUBLIC_SITE_URL` y `PUBLIC_GA_ID` toman valores públicos por defecto si no se definen.
- Integraciones: React (herramientas) y MDX (guías). `prefetch.prefetchAll: true`.
- Fuentes: API de fuentes de Astro con el proveedor `fontsource` (Fraunces, JetBrains Mono y Source Sans 3), con `fallbacks` del sistema.
- Alias: `@` → `src`, `@content` → `content`.

## Un registro único de páginas

`src/lib/pages.ts` expone `allPages()`, la **fuente única de verdad** de las páginas públicas. De ahí salen:

- las rutas (`getStaticPaths` de `src/pages/[...path].astro`),
- el sitemap con `hreflang`,
- el selector de idioma (`alternates(key)`),
- `llms.txt` y el índice del buscador (`indice-busqueda.json`).

Cada entrada es un `PageRef { key, locale, path, title, description, updated }`. La `key` tiene la forma `tipo:id` (`guide:acero-damasco`, `hub:cuchillos`, `sub:cuchillos/navajas`, `dir:…`, `tool:…`, `ebook:…`, `info:…`) y decide la vista:

| Prefijo de `key` | Vista (`src/views/`) |
|---|---|
| `home`, `guides`, `search`, `tools`, `downloads`, `gear`, `ebooks` | `Home`, `Guides`, `Search`, `Tools`, `Downloads`, `Gear`, `Ebooks` |
| `guide:` | `Guide` |
| `hub:` y `sub:` | `Hub` |
| `dir:` | `Directory` |
| `tool:` | `Tool` (con componentes React en `src/components/tools`) |
| `ebook:` | `Ebook` |
| `info:` | `Info` (sobre, afiliados, aviso legal, privacidad, cookies) |

Una sola ruta comodín (`[...path].astro`) cubre todo el sitio. Para añadir un tipo de página: nueva vista, entrada en el mapa `views` y generación en `allPages()`.

Las descripciones demasiado cortas o repetidas se sobrescriben en el objeto `DESC` de `pages.ts` (clave `idioma:key`, 120–160 caracteres).

## Contenido (`content/`)

| Archivo | Papel |
|---|---|
| `clusters.ts` | Temas (clústeres) y subtemas, con slug, título e introducción por idioma. Define la jerarquía de URLs |
| `guides/{es,en}/*.mdx` | Una guía por archivo. El nombre del archivo es el `slug` |
| `products.ts` | Fichas de material y `DIRECTORIES` (directorios de modelos por subtema) |
| `tools.ts` | Definición de las herramientas gratuitas |
| `downloads.ts` | PDF imprimibles que genera `scripts/printables.mjs` |
| `ebooks.ts` | Ebooks propios (id, capítulos, muestra) |
| `figures.ts` | **Generado** por `scripts/apply-figures.mjs`. No editar a mano |
| `figures.dims.json`, `product-images-ia.json`, `product-photos.json`, `videos.json` | Medidas de imagen y vídeos verificados |
| `pages.ts` | Textos de las páginas informativas y legales |
| `editorial/` | Capa editorial propia por página (`idioma:page.key`): secciones, preguntas frecuentes y, en `extra*.ts`, secciones añadidas. La pinta `src/components/Editorial.astro` y alimenta el JSON-LD `FAQPage` |
| `seo-meta.ts` | Metadescripciones propias de 120–160 caracteres, por encima del texto por defecto |

### Validación del frontmatter (`src/content.config.ts`)

La colección `guides` usa `glob` sobre `content/guides/*/*.mdx` y un esquema Zod. **Un error de frontmatter rompe el build a propósito.** Campos clave: `key` (une la versión ES y EN), `title` (10–75), `description` (40–165), `cluster` y `sub` (deben existir en `clusters.ts`), `products` y `directory` (se validan contra `products.ts`), `role` (`pillar` o `spoke`), `updated` (`AAAA-MM-DD`), `related`, `tool`, `download`.

Para que una guía tenga versión en inglés se crea el `.mdx` en `en/` con la misma `key`. El hreflang se genera solo.

## Internacionalización

- `src/i18n/routes.ts`: idiomas (`es` por defecto, sin prefijo; `en` bajo `/en`) y segmentos de URL de las secciones por idioma. La función `path(locale, section?, slug?)` construye cualquier URL.
- `src/i18n/dict.ts`: textos de interfaz.
- No todo existe en inglés: `tree(locale)` solo incluye temas y subtemas que tienen texto en ese idioma y guías o directorio.

## API de servidor (`src/pages/api`)

Todas con `prerender = false`.

| Ruta | Función |
|---|---|
| `event` | Contador agregado y anónimo (sin cookies, sin IP ni user-agent). Valida con Zod |
| `subscribe` | Alta de correo con consentimiento explícito |
| `checkout` | Crea la sesión de Stripe Checkout |
| `stripe-webhook` | Verifica la firma HMAC de Stripe |
| `descarga` | Entrega el PDF solo si Stripe confirma que la sesión está pagada |

Lógica compartida:

- `src/lib/checkout.ts`: Stripe por `fetch`; `purchasesEnabled()` exige `PURCHASES_ENABLED=true` **y** una `STRIPE_SECRET_KEY` que empiece por `sk_`. El precio de cada ebook se lee de `STRIPE_PRICE_<ID_EN_MAYÚSCULAS>`. `verifyStripeSignature` implementa el esquema v1 con tolerancia de 5 minutos y comparación en tiempo constante.
- `src/lib/store.ts`: con `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` escribe en Supabase por REST; sin ellas escribe JSON en `.data/` en local y **no guarda nada en Vercel** (no hay disco; GA4 cubre la medición).
- `src/lib/validation.ts`: esquemas Zod de las entradas.

## Esquema SQL (`supabase/migrations/0001_init.sql`)

Tablas `daily_metrics` (contadores por día, métrica, grupo y página) y `leads` (correos). RLS activada y sin políticas: solo el rol de servicio accede. La función `count_event` es `security definer` y solo la puede ejecutar `service_role`.

## Afiliación (`src/lib/affiliate.ts`, `src/config/monetization.ts`)

`amazonUrl(query, grupo, asin?)` construye el enlace: con ASIN va a la ficha, sin él a la búsqueda del modelo. Añade la etiqueta de afiliado (global o por grupo `guias`/`equipo`/`herramientas`). No muestra precios. Un test comprueba que todo enlace lleva la etiqueta y que los ids de producto no se repiten.

## Imágenes

- Estilo y composición de la portada: ver [SISTEMA-VISUAL.md](SISTEMA-VISUAL.md). `Promo.astro` es el sello editorial («Cómo trabajamos», «Afiliación») que cierra todas las páginas.
- WebP en `public/img` (portadas) y `public/img/guias` (figuras dentro de guías), máximo 1344 px de ancho.
- Variantes de 640 px (`nombre-640.webp`) generadas por `scripts/responsive.mjs` y servidas con `srcset`.
- Las medidas reales se guardan en `figures.dims.json` para evitar saltos de maquetación (CLS) con `width`/`height`.
- La portada principal de cada página carga con `loading="eager"` y `fetchpriority="high"`; el resto, diferida.
- Las ilustraciones de Gemini se declaran como ilustraciones generadas por IA, no como fotografías del producto.

## Visor de nudos (prototipo)

Página de revisión `/prototipo/nudos/as-de-guia`: isla React con Three.js (`src/components/nudos/NudoVisor.tsx`, `client:visible`), datos en `content/nudos/`, geometría y validación en `src/lib/nudos/`, SVG por paso generados en el build. Está fuera del registro de páginas (sin sitemap, `llms.txt` ni buscador) y con `noindex` (propiedad `noindex` de `Base.astro`). Detalle en [NUDOS.md](NUDOS.md).

## Seguridad (`vercel.json`)

Cabeceras globales: `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` y una `Content-Security-Policy` restrictiva (solo se permite Google Tag Manager y Analytics como terceros). `/img/*` lleva caché pública de un día con `stale-while-revalidate`. **Si se añade un servicio de terceros que cargue scripts, imágenes o conexiones, hay que ampliar la CSP.**

## Consentimiento y analítica

`src/components/Consent.astro` carga GA4 solo tras el consentimiento. El contador de `/api/event` es independiente y no usa cookies.
