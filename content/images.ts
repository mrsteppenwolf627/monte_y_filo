/** Imágenes de ambiente generadas con Gemini (Nano Banana). No representan productos reales. */
export interface Img { src: string; alt: string }
const i = (name: string, alt: string): Img => ({ src: `/img/${name}.webp`, alt });

export const IMG = {
  campamento: i("campamento", "Campamento con tarp y una pequeña hoguera en un pinar al amanecer"),
  afilado: i("afilado", "Cuchillo de hoja fija junto a una piedra de afilar mojada sobre un banco de madera"),
  bosque: i("bosque", "Sendero entre pinos en un bosque mediterráneo con luz de tarde"),
  tienda: i("tienda", "Vista de un valle desde una tienda de campaña con un saco extendido"),
  fuego: i("fuego", "Manos encendiendo yesca con una barra de ferrocerio"),
  mochila: i("mochila", "Mochila de montaña con cuerda y cantimplora apoyada en una roca"),
  cocina: i("cocina", "Verduras cortadas y un cuchillo de cocina sobre una tabla de madera"),
  hamaca: i("hamaca", "Hamaca colgada entre pinos bajo un tarp al atardecer"),
  hornillo: i("hornillo", "Hornillo de gas con un cazo sobre una roca en la montaña"),
  agua: i("agua", "Botella metálica llenándose en un arroyo de montaña"),
  seguridad: i("seguridad", "Mapa, brújula, frontal y botiquín sobre una mesa de madera"),
  navaja: i("navaja", "Navaja plegable junto a pan, queso y una cuerda sobre una roca"),
  hachas: i("hachas", "Sierra plegable y hacha de mano sobre un tocón en el bosque"),
  nudos: i("nudos", "Nudo de cuerda atado alrededor de una tabla al aire libre"),
  talla: i("talla", "Manos tallando una vara de madera con un cuchillo de hoja fija"),
  batoning: i("batoning", "Cuchillo robusto partiendo un leño sobre un tocón"),
  monte: i("monte", "Cuchillo de monte con funda de cuero sobre musgo y corteza"),
  santoku: i("santoku", "Cuchillo santoku sobre una tabla oscura con verduras finamente cortadas"),
  jamon: i("jamon", "Cuchillo jamonero cortando lonchas de jamón curado"),
  damasco: i("damasco", "Detalle de las vetas de una hoja de acero damasco sobre lino oscuro"),
  forja: i("forja", "Barras de acero sobre el banco de una herrería con un yunque al fondo"),
  tarp: i("tarp", "Tarp de nylon verde montado en A entre dos pinos con esterilla y mochila debajo"),
  vivac: i("vivac", "Funda de vivac sobre una esterilla en una cresta con mar de nubes al amanecer"),
  kit: i("kit", "Kit de supervivencia compacto abierto sobre una roca: manta térmica, brújula, frontal, ferrocerio y cordino"),
  "portada-cuchillos": i("portada-cuchillos", "Varios cuchillos y navajas de bushcraft dispuestos en abanico sobre una mesa de madera"),
  "portada-ley": i("portada-ley", "Navaja plegable cerrada junto a un libro cerrado, una mochila de senderismo y un mapa"),
  "portada-friccion": i("portada-friccion", "Persona haciendo fuego por fricción con un arco de madera en un claro del bosque"),
  "portada-ferro": i("portada-ferro", "Persona encendiendo yesca con las chispas de un ferrocerio al anochecer"),
  "portada-tiendas": i("portada-tiendas", "Tres tiendas de campaña de distintos tipos montadas en una pradera de montaña"),
  "portada-sacos": i("portada-sacos", "Sacos de dormir de distintos colores y formas en fila sobre una lona en un prado"),
  "herramienta-navajas": i("herramienta-navajas", "Tres navajas plegables de distintos tamaños junto a una regla metálica sobre una mesa de madera clara"),
  "herramienta-angulo": i("herramienta-angulo", "Cuchillo de hoja fija sobre una piedra de afilar mojada con una cuña de madera y un calibre de ángulo"),
  "herramienta-mochila": i("herramienta-mochila", "Mochila abierta en un pinar con saco, cazo, frontal, cuerda y botella ordenados y una báscula colgada de una rama"),
  "herramienta-selector": i("herramienta-selector", "Tres cuchillos de campo de distinto tipo sobre una lona verde oliva: hoja fija, plegable y hoja corta con funda"),
  "ficha-morakniv-companion": i("ficha-morakniv-companion", "Cuchillo Morakniv Companion de empuñadura azul marino y topes verde oliva sobre un tocón con virutas de madera"),
  "ficha-dd-tarp-3x3": i("ficha-dd-tarp-3x3", "Tarp DD 3x3 verde oliva montado en A entre dos pinos"),
  "ficha-eno-doublenest": i("ficha-eno-doublenest", "Hamaca ENO DoubleNest azul y naranja colgada entre dos pinos con correas"),
  piedras: i("piedras", "Tres piedras de afilar y un asentador de cuero sobre una mesa"),
} satisfies Record<string, Img>;
type Name = keyof typeof IMG;

