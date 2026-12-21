import type { Ficha } from "./types";

const CHECKED = "2026-12-20";

/** Navajas y multiherramientas. */
export const CUCHILLOS_NAVAJAS: Ficha[] = [
  {
    slug: "opinel-n8-inox",
    cluster: "cuchillos", sub: "navajas",
    brand: "Opinel", name: "N°08 Inox", mpn: "N°08 Stainless Steel",
    query: "Opinel nº 8 inox",
    title: "Opinel nº 8 inox: datos, límites y cuándo elegir carbono",
    description: "Ficha de la Opinel nº 8 de acero inoxidable: hoja de 8,5 cm, mango de haya y bloqueo Virobloc. Datos oficiales, para quién es y alternativas.",
    answer: "La Opinel nº 8 inox es una navaja plegable de hoja de 8,5 cm con mango de haya y anillo de bloqueo Virobloc. Es la versión que se descuida sin consecuencias; quien busca un filo más fácil de avivar suele mirar la de carbono.",
    forWho: ["Quien quiere una navaja sencilla para comida, cuerda y tareas ligeras.", "Quien no quiere cuidar la oxidación del acero.", "Quien lleva la navaja en una mochila donde puede mojarse."],
    notFor: ["Quien necesita una navaja con bloqueo de una mano.", "Quien quiere un acero de gama alta con datos de grado: la web oficial no nombra el grado."],
    specs: [["Longitud de hoja", "8,5 cm"], ["Longitud de mango", "10,9 cm"], ["Acero", "Inoxidable martensítico de origen europeo; 55–57 HRC (el fabricante no indica el grado)"], ["Mango", "Haya certificada PEFC, barnizada"], ["Bloqueo", "Anillo Virobloc: bloquea la hoja abierta (uso) y también cerrada (transporte)"]],
    source: { url: "https://www.opinel.com/en-gb/pocket-knives/stainless-steel/n8-stainless-steel", label: "Opinel, N°08 Stainless Steel", checked: CHECKED },
    missing: ["Peso y longitud cerrada: la página no los publica.", "Grado concreto del acero inoxidable."],
    sections: [
      { h: "Lo que ofrece una navaja de 8,5 cm", p: [
        "La nº 8 es la talla más común de la gama: 8,5 cm de hoja y 10,9 cm de mango. Es suficiente para pelar fruta, cortar embutido, preparar cuerda o tallar una pequeña pieza de madera. Para casi todo lo que se hace en una comida al aire libre, no hace falta más.",
        "El mango de haya es el rasgo visual de la marca, pero tiene una consecuencia práctica: la madera se hincha con la humedad y a veces la hoja cuesta de abrir hasta que se seca. No es un fallo, es lo que hace una madera sin tratar al interior."] },
      { h: "El anillo Virobloc", p: [
        "El sistema de seguridad es el anillo giratorio que el fabricante llama Virobloc: se gira para bloquear la hoja abierta durante el uso y también para dejarla cerrada en transporte. Es un mecanismo sencillo y de dos manos. Por eso no es la navaja que abres con una mano en un apuro; es la que dejas bloqueada para cortar con seguridad.",
        "Si quieres abrirla con una sola mano, la Opinel no es el modelo; hay otras navajas y un cuchillo de hoja fija cubren ese hueco."] },
      { h: "Inox frente a carbono", p: [
        "El fabricante la describe como acero inoxidable martensítico de origen europeo con 55–57 HRC, sin nombrar el grado. Es una dureza moderada: se afila con facilidad con una piedra media pero no aguanta tanto como aceros de gama alta. La versión de carbono (XC90) de la misma navaja es el rival directo: más fácil de avivar, pero se mancha y oxida.",
        "Para quien no quiere mantenimiento, la inox es la opción tranquila. Para quien prefiere un filo más agresivo y no le importa secar y aceitar, la de carbono es la clásica."] },
      { h: "Dónde se queda corta", p: [
        "Es una navaja de uso ligero. Si vas a trabajar madera con regularidad, a tallar con fuerza o a partir ramas, necesitas una hoja fija. Con 8,5 cm queda por debajo de los 11 cm que suelen citarse en la normativa; aun así, consulta la guía de normativa y la herramienta, porque llevar una navaja depende de más cosas que la longitud."] },
    ],
    calc: [
      { label: "Relación hoja / mango", value: "78 %", how: "8,5 cm / 10,9 cm" },
      { label: "Dureza frente a la versión de carbono", value: "55–57 HRC publicado; el carbono no publica dureza", how: "la página de la N°08 Carbon no indica HRC" },
    ],
    cmp: { key: ["Hoja", "8,5 cm, inoxidable 55–57 HRC"] },
    limits: ["Cierre de dos manos.", "Madera que se hincha con la humedad.", "Peso y grado del acero no publicados.", "No hemos probado esta navaja: los datos son del fabricante."],
    alternatives: [{ slug: "opinel-n8-carbono", why: "Misma navaja con acero XC90 al carbono." }, { slug: "victorinox-spartan", why: "Multiherramienta de 12 funciones y 59 g." }, { slug: "victorinox-huntsman", why: "Navaja suiza con sierra de madera y tijeras." }],
    guides: ["hiking-knife", "law", "steels"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "opinel-n8-carbono",
    cluster: "cuchillos", sub: "navajas",
    productIds: ["opinel-n8-carbono"],
    brand: "Opinel", name: "N°08 Carbono", mpn: "N°08 Carbon",
    query: "Opinel nº 8 carbono",
    title: "Opinel nº 8 carbono: acero XC90, cuidados y alternativas",
    description: "Ficha de la Opinel nº 8 de carbono: hoja de 8,5 cm en acero XC90, mango de haya y bloqueo Virobloc. Datos oficiales, cuidados y alternativas.",
    answer: "La Opinel nº 8 de carbono es la navaja clásica de hoja de 8,5 cm en acero XC90, con mango de haya y anillo Virobloc. Corta con facilidad y se avía rápido con una piedra, pero pide secarla y aceitarla.",
    forWho: ["Quien disfruta cuidando una herramienta sencilla y barata de mantener afilada.", "Comida, cuerda y tareas ligeras en una salida.", "Quien quiere la versión tradicional de la marca."],
    notFor: ["Quien no está dispuesto a secarla y aceitarla.", "Quien quiere cierre de una mano.", "Quien necesita una navaja que soporte uso intensivo."],
    specs: [["Longitud de hoja", "8,5 cm"], ["Longitud de mango", "10,9 cm"], ["Acero", "Carbono XC90"], ["Mango", "Haya certificada PEFC, con barniz tintado"], ["Bloqueo", "Anillo Virobloc: bloquea la hoja abierta y también cerrada"]],
    source: { url: "https://opinel.com/en/pocket-knives/carbone/n8-carbon", label: "Opinel, N°08 Carbon", checked: CHECKED },
    missing: ["Peso, longitud cerrada y grosor de hoja: no figuran.", "Dureza HRC del XC90 en esta página."],
    sections: [
      { h: "La navaja que se afila con facilidad", p: [
        "Un acero al carbono sencillo como el XC90 se afila con una piedra media en pocos minutos, algo que muchos usuarios de navaja valoran más que la retención de filo. Esa facilidad es el motivo de que esta navaja se conserve con el filo vivo durante años con un mínimo de cuidados.",
        "Es la versión de la nº 8 que más se asocia a la marca. Su pareja inoxidable comparte hoja, mango y sistema de cierre y cambia solo el acero."] },
      { h: "Cuidados que implica", p: [
        "El acero al carbono se oxida si se guarda húmedo y se oscurece con alimentos ácidos como limón o tomate. Es un cambio estético que forma una pátina y, hasta cierto punto, protege, pero la herrumbre profunda sí hay que evitarla. Lo razonable es secar la hoja después de usarla y darle una gota de aceite si va a quedar guardada.",
        "La madera de haya también pide cuidado: no la dejes mojada mucho tiempo, porque se hincha y la hoja deja de moverse con suavidad."] },
      { h: "El bloqueo y su uso real", p: [
        "El anillo Virobloc es un seguro de rotación: bloquea la hoja abierta y también cerrada. Es un sistema sencillo que se maneja con dos manos. Su ventaja es que no tiene muelles que fallen; su inconveniente, que no sirve para abrir y trabajar con una sola mano.",
        "Con 8,5 cm de hoja es una navaja de comida y tareas ligeras, no una herramienta de trabajo con madera dura."] },
      { h: "Una nota sobre el catálogo del sitio", p: [
        "Esta ficha amplía la entrada del directorio de navajas. El enlace de Amazon usa la búsqueda del modelo, de modo que mira que lo que compras sea la nº 8 de carbono y no la inox o una edición decorada con otra madera."] },
    ],
    calc: [
      { label: "Relación hoja / mango", value: "78 %", how: "8,5 cm / 10,9 cm" },
      { label: "Datos oficiales no publicados", value: "3 (peso, longitud cerrada, HRC)", how: "revisión de la página oficial el 2026-12-20" },
    ],
    cmp: { key: ["Hoja", "8,5 cm, carbono XC90"] },
    limits: ["Se oxida si se guarda húmeda.", "Cierre de dos manos.", "Peso y dureza no publicados en la página oficial.", "No hemos probado esta navaja: los datos son del fabricante."],
    alternatives: [{ slug: "opinel-n8-inox", why: "Misma navaja en inoxidable, sin cuidados de oxidación." }, { slug: "victorinox-spartan", why: "Si prefieres una multiherramienta de 59 g." }, { slug: "morakniv-companion", why: "Si quieres pasar a un cuchillo de hoja fija." }],
    guides: ["hiking-knife", "law", "stones"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "victorinox-huntsman",
    cluster: "cuchillos", sub: "navajas",
    productIds: ["victorinox-huntsman"],
    brand: "Victorinox", name: "Huntsman", mpn: "1.3713",
    query: "Victorinox Huntsman 1.3713",
    title: "Victorinox Huntsman 1.3713: 15 funciones, 97 g y límites",
    description: "Ficha de la Victorinox Huntsman 1.3713: 15 funciones con sierra de madera y tijeras, 91 mm y 97 g. Datos oficiales y alternativas más simples.",
    answer: "La Victorinox Huntsman (1.3713) es una navaja suiza de 91 mm con 15 funciones, entre ellas sierra para madera y tijeras, y 97 g de peso. Es una herramienta generalista, no un cuchillo de trabajo.",
    forWho: ["Quien quiere sierra pequeña, tijeras y cuchilla en una sola herramienta.", "Rutas y acampada de uso general.", "Quien valora el tamaño de bolsillo de una navaja suiza."],
    notFor: ["Quien necesita alicates: la Wave+ de Leatherman los incluye.", "Quien quiere una navaja muy ligera para solo cortar.", "Trabajos exigentes con la hoja."],
    specs: [["Referencia", "1.3713"], ["Funciones", "15"], ["Herramientas", "Hoja grande y pequeña, sacacorchos, punzón/lezna, tijeras, sierra para madera, gancho multiuso, llavero, pinzas, mondadientes, abrelatas, abrebotellas, destornilladores de 6 y 3 mm, pelacables"], ["Longitud", "91 mm (la página no aclara si es cerrada)"], ["Peso", "97 g"], ["Dimensiones", "Alto 21 mm, ancho 26 mm"], ["Mango", "ABS/cellidor"], ["Acero", "Inoxidable de calidad (sin grado publicado)"]],
    source: { url: "https://www.victorinox.com/en/Products/Swiss-Army-Knives/Medium-Pocket-Knives/Huntsman/p/1.3713", label: "Victorinox, Huntsman 1.3713", checked: CHECKED },
    missing: ["Grado del acero y dureza.", "Longitud de hoja.", "Si la longitud de 91 mm se refiere a la navaja cerrada."],
    sections: [
      { h: "Qué compras con 15 funciones", p: [
        "La Huntsman es la navaja suiza mediana que añade sierra para madera y tijeras a las dos hojas, el abrelatas y los destornilladores habituales. Esa combinación es la que la distingue de una Spartan y de las navajas de una sola hoja. En una acampada, la sierra corta ramas pequeñas y las tijeras resuelven vendajes, hilos y envoltorios.",
        "Con 97 g es una herramienta que cabe en el bolsillo del pantalón. Es poco peso por la cantidad de cosas que hace."] },
      { h: "Peso frente a funciones", p: [
        "A 6,5 g por función, la Huntsman es más pesada que una Spartan (4,9 g por función) pero mucho más ligera que una Wave+ (13,4 g por función). Esa cifra no significa que sea mejor, sino que compras más herramientas por gramo que con un alicate multiusos, a costa de perder los alicates.",
        "La elección real es esta: si en tu salida necesitas apretar o cortar alambre, quieres alicates. Si necesitas cortar, serrar y abrir latas, la Huntsman basta."] },
      { h: "Qué no te dice la ficha oficial", p: [
        "La página de Victorinox publica el número de funciones, el peso y el material del mango, pero solo habla de acero inoxidable de calidad, sin grado ni dureza, y no da la longitud de hoja. Tampoco aclara si los 91 mm son con la navaja cerrada. Son datos que otros fabricantes sí publican; aquí los dejamos como pendientes en lugar de rellenarlos de memoria.",
        "El mango es de ABS/cellidor, un plástico más resistente a la humedad que la madera pero sin el tacto cálido de otros mangos."] },
      { h: "Uso y normativa", p: [
        "Como cualquier navaja plegable, su transporte depende de más factores que la longitud: dónde la llevas, para qué y cómo. Consulta la guía de normativa y la herramienta de comprobación antes de llevarla en un viaje. Para tallar o trabajar madera con regularidad, una navaja suiza no sustituye a un cuchillo de hoja fija."] },
    ],
    calc: [
      { label: "Gramos por función", value: "6,5 g", how: "97 g / 15 funciones" },
      { label: "Frente a la Spartan", value: "+3 funciones y +38 g", how: "15 frente a 12 funciones; 97 g frente a 59 g" },
    ],
    cmp: { grams: 97, key: ["Funciones", "15, con sierra y tijeras"] },
    limits: ["Grado y dureza del acero no publicados.", "Longitud de hoja no publicada.", "No hemos probado esta navaja: los datos son del fabricante."],
    alternatives: [{ slug: "victorinox-spartan", why: "Mismo tamaño con 12 funciones y 38 g menos." }, { slug: "leatherman-wave-plus", why: "Si necesitas alicates." }, { slug: "opinel-n8-inox", why: "Si solo quieres cortar y no pagar por funciones." }],
    guides: ["hiking-knife", "law", "survival-kit"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "victorinox-spartan",
    cluster: "cuchillos", sub: "navajas",
    brand: "Victorinox", name: "Spartan", mpn: "1.3603",
    query: "Victorinox Spartan 1.3603",
    title: "Victorinox Spartan 1.3603: 12 funciones, 59 g y límites",
    description: "Ficha de la Victorinox Spartan 1.3603: 12 funciones, 91 mm y 59 g, con hojas no bloqueables. Datos oficiales, para quién es y alternativas.",
    answer: "La Victorinox Spartan (1.3603) es una navaja suiza de 91 mm con 12 funciones y 59 g. Es la más ligera de las navajas suizas medianas que comparamos, con hojas que no se bloquean.",
    forWho: ["Quien quiere una multiherramienta ligera para llevar siempre.", "Quien necesita sacacorchos, lezna, destornilladores y abrelatas.", "Quien prioriza el peso."],
    notFor: ["Quien necesita sierra o tijeras: la Huntsman las lleva.", "Quien quiere hojas con bloqueo.", "Trabajo con presión sobre la hoja."],
    specs: [["Referencia", "1.3603"], ["Funciones", "12"], ["Herramientas", "Hoja grande y pequeña, sacacorchos, punzón/lezna, llavero, pinzas, mondadientes, abrebotellas, destornilladores de 3 y 6 mm, abrelatas, pelacables"], ["Longitud cerrada", "91 mm"], ["Peso", "59 g"], ["Dimensiones", "Ancho 26 mm, alto 14 mm"], ["Mango", "ABS/cellidor"], ["Hojas", "No bloqueables y sin apertura a una mano"]],
    source: { url: "https://www.victorinox.com/en/p/1.3603", label: "Victorinox, Spartan 1.3603", checked: CHECKED },
    missing: ["Longitud de hoja, grado y dureza del acero: la página no los publica."],
    sections: [
      { h: "La navaja suiza mínima para el campo", p: [
        "Doce funciones en 59 g y 14 mm de alto es una combinación que cabe en cualquier bolsillo. La Spartan resuelve lo que más se pide a una navaja en una salida: cortar, abrir latas y botellas, atornillar y pelar cable. No lleva sierra ni tijeras, y esa es la diferencia con la Huntsman.",
        "Frente a una Wave+ de Leatherman, que pesa 241 g, la Spartan pesa menos de la cuarta parte."] },
      { h: "Lo que la web oficial dice sobre las hojas", p: [
        "La página oficial indica que las hojas no son bloqueables y que no se abren con una mano. Es una información de seguridad real: cuando cortas con presión, la hoja puede cerrarse si empujas hacia el mango. Con un uso ligero y el dedo fuera de la trayectoria, no es un problema; con tareas más exigentes, un cuchillo con bloqueo es mejor herramienta.",
        "Esa limitación es habitual en las navajas suizas pequeñas y no resta valor al modelo; solo marca para qué sirve."] },
      { h: "Peso por función", p: [
        "La Spartan ofrece 4,9 g por función, la mejor cifra de las tres multiherramientas de esta categoría que hemos verificado (Huntsman: 6,5 g; Wave+: 13,4 g). Es un cálculo nuestro con los datos oficiales, no una valoración de calidad.",
        "Si el criterio es llevar poco y que quepa en un bolsillo del pantalón, la Spartan es la ganadora de este grupo."] },
      { h: "Pendiente de dato oficial", p: [
        "La página no publica la longitud de hoja ni el grado del acero. Hasta tenerlos del fabricante, no los damos. Si necesitas saber la longitud de hoja para la normativa, mide la navaja que compres y usa la herramienta de comprobación de la web."] },
    ],
    calc: [
      { label: "Gramos por función", value: "4,9 g", how: "59 g / 12 funciones" },
      { label: "Peso frente a la Wave+", value: "24 % de su peso", how: "59 g / 241 g" },
    ],
    cmp: { grams: 59, key: ["Funciones", "12, hojas no bloqueables"] },
    limits: ["Hojas sin bloqueo.", "Sin sierra ni tijeras.", "No hemos probado esta navaja: los datos son del fabricante."],
    alternatives: [{ slug: "victorinox-huntsman", why: "Añade sierra y tijeras por 38 g más." }, { slug: "leatherman-wave-plus", why: "Si necesitas alicates y hoja con más herramientas." }, { slug: "opinel-n8-inox", why: "Si solo quieres una hoja con bloqueo." }],
    guides: ["hiking-knife", "survival-kit"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
  {
    slug: "leatherman-wave-plus",
    cluster: "cuchillos", sub: "navajas",
    productIds: ["leatherman-wave"],
    brand: "Leatherman", name: "Wave+", mpn: "Wave Plus",
    query: "Leatherman Wave Plus multiherramienta",
    title: "Leatherman Wave+: 18 herramientas, 241 g y para quién es",
    description: "Ficha de la Leatherman Wave+: 18 herramientas con alicates y cuchillas 420HC, 241 g y garantía de 25 años. Datos oficiales y alternativas ligeras.",
    answer: "La Leatherman Wave+ es una multiherramienta con alicates y 18 herramientas, 241 g y 10,16 cm cerrada, con garantía de 25 años. Pesa casi cuatro veces una navaja suiza pequeña, y a cambio incluye alicates y cortadores de cable.",
    forWho: ["Quien necesita alicates y cortadores de cable además de una cuchilla.", "Reparaciones en el campamento o en el vehículo.", "Quien valora una garantía larga."],
    notFor: ["Quien solo necesita cortar: una navaja hace lo mismo con una fracción del peso.", "Quien busca el equipo más ligero posible."],
    specs: [["Herramientas", "18: alicates de punta y normales, cortadores de cable reemplazables y de cable duro, crimpadora eléctrica, pelacables, cuchilla 420HC, cuchilla 420HC dentada, sierra, tijeras de muelle, regla de 19 cm, abrelatas, abrebotellas, lima para madera/metal, lima de diamante, destornilladores grande, pequeño y mediano"], ["Peso", "8,5 oz (241 g)"], ["Longitud cerrada", "10,16 cm"], ["Longitud abierta", "15,88 cm"], ["Materiales", "Marco de acero inoxidable 420; herramientas de acero inoxidable; acabado óxido negro en cuchilla y marco"], ["Garantía", "25 años"], ["Fabricación", "Portland, Oregón (EE. UU.), con algunas piezas de origen global"]],
    source: { url: "https://int.leatherman.com/products/wave", label: "Leatherman, Wave+", checked: CHECKED },
    missing: ["Longitud de las cuchillas.", "Dureza de las herramientas."],
    sections: [
      { h: "Una caja de herramientas plegada", p: [
        "La Wave+ no compite con las navajas: compite con llevar un pequeño alicate, un destornillador y unas tijeras. Reúne 18 herramientas, entre ellas alicates de punta y normales, dos cortadores de cable reemplazables, crimpadora y pelacables. Es una herramienta para arreglar cosas, y la cuchilla es una más.",
        "Los datos oficiales de peso y longitud son claros: 241 g y 10,16 cm cerrada, 15,88 cm abierta. Es un objeto que se nota en el bolsillo y en el cinturón."] },
      { h: "El coste en peso", p: [
        "Con 13,4 g por herramienta, la Wave+ es la multiherramienta más pesada por función de las tres que hemos verificado, y también la que tiene los alicates. La cifra no es un defecto: para apretar un tornillo grande o cortar alambre, el peso es lo que da potencia. Si no vas a usar los alicates, estás llevando 180 g de más respecto a una Spartan (59 g).",
        "La decisión es práctica: llévala cuando el viaje incluya mecánica, cuerda de metal, reparación de equipo o vehículo, y déjala cuando solo vayas a cortar."] },
      { h: "Materiales y garantía", p: [
        "El marco es de acero inoxidable 420 y las herramientas son de acero inoxidable con acabado óxido negro en cuchilla y marco. El fabricante concede una garantía de 25 años y declara que fabrica en Portland, Oregón, con algunas piezas de origen global. Es un dato útil para quien espera que una herramienta dure décadas.",
        "La página oficial no publica la longitud de la cuchilla ni la dureza de las herramientas, por lo que no las damos."] },
      { h: "Uso y normativa", p: [
        "Las multiherramientas con cuchilla se consideran, a efectos de transporte, un objeto con filo. Qué se puede llevar y dónde depende de la normativa y del contexto; consulta la guía de normativa antes de viajar con ella. No afirmamos que sea legal en cualquier circunstancia."] },
    ],
    calc: [
      { label: "Gramos por herramienta", value: "13,4 g", how: "241 g / 18 herramientas" },
      { label: "Peso frente a la Spartan", value: "4,1 veces", how: "241 g / 59 g" },
    ],
    cmp: { grams: 241, key: ["Herramientas", "18, con alicates"] },
    limits: ["Es pesada para quien solo quiere cortar.", "Longitud de cuchilla no publicada.", "No hemos probado esta herramienta: los datos son del fabricante."],
    alternatives: [{ slug: "victorinox-huntsman", why: "Más ligera, con sierra y tijeras pero sin alicates." }, { slug: "victorinox-spartan", why: "La opción mínima de 59 g." }, { slug: "opinel-n8-inox", why: "Una sola hoja, sin peso añadido." }],
    guides: ["hiking-knife", "survival-kit", "law"],
    tool: "knife-checker", legal: true,
    updated: CHECKED,
  },
];
