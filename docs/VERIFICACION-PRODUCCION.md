# Verificación en producción (2026-12-21)

Medido sobre <https://bushcraftespana.com> con PageSpeed Insights (Lighthouse 13.8, emulación Moto G Power con 4G lenta y escritorio) y con Chrome.

## Lighthouse (rendimiento / accesibilidad / buenas prácticas / SEO)

| Página | Móvil | Escritorio |
|---|---|---|
| Portada `/` | 100 / 100 / 100 / 100 (LCP 0,9 s, CLS 0) | 100 / 100 / 100 / 100 (LCP 0,4 s, CLS 0) |
| Ficha `/cuchillos/bushcraft-y-monte/morakniv-garberg` (ya con imagen de cabecera, tras el PR #8) | 100 / 100 / 100 / 100 (LCP 0,9 s, CLS 0) | 100 / 100 / 100 / 100 (LCP 0,5 s, CLS 0) |
| Herramienta `/herramientas/angulo-de-afilado` | 100 / 100 / 100 / 100 (LCP 0,9 s, CLS 0) | 100 / 100 / 100 / 100 (LCP 0,2 s, CLS 0) |
| Guía `/consejos-bushcraft/fuego-y-refugio/como-hacer-fuego` | antes **83** (CLS **0,342**); tras el PR #7: **100 / 100 / 100 / 100** (LCP 1,1 s, CLS 0) | 100 / 100 / 100 / 100 (LCP 0,5 s, CLS 0) |

### Fallo encontrado y corregido

El índice de las guías (`details.toc`) se servía abierto y un script lo cerraba en móvil tras el primer pintado. Ese cierre desplazaba todo el texto (CLS 0,342). Ahora se sirve plegado y solo se abre en escritorio, donde está en una columna lateral y no mueve nada (`src/views/Guide.astro`). Medida de nuevo tras el despliegue del PR #7 (commit 0a053ed): 100 en todo y CLS 0.

Las cuatro plantillas (portada, ficha, herramienta y guía) puntúan 100 en las cuatro categorías en móvil y en escritorio, medido el 21-12-2026 tras el despliegue del PR #8 (commit ea5f4c3, producción READY).

## Redirecciones

Las 45 redirecciones de `vercel.json` se probaron desde Chrome: las 45 acaban en su destino exacto, con 200 y en un solo salto. La cabecera real que devolvía Vercel con `"permanent": true` era **308**, no 301. Tras el PR #7 producción devuelve **301** (comprobado en `/guias/como-hacer-fuego`). Google trata ambos como permanentes, pero la documentación decía 301, así que `vercel.json` usa ahora `"statusCode": 301` en las 45.

Repetido el 2026-12-23: las 45 (32 guías y 13 directorios, todas las URL `/guias/*`, `/en/guides/*` y `/equipo/*` que han existido en el historial) devuelven **301** directo al destino, con 200. Con barra final (`/guias/x/`) hay un salto previo: Vercel quita la barra con 308 y después aplica el 301. `/cuchillos/normativa` no es una URL antigua: es el subhub vigente, responde 200, tiene canonical propio y figura en el sitemap, por lo que no se redirige.

Lección: en Vercel, `permanent: true` emite 308. Si se quiere 301 hay que declarar `statusCode: 301`.
