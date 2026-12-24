# Guía genérica para construir una web nueva con este flujo

Plantilla reutilizable, extraída de cómo se construyó Bushcraft España y de las correcciones hechas por el camino. Sirve para cualquier web de contenido (nicho, afiliación, ebooks) que deba salir indexable, rápida y fácil de mantener. Sustituye `<…>` por los datos del proyecto.

> Esta guía se actualiza con cada lección nueva. Ver la sección final «Correcciones y lecciones».

## 0. Decisiones previas (antes de escribir código)

1. **Nombre y dominio definitivos.** Comprar el dominio pronto: cambiarlo después obliga a rehacer canónicos, sitemap, verificación y enlaces.
2. **Idiomas.** Decidir si habrá inglés y qué contenido existirá en cada idioma. Un idioma por defecto sin prefijo y el resto bajo `/<idioma>`.
3. **Mapa de temas.** Definir 3–5 temas, 3–6 subtemas por tema y la lista de guías por subtema. Este mapa **es** la arquitectura de URLs.
4. **Cuentas separadas.** Una cuenta/proyecto por web para Stripe, Supabase y analítica. No reutilizar los de otro proyecto.
5. **Reglas de contenido** (longitud mínima, verificación de datos, aviso de afiliación). Fijarlas desde el inicio.

## 1. Repositorio y stack

- Repo público o privado en GitHub desde el primer día; commit y push a `main` en cada cambio grande.
- **Astro** en modo `static`, `trailingSlash: "never"`, `build.format: "file"`; MDX para contenido, React solo para componentes interactivos, Zod para validar el frontmatter, Vitest para la lógica pura.
- Adaptador `@astrojs/vercel` en producción y `@astrojs/node` en local; solo `/api/*` se ejecuta en servidor.
- Estructura: `content/` (datos y MDX), `src/lib/pages.ts` (registro único de páginas), `src/views/` (una vista por tipo), `scripts/` (utilidades), `docs/`.
- Plantilla base opcional: conservar su licencia en el repo.

## 2. Arquitectura de URLs: jerárquica desde el inicio

**La corrección más importante del proyecto.** La primera versión usó URLs planas (`/guias/<slug>`) y hubo que migrar 45 URLs con 301.

Regla: **la URL replica las migas de pan.**

```
/<tema>
/<tema>/<subtema>
/<tema>/<subtema>/<guía>
```

- Slugs en minúsculas, sin acentos ni stopwords innecesarias, estables.
- Generar **todas** las URLs con helpers (`guideHref`, `dirHref`), nunca a mano.
- Un único registro de páginas (`allPages()`) del que salen rutas, sitemap, hreflang, `llms.txt` e índice de búsqueda: así nada queda fuera de sincronía.
- Si algún día cambia una URL ya publicada: 301 directo al destino final, sin cadenas, y actualizar los enlaces internos.

## 3. Contenido

- Frontmatter validado con Zod; un error rompe el build a propósito.
- Guías largas con valor real. **Norma del proyecto: mínimo 5.000 palabras** y datos verificados. Las piezas de 800–1.000 palabras no compiten. Medirlo con un script (`check-length`).
- Cada guía pertenece a un tema y subtema, es pilar o satélite y enlaza a las relacionadas.
- Páginas hub y de directorio **no deben quedarse finas** (se detectaron con 150–420 palabras): darles contenido propio.
- Si hay versión en otro idioma, usar el mismo `key` para generar `hreflang` automáticamente; no hay hreflang a medias.

## 4. SEO técnico (checklist de salida)

- `<title>` único (≤ 60 caracteres con marca; sin marca si no cabe, y nunca más de 60) y `meta description` de 120–160 caracteres, sin duplicados.
- `canonical` absoluto; `hreflang` recíproco con `x-default`.
- Un solo `h1` por página.
- JSON-LD: `Organization` y `WebSite` en portada, `BreadcrumbList` en todo, `Article` en guías, `FAQPage` donde proceda, `CollectionPage/ItemList` en hubs.
- `sitemap.xml` generado con `lastmod` y `hreflang`; `robots.txt` generado.
- `noindex` solo en búsqueda y 404.
- Puerta de calidad automática sobre el HTML construido (`check-site`): títulos, descripciones, canónicos, hreflang, h1, enlaces rotos, huérfanas, sitemap. Debe pasar antes de cada despliegue.

## 5. GEO (motores de respuesta)

- `robots.txt` permitiendo explícitamente los bots de IA (OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended…).
- `llms.txt` generado desde el registro de páginas, con descripción del sitio y enlaces por sección.
- Contenido citable: respuesta directa al inicio, cifras con fuente, normativa citada, FAQ, autoría/organización clara, fechas de actualización.

