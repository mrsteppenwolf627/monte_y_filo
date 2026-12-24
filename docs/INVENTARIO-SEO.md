# Inventario SEO y GEO de bushcraftespana.com

Registro de todas las URLs públicas con su análisis individual: keywords, construcción, enlazado, SEO técnico, GEO e historial de cambios.

- Fuente: build del repo `monte_y_filo` (2026-12-24). 126 páginas (124 indexables; 104 en español y 22 en inglés).
- Todo lo medible sale del HTML construido. La keyword principal se asigna en `scripts/inventario-seo.manual.json`.
- Versión pública: los volúmenes, la dificultad y los datos de Search Console están solo en la versión completa (`private/seo/inventario/`), porque este repositorio es público.
- Umbrales: título ≤ 60 caracteres; meta 120–160; hub, subhub, directorio, portada e índices ≥ 600 palabras; herramientas y ebooks ≥ 500; guías ≥ 5000; fichas ≥ 600.
- La misma información, filtrable y sin recortes, está en `inventario-seo.xlsx` (una hoja por dimensión) y el resumen por URL en `inventario-seo.csv`.
- Se regenera con `npm run build` y `npm run inventario`. Cada regeneración compara con la anterior y añade las diferencias a `docs/inventario-seo.historial.csv`.

**Cómo leer la tabla de keywords.** E: aparece la frase exacta. T: aparecen todas sus palabras, no seguidas. «-»: no aparece completa. «Inicio» es el primer párrafo; «Anclas», los textos de enlace que recibe la página. Una celda vacía en volumen o KD significa que no se ha medido.

## Resumen por tipo

| Tipo | URLs | Palabras (media) | Enlaces entrantes desde contenido (media) |
|---|---|---|---|
| Portada | 2 | 656 | 0.0 |
| Índice de guías | 2 | 838 | 3.0 |
| Índice de herramientas | 2 | 628 | 2.5 |
| Índice de descargas | 2 | 637 | 12.0 |
| Índice de directorios | 1 | 665 | 4.0 |
| Índice de ebooks | 1 | 728 | 3.0 |
| Hub de tema | 6 | 978 | 15.0 |
| Subhub | 20 | 656 | 8.0 |
| Directorio de modelos | 13 | 671 | 7.8 |
| Guía | 32 | 5490 | 19.9 |
| Ficha de modelo | 23 | 1008 | 6.7 |
| Herramienta | 8 | 580 | 9.1 |
| Ebook | 2 | 616 | 2.5 |
| Informativa | 10 | 218 | 3.1 |
| Utilidad (noindex) | 2 | 17 | 0.0 |

## Estado de calidad

- Páginas finas: 0.
- Metas fuera de 120–160: 0.
- Títulos de más de 60: 0.
- URLs con keyword repetida: 0.
- URLs que solo reciben enlaces de menús y bloques, no de texto: 3.
- URLs fuera de llms.txt: 25.

## Índice de URLs

