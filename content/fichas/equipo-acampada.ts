import type { Ficha } from "./types";

const CHECKED = "2026-12-20";

/** Equipo de acampada: hamacas y vivac, hornillos. */
export const EQUIPO_ACAMPADA: Ficha[] = [
  {
    slug: "dd-tarp-3x3",
    cluster: "equipamiento-acampada", sub: "hamacas-y-vivac",
    productIds: ["dd-tarp-3x3"],
    brand: "DD Hammocks", name: "DD Tarp 3x3",
    query: "DD Hammocks Tarp 3x3",
    title: "DD Tarp 3x3: 790 g, 3.000 mm y 19 puntos de anclaje",
    description: "Ficha del DD Tarp 3x3: lona de 3 × 3 m de poliéster 190T con PU 3.000 mm, 790 g y 19 puntos de anclaje. Datos oficiales, usos y límites.",
    answer: "El DD Tarp 3x3 es una lona de 3 × 3 m de poliéster 190T con recubrimiento PU de 3.000 mm, 790 g sin piquetas ni cuerdas, 19 puntos de anclaje y bolsa de transporte. Sirve para montar refugios distintos con una sola pieza.",
    forWho: ["Quien quiere un refugio cubierto con una sola lona, sobre hamaca o sobre el suelo.", "Quien monta un vivac con cuerda y piquetas.", "Quien valora poder variar la forma del refugio."],
    notFor: ["Quien busca protección contra insectos: una lona abierta no la da.", "Quien quiere un montaje sin práctica con nudos."],
    specs: [["Tamaño", "3 m × 3 m"], ["Peso", "790 g (sin piquetas ni cuerdas)"], ["Tamaño plegado", "26 × 20 × 6 cm"], ["Material", "Poliéster 190T con recubrimiento PU y costura central sellada"], ["Columna de agua", "3.000 mm"], ["Puntos de anclaje", "19: 16 en el perímetro y 3 en la línea central"], ["Incluye", "Lona, 4 piquetas con cuerdas y bolsa de transporte"]],
    source: { url: "https://www.ddhammocks.com/products/ddtarp_3x3", label: "DD Hammocks, DD Tarp 3x3", checked: CHECKED },
    missing: ["Peso con piquetas y cuerdas incluidas.", "Si la costura de los bordes está sellada además de la central."],
    sections: [
      { h: "Por qué 19 puntos de anclaje importan", p: [
        "La ventaja de una lona cuadrada con muchos puntos de anclaje es que se puede montar de muchas maneras: en A sobre una hamaca, inclinada a una cara contra el viento, cerrada contra el suelo o como porche. Los 19 puntos, 16 en el perímetro y 3 en la línea central, dan margen para ello.",
        "La contrapartida es que exige práctica: montar bien una lona requiere nudos, tensión y alguna idea de cómo se comporta el viento. La guía del tarp explica los montajes básicos."] },
      { h: "El peso que pagas por 9 metros cuadrados", p: [
        "790 g para 9 m² son 87,8 g por metro cuadrado de cubierta. Es una cifra razonable para un poliéster de 190T con PU. Si añades una hamaca como la ENO DoubleNest (538 g), el conjunto de refugio y cama pesa 1.328 g sin cuerdas ni cinchas.",
        "Esa suma te permite comparar con una tienda de campaña: la herramienta de peso de mochila te dice cuánto sumas al conjunto."] },
      { h: "Impermeabilidad: qué significa 3.000 mm", p: [
        "La columna de agua de 3.000 mm es la presión de agua que soporta el tejido antes de filtrar. Para una lona de uso en lluvia moderada es un valor habitual. En lluvia fuerte y sostenida, la tensión y la inclinación importan tanto como el número. El fabricante informa de una costura central sellada, pero no detalla si los bordes también lo están.",
        "No es un material para quien busque ligereza extrema: es una lona robusta y asequible para empezar a dormir fuera."] },
      { h: "Dormir fuera: confirma antes", p: [
        "Antes de montar un refugio y pasar la noche fuera, confirma que el vivac está permitido en ese lugar y esa fecha. En muchos parques y espacios protegidos está prohibido. La guía de vivac y la del tarp recogen las precauciones."] },
    ],
    calc: [
      { label: "Peso por m² de cubierta", value: "87,8 g/m²", how: "790 g / 9 m²" },
      { label: "Conjunto con la ENO DoubleNest", value: "1.328 g", how: "790 g + 538 g, sin cuerdas ni cinchas" },
    ],
    cmp: { grams: 790, key: ["Cubierta", "9 m², 3.000 mm, 19 anclajes"] },
    limits: ["No protege de insectos.", "Pide práctica de montaje.", "No hemos probado esta lona: los datos son del fabricante."],
    alternatives: [{ slug: "eno-doublenest", why: "Hamaca para dormir bajo la lona." }, { slug: "msr-pocketrocket-2", why: "Un hornillo para completar el equipo ligero." }, { slug: "osprey-atmos-ag-65", why: "Una mochila de travesía en la que cabe." }],
    guides: ["tarp", "bivouac", "hammock"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "eno-doublenest",
    cluster: "equipamiento-acampada", sub: "hamacas-y-vivac",
    brand: "ENO (Eagles Nest Outfitters)", name: "DoubleNest",
    query: "ENO DoubleNest hamaca",
    title: "ENO DoubleNest: 538 g, 181 kg y qué no incluye",
    description: "Ficha de la hamaca ENO DoubleNest: 538 g, 181 kg de capacidad, 2,9 × 1,92 m y nailon 70D con herrajes de aluminio. Datos oficiales y límites.",
    answer: "La ENO DoubleNest es una hamaca para dos personas de 538 g, 2,9 × 1,92 m, nailon 70D y herrajes de aluminio, con capacidad de 181 kg. La página oficial no indica que incluya cinchas.",
    forWho: ["Quien quiere una hamaca de descanso o de noche para una o dos personas.", "Quien la combina con una lona para dormir colgado.", "Quien valora un peso moderado con capacidad alta."],
    notFor: ["Quien busca una hamaca ultraligera.", "Quien quiere dormir en frío sin aislamiento: una hamaca por sí sola enfría por debajo."],
    specs: [["Peso", "19 oz (538 g)"], ["Capacidad", "400 lb (181 kg)"], ["Dimensiones", "9'6\" × 6'4\" (2,9 × 1,92 m)"], ["Dimensiones plegada", "6\" × 4\" × 5\" (15 × 10 × 12,5 cm)"], ["Distancia de colgado", "9'2\" ± 10\" (2,8 m ± 25 cm)"], ["Material", "Nailon FreeWave de 70D; herrajes de aluminio anodizado 7075"], ["Compatibilidad", "Con todas las cinchas y soportes de hamaca de ENO"]],
    source: { url: "https://eaglesnestoutfittersinc.com/products/doublenest-hammock", label: "ENO, DoubleNest Hammock", checked: CHECKED },
    missing: ["Si incluye cinchas: la página no lo indica.", "Peso de las cinchas, si se venden aparte."],
    sections: [
      { h: "Qué compras", p: [
        "La DoubleNest es una hamaca de tela de nailon de 2,9 m de largo por 1,92 m de ancho, para una o dos personas. Pesa 538 g y plegada ocupa 15 × 10 × 12,5 cm, un tamaño que cabe en un bolsillo lateral de la mochila. La capacidad es de 181 kg.",
        "Esa capacidad no equivale a dormir cómodo con dos personas: para dormir, la hamaca se aprovecha de uno en uno o en pareja con la distribución del peso adecuada."] },
      { h: "Lo que no incluye (o no dice)", p: [
        "La página oficial dice que la hamaca es compatible con todas las cinchas de ENO, pero no indica que incluya las cinchas. Es un dato que importa: sin cinchas anchas, no puedes colgarla sin dañar árboles. Antes de comprar, confirma en la descripción del vendedor qué incluye la caja.",
        "Tampoco publica el peso de las cinchas, que sumarán al conjunto."] },
      { h: "Peso y capacidad", p: [
        "Con 538 g y 181 kg de capacidad, la DoubleNest soporta 336 veces su propio peso. Es una relación alta para un uso en el que el tejido va tensado. La distancia de colgado recomendada es de 2,8 m con un margen de 25 cm: es la separación recomendada entre anclajes.",
        "Un colgado demasiado tenso reduce la comodidad y aumenta la tensión sobre los anclajes; uno demasiado flojo hace que la hamaca toque el suelo."] },
      { h: "Dormir colgado: la parte fría", p: [
        "Una hamaca de una sola capa deja la espalda expuesta al aire, de modo que en noches frescas se enfría por debajo aunque el saco sea adecuado. Una esterilla o un aislamiento debajo suele ser necesario. La combinación con la lona DD Tarp 3x3 resuelve la lluvia, no el frío. La guía de hamacas detalla el montaje."] },
    ],
    calc: [
      { label: "Capacidad frente a peso propio", value: "336 veces", how: "181 kg / 0,538 kg" },
      { label: "Conjunto con el DD Tarp 3x3", value: "1.328 g", how: "538 g + 790 g, sin cinchas ni cuerdas" },
    ],
    cmp: { grams: 538, key: ["Capacidad", "181 kg; 2,9 × 1,92 m"] },
    limits: ["No se indica que incluya cinchas.", "Sin aislamiento inferior.", "No hemos probado esta hamaca: los datos son del fabricante."],
    alternatives: [{ slug: "dd-tarp-3x3", why: "Lona para protegerla de la lluvia." }, { slug: "osprey-atmos-ag-65", why: "Mochila de travesía en la que cabe." }, { slug: "msr-pocketrocket-2", why: "Hornillo ligero para completar el equipo." }],
    guides: ["hammock", "bivouac", "tarp"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "msr-pocketrocket-2",
    cluster: "equipamiento-acampada", sub: "hornillos",
    productIds: ["msr-pocketrocket-2"],
    brand: "MSR", name: "PocketRocket 2", mpn: "09884",
    query: "MSR PocketRocket 2 hornillo",
    title: "MSR PocketRocket 2: 73 g, 3,5 min por litro y límites",
    description: "Ficha del MSR PocketRocket 2 (09884): 73 g, 3,5 minutos por litro y 60 minutos de llama con un cartucho de 227 g. Solo cartuchos de rosca. Datos oficiales.",
    answer: "El MSR PocketRocket 2 es un hornillo de gas de rosca de 73 g (105 g con envase) que hierve un litro en 3,5 minutos y arde unos 60 minutos con un cartucho de 227 g. Solo acepta cartuchos de rosca con cierre automático.",
    forWho: ["Travesías ligeras en las que cada gramo cuenta.", "Quien hierve agua y cocina comida liofilizada.", "Quien quiere un hornillo sencillo y pequeño."],
    notFor: ["Quien cocina con ollas anchas y grandes: la página no habla de estabilidad.", "Quien usa cartuchos perforables, que no son compatibles."],
    specs: [["Referencia", "09884"], ["Peso mínimo", "2,6 oz (73 g); con envase 3,7 oz (105 g)"], ["Dimensiones plegado", "1,3 × 1,6 × 3,1 in (3,3 × 4,1 × 7,9 cm)"], ["Tiempo de ebullición", "3,5 min por litro con MSR IsoPro"], ["Duración de la llama", "Unos 60 min con un cartucho de 227 g (IsoPro)"], ["Agua hervida", "16 L por cartucho de 227 g (2 L por onza de combustible)"], ["Combustible", "Cartuchos de rosca con cierre automático; el fabricante recomienda MSR IsoPro"]],
    source: { url: "https://cascadedesigns.com/products/pocketrocket-2-stove", label: "MSR (Cascade Designs), PocketRocket 2", checked: CHECKED },
    missing: ["Potencia en vatios o BTU: no se publica.", "Encendido: las opiniones de usuarios en la página se contradicen y el fabricante no lo da en las especificaciones."],
    sections: [
      { h: "Qué hace y qué no", p: [
        "El PocketRocket 2 es un cabezal de gas que se enrosca directamente sobre un cartucho. Pesa 73 g. El fabricante da un tiempo de ebullición de 3,5 minutos por litro y 60 minutos de llama continua con un cartucho de 227 g, usando MSR IsoPro.",
        "Son cifras de laboratorio con un combustible concreto, no promesas para cualquier condición. Con viento, frío o ollas anchas, los tiempos serán peores."] },
      { h: "Combustible por litro", p: [
        "Un cartucho de 227 g hierve unos 16 litros de agua según el fabricante, es decir, unos 14,2 g de gas por litro. Es un dato útil para planificar: calcula los cartuchos en función del agua que vayas a hervir, no a ojo.",
        "El peso del gas cuenta en la mochila: un cartucho de 227 g es tres veces el peso del hornillo."] },
      { h: "Compatibilidad de cartuchos", p: [
        "El fabricante deja claro que el hornillo solo acepta cartuchos de rosca con cierre automático. Los cartuchos perforables, que se venden en muchas gasolineras y supermercados, no son compatibles. Es un error de compra frecuente: mira el tipo de cartucho antes de comprar.",
        "Para quien quiere un hornillo que acepte cartuchos perforables, el directorio del sitio incluye otros modelos que los usan."] },
      { h: "Lo que no se publica", p: [
        "La página no da potencia en vatios ni BTU, y no incluye el encendido en las especificaciones. En las opiniones de usuarios hay descripciones contradictorias sobre si lleva piezo, así que no lo damos por hecho: lleva un mechero o ferrocerio de reserva. Cocina siempre fuera de la tienda y consulta la normativa de fuego de la zona."] },
    ],
    calc: [
      { label: "Gas por litro de agua hervida", value: "14,2 g/L", how: "227 g / 16 L" },
      { label: "Peso del hornillo frente al cartucho de 227 g", value: "32 %", how: "73 g / 227 g" },
    ],
    cmp: { grams: 73, key: ["Ebullición", "3,5 min por litro; solo cartucho de rosca"] },
    limits: ["Solo cartuchos de rosca.", "Potencia y encendido no publicados.", "No hemos probado este hornillo: los datos son del fabricante."],
    alternatives: [{ slug: "trangia-27-2-ul", why: "Sistema de alcohol con cazuelas y cortaviento." }, { slug: "osprey-atmos-ag-65", why: "Mochila de travesía en la que cabe." }, { slug: "lifestraw-personal", why: "Para tratar agua sin hervirla." }],
    guides: ["stoves", "fire-no-lighter"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "trangia-27-2-ul",
    cluster: "equipamiento-acampada", sub: "hornillos",
    productIds: ["trangia-27"],
    brand: "Trangia", name: "Stove 27-2 UL", mpn: "27-2 UL",
    query: "Trangia 27-2 UL hornillo de alcohol",
    title: "Trangia 27-2 UL: 825 g, quemador de alcohol y límites",
    description: "Ficha del Trangia 27-2 UL: sistema de alcohol de 825 g con dos cazuelas de 1 L, sartén y cortaviento, hecho en Suecia. Datos oficiales y límites.",
    answer: "El Trangia 27-2 UL es un sistema de cocina de alcohol de aluminio ultraligero de 825 g, con dos cazuelas de 1 L, sartén de 18 cm, cortaviento y quemador de 1.150 W. Está pensado para una o dos personas.",
    forWho: ["Quien quiere un sistema completo y estable, con cortaviento incluido.", "Quien cocina para una o dos personas y quiere quemar alcohol.", "Quien valora un equipo duradero y sin piezas móviles."],
    notFor: ["Quien busca el hornillo más ligero: pesa 825 g el conjunto.", "Quien necesita hervir muy rápido: la ebullición no es el punto fuerte de un quemador de alcohol."],
    specs: [["Peso", "825 g"], ["Dimensiones plegado", "Ø185 × 100 mm"], ["Cazuelas", "Dos de 1 L (ultraligeras)"], ["Sartén", "Ø180 mm (ultraligera)"], ["Quemador", "De alcohol (spirit burner), 1.150 W"], ["Cortaviento", "Ultraligero, parte superior e inferior"], ["Material", "Aluminio ultraligero"], ["Contenido", "Dos cazuelas, sartén, cortaviento, quemador, asa y correa de 61 cm"], ["Uso y fabricación", "Para 1–2 personas; fabricado en Suecia"]],
    source: { url: "https://trangia.se/en/shop/trangia-stove-27-2-ul/", label: "Trangia, Stove 27-2 UL", checked: CHECKED },
    missing: ["Tiempo de ebullición y consumo de alcohol por litro: la página no los publica.", "Si el set incluye hervidor: la página menciona uno de 0,6 L pero no lo lista en el contenido de esta referencia."],
    sections: [
      { h: "Un sistema, no un hornillo", p: [
        "A diferencia del PocketRocket de MSR, que es solo un cabezal de gas, el Trangia es un conjunto completo: dos cazuelas de 1 L, una sartén de 18 cm, un cortaviento superior e inferior, un quemador de alcohol y un asa. Se guarda todo dentro del propio set, que mide 18,5 cm de diámetro por 10 cm de alto.",
        "Esa integración es su razón de ser: el cortaviento y el soporte están diseñados para el quemador, de modo que el conjunto es estable y resiste el viento mejor que un cabezal suelto."] },
      { h: "El peso total y su sentido", p: [
        "Con 825 g, el Trangia 27-2 UL pesa 11 veces más que el PocketRocket 2 (73 g), pero incluye cazuelas, sartén y cortaviento, que con el MSR tendrías que añadir por separado. La comparación justa es con un hornillo de gas más una olla, no con el cabezal solo.",
        "Para una pareja que cocina comida de verdad en una travesía de varios días, el conjunto compensa. Para quien solo hierve agua, es excesivo."] },
      { h: "El quemador de alcohol", p: [
        "El quemador del Trangia es de alcohol, con una potencia declarada de 1.150 W. El alcohol se puede comprar en muchas tiendas y el quemador no tiene piezas móviles que fallen, pero la llama es poco visible a plena luz y la ebullición es más lenta que con gas. La página no publica tiempos de ebullición, por lo que no los damos.",
        "Es un modo de cocinar silencioso y sin cartuchos de gas."] },
      { h: "Seguridad y fuego", p: [
        "Cocina siempre fuera de la tienda, sobre una superficie estable y lejos de materiales inflamables. En verano, muchas zonas prohíben usar cualquier fuego, incluidos los hornillos; consulta la normativa de la zona. La guía de hornillos detalla las precauciones."] },
    ],
    calc: [
      { label: "Peso frente al PocketRocket 2", value: "11,3 veces", how: "825 g / 73 g (el Trangia incluye cazuelas y cortaviento)" },
      { label: "Capacidad de cazuelas", value: "2 L", how: "dos cazuelas de 1 L" },
    ],
    cmp: { grams: 825, key: ["Sistema", "2 cazuelas de 1 L; alcohol 1.150 W"] },
    limits: ["Pesa 825 g el conjunto.", "Tiempos de ebullición no publicados.", "No hemos probado este hornillo: los datos son del fabricante."],
    alternatives: [{ slug: "msr-pocketrocket-2", why: "Un cabezal de gas de 73 g." }, { slug: "dd-tarp-3x3", why: "Un refugio para completar un equipo de acampada." }, { slug: "osprey-atmos-ag-65", why: "Mochila de travesía en la que cabe." }],
    guides: ["stoves", "pack-list"],
    tool: "pack-weight",
    updated: CHECKED,
  },
];