## 6. Rendimiento

- Imágenes WebP, máximo 1344 px, variante de 640 px con `srcset`, `width`/`height` explícitos, imagen principal con `fetchpriority="high"` y el resto `loading="lazy"`.
- Fuentes autoalojadas con fallbacks.
- JavaScript solo donde hay interactividad; analítica tras consentimiento.
- Medir con Lighthouse sobre producción real, no solo en local.

## 7. Seguridad y privacidad

- Cabeceras en `vercel.json`: `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` y CSP restrictiva. **Cada servicio de terceros nuevo obliga a ampliar la CSP.**
- Contador propio sin cookies ni IP; GA4 solo con consentimiento.
- Páginas legales completas (aviso legal con titular, NIF y dirección; privacidad; cookies; afiliados). Dejarlas cerradas antes de cobrar.
- Ningún secreto en el repo: `.env.example` con nombres vacíos y valores reales solo en Vercel.

## 8. Infraestructura, en este orden

1. **Vercel**: importar el repo, comprobar el primer despliegue, añadir dominio.
2. **DNS** del dominio hacia Vercel; esperar propagación; comprobar HTTPS.
3. **Search Console** como propiedad de dominio (TXT de DNS). Anotar **qué cuenta de Google** tiene acceso. Enviar el sitemap.
4. **GA4** con consentimiento; ID de medición en configuración.
5. **IndexNow**: archivo `public/<clave>.txt` + script que envía el sitemap.
6. **Supabase** (proyecto nuevo y propio): bucket privado para PDF; tablas solo si se necesitan.
7. **Stripe** (cuenta propia de la web): productos y precios, webhook, claves en Vercel. Mantener la compra **desactivada** con `PURCHASES_ENABLED=false` hasta que el propietario lo apruebe.
8. **Afiliados**: dar de alta el dominio nuevo antes de publicar enlaces; etiqueta en configuración.

## 9. Imágenes con IA

- Un solo chat de generación por tarea; coherencia de estilo.
- Para productos reales, usar la foto del fabricante como referencia y **comprobar la fidelidad** del resultado.
- Etiquetar como ilustración generada, no como foto del producto.
- Pipeline: manifiesto de figuras → generar → script de ingesta (WebP + medidas) → script que inserta las figuras en las guías → variantes responsive.

## 10. Ebooks y productos propios

- Generar los PDF desde las propias guías (HTML con tipografía incrustada → Chrome sin interfaz → PDF); muestra gratuita pública y PDF completo en bucket privado.
- Entrega solo tras comprobar el pago contra Stripe (`session_id`), nunca confiar en el navegador.
- Antes de subir a KDP u otra tienda: revisión del propietario y aprobación expresa.

## 11. Indexación

- Enviar el sitemap tras cada cambio estructural.
- **Cuota manual de GSC: ~10 URL al día.** Prioridad: portada y hubs → guías pilar → resto. Registrar lo solicitado y lo pendiente; comprobar antes si ya está indexada para no gastar cuota.
- IndexNow para Bing y otros tras cada tanda de contenido.

## 12. Documentación (desde el día 1)

README potente en la raíz y `/docs` con arquitectura, URLs y SEO, servicios, scripts, flujo y esta guía. Actualización en el mismo commit que cada cambio relevante y revisión de cierre diaria. Sin claves.

## Correcciones y lecciones (el motivo de cada regla)

