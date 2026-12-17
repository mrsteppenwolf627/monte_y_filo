export const CLUSTERS = {
  cuchillos: { es: { slug: "cuchillos", name: "Cuchillos y navajas", intro: "Elegir, entender aceros y usar cuchillos de campo." }, en: { slug: "knives", name: "Knives", intro: "Choosing and using field knives." } },
  afilado: { es: { slug: "afilado", name: "Afilado", intro: "Piedras, ángulos y mantenimiento del filo." }, en: { slug: "sharpening", name: "Sharpening", intro: "Stones, angles and edge care." } },
  legal: { es: { slug: "normativa", name: "Normativa", intro: "Qué se puede tener y llevar, con la norma citada." }, en: { slug: "law", name: "Law", intro: "What you may own and carry." } },
  iniciacion: { es: { slug: "iniciacion", name: "Iniciación", intro: "Por dónde empezar en el bushcraft." }, en: { slug: "getting-started", name: "Getting started", intro: "Where to begin with bushcraft." } },
  fuego: { es: { slug: "fuego", name: "Fuego", intro: "Encender y apagar con cabeza, donde esté permitido." }, en: { slug: "fire", name: "Fire", intro: "Lighting and putting out fires responsibly." } },
  refugio: { es: { slug: "refugio-y-vivac", name: "Refugio y vivac", intro: "Tarp, saco, nudos y noches fuera." }, en: { slug: "shelter", name: "Shelter", intro: "Tarps, sleeping and knots." } },
  equipo: { es: { slug: "mochila-y-equipo", name: "Mochila y equipo", intro: "Qué llevar y cómo cargarlo." }, en: { slug: "pack-and-kit", name: "Pack and kit", intro: "What to carry and how." } },
  agua: { es: { slug: "agua", name: "Agua", intro: "Planificar y tratar el agua." }, en: { slug: "water", name: "Water", intro: "Planning and treating water." } },
} as const;
export type ClusterId = keyof typeof CLUSTERS;
