# Fichas de modelo (SEO programático curado)

Estado a 2026-12-20: **lote 1 publicado, 23 fichas**. Estrategia completa y justificación: `seo/programatico/estrategia-seo-programatico.md` (carpeta compartida del proyecto, fuera del repo).

## Qué es una ficha

Una página por modelo en `/<tema>/<subtema>/<slug>` (por ejemplo `/cuchillos/bushcraft-y-monte/morakniv-garberg`), con:

- Datos técnicos publicados por el fabricante, con URL de la fuente y fecha de consulta. Lo que el fabricante no publica va en «Lo que el fabricante no publica», nunca se rellena de memoria. Si una fuente se contradice, el dato no se publica.
- Capa editorial propia (3-4 secciones), cálculos propios a partir de los datos, comparativa con alternativas, preguntas frecuentes, límites y aviso legal en cuchillos y navajas.
- Etiqueta fija «Ficha técnica verificada. No hemos probado este producto». Solo una ficha con uso real podría afirmar experiencia propia (ninguna lo hace todavía).
- Sin precios, sin valoraciones, sin `aggregateRating` ni `offers`. JSON-LD: `BreadcrumbList` y `TechArticle` (con el modelo en `about` y la fuente del fabricante en `citation`). **No se usa `Product`**: Google exige en él `offers`, `review` o `aggregateRating`, que la ficha no tiene, y Search Console lo marcaba como error de «Fragmentos de producto» en las 23 fichas (corregido el 2026-12-23). Los datos técnicos siguen en la tabla visible. Las preguntas frecuentes son texto visible, sin `FAQPage`.
- Enlace de afiliado como búsqueda del modelo en amazon.es con la etiqueta de `src/config/monetization.ts`, con `rel="sponsored nofollow noopener"`.

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Tipo `Ficha` y reglas | `content/fichas/types.ts` |
| Datos por subtema | `content/fichas/cuchillos-*.ts`, `equipo-*.ts` |
| Preguntas frecuentes | `content/fichas/faq.ts` (por slug) |
| Puerta de calidad y consultas | `content/fichas/index.ts` (`passesGate`, `FICHAS`, `fichasOf`, `fichaForProduct`) |
| Vista | `src/views/Ficha.astro` |
| URL | `fichaHref` en `src/lib/urls.ts` |
| Registro de páginas, sitemap, llms.txt | `src/lib/pages.ts` (clave `ficha:<slug>`), `src/pages/llms.txt.ts` |
| Pruebas | `tests/fichas.test.ts` |

## Enlazado interno

- Hub del subtema y directorio `/…/directorio`: tira «Fichas de modelos».
- Cada guía del mismo tema/subtema: tira «Fichas de modelos de este tema» (así no hay fichas huérfanas).
- Directorio: enlace «Ficha técnica completa» en cada modelo con `productIds`.
- Ficha → guías (`guides`), herramienta (`tool`), directorio, alternativas con sus fichas.

## Puerta de calidad

`passesGate` exige: al menos 4 datos verificados, fuente https con fecha, 3 secciones editoriales, 2 alternativas, 1 guía, 3 preguntas frecuentes y 600 palabras de contenido de ficha. Una ficha que no la pasa **no se publica** (se filtra de `FICHAS`). `tests/fichas.test.ts` además comprueba: slugs únicos y sin chocar con guías, títulos y descripciones, guías/alternativas/productos existentes, ausencia de precios y valoraciones, y similitud de 5-gramas por debajo de 0,15 entre fichas del mismo subtema.

## Cómo añadir una ficha

1. Abrir la página oficial del fabricante y copiar solo lo que publica (unidades originales y conversión).
2. Añadir la ficha al archivo de su subtema y 3 preguntas en `faq.ts`.
3. Ejecutar `npm run validate`.
4. Pedir indexación en GSC con el registro diario.

## Lote 1: cobertura

Verificadas y publicadas (23): Morakniv Companion (C), Bushcraft Black, Garberg; Becker BK2; Gerber StrongArm; Opinel nº 8 inox y carbono; Victorinox Huntsman y Spartan; Leatherman Wave+; Victorinox Fibrox 20 cm; Tojiro DP gyuto 210; Spyderco Sharpmaker; Work Sharp Guided Field Sharpener; Gränsfors Small Forest Axe; Osprey Atmos AG 65; Deuter Futura 32; Light My Fire FireSteel Army; LifeStraw Personal; DD Tarp 3x3; ENO DoubleNest; MSR PocketRocket 2; Trangia 27-2 UL.

P1 que **no** entran en el lote 1 por no poder verificarse el 2026-12-20: Fällkniven F1 (la web oficial muestra la versión Elmax y no la VG10 clásica), Wüsthof Classic 20 cm (robots.txt impide la lectura), Naturehike Cloud Up 2 (la página devolvía datos de la variante Pro), Bahco Laplander (páginas oficiales no accesibles), Katadyn BeFree (sin especificaciones en la web), Jetboil Flash (página bloqueada), Sawyer Squeeze (la página mezcla datos de un kit distinto), los 5 modelos de Decathlon marcados «Confirmar», y los P1 de los subtemas nuevos (ropa-y-calzado, iluminacion), que requieren aprobar esos subtemas.

## Puerta entre lotes

No publicar el lote 2 hasta que al menos el 70 % de las fichas del lote 1 figure como indexado en GSC. Seguimiento en `seo/gsc_indexacion_registro.md` (carpeta compartida del proyecto).
