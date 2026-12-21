import type { Ficha } from "./types";

const CHECKED = "2026-12-20";

/** Cuchillos de cocina y sistemas de afilado. */
export const CUCHILLOS_COCINA_AFILADO: Ficha[] = [
  {
    slug: "victorinox-fibrox-chef-20",
    cluster: "cuchillos", sub: "cocina",
    brand: "Victorinox", name: "Fibrox cuchillo de chef 20 cm", mpn: "5.2063.20BK",
    query: "Victorinox Fibrox cuchillo cocinero 20 cm",
    title: "Victorinox Fibrox chef 20 cm: datos y para quién es",
    description: "Ficha del Victorinox Fibrox de chef de 20 cm (5.2063.20BK): hoja estampada de 182 g con mango TPE y fabricación suiza. Datos oficiales y alternativas.",
    answer: "El Victorinox Fibrox de chef de 20 cm (referencia 5.2063.20BK) es un cuchillo de cocina estampado, con mango de TPE, 182 g y fabricación suiza. Es una compra sensata para quien quiere un cebollero de uso diario sin gastar en un cuchillo forjado.",
    forWho: ["La primera compra para una cocina que no quiere complicarse.", "Quien prefiere un mango antideslizante y fácil de limpiar.", "Quien necesita un cuchillo de uso intenso en casa."],
    notFor: ["Quien quiere un cuchillo forjado con bolster.", "Quien busca el filo y el acero de un cuchillo japonés de gama alta."],
    specs: [["Referencia", "5.2063.20BK (consultada en la web oficial)"], ["Longitud de hoja", "20 cm"], ["Construcción", "No forjado (hoja estampada); filo recto"], ["Mango", "Elastómero termoplástico (TPE)"], ["Peso", "182 g"], ["Origen", "Suiza"], ["Apto para lavavajillas", "Sí, según el fabricante"]],
    source: { url: "https://www.victorinox.com/en/Products/Cutlery/Chef's-Knives/Fibrox-Chef%E2%80%99s-Knife/p/5.2063.20BK", label: "Victorinox, Fibrox Chef's Knife 20 cm 5.2063.20BK", checked: CHECKED },
    missing: ["Tipo y grado del acero: la página no lo indica.", "Dureza HRC."],
    sections: [
      { h: "Qué significa «no forjado»", p: [
        "La página oficial es explícita: la hoja no es forjada. Es una hoja cortada de una lámina de acero y afilada, una técnica más barata que el forjado y que no tiene por qué dar un cuchillo peor. Lo que cambia es la sensación: sin bolster, el cuchillo es más ligero hacia el talón y la hoja es más fina.",
        "Con 182 g y 20 cm de hoja, el Fibrox pesa 0,91 g por milímetro de hoja. Es un cuchillo ligero para su tamaño, de los que cansan poco la muñeca en una sesión larga de corte."] },
      { h: "Mango y mantenimiento", p: [
        "El mango es de elastómero termoplástico, un material de agarre antideslizante con las manos mojadas o grasas y sin juntas donde se acumule suciedad. Victorinox lo declara apto para lavavajillas. Aun así, el consejo que damos en las guías del sitio es lavar los cuchillos a mano y secarlos: el lavavajillas es agresivo con los filos, aunque el cuchillo lo soporte.",
        "No necesitas aceite ni cuidados específicos: es un cuchillo de cocina de uso, no de colección."] },
      { h: "Lo que la ficha no publica", p: [
        "La web oficial no nombra el acero ni su dureza. No lo completamos de memoria: lo que sí sabemos con certeza es que el filo es recto y que la construcción es estampada. Si el grado del acero es importante para ti, pídeselo al fabricante antes de comprar.",
        "El filo recto se afila con piedra o con un sistema guiado de los que tratamos en el directorio de afilado."] },
      { h: "Frente a un gyuto japonés", p: [
        "Comparado con el Tojiro DP gyuto de 21 cm, el Fibrox es más barato de mantener y más tolerante con los descuidos. El Tojiro ofrece un núcleo de acero VG10 más duro, que mantiene el filo más tiempo y exige más cuidado. Son dos filosofías: robustez cotidiana frente a filo fino."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "0,91 g/mm", how: "182 g / 200 mm" },
      { label: "Frente al Tojiro DP gyuto", value: "−18 g con 10 mm menos de hoja", how: "182 g frente a unos 200 g; 20 frente a 21 cm" },
    ],
    cmp: { grams: 182, key: ["Hoja", "20 cm, estampada"] },
    limits: ["Acero y dureza no publicados.", "Hoja estampada, sin bolster.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "tojiro-dp-gyuto-210", why: "Núcleo VG10 más duro y filo más fino." }, { slug: "spyderco-sharpmaker", why: "Para mantener el filo con ángulo guiado." }, { slug: "work-sharp-guided-field-sharpener", why: "Afilador guiado portátil." }],
    guides: ["kitchen-knives", "sharpening", "stones"],
    tool: "sharpening-angle",
    updated: CHECKED,
  },
  {
    slug: "tojiro-dp-gyuto-210",
    cluster: "cuchillos", sub: "cocina",
    brand: "Tojiro", name: "DP Gyuto 210 mm", mpn: "F-808",
    query: "Tojiro DP gyuto 21 cm F-808",
    title: "Tojiro DP Gyuto 21 cm (F-808): núcleo VG10 y límites",
    description: "Ficha del Tojiro DP Gyuto 210 mm (F-808): núcleo VG10 con acero inoxidable 13 cromo, unos 200 g y 335 mm de longitud total. Datos del fabricante.",
    answer: "El Tojiro DP Gyuto F-808 es un cuchillo japonés de chef con hoja de unos 210 mm, núcleo VG10 con cobertura de acero inoxidable de 13 cromo y unos 200 g. Es un salto de calidad de filo respecto a un cuchillo europeo estampado, a cambio de cuidar más la hoja.",
    forWho: ["Quien quiere probar un gyuto japonés con un acero de núcleo duro.", "Quien corta mucha verdura y carne y valora el filo fino.", "Quien está dispuesto a lavar y secar a mano."],
    notFor: ["Quien corta huesos o alimentos congelados: un acero duro se mella antes.", "Quien quiere un cuchillo sin cuidados."],
    specs: [["Longitud de hoja", "unos 210 mm"], ["Longitud total", "unos 335 mm"], ["Peso", "unos 200 g"], ["Acero", "Núcleo VG10 (V-Gold No. 10) con cobertura de acero inoxidable 13 cromo"], ["Mango", "Material laminado reforzado, usado en cuchillos de exterior"], ["Filo", "Doble bisel, para diestros y zurdos"], ["Fabricación", "Tsubame-Sanjo, Japón"]],
    source: { url: "https://store.tojiro.net/products/f-808", label: "Tojiro, CLASSIC gyuto 210 mm (F-808), en japonés", checked: CHECKED },
    missing: ["Dureza HRC y grosor de hoja: la página oficial en japonés no los publica.", "La página oficial llama al modelo CLASSIC (F-808); en tiendas aparece como DP.", "La fuente oficial está en japonés; los datos están traducidos por nosotros."],
    sections: [
      { h: "Qué es un acero de núcleo", p: [
        "La hoja del DP es una construcción en capas: un núcleo de VG10 en el centro, que es el que corta, y dos caras de acero inoxidable de 13 cromo, que protegen y aportan flexibilidad. La idea es combinar un filo duro con una hoja resistente a la oxidación. Es una solución habitual en cuchillos japoneses de gama media.",
        "El fabricante lo describe como una hoja con filo de doble bisel, para zurdos y diestros, lo cual es una ventaja frente a cuchillos de bisel único."] },
      { h: "Dónde se aprecia la diferencia", p: [
        "Con unos 200 g y 210 mm de hoja, pesa 0,95 g por milímetro de hoja, casi lo mismo que el Fibrox (0,91 g/mm). La diferencia no está en el peso sino en el filo: un núcleo duro se afila a un ángulo más fino y mantiene el corte más tiempo, pero es más frágil ante una torsión o un golpe contra hueso.",
        "Para la cocina de verdura, pescado y carne limpia, un gyuto es una herramienta muy cómoda. Para trabajos de fuerza, un cuchillo europeo más robusto es más prudente."] },
      { h: "Cuidados", p: [
        "Aunque la cobertura es inoxidable, un cuchillo de este tipo se lava a mano, se seca y se guarda sin golpear otros metales. Un afilado regular con piedra de grano medio, o con un sistema guiado como los de nuestro directorio, mantiene el rendimiento. El fabricante no publica el ángulo de afilado en esta página; usa la herramienta de ángulo del sitio para planificarlo.",
        "No lo uses para partir huesos ni congelados."] },
      { h: "Cómo se lee esta ficha", p: [
        "La fuente oficial es la página de la tienda de Tojiro en japonés. Hemos traducido los datos y señalamos lo que no figura, como la dureza y el grosor. Si necesitas esos valores para decidir, consúltalos con un distribuidor oficial en España antes de comprar."] },
    ],
    calc: [
      { label: "Peso por mm de hoja", value: "0,95 g/mm", how: "unos 200 g / 210 mm" },
      { label: "Hoja sobre longitud total", value: "63 %", how: "210 mm / 335 mm" },
    ],
    cmp: { grams: 200, key: ["Hoja", "210 mm, núcleo VG10"] },
    limits: ["Acero duro: se mella si se usa mal.", "Lavado a mano.", "Dureza y grosor no publicados.", "No hemos probado este cuchillo: los datos son del fabricante."],
    alternatives: [{ slug: "victorinox-fibrox-chef-20", why: "Estampado, tolerante y de mantenimiento fácil." }, { slug: "spyderco-sharpmaker", why: "Afilado con ángulo fijo a 30° o 40° inclusivo." }, { slug: "work-sharp-guided-field-sharpener", why: "Guías de 20° y 25°." }],
    guides: ["japanese-knife", "kitchen-knives", "sharpening"],
    tool: "sharpening-angle",
    updated: CHECKED,
  },
  {
    slug: "spyderco-sharpmaker",
    cluster: "cuchillos", sub: "aceros-y-afilado",
    brand: "Spyderco", name: "Tri-Angle Sharpmaker", mpn: "204MF",
    query: "Spyderco Sharpmaker 204MF",
    title: "Spyderco Sharpmaker 204MF: ángulos, piedras y límites",
    description: "Ficha del Spyderco Tri-Angle Sharpmaker 204MF: ángulos de 30° y 40° inclusivos, piedras cerámicas media y fina y varillas de seguridad. Datos oficiales.",
    answer: "El Spyderco Tri-Angle Sharpmaker (204MF) es un afilador de mesa con dos juegos de piedras cerámicas, media y fina, que fija el ángulo del filo en 30° o 40° inclusivos mediante agujeros en la base. Funciona sin práctica previa, pero no es portátil.",
    forWho: ["Quien quiere mantener filos de cuchillos y navajas con ángulo constante.", "Quien no quiere aprender a afilar a pulso.", "Quien afila en casa."],
    notFor: ["Quien quiere afilar en el campo: el equipo es de mesa.", "Quien necesita reperfilar un filo muy dañado: las piedras cerámicas son de mantenimiento."],
    specs: [["Referencia", "204MF"], ["Ángulos", "30° (15° por lado) o 40° (20° por lado), fijados por agujeros en la base"], ["Piedras", "Dos juegos de alúmina cerámica: media (marrón) y fina (blanca)"], ["Materiales", "Base y tapa de ABS; piedras de alúmina cerámica; varillas de seguridad de aluminio"], ["Incluye", "Piedras, varillas de seguridad, base y tapa, libro de instrucciones y DVD"]],
    source: { url: "https://spyderco.com/products/tri-angle-sharpmaker%C2%AE", label: "Spyderco, Tri-Angle Sharpmaker", checked: CHECKED },
    missing: ["Dimensiones y peso: el apartado de especificaciones técnicas de la página está vacío."],
    sections: [
      { h: "Cómo funciona", p: [
        "El Sharpmaker no te pide mano firme. Las piedras se clavan en agujeros de la base que las fijan en ángulos constantes y el cuchillo se pasa en vertical, de arriba abajo, guiado por la geometría del equipo. El ángulo que el fabricante declara es de 30° o 40° inclusivos, es decir, 15° o 20° por lado.",
        "Esa garantía de ángulo es el argumento para comprarlo: un filo recto, simétrico y repetible sin práctica."] },
      { h: "Qué piedras trae y qué hacen", p: [
        "Trae dos juegos de piedras de alúmina cerámica: media (marrón), para un afilado más agresivo, y fina (blanca), para el acabado. Es una combinación de mantenimiento: restituye un filo que ha perdido mordiente, no repara un filo roto ni una punta dañada.",
        "Para reperfilar un cuchillo muy desgastado necesitarás una piedra más abrasiva o un sistema de diamante; el Sharpmaker puede quedarse sin potencia ahí."] },
      { h: "Límites de portabilidad", p: [
        "Es un afilador de mesa con base y tapa de ABS y varillas de aluminio. La página no publica peso ni dimensiones, por lo que no los damos, pero es evidente que no es un equipo de mochila. Para el campo tienes opciones más pequeñas como el Work Sharp Guided Field Sharpener, con guías de 20° y 25° y 130 g.",
        "En casa, en cambio, es una herramienta que se guarda en un cajón y se saca en dos minutos para mantener los cuchillos de cocina y las navajas."] },
      { h: "Para qué cuchillos", p: [
        "Un ángulo de 30° inclusivo es adecuado para cuchillos de cocina y navajas de corte fino; 40° inclusivo da un filo más robusto para cuchillos de campo. Si trabajas con un filo scandi de Morakniv (37–39° de ángulo de filo, según el fabricante), el Sharpmaker a 40° es el más cercano, pero el bisel scandi es mejor afilarlo con piedra plana a pulso, o con la herramienta de ángulo de la web."] },
    ],
    calc: [
      { label: "Ángulos por lado", value: "15° y 20°", how: "30° y 40° inclusivos divididos entre dos" },
      { label: "Frente al Work Sharp GFS", value: "Sharpmaker: 15° y 20° por lado; Work Sharp: 20° y 25°, sin precisar", how: "datos oficiales de ambos" },
    ],
    cmp: { key: ["Ángulos", "30° y 40° inclusivos; piedras cerámicas"] },
    limits: ["No es portátil.", "Piedras de mantenimiento, no de reperfilado.", "Peso y dimensiones no publicados.", "No hemos probado este afilador: los datos son del fabricante."],
    alternatives: [{ slug: "work-sharp-guided-field-sharpener", why: "Portátil, con diamante y cerámica." }, { slug: "tojiro-dp-gyuto-210", why: "Un cuchillo fino que agradece un ángulo constante." }, { slug: "victorinox-fibrox-chef-20", why: "Un cuchillo de cocina de uso diario." }],
    guides: ["sharpening", "stones", "steels"],
    tool: "sharpening-angle",
    updated: CHECKED,
  },
  {
    slug: "work-sharp-guided-field-sharpener",
    cluster: "cuchillos", sub: "aceros-y-afilado",
    brand: "Work Sharp", name: "Guided Field Sharpener", mpn: "WSGFS221",
    query: "Work Sharp Guided Field Sharpener",
    title: "Work Sharp Guided Field Sharpener: datos y alternativas",
    description: "Ficha del Work Sharp Guided Field Sharpener (WSGFS221): guías de 20° y 25°, diamante 220 y 600, varilla cerámica y asentador. 130 g y garantía de 3 años.",
    answer: "El Work Sharp Guided Field Sharpener (WSGFS221) es un afilador manual de 4,6 oz (130 g) con guías de 20° y 25°, piedras de diamante de grano 220 y 600, varilla cerámica y asentador de cuero. Es la opción portátil del directorio de afilado.",
    forWho: ["Quien quiere afilar en el campo con ángulo guiado.", "Quien lleva cuchillos y herramientas de varios tipos.", "Quien prefiere un solo sistema para reperfilar y pulir."],
    notFor: ["Quien quiere afilar a pulso con piedras al agua.", "Quien necesita ángulos distintos de 20° y 25°."],
    specs: [["Referencia", "WSGFS221"], ["Ángulos", "20° y 25° (guías moldeadas en el cuerpo; no indica si son por lado)"], ["Abrasivos", "Diamante grueso (grano 220), diamante fino (grano 600), varilla cerámica multigrano, asentador de cuero"], ["Accesorio", "Varilla cerámica aparte para filos serrados, llave para puntas de flecha"], ["Peso", "4,6 oz (130 g)"], ["Garantía", "3 años"], ["Origen", "«Fabricado en Oregón con materiales extranjeros y nacionales»"], ["Compuesto del asentador", "Óxido de cromo de 0,5 micras, según las preguntas frecuentes"]],
    source: { url: "https://worksharptools.com/products/guided-field-sharpener", label: "Work Sharp, Guided Field Sharpener", checked: CHECKED },
    missing: ["Dimensiones: la página no las publica.", "La cifra de «hasta 500 afilados por piedra» es una afirmación del fabricante basada en su laboratorio; no la hemos verificado."],
    sections: [
      { h: "Un afilador pensado para la mochila", p: [
        "Con 130 g, es el afilador guiado más ligero de los que tratamos. Todo cabe en un solo cuerpo: dos piedras de diamante (grano 220 y 600), una varilla cerámica con ranura para anzuelos, un asentador de cuero y una varilla extra para serrados. Para un campamento de varios días, es un conjunto completo con un peso mínimo.",
        "Las guías de 20° y 25° están moldeadas en el cuerpo. Eso significa que el ángulo se mantiene sin necesidad de calibración, siempre que apoyes la hoja con firmeza."] },
      { h: "Ángulos y cuchillos", p: [
        "La página oficial declara dos ángulos, 20° y 25°, y no aclara si se miden por lado o inclusivos. Por eso no los comparamos con los 30° y 40° inclusivos del Sharpmaker: sin esa aclaración, la comparación sería un invento. Lo prudente es comprobar en el manual del fabricante cómo define cada ángulo antes de afilar un cuchillo de filo fino.",
        "Para decidir con qué ángulo afilar, la herramienta de ángulo de la web te da la altura del lomo que corresponde a cada ángulo según el ancho de la hoja."] },
      { h: "Qué prometen y qué hemos comprobado", p: [
        "El fabricante afirma que las piedras de diamante pueden dar «hasta 500 afilados» en su laboratorio. Es una afirmación suya que no hemos podido comprobar. Lo que sí figura como dato es la garantía de tres años y el origen: Oregón, con materiales de varios países.",
        "La página incluye una puntuación de usuarios de la propia tienda. No la reproducimos porque es el criterio del vendedor y no una prueba independiente."] },
      { h: "Si ya tienes piedras", p: [
        "Un afilador guiado es útil sobre todo para quien no domina afilar a pulso. Si ya sabes hacerlo con piedras al agua, el beneficio principal del Work Sharp es el tamaño y la dureza del diamante para reperfilar filos mellados en el campo."] },
    ],
    calc: [
      { label: "Peso", value: "130 g", how: "4,6 oz × 28,35" },
      { label: "Ángulos publicados", value: "20° y 25° (sin aclarar si son por lado)", how: "página oficial del fabricante" },
    ],
    cmp: { grams: 130, key: ["Ángulos", "20° y 25°; diamante y cerámica"] },
    limits: ["Ángulos de 20° y 25° únicamente.", "Dimensiones no publicadas.", "No hemos probado este afilador: los datos son del fabricante."],
    alternatives: [{ slug: "spyderco-sharpmaker", why: "Ángulos de 15° y 20° por lado, para casa." }, { slug: "morakniv-companion", why: "Cuchillo de campo con bisel scandi." }, { slug: "victorinox-fibrox-chef-20", why: "Un cuchillo de cocina que agradece el afilado regular." }],
    guides: ["sharpening", "stones"],
    tool: "sharpening-angle",
    updated: CHECKED,
  },
];
