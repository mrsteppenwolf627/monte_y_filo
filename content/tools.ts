/** Metadatos de las herramientas. La interfaz está en src/components/tools. */
export const TOOLS = {
  "knife-checker": {
    cluster: "cuchillos",
    es: { slug: "comprobador-de-navaja", title: "Comprobador de navajas y cuchillos", description: "Comprueba si un tipo de navaja o cuchillo está entre las armas prohibidas en España según el Reglamento de Armas." },
    en: { slug: "spanish-knife-law-checker", title: "Spanish knife law checker", description: "Check whether a type of knife is on Spain's prohibited list under the Weapons Regulation." },
  },
  "sharpening-angle": {
    cluster: "cuchillos",
    es: { slug: "angulo-de-afilado", title: "Calculadora de ángulo de afilado", description: "Calcula cuántos milímetros levantar el lomo de la hoja para afilar al ángulo que quieres." },
    en: { slug: "sharpening-angle", title: "Sharpening angle calculator", description: "How far to raise the spine to sharpen at a chosen angle." },
  },
  "pack-weight": {
    cluster: "equipamiento-bushcraft",
    es: { slug: "peso-de-mochila", title: "Peso de mochila y lista de equipo", description: "Haz tu lista de mochila, anota pesos y mira cuánto llevas respecto a tu peso." },
    en: { slug: "pack-weight", title: "Pack weight and checklist", description: "Build your pack list, add weights and compare with body weight." },
  },
  "knife-selector": {
    cluster: "cuchillos",
    es: { slug: "selector-de-cuchillo", title: "Selector de cuchillo", description: "Tres preguntas para saber qué características buscar en tu cuchillo de campo." },
    en: { slug: "knife-selector", title: "Knife selector", description: "Three questions to find the features to look for." },
  },
} as const;
export type ToolId = keyof typeof TOOLS;
export const TOOL_IDS = Object.keys(TOOLS) as ToolId[];
