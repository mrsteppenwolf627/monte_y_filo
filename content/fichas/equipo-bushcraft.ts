import type { Ficha } from "./types";

const CHECKED = "2026-12-20";

/** Equipo de bushcraft: hachas, mochilas, fuego y agua. */
export const EQUIPO_BUSHCRAFT: Ficha[] = [
  {
    slug: "gransfors-bruk-small-forest-axe",
    cluster: "equipamiento-bushcraft", sub: "hachas-y-sierras",
    brand: "Gränsfors Bruk", name: "Small Forest Axe",
    query: "Gransfors Bruk Small Forest Axe",
    title: "Gränsfors Small Forest Axe: datos oficiales y para quién es",
    description: "Ficha del Gränsfors Bruk Small Forest Axe: hacha forjada a mano de 1 kg y 50 cm con mango de nogal americano y funda de cuero. Datos oficiales y límites.",
    answer: "El Gränsfors Small Forest Axe es un hacha forjada a mano en Suecia, de 1 kg y 50 cm, con mango de nogal americano (hickory) y funda de cuero vegetal incluida. Es una herramienta de uso con las dos manos, más grande que un hacha de mano.",
    forWho: ["Quien ya sabe usar y mantener un hacha y quiere una de calidad artesanal.", "Quien trabaja con leña de cierto grosor en un campamento fijo.", "Quien valora una herramienta que se repara y dura décadas."],
    notFor: ["Quien busca el hacha más ligera para la mochila: 1 kg es mucho para ir andando.", "Quien no se siente cómodo con una herramienta de filo largo y sin práctica previa."],
    specs: [["Peso", "1 kg"], ["Longitud", "50 cm (la página no aclara si es la total o la del mango)"], ["Mango", "Nogal americano (hickory)"], ["Funda", "Funda de cuero curtido vegetal, incluida"], ["Fabricación", "Suecia, hacha forjada a mano; el fabricante cita «forjado a mano desde 1902»"]],
    source: { url: "https://www.gransforsbruk.com/en/p/small-forest-axe", label: "Gränsfors Bruk, Small Forest Axe", checked: CHECKED },
    missing: ["Peso de la cabeza y ancho del filo.", "Longitud del mango frente a la total.", "Grado del acero."],
    sections: [
      { h: "Qué clase de hacha es", p: [
        "Por su nombre y por su tamaño, es un hacha de bosque de talla pequeña: más corta y ligera que un hacha de tala completa, pero más grande que un hacha de mano. Con un kilo y 50 cm, se maneja con las dos manos y permite trabajar leña de grosor medio y preparar maderas para un refugio.",
        "El fabricante describe sus hachas como forjadas a mano en Suecia desde 1902. No es un detalle de marketing menor: la forja a mano explica el nivel de precio y la expectativa de durabilidad, pero no sustituye al criterio de uso."] },
      { h: "El peso importa", p: [
        "Un kilo es el peso de la cabeza y el mango juntos. Frente a una sierra plegable, que pesa una fracción, es un peso considerable para una caminata. Esta hacha tiene sentido en un campamento donde el equipaje llega en coche, en un refugio fijo o en una salida donde el trabajo con madera es el objetivo.",
        "Si el criterio es ligereza, en el directorio hay hachas de mano y sierras plegables que pesan mucho menos."] },
      { h: "Mango y funda", p: [
        "El mango de nogal americano es una madera dura y elástica que absorbe bien los golpes, y suele usarse en hachas de calidad. La funda de cuero curtido vegetal viene incluida. Tanto una como otra piden cuidado: el mango se protege con aceite de linaza y la funda se mantiene seca. Un hacha con mango y filo cuidados es una herramienta para toda la vida.",
        "La página oficial no publica el peso de la cabeza ni el ancho del filo, datos que condicionan el uso. No los damos de memoria."] },
      { h: "Seguridad y normativa", p: [
        "Un hacha exige espacio libre alrededor, una posición estable y guantes si se parte madera a pulso. Antes de cortar madera viva en el monte, confirma que está permitido en esa zona: en muchos espacios protegidos no lo está. La guía del hacha y la de bushcraft para principiantes detallan estas precauciones."] },
    ],
    calc: [
      { label: "Peso", value: "1 kg", how: "dato del fabricante" },
      { label: "Peso frente al Becker BK2", value: "2,2 veces", how: "1.000 g / 453,6 g" },
    ],
    cmp: { grams: 1000, key: ["Largo", "50 cm; mango de hickory"] },
    limits: ["Pesada para ir andando.", "Peso de la cabeza y ancho del filo no publicados.", "No hemos probado esta hacha: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-garberg", why: "Si buscas partir leña fina con un cuchillo de espiga completa." }, { slug: "ka-bar-becker-bk2", why: "Una herramienta de hoja muy gruesa que pesa menos de medio kilo." }],
    guides: ["bushcraft-axe", "beginners"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "osprey-atmos-ag-65",
    cluster: "equipamiento-bushcraft", sub: "mochilas",
    brand: "Osprey", name: "Atmos AG 65", mpn: "Atmos AG 65 (hombre)",
    query: "Osprey Atmos AG 65",
    title: "Osprey Atmos AG 65: 65 L, 2,09 kg, datos y alternativas",
    description: "Ficha de la mochila Osprey Atmos AG 65: 65 L y 2,09 kg en S/M, 68 L y 2,18 kg en L/XL, carga de 14–18 kg y espalda AntiGravity. Datos oficiales.",
    answer: "La Osprey Atmos AG 65 es una mochila de travesía de 65 L (S/M) o 68 L (L/XL), de 2,09 kg o 2,18 kg, con chasis AntiGravity y una carga recomendada de 14–18 kg. Es una mochila para varios días, no para una salida de un día.",
    forWho: ["Travesías de varios días con tienda, saco y comida.", "Quien lleva entre 14 y 18 kg y quiere un reparto cómodo.", "Quien valora tener cubierta de lluvia integrada."],
    notFor: ["Salidas de un día: es demasiada mochila.", "Quien busca la mochila más ligera posible."],
    specs: [["Volumen", "S/M 65 L; L/XL 68 L"], ["Peso", "S/M 2,092 kg; L/XL 2,18 kg"], ["Dimensiones", "S/M 83 × 39 × 36 cm; L/XL 88 × 39 × 36 cm"], ["Rango de torso (S/M)", "43–52 cm"], ["Carga recomendada", "14–18 kg"], ["Materiales", "Nailon reciclado de 210D en panal con DWR sin PFC/PFAS; fondo de nailon reciclado de 500D"], ["Chasis", "Marco periférico de 4 mm con recubrimiento en polvo (AntiGravity)"], ["Características", "Cubierta de lluvia integrada, acceso lateral con cremallera curva, tapa flotante, compartimento para saco, bolsillo de hidratación, soporte para bastones y piolets"]],
    source: { url: "https://www.osprey.com/eu/osprey-atmos-ag-65-s22", label: "Osprey, Atmos AG 65", checked: CHECKED },
    missing: ["La longitud de espalda por separado: solo publica el rango de torso."],
    sections: [
      { h: "Para qué carga está pensada", p: [
        "La página oficial indica una carga recomendada de 14 a 18 kg. Eso sitúa a la mochila en la travesía de varios días con tienda, saco, hornillo y comida, pero no en la expedición de carga pesada. Si tus cálculos con la herramienta de peso de mochila superan ese rango, necesitas una más grande o reducir el equipo.",
        "El peso de la mochila vacía es de 2,092 kg en S/M, lo que da 32,2 g por litro de capacidad. Con la Deuter Futura 32 (42,2 g/L) la cuenta sale mucho mejor, pero compara dos mochilas de propósito distinto."] },
      { h: "El chasis y la espalda", p: [
        "El chasis AntiGravity es un marco periférico de 4 mm con recubrimiento en polvo que sostiene la mochila alejada de la espalda y reparte el peso. Es una solución de espalda tensada, con ventilación entre el cuerpo y la mochila. El fabricante publica un rango de torso de 43 a 52 cm para la talla S/M; mídete la espalda antes de pedir.",
        "La talla es la que decide si el reparto de peso funciona."] },
      { h: "Acceso y organización", p: [
        "Tiene acceso lateral con cremallera curva en ambos lados, tapa flotante con puntos de amarre, compartimento para el saco con cremallera, bolsillo para depósito de hidratación y sujeciones para bastones y piolets. La cubierta de lluvia integrada evita comprar una aparte, aunque no reemplaza una bolsa impermeable para el saco.",
        "Los materiales son nailon reciclado de 210D con tratamiento DWR sin PFC/PFAS en el cuerpo y de 500D en el fondo, según la ficha oficial."] },
      { h: "Qué falta", p: [
        "La página no publica la longitud de espalda, solo el rango de torso. Tampoco hay datos de resistencia a la lluvia más allá de la cubierta incluida. Antes de pagar por una 65 L, calcula tu equipo con la herramienta de peso de mochila: las guías del sitio sitúan entre 40 y 60 L las salidas con noche fuera."] },
    ],
    calc: [
      { label: "Peso por litro (S/M)", value: "32,2 g/L", how: "2.092 g / 65 L" },
      { label: "Carga útil frente a peso de mochila", value: "6,7 a 8,6 veces", how: "14–18 kg frente a 2,092 kg" },
    ],
    cmp: { grams: 2092, key: ["Volumen y carga", "65 L (S/M); 14–18 kg"] },
    limits: ["Es pesada para quien busca ligereza.", "Longitud de espalda no publicada.", "No hemos probado esta mochila: los datos son del fabricante."],
    alternatives: [{ slug: "deuter-futura-32", why: "Mochila de 32 L para una o dos jornadas." }, { slug: "msr-pocketrocket-2", why: "Un hornillo de 73 g para completar el equipo." }, { slug: "dd-tarp-3x3", why: "Un refugio ligero para llevar dentro." }],
    guides: ["pack-list", "beginners"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "deuter-futura-32",
    cluster: "equipamiento-bushcraft", sub: "mochilas",
    productIds: ["deuter-futura"],
    brand: "Deuter", name: "Futura 32", mpn: "Futura 32",
    query: "Deuter Futura 32",
    title: "Deuter Futura 32: 32 L, 1,35 kg, carga y alternativas",
    description: "Ficha de la mochila Deuter Futura 32: 32 L, 1.350 g, espalda AIRCOMFORT y carga recomendada de 4–8 kg. Datos oficiales, límites y alternativas.",
    answer: "La Deuter Futura 32 es una mochila de senderismo de 32 L y 1.350 g, con espalda ventilada AIRCOMFORT y una carga recomendada de 4 a 8 kg. Es para una jornada o una noche ligera.",
    forWho: ["Rutas de uno o dos días con poco equipo.", "Quien suda mucho en la espalda y quiere ventilación.", "Quien lleva entre 4 y 8 kg."],
    notFor: ["Travesías de varios días con tienda y saco.", "Quien carga más de 8 kg: el fabricante no la recomienda."],
    specs: [["Volumen", "32 L"], ["Peso", "1.350 g"], ["Dimensiones", "66 × 30 × 23 cm (alto × ancho × fondo)"], ["Carga recomendada", "4–8 kg"], ["Longitud de espalda", "44–54 cm"], ["Altura del usuario", "170–195 cm"], ["Sistema de espalda", "AIRCOMFORT, con armazón flexible de acero de muelle y espacio de ventilación entre la malla y la espalda"], ["Material", "210D REC PA X-GRID (poliamida de 210 deniers)"], ["Características", "Ajuste de aleta de cadera Pull-Forward, tirantes ActiveFit, cubierta de lluvia, compatible con depósito de hasta 3 L, sujeciones para piolet y bastones"]],
    source: { url: "https://www.deuter.com/es-en/futura-32/4046051185309", label: "Deuter, Futura 32", checked: CHECKED },
    missing: ["Carga máxima e impermeabilidad más allá de la cubierta de lluvia."],
    sections: [
      { h: "Una mochila para el día", p: [
        "Con 32 L y una carga recomendada de 4 a 8 kg, la Futura 32 está pensada para salir con agua, comida, ropa de abrigo y poco más. Es el rango de las rutas de un día en montaña o de una noche muy ligera con material compacto.",
        "Su peso, 1.350 g, da 42,2 g por litro: es más pesada por litro que la Osprey Atmos AG 65 (32,2 g/L). Es normal que una mochila pequeña con espalda tensada tenga más peso por litro que una grande."] },
      { h: "La espalda ventilada", p: [
        "AIRCOMFORT es el nombre que Deuter da a su sistema de espalda tensada: la malla de la espalda queda separada del cuerpo de la mochila por un armazón flexible de acero de muelle. El resultado es un espacio de aire que se agradece cuando se suda. A cambio, la mochila queda un poco más alejada de la espalda, y la carga se sentirá algo más hacia atrás.",
        "El fabricante da un rango de longitud de espalda de 44 a 54 cm y una altura de 170 a 195 cm. Si estás fuera de esas medidas, prueba el modelo antes de comprar."] },
      { h: "Qué incluye y qué no", p: [
        "Lleva cubierta de lluvia, compatibilidad con depósito de hasta 3 L, tirantes ActiveFit y ajuste de aleta de cadera Pull-Forward. Hay sujeciones para piolet y bastones. El material es poliamida de 210D con estructura X-GRID.",
        "La página incluye la carga recomendada pero no una carga máxima, y no hay datos de impermeabilidad más allá de la cubierta. Usa una bolsa estanca para lo que no deba mojarse."] },
      { h: "Cuándo no es la mochila", p: [
        "Si tu lista de equipo incluye tienda, saco, hornillo y comida de dos jornadas, la herramienta de peso de mochila te dirá que superas los 8 kg y necesitas más volumen. En ese caso, la Atmos AG 65 de nuestro lote es de otra liga. Si tu salida es de un día y llevas poco, 32 L es un tamaño que no empuja a llevar cosas de más."] },
    ],
    calc: [
      { label: "Peso por litro", value: "42,2 g/L", how: "1.350 g / 32 L" },
      { label: "Carga útil frente a peso de mochila", value: "3,0 a 5,9 veces", how: "4–8 kg frente a 1,35 kg" },
    ],
    cmp: { grams: 1350, key: ["Volumen y carga", "32 L; 4–8 kg"] },
    limits: ["No es para travesías de varios días.", "No publica carga máxima ni impermeabilidad.", "No hemos probado esta mochila: los datos son del fabricante."],
    alternatives: [{ slug: "osprey-atmos-ag-65", why: "Para travesías de varios días." }, { slug: "victorinox-huntsman", why: "Una navaja suiza para el bolsillo del cinturón." }, { slug: "lifestraw-personal", why: "Un filtro de 46 g para la jornada." }],
    guides: ["pack-list", "survival-kit"],
    tool: "pack-weight",
    updated: CHECKED,
  },
  {
    slug: "light-my-fire-swedish-firesteel-army",
    cluster: "equipamiento-bushcraft", sub: "fuego",
    productIds: ["light-my-fire-firesteel"],
    brand: "Light My Fire", name: "Swedish FireSteel Army 2in1",
    query: "Light My Fire Swedish FireSteel Army",
    title: "Light My Fire FireSteel Army: 12.000 chispas y límites",
    description: "Ficha del Light My Fire Swedish FireSteel Army 2in1: hasta 12.000 chispas a 2.980 °C, silbato de 120 dB y hecho en Suecia. Datos oficiales y límites.",
    answer: "El Light My Fire Swedish FireSteel Army 2in1 es una barra de ferrocerio de aleación de magnesio con rascador y silbato de 120 dB incorporado, de hasta 12.000 chispas a unos 2.980 °C. Sirve como método de reserva, no como único método de fuego.",
    forWho: ["Quien aprende a encender con chispa y quiere un ferrocerio de marca conocida.", "Quien quiere un método de reserva que funciona mojado.", "Quien valora el silbato integrado."],
    notFor: ["Quien necesita un método sin práctica previa: encender con chispa requiere yesca bien preparada.", "Quien solo lleva un método de encendido."],
    specs: [["Chispas", "Hasta 12.000 golpes"], ["Temperatura de la chispa", "2.980 °C (5.400 °F)"], ["Material", "Aleación de magnesio"], ["Mangos", "Plásticos de origen biológico"], ["Silbato", "Integrado, 120 dB"], ["Resistencia", "Impermeable, funciona mojado y con viento"], ["Colores", "Naranja óxido, negro pizarra, coco"], ["Fabricación", "Suecia"]],
    source: { url: "https://lightmyfire.com/products/swedish-firesteel-army-2in1", label: "Light My Fire, Swedish FireSteel army 2in1", checked: CHECKED },
    missing: ["Dimensiones y peso: la página no los publica.", "La lista de piezas incluidas es solo una imagen."],
    sections: [
      { h: "Un ferrocerio por su silbato", p: [
        "La barra del Army 2in1 comparte la idea de todos los ferrocerios: un golpe con el rascador desprende chispas muy calientes de una aleación de magnesio. Lo que añade esta versión es un silbato de 120 dB integrado, una pieza que en una salida de monte puede servir para pedir ayuda.",
        "El fabricante habla de hasta 12.000 chispas y de 2.980 °C de temperatura de chispa. Son cifras suyas; la temperatura de la chispa es lo que prende la yesca, pero el éxito depende sobre todo de la yesca."] },
      { h: "Funciona mojado, pero la yesca no", p: [
        "La barra funciona con agua o viento porque la chispa no depende de combustible. La yesca sí: para encender con ferrocerio necesitas un material seco y muy fino, como yesca preparada, fibras de cuerda deshechas o virutas finas de madera. Practicar con yesca real antes de salir es parte del método; la guía del ferrocerio lo explica.",
        "Un ferrocerio da una base de seguridad, no una solución. Lleva siempre un segundo método, como un mechero o cerillas de tormenta."] },
      { h: "Lo que la ficha no publica", p: [
        "La página no da dimensiones ni peso, ni siquiera una lista de contenido en texto, solo en imagen. No inventamos esas cifras. Si necesitas saber el tamaño para tu kit, mira la barra al comprarla o mídela al recibirla.",
        "Sí publica los materiales: aleación de magnesio para la barra y plásticos de origen biológico para los mangos, y que se fabrica en Suecia."] },
      { h: "Normativa de fuego", p: [
        "Encender fuego en el monte está regulado y en muchas épocas y zonas está prohibido. Antes de encender nada, consulta las normas de la zona; la guía de fuego del sitio explica cómo hacerlo con seguridad y dónde está permitido."] },
    ],
    calc: [
      { label: "Chispas por barra", value: "12.000", how: "dato del fabricante" },
      { label: "Datos físicos no publicados", value: "2 (peso y dimensiones)", how: "revisión de la página oficial el 2026-12-20" },
    ],
    cmp: { key: ["Chispas", "Hasta 12.000; silbato de 120 dB"] },
    limits: ["Sin yesca preparada no enciende.", "Peso y tamaño no publicados.", "No hemos probado este ferrocerio: los datos son del fabricante."],
    alternatives: [{ slug: "morakniv-garberg", why: "Su espiga expuesta sirve para rascar un ferrocerio, según el fabricante." }, { slug: "morakniv-bushcraft-black", why: "El fabricante indica que es compatible con ferrocerio." }, { slug: "deuter-futura-32", why: "Mochila de día para incluirlo en el kit." }],
    guides: ["ferro", "fire", "fire-no-lighter"],
    updated: CHECKED,
  },
  {
    slug: "lifestraw-personal",
    cluster: "equipamiento-bushcraft", sub: "agua",
    productIds: ["lifestraw"],
    brand: "LifeStraw", name: "Personal",
    query: "LifeStraw Personal filtro de agua",
    title: "LifeStraw Personal: 46 g, 4.000 L y lo que no filtra",
    description: "Ficha del LifeStraw Personal: 46 g, 0,2 micras, hasta 4.000 L, filtra bacterias, parásitos y microplásticos. Qué no dice el fabricante sobre virus y químicos.",
    answer: "El LifeStraw Personal es un filtro tipo pajita de 46 g, 22,9 × 2,5 cm y 0,2 micras, con una vida de hasta 4.000 L. La página del fabricante habla de bacterias, parásitos y microplásticos, y no de virus ni de productos químicos.",
    forWho: ["Quien quiere un filtro de reserva muy ligero para el botiquín o la mochila.", "Beber directamente de una fuente de agua dulce con riesgo de bacterias y parásitos.", "Rutas en las que el filtro es un seguro más, no el sistema principal."],
    notFor: ["Quien necesita eliminar virus o productos químicos: la página no lo afirma.", "Quien quiere llenar recipientes o filtrar para varias personas.", "Agua con sedimento muy denso."],
    specs: [["Peso", "46 g (1,6 oz)"], ["Dimensiones", "22,9 × 2,5 cm"], ["Vida útil", "Hasta 4.000 L (1.000 galones)"], ["Tamaño de poro", "0,2 micras"], ["Elimina", "99,999999 % de bacterias; 99,999 % de parásitos; 99,999 % de microplásticos, tierra, arena y turbidez"], ["Filtra, según la página", "Cryptosporidium, Giardia, E. coli y microplásticos"], ["Sobre químicos", "La página indica que los filtros LifeStraw «no están diseñados para eliminar eficazmente todos los contaminantes químicos»"]],
    source: { url: "https://lifestraw.com/products/lifestraw", label: "LifeStraw, Personal Water Filter", checked: CHECKED },
    missing: ["La página no dice que elimine virus ni indica un caudal.", "La respuesta sobre pesticidas se remite a una página de comparación."],
    sections: [
      { h: "Qué hace y qué no", p: [
        "El LifeStraw Personal es un filtro de fibra hueca con poros de 0,2 micras. El fabricante cita bacterias (99,999999 %), parásitos (99,999 %) y microplásticos, y lo presenta como filtro para Cryptosporidium, Giardia y E. coli. Sobre virus, la página del producto no afirma nada; la propia web tiene una colección aparte de filtros de virus.",
        "Eso es lo que importa: el tamaño de poro de 0,2 micras es adecuado para bacterias y protozoos, y no para virus, que son mucho más pequeños. Quien necesite tratar un agua con riesgo viral debe mirar otro método, como la ebullición o un purificador específico."] },
      { h: "46 gramos para 4.000 litros", p: [
        "Con 46 g y 4.000 L de vida útil, el LifeStraw ofrece unos 87 litros filtrados por cada gramo de filtro. Es un cálculo nuestro con los datos del fabricante, y esa vida útil depende de la calidad del agua: con agua turbia la capacidad real será menor.",
        "La longitud de 22,9 cm lo hace fácil de llevar en el bolsillo de la mochila o en el botiquín."] },
      { h: "Para qué sirve, para qué no", p: [
        "Se bebe directamente de la fuente, sin recipiente, como una pajita. Eso lo hace perfecto para emergencias y para saciar la sed junto a un arroyo, y poco práctico para cocinar o para llenar botellas. El fabricante no publica el caudal de filtrado.",
        "Si el agua está claramente contaminada, con residuos agrícolas o industriales, la propia página advierte que los filtros no están diseñados para eliminar todos los contaminantes químicos. Elige otra fuente."] },
      { h: "Cuidado del filtro", p: [
        "Un filtro de fibra hueca no debe congelarse mojado, porque el hielo puede dañar las fibras. Almacénalo seco y sigue las instrucciones del fabricante para soplarlo y limpiarlo. La guía de agua en la montaña recoge qué llevar y cómo tratar el agua con más detalle."] },
    ],
    calc: [
      { label: "Litros filtrados por gramo", value: "87 L/g", how: "4.000 L / 46 g" },
      { label: "Peso frente a una Deuter Futura 32 vacía", value: "3,4 %", how: "46 g / 1.350 g" },
    ],
    cmp: { grams: 46, key: ["Poro y vida útil", "0,2 micras; hasta 4.000 L"] },
    limits: ["No se afirma que quite virus ni químicos.", "No publica caudal.", "No hemos probado este filtro: los datos son del fabricante."],
    alternatives: [{ slug: "deuter-futura-32", why: "Mochila de día en la que cabe." }, { slug: "msr-pocketrocket-2", why: "Hervir agua es la alternativa para los virus." }, { slug: "victorinox-huntsman", why: "Otra herramienta de bolsillo para el kit." }],
    guides: ["water", "survival-kit"],
    updated: CHECKED,
  },
];
