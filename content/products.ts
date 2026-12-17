import type { ClusterId } from "./clusters";

/**
 * Directorios de afiliados. Regla: sin precios, fotos ni puntuaciones de Amazon, y sin decir que se ha probado nada.
 * El enlace abre la búsqueda del modelo en amazon.es; si se rellena `asin`, va a la ficha exacta.
 */
export interface Product {
  id: string;
  name: string;
  query: string;
  asin?: string;
  what: string;
  forWho: string;
  check: string;
  /** Solo en fichas contrastadas con el fabricante. */
  maker?: { url: string; checked: string; verification: "official" | "pending"; specs: [string, string][] };
  type?: "fixed" | "folding";
  steelKind?: "carbon" | "stainless";
}
export interface Directory { id: string; cluster: ClusterId; sub: string; title: string; description: string; intro: string; howTo: string[]; items: Product[] }
const p = (id: string, name: string, what: string, forWho: string, check: string, extra: Partial<Product> = {}): Product => ({ id, name, query: name, what, forWho, check, ...extra });

export const DIRECTORIES: Directory[] = [
  {
    id: "cuchillos-de-bushcraft", cluster: "cuchillos", sub: "bushcraft-y-monte",
    title: "Cuchillos de bushcraft: modelos para mirar", description: "Selección de cuchillos de hoja fija para bushcraft y monte, con para quién encaja cada uno y qué comprobar antes de comprar.",
    intro: "Cuchillos de hoja fija conocidos para trabajo de campamento. No es una clasificación ni los hemos probado: explicamos en qué se diferencian.",
    howTo: ["Hoja de unos 9 a 11 cm para controlar la talla.", "Bisel scandi si vas a trabajar madera y afilar en el campo.", "Funda que sujete bien el cuchillo boca abajo."],
    items: [
      p("morakniv-companion-heavyduty", "Morakniv Companion HeavyDuty", "Cuchillo de hoja fija sueco, de hoja gruesa dentro de la gama Companion, con mango engomado y funda de plástico.", "Quien empieza y quiere un cuchillo de trabajo sin gastar mucho.", "Que sea la versión de acero que quieres: la hay al carbono y la versión C no es igual que la S.", { type: "fixed", steelKind: "carbon", maker: { url: "https://morakniv.se/en/product/companion-hd-knife-carbon-steel/", checked: "2026-12-17", verification: "pending", specs: [["Acero", "Carbono"], ["Hoja", "Fija"]] } }),
      p("morakniv-garberg", "Morakniv Garberg", "Cuchillo de hoja fija con espiga completa, el modelo robusto de Morakniv.", "Quien va a golpear la hoja para partir leña fina (batoning).", "La versión (carbono o inoxidable) y qué funda incluye.", { type: "fixed" }),
      p("joker-nomad", "Joker Nómada", "Cuchillo de hoja fija de un fabricante de Albacete, pensado para bushcraft.", "Quien prefiere fabricación española y mango de madera o micarta.", "Tipo de bisel, material del mango y acero de la versión concreta.", { query: "cuchillo Joker Nomad bushcraft", type: "fixed" }),
      p("condor-bushlore", "Condor Bushlore", "Cuchillo de campo de hoja fija y acero al carbono, con funda de cuero.", "Quien quiere un formato clásico de bushcraft.", "El acero al carbono pide secarlo y aceitarlo.", { type: "fixed", steelKind: "carbon" }),
    ],
  },
  {
    id: "cuchillos-de-supervivencia", cluster: "cuchillos", sub: "supervivencia",
    title: "Cuchillos de supervivencia: modelos para mirar", description: "Cuchillos de supervivencia de hoja fija explicados uno a uno: uso, mantenimiento y qué comprobar antes de comprarlos.",
    intro: "Aquí pesa más la robustez que la finura de corte. Lee antes la guía y la normativa.",
    howTo: ["Espiga completa.", "Un solo filo: un puñal de doble filo está prohibido en España.", "Funda segura y que se pueda fijar al equipo."],
    items: [
      p("morakniv-garberg-supervivencia", "Morakniv Garberg", "Hoja fija con espiga completa.", "Uso general exigente con un tamaño manejable.", "Si la versión incluye piedra o pedernal.", { type: "fixed" }),
      p("ka-bar-becker-bk2", "Ka-Bar Becker BK2", "Cuchillo de hoja corta y muy gruesa, con espiga completa.", "Quien quiere una herramienta para trabajo duro y acepta el peso.", "El peso: es un cuchillo pesado para su longitud.", { type: "fixed", steelKind: "carbon" }),
      p("fallkniven-f1", "Fällkniven F1", "Cuchillo sueco compacto de hoja fija, conocido como cuchillo de supervivencia de aviadores.", "Quien busca un cuchillo compacto e inoxidable.", "El tipo de funda de la referencia que compres.", { type: "fixed", steelKind: "stainless" }),
    ],
  },
  {
    id: "navajas", cluster: "cuchillos", sub: "navajas",
    title: "Navajas y multiusos para senderismo", description: "Navajas plegables y multiherramientas para el campo y la comida: en qué se diferencian y qué dice la norma sobre llevarlas.",
    intro: "Para comida, cuerda y pequeñas reparaciones. Las navajas automáticas están prohibidas.",
    howTo: ["Que se pueda abrir y cerrar con seguridad.", "Hoja corta: es suficiente para el uso real.", "Solo las funciones que vayas a usar."],
    items: [
      p("victorinox-huntsman", "Victorinox Huntsman", "Navaja suiza multiusos con sierra para madera y tijeras entre sus funciones.", "Quien quiere una sola herramienta para rutas y acampada.", "La lista de funciones de la referencia exacta.", { type: "folding", steelKind: "stainless", maker: { url: "https://www.victorinox.com/", checked: "2026-12-17", verification: "official", specs: [["Tipo", "Multiusos plegable"], ["Acero", "Inoxidable"]] } }),
      p("opinel-n8-carbono", "Opinel N°08 Carbono", "Navaja francesa sencilla, con mango de madera y virola giratoria de bloqueo.", "Comida y uso ligero con muy poco peso.", "La madera se hincha con la humedad y el acero al carbono se mancha si no se seca.", { type: "folding", steelKind: "carbon", maker: { url: "https://www.opinel.com/", checked: "2026-12-17", verification: "official", specs: [["Tipo", "Plegable con bloqueo"], ["Acero", "Carbono"]] } }),
      p("leatherman-wave", "Leatherman Wave+", "Multiherramienta con alicates, hojas y destornilladores.", "Quien necesita alicates además de filo.", "El peso frente a una navaja simple.", { type: "folding" }),
    ],
  },
  {
    id: "cuchillos-de-cocina", cluster: "cuchillos", sub: "cocina",
    title: "Cuchillos de cocina: opciones para mirar", description: "Cuchillo cebollero, santoku japonés, jamonero y juegos de cocina: para qué sirve cada uno y qué revisar antes de comprar.",
    intro: "Con un cebollero, una puntilla y un cuchillo de sierra se cocina casi todo. El resto depende de lo que cortes.",
    howTo: ["Mango cómodo antes que un juego grande.", "Un acero que puedas afilar.", "No meterlos en el lavavajillas."],
    items: [
      p("arcos-cebollero", "Arcos cuchillo cebollero", "Cuchillo de chef del fabricante de Albacete Arcos, en varias series.", "La primera compra para una cocina.", "La longitud de hoja y la serie."),
      p("santoku-japones", "Cuchillo santoku japonés", "Cuchillo japonés polivalente de punta redondeada para verdura, carne y pescado.", "Quien corta mucha verdura y prefiere hoja más corta.", "El acero y la dureza: los muy duros se mellan con huesos o congelados."),
      p("cuchillo-jamonero", "Arcos cuchillo jamonero", "Cuchillo largo, estrecho y flexible para lonchear.", "Cortar jamón en casa.", "Que se venda con chaira si quieres repasar el filo.", { query: "Arcos cuchillo jamonero" }),
      p("juego-tres-claveles", "Tres Claveles juego de cuchillos de cocina", "Juegos de varios cuchillos de un fabricante español.", "Equipar una cocina de una vez.", "Cuántos de las piezas vas a usar de verdad."),
    ],
  },
  {
    id: "piedras-y-afiladores", cluster: "cuchillos", sub: "aceros-y-afilado",
    title: "Piedras de afilar y afiladores", description: "Piedras de agua, diamante, asentador y chaira: qué hace cada herramienta de afilado y cuál comprar primero.",
    intro: "Con una piedra de grano medio se mantiene casi cualquier cuchillo.",
    howTo: ["Grano medio (alrededor de 1000) para empezar.", "Asentador para acabar el filo.", "La chaira endereza el filo, no lo rehace."],
    items: [
      p("piedra-agua-1000-6000", "Piedra de afilar al agua 1000/6000", "Piedra de doble grano que se usa mojada.", "Primera piedra para casa.", "Que traiga base que no resbale."),
      p("fallkniven-dc4", "Fällkniven DC4", "Piedra de bolsillo con una cara de diamante y otra cerámica.", "Repasar el filo en el monte.", "Que el tamaño te permita recorrer toda la hoja."),
      p("asentador-cuero", "Asentador de cuero para afilar", "Tira de cuero, con o sin pasta, para pulir el filo.", "Mantener filos scandi.", "Si incluye pasta de pulir."),
    ],
  },
  {
    id: "mochilas-de-montana", cluster: "equipamiento-bushcraft", sub: "mochilas",
    title: "Mochilas de montaña: modelos para mirar", description: "Mochilas de montaña de marcas conocidas para salidas de un día y de fin de semana, y cómo elegir capacidad y ajuste.",
    intro: "La mejor mochila es la que ajusta a tu espalda. Pruébala cargada si puedes.",
    howTo: ["20 a 30 litros para un día.", "40 a 60 litros con noche fuera.", "Cinturón que apoye el peso en la cadera."],
    items: [
      p("osprey-talon-22", "Osprey Talon 22", "Mochila ligera de día de unos 22 litros.", "Rutas de un día.", "La talla de espalda."),
      p("deuter-futura", "Deuter Futura", "Gama de mochilas de senderismo con espalda ventilada.", "Quien suda mucho en la espalda.", "Los litros de la versión concreta."),
      p("mil-tec-assault", "Mil-Tec US Assault Pack", "Mochila de estilo militar con cintas para añadir bolsillos.", "Uso de campamento y trabajo duro.", "El ajuste lumbar es básico."),
    ],
  },
  {
    id: "hachas-y-sierras", cluster: "equipamiento-bushcraft", sub: "hachas-y-sierras",
    title: "Hachas y sierras plegables", description: "Hachas de mano y sierras plegables para bushcraft: cuál usar para cada trabajo y con qué medidas de seguridad.",
    intro: "Para ramas y leña fina, una sierra plegable suele bastar y es más segura que un hacha.",
    howTo: ["Funda para el filo siempre.", "Hacha pequeña solo con sitio libre alrededor.", "Corta únicamente donde esté permitido."],
    items: [
      p("bahco-laplander", "Bahco Laplander", "Sierra plegable compacta para madera.", "La primera sierra de casi cualquier mochila.", "Que el bloqueo cierre bien."),
      p("silky-pocketboy", "Silky Pocketboy", "Sierra plegable japonesa de corte al tirar.", "Cortes limpios y rápidos.", "El tamaño de diente."),
      p("fiskars-x5", "Fiskars X5", "Hacha de mano pequeña con mango sintético.", "Partir leña pequeña.", "Que incluya funda."),
      p("gransfors-wildlife", "Gränsfors hacha Wildlife", "Hacha de mano sueca forjada, con mango de madera.", "Quien ya sabe usar y mantener un hacha.", "El cuidado del mango y del filo.", { query: "Gransfors Bruk Wildlife Hatchet" }),
    ],
  },
  {
    id: "material-de-fuego", cluster: "equipamiento-bushcraft", sub: "fuego",
    title: "Material para encender fuego: modelos para mirar", description: "Ferrocerio, cerillas de tormenta y yesca preparada: qué llevar para encender y por qué conviene tener dos métodos.",
    intro: "Lleva siempre dos formas de encender y comprueba si en tu zona se puede hacer fuego.",
    howTo: ["Un mechero como método principal.", "Ferrocerio o cerillas de reserva.", "Yesca seca en bolsa estanca."],
    items: [
      p("light-my-fire-firesteel", "Light My Fire FireSteel", "Barra de ferrocerio con rascador.", "Aprender a encender con chispa.", "El tamaño: las barras largas se manejan mejor."),
      p("uco-stormproof", "UCO cerillas de tormenta", "Cerillas largas que arden con viento, en estuche.", "Reserva en el botiquín.", "Que incluya raspador de repuesto."),
    ],
  },
  {
    id: "filtros-de-agua", cluster: "equipamiento-bushcraft", sub: "agua",
    title: "Filtros de agua portátiles", description: "Filtros de agua para senderismo: qué eliminan, qué no eliminan y cómo mantenerlos para que sigan funcionando.",
    intro: "Un filtro de fibra hueca no elimina virus ni productos químicos. Lee las instrucciones del fabricante.",
    howTo: ["Elige la fuente más limpia.", "No dejes que el filtro húmedo se congele.", "Ten un método de reserva."],
    items: [
      p("sawyer-mini", "Sawyer Mini", "Filtro pequeño de fibra hueca que se enrosca a una bolsa o botella.", "Llevar poco peso.", "Que incluya la jeringa de limpieza."),
      p("lifestraw", "LifeStraw Personal", "Filtro tipo pajita para beber directamente.", "Reserva de emergencia.", "No sirve para llenar recipientes."),
    ],
  },
  {
    id: "tiendas-de-campana", cluster: "equipamiento-acampada", sub: "tiendas",
    title: "Tiendas de campaña: modelos para mirar", description: "Tiendas de campaña ligeras y familiares: cuántas plazas elegir, peso, montaje y qué revisar antes de comprar.",
    intro: "Las plazas indicadas suelen ir justas: cuenta una más si quieres guardar equipo dentro.",
    howTo: ["Peso, si vas a cargarla andando.", "Doble techo para evitar condensación.", "Columna de agua declarada por el fabricante."],
    items: [
      p("naturehike-cloud-up-2", "Naturehike Cloud Up 2", "Tienda ligera para dos, de montaje con varillas.", "Travesías donde pesa cada gramo.", "El espacio real para dos personas."),
      p("coleman-coastline-3", "Coleman Coastline 3", "Tienda tipo túnel con porche, para camping.", "Acampar en camping con coche.", "Su peso y volumen plegada."),
      p("ferrino-lightent-2", "Ferrino Lightent 2", "Tienda compacta de senderismo para dos.", "Rutas de varios días.", "La altura interior."),
    ],
  },
  {
    id: "sacos-de-dormir", cluster: "equipamiento-acampada", sub: "sacos",
    title: "Sacos de dormir: opciones para mirar", description: "Sacos de dormir de fibra y de plumón: cómo leer la temperatura de confort y cuál encaja según la estación.",
    intro: "Fíjate en la temperatura de confort, no en la extrema.",
    howTo: ["Confort por debajo de la mínima prevista.", "Fibra si hay humedad; plumón si prima el peso.", "Esterilla: sin ella el saco no basta."],
    items: [
      p("deuter-orbit-0", "Deuter Orbit saco 0 grados", "Saco de fibra sintética de la gama Orbit.", "Tres estaciones.", "La temperatura de confort de la talla elegida.", { query: "Deuter Orbit 0 saco de dormir" }),
      p("naturehike-plumon", "Naturehike saco de plumón", "Sacos de plumón compactos en varios rellenos.", "Ir ligero.", "Los gramos de relleno y la temperatura declarada."),
      p("esterilla-thermarest", "Therm-a-Rest Z Lite Sol", "Esterilla plegable de espuma.", "Aislar del suelo sin riesgo de pinchazo.", "El volumen al atarla fuera de la mochila."),
    ],
  },
  {
    id: "hornillos-camping", cluster: "equipamiento-acampada", sub: "hornillos",
    title: "Hornillos de camping: opciones para mirar", description: "Hornillos de gas y de alcohol para acampada: compatibilidad de cartuchos, estabilidad y precauciones de uso.",
    intro: "Comprueba qué cartucho usa cada hornillo y la normativa de fuego de la zona.",
    howTo: ["Cartucho de rosca o perforable: no son intercambiables.", "Cocina siempre fuera de la tienda.", "Cortaviento sin encerrar el cartucho."],
    items: [
      p("msr-pocketrocket-2", "MSR PocketRocket 2", "Hornillo pequeño que se enrosca sobre el cartucho de gas.", "Travesía ligera.", "La estabilidad con ollas anchas."),
      p("campingaz-twister", "Campingaz Twister Plus", "Hornillo de gas compacto para cartuchos Campingaz.", "Quien compra cartuchos en gasolineras y supermercados.", "El tipo de cartucho compatible."),
      p("trangia-27", "Trangia 27", "Cocina de alcohol con ollas y cortaviento.", "Quien quiere un sistema sencillo y estable.", "Cuesta ver la llama de alcohol a la luz del día."),
    ],
  },
  {
    id: "hamacas-y-tarps", cluster: "equipamiento-acampada", sub: "hamacas-y-vivac",
    title: "Hamacas, tarps y fundas de vivac", description: "Hamacas, tarps y fundas de vivac para dormir fuera: en qué se diferencian y qué comprobar de cada uno.",
    intro: "Antes de dormir fuera, confirma que el vivac está permitido en ese lugar y esa fecha.",
    howTo: ["Cinchas anchas para no dañar el árbol.", "Tarp más largo que la hamaca.", "Funda de vivac transpirable."],
    items: [
      p("ticket-to-the-moon", "Ticket to the Moon hamaca", "Hamaca ligera de nailon de paracaídas.", "Descansar o dormir en clima suave.", "Si las cinchas van aparte."),
      p("dd-tarp-3x3", "DD Hammocks Tarp 3x3", "Lona impermeable cuadrada con varios puntos de anclaje.", "Montar refugios distintos con una sola pieza.", "Que incluya cuerdas y piquetas."),
      p("funda-vivac", "Funda de vivac impermeable transpirable", "Cubierta para el saco que protege de viento y rocío.", "Noches sin tienda.", "Que transpire: una funda estanca moja el saco por condensación."),
    ],
  },
];

export const ALL_PRODUCTS = DIRECTORIES.flatMap((d) => d.items.map((item) => ({ ...item, directory: d })));
export const findProduct = (id: string) => ALL_PRODUCTS.find((x) => x.id === id);
