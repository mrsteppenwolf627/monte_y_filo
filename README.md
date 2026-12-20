# Bushcraft España (nombre definitivo; dominio previsto: bushcraftespana.com)

Web sobre bushcraft, cuchillería y material de montaña. Fase actual: **solo local**, nada publicado.

- Plan: [PLAN.md](PLAN.md)
- Avance y pendientes: [PROGRESO.md](PROGRESO.md)

## Arrancar

Hecha con Astro sobre la plantilla [nohead-io/starter-portfolio-astro](https://github.com/nohead-io/starter-portfolio-astro) (MIT, aviso en `LICENSE-plantilla-nohead.txt`). Requiere Node 24 (mínimo 22.23.4). La versión anterior en Next.js está en la rama `version-next`.

```powershell
npm install
```

```powershell
npm run dev
```

Abre http://localhost:3000 (inglés en /en).

Comprobación completa (tipos, tests, build y revisión de SEO y enlaces):

```powershell
npm run validate
```

## Dónde cambiar cada cosa

| Quiero cambiar | Archivo |
|---|---|
| Colores, tipografías, anchos, modo oscuro | `src/styles/global.css` (variables del principio) |
| Estilo de botones, campos y texto de guías | `src/styles/global.css` |
| Nombre, lema y dominio | `src/config/site.ts` |
| Textos de la interfaz | `src/i18n/dict.ts` |
| Cabecera y pie | `src/layouts/Base.astro` |
| Portada | `src/views/Home.astro` |
| Cada tipo de página | `src/views/` |
| Tarjetas, portadas y bandas | `src/components/` |
| Guías | `content/guides/es` y `content/guides/en` (un `.mdx` por guía; el nombre del archivo es la URL) |
| Temas | `content/clusters.ts` |
| Fichas de material | `content/products.ts` |
| PDF descargables | `content/downloads.ts` y después `npm run printables` |
| Sobre, legales, privacidad | `content/pages.ts` |
| Afiliación | `src/config/monetization.ts` o `PUBLIC_AMAZON_TAG` |

El nombre de la web también está en `scripts/printables.mjs` (pie de los PDF).

Para que una guía tenga versión en inglés, crea el `.mdx` en `en/` con el mismo `key`.

## Inventario SEO

`docs/INVENTARIO-SEO.md` lista todas las URLs con su keyword principal, intención, definición SEO y puntos a mejorar. La versión filtrable está en `docs/inventario-seo.xlsx` (y `docs/inventario-seo.csv`). Se genera a partir del build; al crear guías o subtemas nuevos, actualízalo en el mismo commit.

## Datos en local

Los clics, descargas y correos se guardan en `.data/` (no se versiona). Con `SUPABASE_URL` y
`SUPABASE_SERVICE_ROLE_KEY` irían a Supabase (`supabase/migrations/`), que todavía no está creado.
Ver `.env.example`.
