import type { V3 } from "../../src/lib/nudos/geometria";

/**
 * As de guía (bowline), trayectoria propia de la cuerda. Unidades arbitrarias: el diámetro de la
 * cuerda es `2 * RADIUS`. Ejes: x derecha, y arriba, z hacia quien mira.
 *
 * La ruta va desde el cabo que sale hacia la carga («árbol», el firme) hasta la punta de trabajo
 * («conejo»). En cada paso la punta ha recorrido la ruta hasta el punto `to`; el resto de la
 * cuerda queda estirado en línea recta. No hay física: la ruta está dibujada a mano y se valida
 * con `tests/nudos-as-de-guia.test.ts` (cruces, claridad entre tramos y tipo de nudo).
 */
export const RADIUS = 0.26;

export const WAYPOINTS: { id: string; p: V3 }[] = [
  { id: "carga", p: [0, 14, 0] },
  { id: "arbol-alto", p: [0, 9, 0] },
  { id: "arbol", p: [0, 5.5, 0] },
  // seno («agujero»): la cuerda baja por el árbol, gira a la izquierda y vuelve a cruzarse por encima
  { id: "seno-1", p: [0, -2.2, 0] },
  { id: "seno-2", p: [-1.2, -4.0, 0] },
  { id: "seno-3", p: [-3.8, -3.8, 0] },
  { id: "seno-4", p: [-5.2, -1.2, 0] },
  { id: "seno-5", p: [-4.2, 1.2, 0] },
  { id: "seno-6", p: [-2.0, 1.9, 0.2] },
  { id: "seno-7", p: [-0.9, 1.3, 0.55] },
  { id: "cruce", p: [0, 0.5, 0.9] },
  // el ojo: sale a la derecha, rodea por detrás y llega por debajo al seno
  { id: "ojo-1", p: [2.2, -0.6, 0.5] },
  { id: "ojo-2", p: [3.6, -2.6, -0.6] },
  { id: "ojo-3", p: [3.4, -5.4, -1.2] },
  { id: "ojo-4", p: [0.8, -7.0, -1.3] },
  { id: "ojo-5", p: [-2.0, -6.4, -1.3] },
  { id: "bajo-seno", p: [-2.4, -2.6, -0.8] },
  // sube por el seno (de atrás hacia delante)
  { id: "por-seno", p: [-2.4, -1.0, 0] },
  { id: "sale-seno", p: [-2.5, 0.6, 1.0] },
  // rodea el árbol: por delante hacia la derecha y vuelve por detrás
  { id: "arriba-1", p: [-2.2, 2.9, 0.9] },
  { id: "arriba-2", p: [-1.6, 4.4, 0.9] },
  { id: "delante-arbol", p: [0.3, 4.9, 0.9] },
  { id: "derecha-1", p: [2.5, 4.6, 0.7] },
  { id: "derecha-2", p: [3.8, 3.7, -0.1] },
  { id: "derecha-3", p: [3.4, 2.5, -0.9] },
  { id: "detras-1", p: [1.5, 2.6, -1.0] },
  { id: "detras-arbol", p: [-0.5, 2.6, -1.0] },
  // baja de nuevo por el seno
  { id: "entra-seno-1", p: [-1.1, 2.2, 0.9] },
  { id: "entra-seno-2", p: [-1.3, 1.2, 1.3] },
  { id: "entra-seno-3", p: [-1.5, -0.2, 0.2] },
  { id: "chicote-1", p: [-1.5, -1.4, -0.9] },
  { id: "chicote", p: [-1.5, -2.3, -1.1] },
];

/**
 * Qué se tensa al apretar (paso final). Los tramos van de un punto de la ruta a otro; las flechas indican
 * el sentido en que se tira de cada cabo.
 */
export const TENSION = {
  tramos: [
    { id: "firme", desde: "carga", hasta: "arbol" },
    { id: "ojo", desde: "cruce", hasta: "bajo-seno" },
  ],
  flechas: [
    { id: "firme", en: [0, 8.2, 0] as V3, dir: [0, 1, 0] as V3 },
    { id: "ojo", en: [2.4, -8.0, -1.2] as V3, dir: [0.45, -0.89, 0] as V3 },
  ],
} as const;

export interface Paso {
  id: string;
  /** Punto de la ruta en el que termina el paso (la punta de trabajo llega aquí). */
  to: string;
  title: string;
  text: string;
  /** Encuadre: punto al que mira la cámara y distancia. */
  cam: { target: V3; dist: number };
  /** Paso final: el nudo terminado, con el resaltado de qué cabos se tensan al apretar. */
  final?: boolean;
}