| ID | URL | Tipo | Keyword principal | Palabras | Enlazan (texto) | Puntos a mejorar |
|---|---|---|---|---|---|---|
| [1](inventario/general.md#u1) | `/` | Portada | bushcraft españa | 646 | 0 | — |
| [2](inventario/general.md#u2) | `/guias` | Índice de guías | guías de bushcraft | 1053 | 4 | — |
| [3](inventario/general.md#u3) | `/herramientas` | Índice de herramientas | herramientas bushcraft | 639 | 2 | — |
| [4](inventario/general.md#u4) | `/descargas` | Índice de descargas | descargas gratis bushcraft | 621 | 18 | — |
| [5](inventario/general.md#u5) | `/equipo` | Índice de directorios | directorios de material bushcraft | 665 | 4 | — |
| [6](inventario/general.md#u6) | `/ebooks` | Índice de ebooks | ebooks de cuchillos y bushcraft | 728 | 3 | — |
| [7](inventario/consejos-bushcraft.md#u7) | `/consejos-bushcraft` | Hub de tema | consejos de bushcraft | 972 | 4 | — |
| [8](inventario/cuchillos.md#u8) | `/cuchillos` | Hub de tema | cuchillos y navajas | 1627 | 7 | — |
| [9](inventario/equipamiento-acampada.md#u9) | `/equipamiento-acampada` | Hub de tema | equipo de acampada | 997 | 5 | — |
| [10](inventario/equipamiento-bushcraft.md#u10) | `/equipamiento-bushcraft` | Hub de tema | equipamiento de bushcraft | 1045 | 5 | — |
| [11](inventario/consejos-bushcraft.md#u11) | `/consejos-bushcraft/fuego-y-refugio` | Subhub | fuego y refugio en bushcraft | 676 | 7 | — |
| [12](inventario/consejos-bushcraft.md#u12) | `/consejos-bushcraft/iniciacion` | Subhub | iniciación al bushcraft | 621 | 4 | — |
| [13](inventario/consejos-bushcraft.md#u13) | `/consejos-bushcraft/seguridad` | Subhub | seguridad y supervivencia en el monte | 602 | 3 | — |
| [14](inventario/cuchillos.md#u14) | `/cuchillos/aceros-y-afilado` | Subhub | aceros y afilado de cuchillos | 712 | 7 | — |
| [15](inventario/cuchillos.md#u15) | `/cuchillos/bushcraft-y-monte` | Subhub | cuchillos de bushcraft y de monte | 879 | 7 | — |
| [16](inventario/cuchillos.md#u16) | `/cuchillos/cocina` | Subhub | tipos de cuchillos de cocina | 729 | 6 | — |
| [17](inventario/cuchillos.md#u17) | `/cuchillos/navajas` | Subhub | navajas y multiusos para el campo | 674 | 7 | — |
| [18](inventario/cuchillos.md#u18) | `/cuchillos/normativa` | Subhub | normativa de cuchillos y navajas en España | 630 | 2 | — |
| [19](inventario/cuchillos.md#u19) | `/cuchillos/supervivencia` | Subhub | cuchillos de supervivencia | 680 | 4 | — |
| [20](inventario/equipamiento-acampada.md#u20) | `/equipamiento-acampada/hamacas-y-vivac` | Subhub | hamacas, tarps y vivac | 637 | 6 | — |
| [21](inventario/equipamiento-acampada.md#u21) | `/equipamiento-acampada/hornillos` | Subhub | hornillos y cocina de acampada | 639 | 5 | — |
| [22](inventario/equipamiento-acampada.md#u22) | `/equipamiento-acampada/sacos-de-dormir` | Subhub | tipos de sacos de dormir | 609 | 2 | — |
| [23](inventario/equipamiento-acampada.md#u23) | `/equipamiento-acampada/tiendas-de-campana` | Subhub | tipos de tiendas de campaña | 614 | 2 | — |
| [24](inventario/equipamiento-bushcraft.md#u24) | `/equipamiento-bushcraft/agua` | Subhub | agua en la montaña | 629 | 3 | — |
| [25](inventario/equipamiento-bushcraft.md#u25) | `/equipamiento-bushcraft/hachas-y-sierras` | Subhub | hachas y sierras para bushcraft | 637 | 3 | — |
| [26](inventario/equipamiento-bushcraft.md#u26) | `/equipamiento-bushcraft/material-de-fuego` | Subhub | material de fuego para bushcraft | 641 | 2 | — |
| [27](inventario/equipamiento-bushcraft.md#u27) | `/equipamiento-bushcraft/mochilas` | Subhub | mochilas de montaña y bushcraft | 620 | 4 | — |
| [28](inventario/cuchillos.md#u28) | `/cuchillos/aceros-y-afilado/directorio` | Directorio de modelos | piedras de afilar y afiladores | 616 | 9 | — |
| [29](inventario/cuchillos.md#u29) | `/cuchillos/bushcraft-y-monte/directorio` | Directorio de modelos | cuchillos de bushcraft | 878 | 10 | — |
| [30](inventario/cuchillos.md#u30) | `/cuchillos/cocina/directorio` | Directorio de modelos | comprar cuchillos de cocina | 674 | 7 | — |
| [31](inventario/cuchillos.md#u31) | `/cuchillos/navajas/directorio` | Directorio de modelos | navajas y multiusos para senderismo | 745 | 10 | — |
| [32](inventario/cuchillos.md#u32) | `/cuchillos/supervivencia/directorio` | Directorio de modelos | comprar cuchillo de supervivencia | 749 | 6 | — |
| [33](inventario/equipamiento-acampada.md#u33) | `/equipamiento-acampada/hamacas-y-vivac/directorio` | Directorio de modelos | comprar hamaca de camping | 642 | 8 | — |
| [34](inventario/equipamiento-acampada.md#u34) | `/equipamiento-acampada/hornillos/directorio` | Directorio de modelos | hornillos de camping | 620 | 5 | — |
| [35](inventario/equipamiento-acampada.md#u35) | `/equipamiento-acampada/sacos-de-dormir/directorio` | Directorio de modelos | comprar saco de dormir | 621 | 3 | — |
| [36](inventario/equipamiento-acampada.md#u36) | `/equipamiento-acampada/tiendas-de-campana/directorio` | Directorio de modelos | comprar tienda de campaña | 660 | 3 | — |
| [37](inventario/equipamiento-bushcraft.md#u37) | `/equipamiento-bushcraft/agua/directorio` | Directorio de modelos | filtros de agua portátiles | 640 | 4 | — |
| [38](inventario/equipamiento-bushcraft.md#u38) | `/equipamiento-bushcraft/hachas-y-sierras/directorio` | Directorio de modelos | hachas y sierras plegables | 628 | 6 | — |
| [39](inventario/equipamiento-bushcraft.md#u39) | `/equipamiento-bushcraft/material-de-fuego/directorio` | Directorio de modelos | comprar ferrocerio y cerillas de tormenta | 627 | 7 | — |
| [40](inventario/equipamiento-bushcraft.md#u40) | `/equipamiento-bushcraft/mochilas/directorio` | Directorio de modelos | mochilas de montaña | 620 | 5 | — |
| [41](inventario/consejos-bushcraft.md#u41) | `/consejos-bushcraft/fuego-y-refugio/como-hacer-fuego` | Guía | cómo hacer fuego en el campo (cuando está permitido) | 5561 | 18 | — |
| [42](inventario/consejos-bushcraft.md#u42) | `/consejos-bushcraft/fuego-y-refugio/como-montar-un-tarp` | Guía | cómo montar un tarp | 5444 | 18 | — |
| [43](inventario/consejos-bushcraft.md#u43) | `/consejos-bushcraft/fuego-y-refugio/hacer-fuego-sin-mechero` | Guía | cómo hacer fuego sin mechero | 5473 | 9 | — |
| [44](inventario/consejos-bushcraft.md#u44) | `/consejos-bushcraft/fuego-y-refugio/nudos-basicos-de-acampada` | Guía | nudos de acampada | 5423 | 13 | — |
| [45](inventario/consejos-bushcraft.md#u45) | `/consejos-bushcraft/fuego-y-refugio/pedernal-ferrocerio` | Guía | pedernal (ferrocerio) | 5421 | 14 | — |
| [46](inventario/consejos-bushcraft.md#u46) | `/consejos-bushcraft/iniciacion/bushcraft-para-principiantes` | Guía | bushcraft para principiantes | 5471 | 14 | — |
| [47](inventario/consejos-bushcraft.md#u47) | `/consejos-bushcraft/iniciacion/que-es-el-bushcraft` | Guía | qué es el bushcraft y en qué se diferencia | 5540 | 6 | — |
| [48](inventario/consejos-bushcraft.md#u48) | `/consejos-bushcraft/seguridad/botiquin-y-seguridad-en-montana` | Guía | botiquín y seguridad en montaña | 5451 | 21 | — |
| [49](inventario/consejos-bushcraft.md#u49) | `/consejos-bushcraft/seguridad/kit-de-supervivencia` | Guía | kit de supervivencia para el monte | 5406 | 15 | — |
| [50](inventario/cuchillos.md#u50) | `/cuchillos/aceros-y-afilado/acero-damasco` | Guía | cuchillos de acero damasco | 5582 | 4 | — |
| [51](inventario/cuchillos.md#u51) | `/cuchillos/aceros-y-afilado/como-afilar-un-cuchillo` | Guía | cómo afilar un cuchillo con piedra | 5693 | 26 | — |
| [52](inventario/cuchillos.md#u52) | `/cuchillos/aceros-y-afilado/piedras-de-afilar` | Guía | piedras de afilar | 5421 | 19 | — |
| [53](inventario/cuchillos.md#u53) | `/cuchillos/bushcraft-y-monte/aceros-para-cuchillos` | Guía | aceros para cuchillos de monte | 5402 | 17 | — |
| [54](inventario/cuchillos.md#u54) | `/cuchillos/bushcraft-y-monte/cuchillo-bushcraft-como-elegirlo` | Guía | cuchillo bushcraft | 5602 | 21 | — |
| [55](inventario/cuchillos.md#u55) | `/cuchillos/bushcraft-y-monte/cuchillo-de-monte` | Guía | cuchillo de monte | 5458 | 6 | — |
| [56](inventario/cuchillos.md#u56) | `/cuchillos/cocina/cuchillo-jamonero` | Guía | cuchillo jamonero | 5560 | 6 | — |
| [57](inventario/cuchillos.md#u57) | `/cuchillos/cocina/cuchillo-japones` | Guía | cuchillo japonés | 5396 | 10 | — |
| [58](inventario/cuchillos.md#u58) | `/cuchillos/cocina/cuchillos-de-cocina` | Guía | qué cuchillos de cocina necesito | 5462 | 8 | — |
| [59](inventario/cuchillos.md#u59) | `/cuchillos/navajas/navaja-para-senderismo` | Guía | navaja para senderismo | 5451 | 17 | — |
| [60](inventario/cuchillos.md#u60) | `/cuchillos/normativa/cuchillos-y-navajas-que-dice-la-ley` | Guía | cuchillos y navajas en España | 5882 | 38 | — |
| [61](inventario/cuchillos.md#u61) | `/cuchillos/supervivencia/cuchillo-de-supervivencia` | Guía | qué debe tener un cuchillo de supervivencia | 5643 | 9 | — |
| [62](inventario/equipamiento-acampada.md#u62) | `/equipamiento-acampada/hamacas-y-vivac/hamaca-de-camping` | Guía | hamaca de camping | 5363 | 12 | — |
| [63](inventario/equipamiento-acampada.md#u63) | `/equipamiento-acampada/hamacas-y-vivac/vivac-para-principiantes` | Guía | vivac para principiantes | 5426 | 15 | — |
| [64](inventario/equipamiento-acampada.md#u64) | `/equipamiento-acampada/hornillos/hornillo-de-camping` | Guía | hornillo de camping | 5394 | 14 | — |
| [65](inventario/equipamiento-acampada.md#u65) | `/equipamiento-acampada/sacos-de-dormir/saco-de-dormir-temperaturas` | Guía | temperatura de confort de un saco de dormir | 5374 | 12 | — |
| [66](inventario/equipamiento-acampada.md#u66) | `/equipamiento-acampada/tiendas-de-campana/tienda-de-campana-como-elegirla` | Guía | cómo elegir una tienda de campaña | 5347 | 11 | — |
| [67](inventario/equipamiento-bushcraft.md#u67) | `/equipamiento-bushcraft/agua/agua-en-la-montana` | Guía | cuánta agua llevar a la montaña | 5591 | 15 | — |
| [68](inventario/equipamiento-bushcraft.md#u68) | `/equipamiento-bushcraft/hachas-y-sierras/hacha-bushcraft` | Guía | hacha para bushcraft o sierra plegable | 5402 | 14 | — |
| [69](inventario/equipamiento-bushcraft.md#u69) | `/equipamiento-bushcraft/mochilas/lista-mochila-de-montana` | Guía | lista para la mochila de montaña (un día y con noche fuera) | 5460 | 22 | — |
| [70](inventario/cuchillos.md#u70) | `/cuchillos/aceros-y-afilado/spyderco-sharpmaker` | Ficha de modelo | spyderco tri-angle sharpmaker | 991 | 3 | — |
| [71](inventario/cuchillos.md#u71) | `/cuchillos/aceros-y-afilado/work-sharp-guided-field-sharpener` | Ficha de modelo | work sharp guided field sharpener | 986 | 3 | — |
| [72](inventario/cuchillos.md#u72) | `/cuchillos/bushcraft-y-monte/morakniv-bushcraft-black` | Ficha de modelo | morakniv bushcraft black blade (c) | 1106 | 5 | — |
| [73](inventario/cuchillos.md#u73) | `/cuchillos/bushcraft-y-monte/morakniv-companion` | Ficha de modelo | morakniv companion (c) | 1209 | 3 | — |
| [74](inventario/cuchillos.md#u74) | `/cuchillos/bushcraft-y-monte/morakniv-garberg` | Ficha de modelo | morakniv garberg | 1190 | 8 | — |
| [75](inventario/cuchillos.md#u75) | `/cuchillos/cocina/tojiro-dp-gyuto-210` | Ficha de modelo | tojiro dp gyuto 210 mm | 996 | 2 | — |
| [76](inventario/cuchillos.md#u76) | `/cuchillos/cocina/victorinox-fibrox-chef-20` | Ficha de modelo | victorinox fibrox cuchillo de chef 20 cm | 968 | 3 | — |
| [77](inventario/cuchillos.md#u77) | `/cuchillos/navajas/leatherman-wave-plus` | Ficha de modelo | leatherman wave+ | 963 | 3 | — |
| [78](inventario/cuchillos.md#u78) | `/cuchillos/navajas/opinel-n8-carbono` | Ficha de modelo | opinel n°08 carbono | 975 | 2 | — |
| [79](inventario/cuchillos.md#u79) | `/cuchillos/navajas/opinel-n8-inox` | Ficha de modelo | opinel n°08 inox | 1034 | 4 | — |
| [80](inventario/cuchillos.md#u80) | `/cuchillos/navajas/victorinox-huntsman` | Ficha de modelo | victorinox huntsman | 993 | 6 | — |
| [81](inventario/cuchillos.md#u81) | `/cuchillos/navajas/victorinox-spartan` | Ficha de modelo | victorinox spartan | 960 | 4 | — |
| [82](inventario/cuchillos.md#u82) | `/cuchillos/supervivencia/gerber-strongarm` | Ficha de modelo | gerber strongarm (coyote/camp) | 1008 | 3 | — |
| [83](inventario/cuchillos.md#u83) | `/cuchillos/supervivencia/ka-bar-becker-bk2` | Ficha de modelo | ka-bar becker bk2 companion | 1067 | 5 | — |
| [84](inventario/equipamiento-acampada.md#u84) | `/equipamiento-acampada/hamacas-y-vivac/dd-tarp-3x3` | Ficha de modelo | dd hammocks dd tarp 3x3 | 966 | 5 | — |
| [85](inventario/equipamiento-acampada.md#u85) | `/equipamiento-acampada/hamacas-y-vivac/eno-doublenest` | Ficha de modelo | eno (eagles nest outfitters) doublenest | 987 | 2 | — |
| [86](inventario/equipamiento-acampada.md#u86) | `/equipamiento-acampada/hornillos/msr-pocketrocket-2` | Ficha de modelo | msr pocketrocket 2 | 960 | 7 | — |
| [87](inventario/equipamiento-acampada.md#u87) | `/equipamiento-acampada/hornillos/trangia-27-2-ul` | Ficha de modelo | trangia stove 27-2 ul | 959 | 3 | — |
| [88](inventario/equipamiento-bushcraft.md#u88) | `/equipamiento-bushcraft/agua/lifestraw-personal` | Ficha de modelo | lifestraw personal | 953 | 4 | — |
| [89](inventario/equipamiento-bushcraft.md#u89) | `/equipamiento-bushcraft/hachas-y-sierras/gransfors-bruk-small-forest-axe` | Ficha de modelo | gränsfors bruk small forest axe | 946 | 1 | — |
| [90](inventario/equipamiento-bushcraft.md#u90) | `/equipamiento-bushcraft/material-de-fuego/light-my-fire-swedish-firesteel-army` | Ficha de modelo | light my fire swedish firesteel army 2in1 | 979 | 2 | — |
| [91](inventario/equipamiento-bushcraft.md#u91) | `/equipamiento-bushcraft/mochilas/deuter-futura-32` | Ficha de modelo | deuter futura 32 | 991 | 4 | — |
| [92](inventario/equipamiento-bushcraft.md#u92) | `/equipamiento-bushcraft/mochilas/osprey-atmos-ag-65` | Ficha de modelo | osprey atmos ag 65 | 999 | 5 | — |
| [93](inventario/general.md#u93) | `/herramientas/angulo-de-afilado` | Herramienta | calculadora ángulo de afilado | 629 | 13 | — |
| [94](inventario/general.md#u94) | `/herramientas/comprobador-de-navaja` | Herramienta | comprobador de navajas | 717 | 20 | — |
| [95](inventario/general.md#u95) | `/herramientas/peso-de-mochila` | Herramienta | peso de mochila | 601 | 14 | — |
| [96](inventario/general.md#u96) | `/herramientas/selector-de-cuchillo` | Herramienta | selector de cuchillo | 584 | 3 | — |
| [97](inventario/general.md#u97) | `/ebooks/bushcraft-desde-cero` | Ebook | bushcraft desde cero (ebook) | 601 | 3 | — |
| [98](inventario/general.md#u98) | `/ebooks/manual-de-afilado` | Ebook | manual de afilado de cuchillos (ebook) | 632 | 2 | — |
| [99](inventario/general.md#u99) | `/afiliados` | Informativa | afiliación | 379 | 18 | — |
| [100](inventario/general.md#u100) | `/aviso-legal` | Informativa | aviso legal | 200 | 3 | — |
| [101](inventario/general.md#u101) | `/cookies` | Informativa | política de cookies | 53 | 2 | — |
| [102](inventario/general.md#u102) | `/privacidad` | Informativa | privacidad | 198 | 1 | — |
| [103](inventario/general.md#u103) | `/sobre` | Informativa | sobre la web | 396 | 2 | — |
| [104](inventario/ingles.md#u104) | `/en` | Portada | bushcraft españa (marca) | 666 | 0 | — |
| [105](inventario/ingles.md#u105) | `/en/guides` | Índice de guías | bushcraft guides | 624 | 2 | — |
| [106](inventario/ingles.md#u106) | `/en/tools` | Índice de herramientas | bushcraft tools | 616 | 3 | — |
| [107](inventario/ingles.md#u107) | `/en/downloads` | Índice de descargas | free bushcraft downloads | 653 | 6 | — |
| [108](inventario/ingles.md#u108) | `/en/knives` | Hub de tema | knives guides | 620 | 2 | — |
| [109](inventario/ingles.md#u109) | `/en/bushcraft-tips` | Hub de tema | bushcraft tips | 606 | 2 | — |
| [110](inventario/ingles.md#u110) | `/en/knives/bushcraft` | Subhub | bushcraft knives | 636 | 2 | — |
| [111](inventario/ingles.md#u111) | `/en/knives/sharpening` | Subhub | steel and sharpening | 616 | 2 | — |
| [112](inventario/ingles.md#u112) | `/en/bushcraft-tips/getting-started` | Subhub | getting started with bushcraft | 642 | 3 | — |
| [113](inventario/ingles.md#u113) | `/en/knives/bushcraft/how-to-choose-a-bushcraft-knife` | Guía | how to choose a bushcraft knife without overpaying | 5576 | 10 | — |
| [114](inventario/ingles.md#u114) | `/en/knives/sharpening/how-to-sharpen-a-knife` | Guía | how to sharpen a knife on a stone | 5671 | 12 | — |
| [115](inventario/ingles.md#u115) | `/en/bushcraft-tips/getting-started/bushcraft-for-beginners` | Guía | bushcraft for beginners | 5343 | 7 | — |
| [116](inventario/ingles.md#u116) | `/en/tools/knife-selector` | Herramienta | knife selector | 510 | 5 | — |
| [117](inventario/ingles.md#u117) | `/en/tools/pack-weight` | Herramienta | pack weight and checklist | 538 | 4 | — |
| [118](inventario/ingles.md#u118) | `/en/tools/sharpening-angle` | Herramienta | sharpening angle calculator | 513 | 4 | — |
| [119](inventario/ingles.md#u119) | `/en/tools/spanish-knife-law-checker` | Herramienta | spanish knife law checker | 546 | 7 | — |
| [120](inventario/ingles.md#u120) | `/en/about` | Informativa | about | 320 | 1 | — |
| [121](inventario/ingles.md#u121) | `/en/affiliates` | Informativa | affiliate disclosure | 277 | 1 | — |
| [122](inventario/ingles.md#u122) | `/en/cookies` | Informativa | cookie policy | 52 | 2 | — |
| [123](inventario/ingles.md#u123) | `/en/legal-notice` | Informativa | legal notice | 154 | 1 | — |
| [124](inventario/ingles.md#u124) | `/en/privacy` | Informativa | privacy | 149 | 0 | — |
| [125](inventario/general.md#u125) | `/buscar` | Utilidad (noindex) | buscar en el sitio | 17 | 0 | noindex a propósito (utilidad) |
| [126](inventario/ingles.md#u126) | `/en/search` | Utilidad (noindex) | search the site | 17 | 0 | noindex a propósito (utilidad) |

## Cronología del sitio

Cambios publicados en el repositorio, para cruzarlos con subidas y bajadas.

| Fecha | Commit | Cambio |
|---|---|---|
| 2026-12-23 | `67226bb` | docs: revisión de cierre 2026-12-23 |
| 2026-12-23 | `ce89109` | seo: redirigir monte-y-filo.vercel.app a bushcraftespana.com con 301 (#16) |
| 2026-12-23 | `916ce91` | seo: fichas de modelo como TechArticle en vez de Product, e IndexNow sin variable |
| 2026-12-23 | `0f34d87` | fix(stripe): aceptar claves restringidas rk_ ademas de sk_ para activar la venta (#11) |
| 2026-12-23 | `a9358c9` | Imagenes de producto de Fiskars X5 y Coleman Coastline 3 |
| 2026-12-23 | `a2ca0fb` | Enlaces de Amazon de los dos libros y de afiliado en cinco guías |
| 2026-12-23 | `9f66af5` | Inventario SEO y GEO completo por URL, con historial de cambios |
| 2026-12-21 | `7585990` | Documentación: Lighthouse medido tras el PR #8 (#9) |
| 2026-12-21 | `ea5f4c3` | Imágenes de las 23 fichas y documentación de verificación (#8) |
| 2026-12-21 | `0a053ed` | Corregir CLS de guías, redirecciones 301 e imágenes de ficha (#7) |
| 2026-12-21 | `793eeef` | SEO: contenido de hubs, directorios y herramientas, metas e inventario (#6) |
| 2026-12-21 | `c582518` | Documentación del rediseño: guía de web nueva, arquitectura y servicios |
| 2026-12-21 | `4bc0662` | Fotos Gemini para las 4 tarjetas de Herramientas |
| 2026-12-21 | `2644d05` | Portada: recupera los 6 enlaces a guías pilar y documenta la verificación SEO |
| 2026-12-21 | `b305401` | Rediseño del sistema visual y de la portada (cuaderno de campo) |
| 2026-12-21 | `e75d980` | Añadir inventario SEO de todas las URLs (#4) |
| 2026-12-21 | `3f9ea84` | docs: README, documentación técnica en /docs y guía genérica para webs nuevas (#2) |
| 2026-12-20 | `c163e93` | Publicar lote 1 de fichas de modelo (23 fichas verificadas) |
| 2026-12-20 | `33a9034` | Fusión con main: enlaces de las guías en inglés a la arquitectura jerárquica |
| 2026-12-20 | `87a7efc` | arquitectura: URLs jerárquicas (/tema/subtema/guía) con 301 desde /guias y /equipo |
| 2026-12-20 | `3cfb8d6` | SEO/GEO: guías en inglés a 5.000+ palabras, títulos y metas, imágenes responsivas, robots y llms.txt |
| 2026-12-19 | `ce61fca` | ebooks: maquetación editorial, nuevas portadas y más imágenes |
| 2026-12-19 | `9d1e798` | productos: imagen IA de Therm-a-Rest Z Lite Sol |
| 2026-12-19 | `cb344f6` | productos: imagen IA de DD Tarp 3x3 |
| 2026-12-19 | `3baa8bf` | productos: imagen IA de Ticket to the Moon |
| 2026-12-19 | `2d9a280` | productos: imagen IA de Campingaz Twister Plus |
| 2026-12-19 | `5fb993b` | productos: imagen IA de MSR PocketRocket 2 |
| 2026-12-19 | `b927d3b` | productos: imagen IA de Deuter Orbit 0 |
| 2026-12-19 | `4e78139` | productos: imagen IA de Ferrino Lightent 2 |
| 2026-12-19 | `6a449b1` | productos: imagen IA de Naturehike Cloud Up 2 |
| 2026-12-19 | `0072cd7` | productos: imagen IA de Fallkniven DC4 |
| 2026-12-19 | `4b07ec6` | productos: imagen IA de Joker Nomad |
| 2026-12-19 | `406b8e4` | productos: imagenes IA de Osprey Talon 22 y Mil-Tec Assault Pack |
| 2026-12-19 | `08fb623` | productos: imagenes IA de LifeStraw y UCO Stormproof |
| 2026-12-19 | `76c4593` | productos: imagenes IA de Bahco Laplander, Silky Pocketboy, Gransfors Wildlife, FireSteel y Sawyer Mini |
| 2026-12-19 | `a5f3ec8` | productos: imagenes IA de Opinel N8 y Leatherman Wave+ |
| 2026-12-19 | `b3b1869` | productos: imagenes IA de Condor Bushlore y Ka-Bar Becker BK2 |
| 2026-12-19 | `9a91ad3` | productos: imagenes creadas con IA a partir de fotos del producto (Victorinox, Morakniv Companion y Garberg) con aviso en la ficha |
| 2026-12-19 | `e620357` | web: indice de la guia plegable en movil y pie de pagina definitivo |
| 2026-12-19 | `f52b5ca` | web: migas de pan en todas las plantillas, 'Sigue por aqui' en temas e imagenes en las 3 guias en ingles |
| 2026-12-19 | `3e624bf` | navegacion: menu principal claro, menu movil, portada por intencion y buscador |
| 2026-12-19 | `5719967` | diseño: elimina las lineas de cuadricula verticales de todo el sitio |
| 2026-12-19 | `91f2931` | ebooks: boton de compra activo solo con PUBLIC_PURCHASES_ENABLED=true (por defecto desactivado) |
| 2026-12-19 | `8fa05db` | config: dominio definitivo https://bushcraftespana.com como URL por defecto del sitio |
| 2026-12-19 | `5da3786` | seo: imagen de portada en el JSON-LD Article de cada guia |
| 2026-12-19 | `3531a1b` | contenido(fuego): Ley de Montes art. 48 (riesgo muy alto/extremo) como fuente oficial |
| 2026-12-19 | `7f09d7a` | contenido(ley): Real Decreto 1099/2026 (art. 146 del Reglamento de Armas), art. 5.3 y 146.1 completos, fuente BOE |
| 2026-12-19 | `8ea1433` | portadas propias para guías que compartían imagen; documentación de imágenes |
| 2026-12-19 | `8593aca` | guías: 3 imágenes por guía (87 en total) generadas con Gemini, con marcas reales donde se tratan |
| 2026-12-19 | `f4bff19` | guías: imágenes dentro del texto (tanda 1, generadas con Gemini) |
| 2026-12-19 | `a8e1ba9` | tienda: página de gracias y entrega del PDF tras el pago verificado con Stripe (desactivada); arregla claves duplicadas en images.ts |
| 2026-12-19 | `5d08616` | ebooks: portadas ilustradas con las imágenes de ambiente |
| 2026-12-18 | `bf4b138` | agua: contraste con la página de los CDC (hervido, filtros, dióxido de cloro) |
| 2026-12-18 | `0ce89b8` | build: los ebooks se generan a mano (npm run ebooks) porque necesitan Chrome; el prebuild de Vercel solo genera los descargables |
| 2026-12-18 | `8c2e7ca` | tienda: pago con Stripe preparado y desactivado (checkout y webhook con firma verificada), botón de compra deshabilitado |
| 2026-12-18 | `5120b89` | ebooks: maquetación editorial con HTML y Chrome (Source Serif 4 + Inter), portada, índice, tablas y fuentes; fuentes oficiales de RCP en botiquín |
| 2026-12-18 | `2f96003` | contenido: las 29 guías superan las 5.000 palabras (fuego, ley de cuchillos y afilado) |
| 2026-12-18 | `7bac06e` | contenido: agua, cuchillo bushcraft, aceros y bushcraft para principiantes superan las 5.000 palabras |
| 2026-12-18 | `1280380` | contenido: navaja, cuchillo de monte, acero damasco y cuchillos de cocina superan las 5.000 palabras |
| 2026-12-18 | `3363c93` | contenido: vivac para principiantes y hornillo superan las 5.000 palabras |
| 2026-12-18 | `a25702a` | contenido: hamaca de camping y hornillo de camping superan las 5.000 palabras |
| 2026-12-18 | `17c3a49` | contenido: hacha de bushcraft y lista de mochila superan las 5.000 palabras |
| 2026-12-18 | `d4ca2bf` | contenido: lista de mochila y piedras de afilar superan las 5.000 palabras |
| 2026-12-18 | `bb4df24` | contenido: piedras de afilar supera las 5.000 palabras |
| 2026-12-18 | `0655d11` | contenido: saco de dormir supera las 5.000 palabras |
| 2026-12-18 | `29a31a6` | contenido: kit de supervivencia y saco de dormir ampliados a mas de 5.000 palabras |
| 2026-12-18 | `9384fe3` | contenido: guia del tarp ampliada a mas de 5.000 palabras |
| 2026-12-18 | `4b41e8b` | contenido: hacer fuego sin mechero, pedernal y supervivencia superan las 5.000 palabras |
| 2026-12-18 | `86c0821` | contenido: cuchillo de supervivencia y cuchillo japones ampliados a mas de 5.000 palabras |
| 2026-12-18 | `0422ddb` | marca: el nombre visible pasa a Bushcraft España (titulo, cabecera, JSON-LD, llms.txt, textos, ebooks y descargables) |
| 2026-12-18 | `0fbdea3` | diseno: aviso de cookies legible en modo oscuro (usaba una variable inexistente) |
| 2026-12-18 | `a3f099a` | diseno: paleta de bosque (verdes, tierra y crema), imagenes a color, contraste AA; cuchillo de supervivencia ampliado |
| 2026-12-18 | `bfbecfd` | contenido: tienda de campana y pedernal ampliados a unas 5.000 palabras |
| 2026-12-18 | `5174439` | contenido: nudos, botiquin y jamonero ampliados a mas de 5.000 palabras |
| 2026-12-18 | `449235a` | contenido: que es el bushcraft y cuchillo jamonero ampliados a 5.000 palabras |
| 2026-12-18 | `df2e27d` | herramientas: informe de longitud de guias y dependencias para ebooks |
| 2026-12-18 | `8116977` | contenido: segunda pasada de 10 guias mas, entre 1.250 y 1.370 palabras |
| 2026-12-18 | `f13afe8` | seo tecnico: favicon que faltaba y texto de enlace descriptivo en el aviso de cookies |
| 2026-12-18 | `d2f52a4` | seo tecnico: cabeceras de seguridad y CSP, cache de imagenes, clave y script de IndexNow |
| 2026-12-18 | `e64406e` | legal: datos del titular en aviso legal y privacidad |
| 2026-12-18 | `87968d2` | chore: primer despliegue desde el repositorio monte_y_filo |
| 2026-12-18 | `b6d192e` | contenido: segunda pasada, 8 guías ampliadas a unas 1.300 palabras |
| 2026-12-17 | `6e53866` | imagenes: tarp, vivac y kit generadas con Gemini; asignadas a sus guías |
| 2026-12-17 | `05f98eb` | docs: informe de palabras clave por URL y estrategia SEO/GEO |
| 2026-12-17 | `97b120c` | contenido: 29 guías reescritas con fuentes, FAQ y vídeos verificados; sección de vídeos |
| 2026-12-17 | `5a92a1c` | docs: estado del despliegue y exclusión del archivo de verificación |
| 2026-12-17 | `0a4d5ab` | feat: GA4 en producción y verificación de Search Console |
| 2026-12-17 | `d4d0cc7` | chore: no versionar la salida de Vercel |
| 2026-12-17 | `b1b2072` | chore: preparar despliegue en Vercel, consentimiento y GA4 |
| 2026-12-17 | `9f5f0ed` | feat: imágenes de ambiente, fotos de producto con licencia libre y metadatos sociales |
| 2026-12-17 | `76056eb` | content: 13 guías nuevas en los cuatro clústeres y menciones de producto enlazadas |
| 2026-12-17 | `bb84188` | feat: cuatro clústeres con subclústeres, directorios de afiliados de Amazon, ebooks y enlazado |
| 2026-12-17 | `6fd353c` | docs: keyword research de SE Ranking y arquitectura de cuatro clústeres |
| 2026-12-17 | `2f8a7d3` | feat: la web pasa a Astro con la plantilla starter-portfolio-astro (MIT), mismo contenido y SEO |
| 2026-12-17 | `a431940` | docs: README y registro de progreso; ajuste de texto en la mochila |
| 2026-12-17 | `f6e9ab7` | feat: páginas, herramientas, catálogo, SEO técnico y validación del sitio |
| 2026-12-17 | `219e46a` | feat: base técnica, tema, rutas ES/EN, lógica de herramientas, API local, guías y descargas |
| 2026-12-17 | `3390a00` | docs: plan del proyecto e investigación inicial de palabras clave |
