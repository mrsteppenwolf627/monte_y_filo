/**
 * Catálogo de material. Regla: solo datos publicados por el fabricante, con fecha de consulta.
 * Un dato que no se ha podido verificar no se escribe. Sin precios, fotos ni puntuaciones.
 */
export interface Product {
  id: string; // también es la URL
  brand: string;
  name: string;
  type: "fixed" | "folding";
  steelKind: "carbon" | "stainless";
  bladeMm?: number;
  maker: string; // ficha del fabricante
  checked: string;
  /** "pending" = dato tomado de un resumen de buscador; abrir la ficha oficial antes de publicar. */
  verification: "official" | "pending";
  specs: { es: [string, string][]; en: [string, string][] };
  goodFor: { es: string; en: string };
  watch: { es: string; en: string };
  query: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "morakniv-companion-heavyduty-c", brand: "Morakniv", name: "Companion HeavyDuty (C)", type: "fixed", steelKind: "carbon", bladeMm: 104,
    maker: "https://www.morakniv.com/en-us/products/companion-heavyduty-c", checked: "2026-12-17", verification: "pending",
    specs: {
      es: [["Longitud de hoja", "104 mm"], ["Grosor de hoja", "3,2 mm"], ["Acero", "Carbono C100S"], ["Bisel", "Scandi"], ["Peso", "135 g"]],
      en: [["Blade length", "104 mm"], ["Blade thickness", "3.2 mm"], ["Steel", "C100S carbon"], ["Grind", "Scandi"], ["Weight", "135 g"]],
    },
    goodFor: { es: "Primer cuchillo de bushcraft: tallar y aprender a afilar.", en: "A first bushcraft knife: carving and learning to sharpen." },
    watch: { es: "El acero al carbono se oxida si se guarda húmedo.", en: "Carbon steel rusts if stored damp." },
    query: "Morakniv Companion HeavyDuty carbono",
  },
  {
    id: "victorinox-huntsman", brand: "Victorinox", name: "Huntsman", type: "folding", steelKind: "stainless",
    maker: "https://www.victorinox.com/en/Products/Swiss-Army-Knives/Medium-Pocket-Knives/Huntsman/p/1.3713", checked: "2026-12-17", verification: "official",
    specs: {
      es: [["Longitud cerrada", "91 mm"], ["Peso", "97 g"], ["Funciones", "15, con sierra y tijeras"], ["Acero", "Inoxidable (grado no publicado)"], ["Bloqueo de hoja", "No"], ["Origen", "Suiza"]],
      en: [["Closed length", "91 mm"], ["Weight", "97 g"], ["Functions", "15, including saw and scissors"], ["Steel", "Stainless (grade not published)"], ["Blade lock", "No"], ["Origin", "Switzerland"]],
    },
    goodFor: { es: "Excursiones: comida, pequeñas reparaciones y sierra para palos finos.", en: "Day hikes: food, small repairs and a saw for thin sticks." },
    watch: { es: "La hoja no bloquea.", en: "The blade does not lock." },
    query: "Victorinox Huntsman",
  },
  {
    id: "opinel-n8-carbono", brand: "Opinel", name: "N°08 Carbono", type: "folding", steelKind: "carbon", bladeMm: 85,
    maker: "https://www.opinel.com/en-gb/pocket-knives/carbone/n8-carbon", checked: "2026-12-17", verification: "official",
    specs: {
      es: [["Longitud de hoja", "85 mm"], ["Longitud del mango", "109 mm"], ["Acero", "Carbono XC90"], ["Mango", "Haya"], ["Bloqueo", "Virola Virobloc"], ["Origen", "Francia"]],
      en: [["Blade length", "85 mm"], ["Handle length", "109 mm"], ["Steel", "XC90 carbon"], ["Handle", "Beech"], ["Lock", "Virobloc ring"], ["Origin", "France"]],
    },
    goodFor: { es: "Navaja ligera y sencilla para comer en ruta.", en: "A light, simple folder for trail food." },
    watch: { es: "Acero sensible a la corrosión y mango de madera que puede hincharse con la humedad.", en: "Steel prone to corrosion; wooden handle can swell when wet." },
    query: "Opinel N8 carbono",
  },
];
