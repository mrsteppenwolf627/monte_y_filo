# Bushcraft España

Web estática en español (con inglés en `/en`) sobre bushcraft, cuchillería y material de montaña. Producción: <https://bushcraftespana.com>.

Este README resume **cómo está hecha** la web. No describe su contenido editorial. El detalle está en [`/docs`](docs/).

| Documento | Contenido |
|---|---|
| [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) | Stack, estructura de carpetas, registro de páginas, colecciones de contenido, vistas, API |
| [docs/SISTEMA-VISUAL.md](docs/SISTEMA-VISUAL.md) | Sistema visual: paleta, tipografía, espaciado, composición de la portada y reglas de interacción |
| [docs/URLS-Y-SEO.md](docs/URLS-Y-SEO.md) | Arquitectura de URLs jerárquica, redirecciones 301, sitemap, hreflang, JSON-LD, robots, llms.txt, GEO |
| [docs/SERVICIOS-E-INFRAESTRUCTURA.md](docs/SERVICIOS-E-INFRAESTRUCTURA.md) | Vercel, DNS, GSC, GA4, IndexNow, Stripe, Supabase, Gemini, Amazon Afiliados, KDP |
| [docs/SCRIPTS-Y-CALIDAD.md](docs/SCRIPTS-Y-CALIDAD.md) | Scripts de `/scripts`, tests, puerta de calidad `check:site`, build |
| [docs/FLUJO-DE-TRABAJO.md](docs/FLUJO-DE-TRABAJO.md) | Cómo se despliega y cómo se trabaja, incluidas las trampas de entorno |
| [docs/GUIA-NUEVA-WEB.md](docs/GUIA-NUEVA-WEB.md) | Guía genérica y reutilizable para construir una web nueva con este flujo y sus correcciones |
| [docs/INVENTARIO-SEO.md](docs/INVENTARIO-SEO.md) | Inventario SEO y GEO de todas las URLs: índice general, análisis completo de cada página en `docs/inventario/` (keywords, construcción, enlazado, SEO técnico, GEO e historial), versión filtrable en `docs/inventario-seo.xlsx` y `.csv`, y registro de cambios en `docs/inventario-seo.historial.csv`. Se regenera con `npm run inventario` (script `scripts/inventario-seo.py`) en el mismo commit al crear guías, fichas o subtemas, o al cambiar títulos y metas |
| [docs/VERIFICACION-PRODUCCION.md](docs/VERIFICACION-PRODUCCION.md) | Resultados de Lighthouse y de las 45 redirecciones medidos en producción, y los fallos corregidos |
| [docs/MANTENIMIENTO-DE-LA-DOCUMENTACION.md](docs/MANTENIMIENTO-DE-LA-DOCUMENTACION.md) | Regla de actualización y lista de comprobación |

## Stack

- **Astro 7** en modo `static`, con React 19 solo para las herramientas interactivas, MDX para las guías y Zod para validar el frontmatter.
- **Plantilla base**: [nohead-io/starter-portfolio-astro](https://github.com/nohead-io/starter-portfolio-astro) (MIT, ver `LICENSE-plantilla-nohead.txt`).
- **Hosting**: Vercel (adaptador `@astrojs/vercel`). En local se usa `@astrojs/node`. Solo `/api/*` se ejecuta en servidor.
- **Cobros**: Stripe Checkout por `fetch`, sin SDK. **Entrega de PDF**: almacenamiento privado (Supabase Storage).
- **Imágenes**: WebP generado con `sharp`. Las ilustraciones se crean con Gemini y se procesan con scripts propios.
- **Pruebas**: Vitest. **Tipos**: `astro check` con TypeScript 6.
- **Node** ≥ 22.23.4 (se recomienda 24).

## Arrancar

```powershell
npm install
npm run dev        # http://localhost:3000 (inglés en /en)
```

Comprobación completa antes de publicar:

```powershell
npm run validate   # type-check + tests + build + check:site
```

## Mapa del repositorio

```
astro.config.mjs        Configuración de Astro, adaptador, fuentes, alias (@, @content)
vercel.json             Cabeceras de seguridad y caché, y las redirecciones 301 permanentes
content/                Datos y contenido: clusters, productos, ebooks, guías MDX, figuras, vídeos
  editorial/            Texto propio de hubs, subhubs, directorios, herramientas, ebooks e índices (ES y EN)
  seo-meta.ts           Metadescripciones propias (120–160 caracteres)
  guides/{es,en}/*.mdx  Una guía por archivo; el frontmatter se valida en src/content.config.ts
src/config/             site.ts (identidad) y monetization.ts (afiliación)
src/i18n/               routes.ts (segmentos de URL por idioma) y dict.ts (textos de interfaz)
src/lib/                pages.ts (registro de páginas), urls.ts, checkout.ts, store.ts, affiliate.ts…
src/pages/              [...path].astro (ruta única), sitemap, robots, llms.txt, índice de búsqueda, /api
src/views/              Una vista por tipo de página (Guide, Hub, Directory, Ebook…)
src/components/         Piezas reutilizables y herramientas React (components/tools)
scripts/                Utilidades de línea de comandos (ver docs/SCRIPTS-Y-CALIDAD.md), incluido el generador del inventario SEO
tests/                  core.test.ts (lógica pura), fichas.test.ts y seo-editorial.test.ts (capa editorial y metas)
supabase/migrations/    Esquema SQL para métricas y suscriptores
public/                 Estáticos: imágenes, PDF de descargas y muestras, archivos de verificación
```

## Variables de entorno

Los nombres están en `.env.example`. **Los valores reales nunca se guardan en el repositorio**: van en el panel de Vercel. Consulta [docs/SERVICIOS-E-INFRAESTRUCTURA.md](docs/SERVICIOS-E-INFRAESTRUCTURA.md) para saber qué hace cada una.
| Fichas de modelo (SEO programático) | `content/fichas/` (ver `docs/FICHAS-MODELO.md`) |

## Regla permanente de documentación

Cada cambio relevante (arquitectura, URLs, servicios, scripts, flujo) actualiza este README y `/docs` **en el mismo commit**. Al final de cada día se hace una revisión de cierre. El procedimiento está en [docs/MANTENIMIENTO-DE-LA-DOCUMENTACION.md](docs/MANTENIMIENTO-DE-LA-DOCUMENTACION.md).

Otras reglas del proyecto que afectan al código:

- Commit y push en cada cambio grande y al terminar cada tarea.
- Las guías no pueden quedarse cortas: mínimo 5.000 palabras (`node scripts/check-length.mjs`).
- Los enlaces internos de guías se generan con `guideHref`/`dirHref` (`src/lib/urls.ts`), nunca a mano.
