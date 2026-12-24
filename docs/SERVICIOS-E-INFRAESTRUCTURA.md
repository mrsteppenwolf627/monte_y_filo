# Servicios e infraestructura

Este documento describe qué servicio hace qué y cómo se conecta. **No contiene claves ni valores secretos.** Los secretos se guardan solo en el panel de Vercel (variables de entorno) o en el gestor de cada servicio.

## Resumen

| Servicio | Para qué | Dónde se configura |
|---|---|---|
| GitHub | Código y despliegue continuo (repo público `monte_y_filo`, rama `main`) | Repo |
| Vercel | Hosting, CDN, funciones de `/api`, redirecciones y cabeceras | Panel de Vercel + `vercel.json` |
| Registrador de dominio y DNS | `bushcraftespana.com` apuntando a Vercel | Panel del registrador y de Vercel |
| Google Search Console | Propiedad de dominio, sitemap, indexación | Panel de GSC |
| Google Analytics 4 | Analítica con consentimiento (ID público de medición en `astro.config.mjs`) | Panel de GA4 |
| IndexNow | Aviso de URLs nuevas a Bing y otros | `scripts/indexnow.mjs` + archivo `public/<clave>.txt` |
| Stripe | Cobro de ebooks (Checkout alojado) | Panel de Stripe + variables en Vercel |
| Supabase | Almacenamiento privado de PDF de ebooks (y, opcionalmente, métricas/suscriptores) | Panel de Supabase |
| Gemini | Generación de ilustraciones de guías y de productos | Interfaz web de Gemini + scripts de ingesta |
| Amazon Afiliados | Enlaces de afiliado de directorios y guías | Etiqueta de seguimiento en `monetization.ts` |
| KDP | Publicación de los ebooks como libros impresos y digitales | Cuenta de KDP (fuera del repo) |

## GitHub y despliegue

Cada push a `main` dispara un despliegue de producción en Vercel. Las ramas y PR generan *previews*. Regla del proyecto: commit y push en cada cambio grande y al terminar cada tarea. Ver [FLUJO-DE-TRABAJO.md](FLUJO-DE-TRABAJO.md).

## Vercel

- Framework: Astro. El adaptador se activa con la variable `VERCEL` que Vercel define sola.
- `prebuild` ejecuta `scripts/printables.mjs` (regenera los PDF de descargas) antes de `astro build`.
- `vercel.json`: cabeceras de seguridad, CSP, caché de `/img` y las redirecciones 301.
- Las funciones de `/api` corren sin disco persistente.

## Dominio y DNS

El dominio está en un registrador y apunta a Vercel (registros A/CNAME que indica Vercel). La verificación de Search Console es por registro DNS TXT. **No tocar DNS sin necesidad**: cualquier cambio afecta a producción y a la verificación.

## Google Search Console

Propiedad de dominio. Datos y trampas en [URLS-Y-SEO.md](URLS-Y-SEO.md). Los archivos de verificación por HTML (`public/google*.html`) se conservan.

## Google Analytics 4

El ID de medición `G-…` es público y está en `astro.config.mjs` como valor por defecto en Vercel; se puede sustituir con `PUBLIC_GA_ID`. Se carga solo tras consentimiento (`Consent.astro`). Hay que mantener en la CSP los dominios de Google que usa.

## IndexNow

La clave es pública por diseño: el archivo `public/<32 hex>.txt` la demuestra. No hay variable de entorno: el script toma la clave del nombre de ese archivo. `npm run indexnow` lee el sitemap en producción y envía todas las URL. Se ejecuta tras publicar contenido nuevo.

## Stripe (venta de ebooks)

Flujo: botón de compra → `POST /api/checkout` → sesión de Stripe Checkout → pago → redirección a `/gracias?session_id=…` → `GET /api/descarga` comprueba con Stripe que la sesión está pagada y entrega el PDF desde el almacenamiento privado.

- Sin SDK: llamadas `fetch` a `api.stripe.com`.
- Variables (solo en Vercel): `PURCHASES_ENABLED`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_<ID>`, `PUBLIC_PURCHASES_ENABLED` (muestra el botón; se lee al compilar, así que exige un nuevo despliegue).
- **Estado de venta**: se controla únicamente con esas variables. Consulta el panel de Vercel para saber si está activa. Desde el 2026-12-23 la venta está activa en producción con clave restringida `rk_` y la prueba de pago real se completó el 2026-12-24. `.env.example` mantiene `PURCHASES_ENABLED=false` para local.
- Se aceptan claves secretas `sk_` y claves restringidas `rk_`; Stripe emite ahora esta última al crear una clave con permisos personalizados.
- La clave secreta debe ser de la cuenta de Stripe correcta (la de la web, no otra cuenta del propietario).
- El webhook valida la firma con `STRIPE_WEBHOOK_SECRET`.
- Trampa: una clave secreta pegada en Vercel no surte efecto hasta un nuevo despliegue.

## Supabase

- **PDF de ebooks**: bucket **privado** en un proyecto de Supabase **independiente** del de otras webs. `EBOOKS_STORAGE_URL` apunta al almacenamiento y `EBOOKS_STORAGE_TOKEN` autoriza la lectura. El PDF se pide como `<base>/<id-del-ebook>.pdf`.
- **Métricas y suscriptores**: `supabase/migrations/0001_init.sql`. Solo se aplica si se define `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`; si no, la web funciona sin base de datos.
- Regla: un proyecto de Supabase por web; no mezclar datos de webs distintas.

## Gemini (ilustraciones)

Flujo manual asistido:

1. Cada guía tiene 3 figuras definidas en `scripts/figures-manifest.mjs` (id, prompt, alt, pie). Los prompts piden fotorrealismo, 16:9, sin texto añadido.
2. Se generan en la interfaz web de Gemini, en un único chat por tarea y, para productos reales, con la foto del fabricante como referencia (se comprueba la fidelidad).
3. `node scripts/ingest-image.mjs <id>` toma la última descarga reciente, la convierte a WebP (máx. 1344 px), la guarda en `public/img/guias/<id>.webp` y anota sus medidas.
4. `node scripts/apply-figures.mjs` regenera `content/figures.ts` e inserta `<Fig id="…" />` en las guías (idempotente).
5. `node scripts/responsive.mjs` crea las variantes de 640 px.

Para productos: `node scripts/ingest-product.mjs <id-producto>`.

Fotos de portadas y tarjetas (p. ej. `herramienta-*.webp`): se generan en el mismo chat de Gemini, se descargan y se convierten a WebP de 1344 px más variante `-640`; se enlazan en `content/images.ts`.

## Amazon Afiliados

Etiqueta de seguimiento en `src/config/monetization.ts` (sobrescribible con `PUBLIC_AMAZON_TAG`). Los enlaces apuntan a la ficha (si hay ASIN) o a la búsqueda del modelo. Un dominio nuevo hay que darlo de alta en el programa antes de publicar enlaces. Las páginas llevan el aviso de afiliación.

## KDP

Los ebooks también se publican como libros en KDP desde la cuenta de KDP del propietario. Los dos están en línea en tapa blanda desde el 2026-12-20; su ASIN está en `content/ebooks.ts` (campo `amazon`) y de ahí salen los enlaces de `/ebooks` y de cada ebook. Nada se sube sin aprobación expresa. Los PDF se generan con `npm run ebooks` (requiere Chrome instalado; ruta por defecto de Windows o `CHROME_PATH`).

## Lo que no está en el repositorio

Claves de Stripe y Supabase, tokens de almacenamiento, credenciales de cuentas y PDF completos de pago (`private/` está en `.gitignore`).