| Qué pasó | Corrección | Regla para la próxima web |
|---|---|---|
| URLs planas `/guias/x`, `/equipo/x` | Migración a pirámide `tema/subtema/guía` con 45 redirecciones 301 | Jerarquía en la URL desde el primer commit |
| Enlaces internos escritos a mano en MDX | Helpers `guideHref`/`dirHref` y enlaces actualizados | Prohibido escribir rutas a mano |
| Guías de 800–1.000 palabras | Ampliación a ≥ 5.000 palabras con contenido verificado | Mínimo de longitud desde el inicio, con script |
| Títulos largos y metas > 160 | Título sin marca si > 60; `DESC` y `content/seo-meta.ts` para metas propias | Límites de longitud en la puerta de calidad |
| Páginas hub, subhub, directorio, herramienta e índices finas (150–420 palabras) | Capa editorial propia (`content/editorial`) con ≥ 600 palabras por página, FAQ y JSON-LD; umbrales vigilados por el inventario | Dar contenido propio a hubs y directorios desde el principio; una página de listado no es contenido |
| Misma keyword en subhub, guía y directorio (13 URLs) | Una keyword e intención distintas por tipo (categoría, pregunta, compra), con título, H1 y meta diferenciados | Asignar keyword e intención por URL antes de escribir y detectar duplicados con script |
| 45 metas fuera de 120–160 y títulos > 60 | `content/seo-meta.ts` y marca solo si el título completo cabe en 60 | Probar rango de metas y títulos con un test desde el primer día |
| Inventario SEO hecho a mano y desfasado | `scripts/inventario-seo.py` lo regenera desde el build, con fichas incluidas | Inventario generado, nunca editado a mano; con estado e historial de cambios desde el primer día, para poder relacionar una subida o bajada con lo que cambió |
| Guías inglesas sin equivalente y hreflang parcial | `key` común y hreflang generado | No publicar hreflang a medias |
| Imágenes pesadas en móvil | Variantes de 640 px con `srcset` | Generar variantes responsive en el pipeline |
| Cuota de indexación manual limitada | Registro y orden de prioridad | Planificar la indexación desde el día 1 |
| Cuenta de Google equivocada para GSC | Comprobar qué cuenta tiene la propiedad | Anotar la cuenta propietaria al verificar |
| Datos de otra web mezclados en un mismo proyecto de Supabase | Proyecto y cuenta propios por web | Un proyecto por web |
| Variable `PUBLIC_*` sin efecto | Se lee al compilar; hace falta redeploy | Redesplegar tras cambiar variables públicas |
| Clave secreta de Stripe no operativa tras ponerla | Redeploy y cuenta de Stripe correcta | Verificar cuenta y redeploy |
| `purchasesEnabled()` exigía `sk_` y Stripe emite claves restringidas `rk_`: `/api/checkout` respondía 503 | `checkout.ts` acepta `sk_` y `rk_` | Admitir ambos prefijos y probar el endpoint tras activar la venta |
| Google indexó la dirección de Vercel además del dominio propio | Regla 301 por host en `vercel.json` (excluye `/api/` y `google*.html`) con test en `tests/dominio.test.ts` | Redirigir el dominio de Vercel al propio desde el primer despliegue |
| Fuentes bloqueadas en el build de la nube | No es un error de la web | Distinguir fallos de entorno de fallos reales |
| CRLF de Windows generando diffs falsos | `core.autocrlf=input` en herramientas Linux | Fijar fin de línea en el repo (`.gitattributes`) |
| Trabajo perdido en entornos efímeros | Commit y push al terminar cada bloque | Nada vive solo en un contenedor |
| Imágenes de IA que no parecían el producto real | Foto de fabricante como referencia y revisión | Verificar fidelidad antes de publicar |
| Plantilla con aspecto genérico de «hecho con IA»: tarjetas idénticas en cadena y sombras suaves | Sistema visual propio (papel, verde pino, un acento, tipografía serif + mono) y portada con ritmos distintos: hero, revista, índice, panel, fichas y sello | Definir el sistema visual en variables antes de maquetar y no repetir un mismo bloque más de dos veces seguidas (ver `docs/SISTEMA-VISUAL.md`) |
| Un rediseño de portada eliminó 2 enlaces internos a guías pilar | Comparar el HTML de `main` y de la rama (títulos, canonical, hreflang, JSON-LD, alt, enlaces, sitemap) y restaurar lo perdido | Antes de fusionar un rediseño, compilar ambas ramas y comparar las páginas; no perder enlaces internos |
| Tarjetas sin foto (portada tipográfica de reserva) en una sección nueva | Generar fotos con Gemini y enlazarlas en `content/images.ts` | Cada tarjeta debe tener imagen real desde su creación; revisar que `cover type` no aparezca en el HTML compilado |
| Search Console marcó error de «Fragmentos de producto» en las 23 fichas de modelo (`Product` sin `offers`, `review` ni `aggregateRating`) | JSON-LD `TechArticle` con el modelo en `about`; `check:site` rechaza `Product` sin esos campos | Usar `Product` solo con oferta o valoración real; validar el schema con la puerta de calidad |
| Al fusionar una rama de documentación antigua se revirtió `.env.example` (volvió el comentario «desactivada» de Stripe) | Restaurado en la revisión de cierre del 2026-12-24 | Tras fusionar ramas de docs, comparar `.env.example`, `vercel.json` y `package.json` con `main` |
| Los enlaces a los libros propios no tenían grupo ni ASIN propios | Grupo `libros` y campo `amazon` en `content/ebooks.ts` | Dar a cada producto propio su ASIN y su grupo de seguimiento desde que sale en línea |

- **Redirecciones en Vercel**: `permanent: true` devuelve 308. Para 301 usar `statusCode: 301`. Verificar siempre las cabeceras reales tras desplegar.
- **CLS por elementos que cambian tras el primer pintado**: no cerrar con script un `<details open>` en móvil; servirlo ya plegado.
