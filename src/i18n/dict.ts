import type { Locale } from "./routes";

/** Textos de la interfaz. Las guías viven en content/guides. */
const es = {
  nav: { guides: "Guías", tools: "Herramientas", downloads: "Descargas", gear: "Directorios", ebooks: "Ebooks" },
  footer: { about: "Sobre la web", affiliates: "Afiliación", legal: "Aviso legal", privacy: "Privacidad", cookies: "Cookies", note: "Guías de bushcraft, cuchillos y montaña con datos de fabricante y normativa citada." },
  home: {
    title: "Bushcraft, cuchillos y montaña con criterio",
    intro: "Guías claras, herramientas útiles y listas imprimibles. Datos de fabricante y normativa citada; nada de reseñas inventadas.",
    topics: "Temas", latest: "Guías destacadas", tools: "Herramientas", downloads: "Descargas gratis",
  },
  guide: { updated: "Revisado", toc: "En esta guía", related: "Sigue leyendo", faq: "Preguntas frecuentes", topic: "Tema", sources: "Fuentes" },
  tools: { title: "Herramientas", intro: "Calculadoras y comprobadores que funcionan en tu navegador, sin registro." },
  downloads: { title: "Descargas gratis", intro: "Fichas en PDF para imprimir. Sin registro.", get: "Descargar PDF" },
  gear: { title: "Directorios de material", intro: "Listas de productos explicados uno a uno, con enlace a Amazon. No los hemos probado: contamos para quién encaja cada uno y qué comprobar.", search: "Ver en Amazon", maker: "Ficha del fabricante", checked: "Datos consultados el", specs: "Datos", goodFor: "Para quién encaja", watch: "A tener en cuenta" },
  affiliate: {
    on: "Enlaces de afiliado: como Afiliado de Amazon obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables, sin coste extra para ti.",
    off: "Los enlaces a tiendas todavía no son de afiliado. Cuando lo sean, se indicará aquí.",
  },
  newsletter: { title: "Avisos de nuevas guías y listas", email: "Tu correo", consent: "Acepto recibir correos y la política de privacidad.", send: "Apuntarme", ok: "Apuntado. En esta versión local no se envía ningún correo.", error: "No se ha podido guardar. Revisa el correo y la casilla." },
  notFound: "Página no encontrada",
};

const en: typeof es = {
  nav: { guides: "Guides", tools: "Tools", downloads: "Downloads", gear: "Directories", ebooks: "Ebooks" },
  footer: { about: "About", affiliates: "Affiliate disclosure", legal: "Legal notice", privacy: "Privacy", cookies: "Cookies", note: "Guides on bushcraft, knives and mountain gear, with manufacturer data and cited regulations." },
  home: {
    title: "Bushcraft, knives and mountain gear, thought through",
    intro: "Clear guides, useful tools and printable lists. Manufacturer data and cited regulations; no made-up reviews.",
    topics: "Topics", latest: "Featured guides", tools: "Tools", downloads: "Free downloads",
  },
  guide: { updated: "Reviewed", toc: "In this guide", related: "Keep reading", faq: "Frequently asked questions", topic: "Topic", sources: "Sources" },
  tools: { title: "Tools", intro: "Calculators and checkers that run in your browser, no sign-up." },
  downloads: { title: "Free downloads", intro: "Printable PDF sheets. No sign-up.", get: "Download PDF" },
  gear: { title: "Gear", intro: "Entries with each manufacturer's published data. We have not tested them: unverified figures are left out.", search: "See on Amazon", maker: "Manufacturer page", checked: "Data checked on", specs: "Specs", goodFor: "Good for", watch: "Keep in mind" },
  affiliate: {
    on: "Affiliate links: as an Amazon Associate we earn from qualifying purchases, at no extra cost to you.",
    off: "Store links are not affiliate links yet. When they are, this will say so.",
  },
  newsletter: { title: "Get new guides and lists", email: "Your email", consent: "I agree to receive emails and accept the privacy policy.", send: "Sign up", ok: "Saved. This local version sends no email.", error: "Could not save. Check the address and the box." },
  notFound: "Page not found",
};

export type Dict = typeof es;
export const dict = (locale: Locale): Dict => (locale === "en" ? en : es);
