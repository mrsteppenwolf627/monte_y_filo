# Sección de nudos: visor 3D (prototipo)

Estado (2026-12-21): **prototipo del as de guía** (lote 0). Solo existe la página de revisión `/prototipo/nudos/as-de-guia`, con `noindex`, fuera del sitemap, de `llms.txt` y del buscador, y sin enlaces desde el resto de la web. El plan completo (cobertura, URLs, lotes, riesgos) está en la carpeta compartida del proyecto, `nudos/plan-nudos.md`, y el índice de nudos en `nudos/indice-nudos.csv`.

## Qué hay

| Pieza | Dónde | Qué hace |
|---|---|---|
| Datos del nudo | `content/nudos/as-de-guia.ts` | Puntos de control de la cuerda (`WAYPOINTS`), pasos (`PASOS`: textos, punto de la ruta donde acaba cada uno, cámara) y ficha (`FICHA`: usos, errores, aviso, fuentes). |
| Geometría y validación | `src/lib/nudos/geometria.ts` | Curva Catmull-Rom centrípeta, estado de la cuerda en cada punto del tendido, cruces con orden por encima/debajo, polinomio de Alexander del cierre y claridad mínima entre tramos. Sin dependencias. |
| Ruta y comprobaciones | `src/lib/nudos/validar.ts` | Construye la ruta, cierra la cuerda con un arco por detrás y devuelve el informe que usan el test y la página. |
| Dibujo estático | `src/lib/nudos/svg.ts` y `src/pages/prototipo/nudos/as-de-guia/paso-[n].svg.ts` | Genera en el build un SVG por paso (proyección frontal con huecos en los cruces). Es la alternativa sin WebGL y sin JS, y el LCP de la página. |
| Visor | `src/components/nudos/NudoVisor.tsx` | Isla React con `client:visible`. Three.js se importa dinámicamente al hacerse visible. |
| Página | `src/pages/prototipo/nudos/as-de-guia.astro` | Ficha: resumen, visor, pasos con su dibujo, usos, errores, comprobaciones, fuentes. HowTo y migas en JSON-LD. |
| Pruebas | `tests/nudos-geometria.test.ts`, `tests/nudos-as-de-guia.test.ts` | Ver más abajo. |

## Cómo funciona el visor

- La cuerda es una curva por los puntos de control. La **punta de trabajo avanza a lo largo de la ruta**; en cada paso se muestra solo la cuerda ya colocada más un pequeño remate (el resto sigue fuera de cuadro). No hay interpolación entre formas ni física: el estado en cada instante es la ruta hasta `s`.
- Se dibuja como un tubo de topología fija (240 secciones × 12 lados) cuyos vértices se recalculan en cada fotograma con transporte paralelo del marco. Un solo `Mesh` y una esfera en la punta.
- Controles: paso anterior/siguiente, reproducir/pausa, volver al inicio, velocidad (0,5×, 1×, 2×), espejo (para zurdos: refleja la escena en X), giro y zoom con `OrbitControls`, atajos de teclado (←, →, espacio). Con `prefers-reduced-motion` no hay animación ni reproducción automática.
- Se renderiza **bajo demanda** (solo mientras hay animación o el usuario mueve la cámara), con `devicePixelRatio` limitado a 2.
- Sin WebGL, o si Three.js no carga, se muestran los SVG de cada paso. El HTML (texto de los pasos, listas, fuentes) es estático y no depende del visor.
- **Paso final (7, `final: true`)**: muestra el nudo hecho con la cuerda completa y resalta en verde los tramos que se tensan al apretar (el cabo firme y el ojo, definidos en `TENSION.tramos` por waypoint de inicio y fin) con una flecha 3D en cada uno (`TENSION.flechas`). `tramosTension` (`src/lib/nudos/validar.ts`) convierte los tramos en rangos de longitud de arco; el visor funde el color y escala las flechas con una transición suave, y el SVG estático del paso 7 lleva el mismo resaltado. El visor **no simula** el apretado: solo indica qué cabos se tiran.
- La lista «Paso a paso» marca el paso activo (`data-activo`) mientras se usa el visor.
- El resto de la web no carga Three.js: solo esta página lo importa, y solo cuando el visor es visible.

## Validación (qué comprueba y qué no)

`npm test` ejecuta `tests/nudos-as-de-guia.test.ts` y falla si cambia cualquiera de estas cosas:

1. **Tipo de nudo del cierre.** Se une la punta con el cabo de carga con un arco que pasa por detrás de todo y se calcula el polinomio de Alexander. Debe ser `1 − 3t + 3t² − 3t³ + t⁴` (nudo 6₂), el tipo que Wikipedia da para el as de guía. Una tesis consultada lo da como 6₃; la discrepancia está anotada en la ficha y **sigue pendiente de contrastar con una fuente primaria**. El código de Alexander se prueba con nudos de referencia (trébol, ocho, círculo) en `tests/nudos-geometria.test.ts`.
2. **Cruces.** Los seis cruces del diagrama, con el orden por encima/debajo de la descripción «conejo, agujero, árbol».
3. **Control negativo.** Con la vuelta al firme en sentido contrario el cierre es otro nudo (`1 − 2t + 3t² − 2t³ + t⁴`, dos tréboles unidos), así que la prueba distingue el nudo correcto del incorrecto.
4. **Sin atravesar la cuerda.** En unos 150 estados del tendido la distancia mínima entre tramos separados más de 4,5 unidades de cuerda es mayor que el diámetro.

Límites: un invariante igual no prueba que sea el mismo nudo, y la prueba automática no sustituye a atar el nudo con cuerda real siguiendo solo la ficha, ni a contrastarlo con una fuente impresa (Ashley Book of Knots n.º 1010). Esos pasos están pendientes y la ficha no debe indexarse hasta hacerlos.

## Añadir otro nudo

1. Atar el nudo con cuerda real y fotografiar los pasos.
2. Crear `content/nudos/<slug>.ts` con la misma forma que el del as de guía (puntos de control con alturas z que den los cruces correctos, pasos y ficha) y fuentes con fecha de consulta.
3. Escribir su test copiando `tests/nudos-as-de-guia.test.ts`: tipo de cierre esperado con fuente, secuencia de cruces, control negativo y claridad.
4. Registrar la página (cuando se pase de prototipo a ficha pública: registro en `src/lib/pages.ts`, URL `/nudos/<actividad>/<nudo>` y puerta de indexación por lotes como las fichas de modelo).

Aviso: hoy `validar.ts`, `svg.ts` y la página importan el as de guía directamente; con el segundo nudo hay que parametrizarlos por nudo.

## Notas de entorno

- `NudoVisor` usa Three.js (`three`, con `@types/three` en desarrollo). El bundle del visor se carga solo en esta página.
- `scripts/check-site.mjs` ya no exige que las páginas con `noindex` estén enlazadas (el prototipo es una página huérfana a propósito).
- Captura de pantalla en un Chromium sin GPU: lanzar con `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`.
