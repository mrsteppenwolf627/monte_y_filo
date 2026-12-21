/** Los cuatro clústeres del blog y sus subclústeres. La URL es /<clúster>/<subclúster>. */
export interface Text { slug: string; name: string; title: string; intro: string }
export interface Sub { es: Text; en?: Text }
export interface Cluster { es: Text; en?: Text; subs: Record<string, Sub> }
const t = (slug: string, name: string, title: string, intro: string): Text => ({ slug, name, title, intro });

export const CLUSTERS = {
  cuchillos: {
    es: t("cuchillos", "Cuchillos", "Cuchillos y navajas: guías para elegir, afilar y cuidar", "Cuchillos de bushcraft, monte, supervivencia y cocina, navajas, aceros, afilado y lo que dice la ley."),
    en: t("knives", "Knives", "Knives: guides to choosing, sharpening and care", "Field knives, sharpening and how to choose."),
    subs: {
      "bushcraft-y-monte": { es: t("bushcraft-y-monte", "Bushcraft y monte", "Cuchillos de bushcraft y de monte", "Hoja fija para tallar, preparar yesca y trabajar en el campamento."), en: t("bushcraft", "Bushcraft knives", "Bushcraft knives", "Fixed blades for camp work.") },
      supervivencia: { es: t("supervivencia", "Supervivencia", "Cuchillos de supervivencia: criterios y normativa", "Qué pedir a un cuchillo del que vas a depender.") },
      navajas: { es: t("navajas", "Navajas", "Navajas y multiusos para el campo", "Navajas plegables y multiherramientas para senderismo y comida.") },
      cocina: { es: t("cocina", "Cocina", "Cuchillos de cocina: familias, usos y cuidados", "Los cuchillos de casa: cuál hace falta de verdad y cómo mantenerlo.") },
      "aceros-y-afilado": { es: t("aceros-y-afilado", "Aceros y afilado", "Aceros y afilado de cuchillos", "Piedras, ángulos y qué acero te conviene."), en: t("sharpening", "Sharpening", "Steel and sharpening", "Stones, angles and edge care.") },
      normativa: { es: t("normativa", "Normativa", "Cuchillos y navajas: normativa en España", "Qué se puede tener y llevar, con la norma citada.") },
    },
  },
  "equipamiento-bushcraft": {
    es: t("equipamiento-bushcraft", "Equipo de bushcraft", "Equipamiento de bushcraft: qué llevar y cómo elegirlo", "Mochila, hacha, sierra, fuego y agua: el material de trabajo en el monte."),
    subs: {
      mochilas: { es: t("mochilas", "Mochilas", "Mochilas de montaña y bushcraft", "Capacidad, ajuste y cómo cargarla.") },
      "hachas-y-sierras": { es: t("hachas-y-sierras", "Hachas y sierras", "Hachas y sierras para bushcraft", "Cuándo llevar hacha, cuándo basta una sierra plegable.") },
      fuego: { es: t("material-de-fuego", "Material de fuego", "Material de fuego: ferrocerio, cerillas y yesca", "Ferrocerio, mecheros y yesca.") },
      agua: { es: t("agua", "Agua", "Agua en la montaña: fuentes, filtros y tratamiento", "Cuánta llevar y cómo tratarla.") },
    },
  },
  "equipamiento-acampada": {
    es: t("equipamiento-acampada", "Equipo de acampada", "Equipamiento de acampada: tiendas, sacos, cocina y refugio", "Lo necesario para dormir y comer fuera, explicado sin humo."),
    subs: {
      tiendas: { es: t("tiendas-de-campana", "Tiendas de campaña", "Tiendas de campaña: tipos y qué mirar", "Plazas, peso, columnas de agua y montaje.") },
      sacos: { es: t("sacos-de-dormir", "Sacos de dormir", "Sacos de dormir: tipos y relleno", "Cómo leer las temperaturas de un saco.") },
      hornillos: { es: t("hornillos", "Hornillos", "Hornillos y cocina de acampada", "Gas, alcohol o leña, y qué permite cada zona.") },
      "hamacas-y-vivac": { es: t("hamacas-y-vivac", "Hamacas y vivac", "Hamacas, tarps y vivac", "Refugios ligeros para dormir fuera.") },
    },
  },
  "consejos-bushcraft": {
    es: t("consejos-bushcraft", "Consejos", "Consejos de bushcraft: técnicas para el campo", "Por dónde empezar, fuego, refugio, nudos y seguridad."),
    en: t("bushcraft-tips", "Tips", "Bushcraft tips and field skills", "Where to begin and how to do it safely."),
    subs: {
      iniciacion: { es: t("iniciacion", "Iniciación", "Iniciación al bushcraft", "Qué es y cómo empezar."), en: t("getting-started", "Getting started", "Getting started with bushcraft", "Where to begin with bushcraft, step by step.") },
      "fuego-y-refugio": { es: t("fuego-y-refugio", "Fuego y refugio", "Fuego, refugio y nudos", "Técnicas básicas, siempre donde estén permitidas.") },
      seguridad: { es: t("seguridad", "Seguridad", "Seguridad y supervivencia", "Preparar la salida y saber qué hacer si algo va mal.") },
    },
  },
} satisfies Record<string, Cluster>;
export type ClusterId = keyof typeof CLUSTERS;
export const CLUSTER_IDS = Object.keys(CLUSTERS) as ClusterId[];

/** Nombre del clúster en un idioma; si no está traducido, el español. */
export const clusterName = (id: ClusterId, locale: "es" | "en") => (CLUSTERS[id] as Cluster)[locale]?.name ?? CLUSTERS[id].es.name;
