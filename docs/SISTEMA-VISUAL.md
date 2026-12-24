# Sistema visual («cuaderno de campo»)

Todo el diseño se controla desde las variables de `src/styles/global.css` (bloque `:root`). Nada de degradados, sombras difusas ni radios grandes: bordes de 1 px, cambios de tono secos de 150 ms (`--t`) y radio de 2 px (`--radius`).

## Color

| Variable | Valor | Uso |
|---|---|---|
| `--paper` | `#f7f5f0` | Fondo de página |
| `--surface` / `--band` / `--card` | `#eae5d9` | Cajas técnicas, fichas, paneles |
| `--selected` | `#e1dbcc` | Fila o caja en hover |
| `--guide` | `#d5cec0` | Filete fino de cajas |
| `--ink` / `--muted` | `#1c1e1b` / `#4a4f48` | Texto principal / metadatos |
| `--pine` (= `--accent`) | `#23382c` | Primario: enlaces, franja de herramientas |
| `--signal` | `#c85a32` | Acento: solo CTAs clave y avisos o normativa |
| `--signal-ink` | `#a3401d` | El acento para texto pequeño (cumple contraste AA) |

El modo oscuro redefine las mismas variables bajo `prefers-color-scheme: dark`.

## Tipografía

- Titulares (`--display`): Fraunces. Lectura (`--text`, `--sans`): Source Sans 3. Datos (`--mono`): JetBrains Mono.
- Etiquetas, metadatos, navegación y cifras técnicas: clases `.meta`, `.category`, `.tick` (mono, `--meta` 0,72 rem, mayúsculas, tracking `--meta-track`).
- Fuentes cargadas con la API de fuentes de Astro (proveedor `fontsource`) en `astro.config.mjs`.

## Espaciado y forma

Escala de 4 px: `--s1` 4, `--s2` 8, `--s3` 12, `--s4` 16, `--s5` 24, `--s6` 32, `--s7` 48, `--s8` 72, `--s9` 112.

## Portada (`src/views/Home.astro`)

Seis bloques con ritmos distintos: 1) portada asimétrica de dos columnas con rutas rápidas y foto 4:5 con pie técnico; 2) lectura principal (guía protagonista + 3 apiladas); 3) índice numerado de temas con filetes (sin tarjetas); 4) panel de herramientas a sangre en verde pino; 5) fichas imprimibles de borde discontinuo; 6) sello editorial («Cómo trabajamos», «Afiliación») en `Promo.astro`, antes del pie.

Cabecera (`Base.astro`): «Temas» (desplegable con los cuatro temas, directorios y todas las guías), Herramientas, Ebooks, Buscar e idioma. Sin enlaces duplicados.

## Imágenes

Proporciones fijas con `aspect-ratio` (4:5 portada, 3:2 protagonista, 4:3 miniaturas) y `object-fit: cover`. Tratamiento único: `contrast(1.03) saturate(0.97)`; sin filtros artificiales.

## Verificación SEO/GEO/técnica del rediseño (2026-12-21)

Se compilaron `main` y la rama del rediseño y se compararon las 128 páginas HTML: título, canonical, hreflang, JSON-LD, H1, etiquetas `og:`/`twitter:`, robots, texto alternativo y enlaces internos son idénticos. Cambios esperados: `theme-color` y hashes de CSS. `sitemap.xml`, `robots.txt` y `llms.txt` salen byte a byte iguales.

Regresión detectada y corregida: la portada pasó de enlazar 6 guías pilar a 4; las 2 restantes vuelven como bloque «Más lectura». La cabecera ya no repite «Empezar aquí» y «Equipo», que siguen enlazados desde el menú Temas, el pie y las páginas de tema. El h2 «Avisos de nuevas guías y listas» ya no se emite mientras el boletín esté desactivado (`PUBLIC_NEWSLETTER`).

Las 4 tarjetas de Herramientas (`/herramientas`, `/en/tools`) llevan ya foto generada con Gemini (`public/img/herramienta-*.webp` y variantes `-640`), enlazadas en `content/images.ts` con la clave `tool:<id>`. Esa imagen es también la `og:image` de cada herramienta.

## Imágenes de las fichas de modelo

Las fichas (`/cuchillos/.../<modelo>`) muestran una imagen de cabecera si `content/images.ts` tiene la clave `ficha:<slug>` (con su archivo `public/img/ficha-<slug>.webp` y la variante `-640`). Son ilustraciones generadas con Gemini a partir de la descripción del modelo y llevan el aviso «no es una fotografía del fabricante». A 2026-12-21 tienen imagen las 23 fichas. Cómo se generaron: Gemini (cuenta Pro del proyecto, modelo «Neon»), una conversación nueva por imagen, con una descripción textual del modelo real (no se pudo adjuntar foto de referencia); cada imagen se revisó a mano contra el producto. Lecciones: el modelo se reinicia a «Helio» en algunas cargas y entonces rechaza; los prompts con «cartucho de gas», «combustible» o «arma» se rechazan más, y funciona mejor «Crea una fotografía de producto realista…» con cuchillo/hacha descritos como herramienta; Chrome solo permite una descarga automática por pestaña, así que se descarga una imagen por pestaña nueva. Para añadir una ficha nueva: generar la imagen, convertir a WebP 1344 px (calidad 78) y 640 px (74), y añadir la entrada en `IMG` y la clave `ficha:<slug>` en `MAP`.

## Imágenes de producto creadas con IA

Las listas de material muestran la imagen de `content/product-images-ia.json` (archivo en `public/img/productos-ia/<id>.webp`, 4:3, máx. 1200 px) con el aviso «imagen creada con IA». Se añaden con `node scripts/ingest-product.mjs <id-producto>`, en los 5 minutos siguientes a la descarga.

El 2026-12-23 se añadieron `fiskars-x5` y `coleman-coastline-3`, generadas con Gemini en un único chat y con la foto del producto real como referencia adjunta (una captura de la ficha de una tienda). Comprobación de fidelidad:

- **Fiskars X5**: hicieron falta tres intentos; los dos primeros ponían una pieza negra en la parte trasera de la cabeza. La versión válida tiene el mango naranja envolviendo la cabeza, la hoja negra con filo gris y el orificio al final del mango. No lleva el rótulo de la marca.
- **Coleman Coastline 3**: versión europea verde (Coastline 3 Plus), válida al primer intento: tres arcos negros, puerta lateral con ribete gris y porche delantero con ventanas transparentes. Se borró con `sharp` el rótulo pequeño bajo el logotipo, que salió ilegible.

Las tres guías en inglés (`content/guides/en/`) tienen portada y tres figuras cada una: no falta ninguna.