export const PASOS: Paso[] = [
  {
    id: "firme",
    to: "seno-1",
    title: "Cabo firme arriba",
    text: "Deja el cabo que va a la carga (el firme, o «árbol») arriba. Todo el trabajo lo hace el otro extremo: la punta de trabajo, o «conejo». Reserva cuerda suficiente para el ojo que necesitas y para una punta libre al final.",
    cam: { target: [0, 4, 0], dist: 20 },
  },
  {
    id: "seno",
    to: "cruce",
    title: "Haz el seno («el agujero»)",
    text: "Baja por el firme, gira hacia la izquierda y vuelve a cruzar el firme pasando por encima. Debe quedar un ojal pequeño con la punta de trabajo apoyada sobre el firme.",
    cam: { target: [-2, 0.5, 0], dist: 20 },
  },
  {
    id: "ojo",
    to: "bajo-seno",
    title: "Traza el ojo y llega por detrás",
    text: "La cuerda que sale del cruce forma el ojo: su tamaño lo decides tú (rodeando el poste, el árbol o la anilla). Llévala por detrás hasta quedar justo debajo del seno.",
    cam: { target: [-0.5, -2.5, 0], dist: 26 },
  },
  {
    id: "sube",
    to: "sale-seno",
    title: "Sube por el seno",
    text: "Sube la punta de trabajo por el seno: entra desde detrás y sale por delante, quedando sobre el cabo que forma el borde superior del seno.",
    cam: { target: [-1, -0.5, 0], dist: 21 },
  },
  {
    id: "arbol",
    to: "detras-arbol",
    title: "Rodea el firme",
    text: "Pasa por delante del firme hacia la derecha, rodéalo y vuelve por detrás hacia la izquierda. Es el sentido que importa: en sentido contrario no sale un as de guía.",
    cam: { target: [0.5, 1.5, 0], dist: 21 },
  },
  {
    id: "baja",
    to: "chicote",
    title: "Baja por el seno",
    text: "Baja la punta de trabajo por el mismo seno por el que subió, de delante hacia atrás. La punta queda detrás, dentro del seno, y el nudo está hecho pero todavía flojo.",
    cam: { target: [-1, -0.5, 0], dist: 22 },
  },
  {
    id: "aprieta",
    to: "chicote",
    final: true,
    title: "Nudo hecho: dónde se aprieta",
    text: "Así queda el nudo antes de apretar. Sujeta la punta (naranja) y tira a la vez de los dos cabos marcados en verde: el firme, hacia arriba, y el ojo, hacia el lado contrario. Al tirar se cierran el seno y la vuelta que rodea el firme. Comprueba que el nudo queda compacto y que sobra una punta libre.",
    cam: { target: [0.5, 0.2, 0], dist: 38 },
  },
];

/** Todo lo demás que muestra la ficha (texto propio). */
export const FICHA = {
  slug: "as-de-guia",
  nombre: "As de guía",
  nombreEn: "Bowline",
  alias: ["nudo de ojal fijo", "bowline"],
  resumen:
    "El as de guía hace un ojo fijo en el extremo de una cuerda: no se corre ni se aprieta sobre sí mismo y, con carga, se deshace con facilidad. Por eso es el nudo de referencia para atar una cuerda a un árbol, un poste o una anilla.",
  usos: [
    "Atar el extremo de una cuerda a un árbol, un poste o una anilla.",
    "Hacer un ojo fijo para pasar un mosquetón, un palo o la cuerda de una tienda.",
    "Atar una cuerda de remolque o de amarre en la que el ojo no deba cerrarse.",
  ],
  cuandoNo: [
    "Como único nudo en actividades donde un fallo puede causar daños graves (escalada, rescate, trabajos en altura): ahí se requiere formación con instructor y los remates y nudos que indique el manual de la actividad.",
    "En cuerda muy rígida o muy resbaladiza sin remate, o con cargas que se aflojan y vuelven a tensar: puede aflojarse.",
  ],
  errores: [
    "Dar la vuelta al firme en sentido contrario: sale otro nudo, no un as de guía (la validación automática lo detecta; ver más abajo).",
    "Dejar la punta libre demasiado corta, de modo que se escape al aflojar.",
    "No apretar el nudo antes de cargarlo, con lo que el seno queda holgado.",
    "Confundir el firme con el ojo al apretar: se aprieta tirando del firme y de las dos ramas del ojo.",
  ],
  aviso:
    "No lo uses como única instrucción para actividades con riesgo (escalada, rescate, trabajos en altura). Practica con una cuerda sin carga y que te revise alguien con experiencia.",
  fuentes: [
    { id: "wikipedia", titulo: "Wikipedia, «Bowline»", url: "https://en.wikipedia.org/wiki/Bowline", uso: "Descripción del orden de pasos («conejo, agujero, árbol») y tipo de nudo del cierre (6₂).", consultada: "2026-12-21" },
    { id: "arxiv", titulo: "Self-locking and Stability of the Bowline Knot (arXiv 2509.10306)", url: "https://arxiv.org/abs/2509.10306", uso: "Orden de pasos del as de guía y descripción de su estructura bloqueante.", consultada: "2026-12-21" },
    { id: "core", titulo: "Scouting Knots Are Not the Same Knots When Knotted (tesis, CORE)", url: "https://core.ac.uk/download/516413188.pdf", uso: "Tabla de invariantes de nudos de uso común; da el cierre del as de guía como 6₃, lo que discrepa de Wikipedia (6₂).", consultada: "2026-12-21" },
    { id: "abok", titulo: "C. W. Ashley, The Ashley Book of Knots (1944), n.º 1010", url: "", uso: "Referencia clásica del as de guía.", consultada: "pendiente" },
  ],
} as const;