/** Qué imagen lleva cada cosa. Las guías van por `key` (la misma en español y en inglés). */
const MAP: Record<string, Name> = {
  "guide:damascus": "damasco", "guide:steels": "forja", "guide:water": "agua", "guide:first-aid": "seguridad",
  "guide:beginners": "talla", "guide:sharpening": "afilado", "guide:fire": "fuego", "guide:tarp": "tarp",
  "guide:knife-guide": "portada-cuchillos", "guide:hunting-knife": "monte", "guide:survival-knife": "batoning", "guide:ham-knife": "jamon",
  "guide:japanese-knife": "santoku", "guide:kitchen-knives": "cocina", "guide:law": "portada-ley", "guide:fire-no-lighter": "portada-friccion",
  "guide:bushcraft-axe": "hachas", "guide:hammock": "hamaca", "guide:stoves": "hornillo", "guide:survival-kit": "kit",
  "guide:pack-list": "mochila", "guide:hiking-knife": "navaja", "guide:knots": "nudos", "guide:ferro": "portada-ferro",
  "guide:stones": "piedras", "guide:what-is-bushcraft": "campamento", "guide:sleeping-bags": "portada-sacos", "guide:tents": "portada-tiendas",
  "guide:bivouac": "vivac",
  "hub:cuchillos": "monte", "hub:equipamiento-bushcraft": "mochila", "hub:equipamiento-acampada": "tienda", "hub:consejos-bushcraft": "bosque",
  "home": "campamento",
  "ficha:morakniv-companion": "ficha-morakniv-companion", "ficha:dd-tarp-3x3": "ficha-dd-tarp-3x3", "ficha:eno-doublenest": "ficha-eno-doublenest",
  "tool:knife-checker": "herramienta-navajas", "tool:sharpening-angle": "herramienta-angulo", "tool:pack-weight": "herramienta-mochila", "tool:knife-selector": "herramienta-selector",
  "ebook:manual-de-afilado": "piedras", "ebook:bushcraft-desde-cero": "campamento",
  "dir:cuchillos-de-bushcraft": "talla", "dir:cuchillos-de-supervivencia": "batoning", "dir:navajas": "navaja", "dir:cuchillos-de-cocina": "cocina",
  "dir:piedras-y-afiladores": "piedras", "dir:mochilas-de-montana": "mochila", "dir:hachas-y-sierras": "hachas", "dir:material-de-fuego": "fuego",
  "dir:filtros-de-agua": "agua", "dir:tiendas-de-campana": "bosque", "dir:sacos-de-dormir": "tienda", "dir:hornillos-camping": "hornillo", "dir:hamacas-y-tarps": "hamaca",
};

export const imageFor = (key: string): Img | undefined => (MAP[key] ? IMG[MAP[key]!] : undefined);
