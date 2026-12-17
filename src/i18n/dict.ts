import type { Locale } from "./routes";

/** Textos de la interfaz. Las guías viven en content/guides. */
const es = {
  nav: { guides: "Guías", tools: "Herramientas", downloads: "Descargas", gear: "Material", shop: "Tienda" },
  footer: { about: "Sobre la web", affiliates: "Afiliación", legal: "Aviso legal", privacy: "Privacidad", cookies: "Cookies", note: "Versión local de trabajo. Textos y diseño provisionales." },
  home: {
    title: "Bushcraft, cuchillos y montaña con criterio",
    intro: "Guías claras, herramientas útiles y listas imprimibles. Datos de fabricante y normativa citada; nada de reseñas inventadas.",
    topics: "Temas", latest: "Guías destacadas", tools: "Herramientas", downloads: "Descargas gratis",
  },
  guide: { updated: "Revisado", toc: "En esta guía", related: "Sigue leyendo", faq: "Preguntas frecuentes", topic: "Tema", sources: "Fuentes" },
  tools: { title: "Herramientas", intro: "Calculadoras y comprobadores que funcionan en tu navegador, sin registro." },
  downloads: { title: "Descargas gratis", intro: "Fichas en PDF para imprimir. Sin registro.", get: "Descargar PDF" },
  gear: { title: "Material", intro: "Fichas con los datos publicados por cada fabricante. No las hemos probado: cuando un dato no se ha podido verificar, no aparece.", search: "Ver en Amazon", maker: "Ficha del fabricante", checked: "Datos consultados el", specs: "Datos", goodFor: "Para quién encaja", watch: "A tener en cuenta" },
  shop: { title: "Tienda", intro: "Productos propios en preparación. Todavía no se puede comprar nada.", soon: "En preparación" },
  affiliate: {
    on: "Algunos enlaces son de afiliado: si compras a través de ellos podemos recibir una comisión sin coste extra para ti.",
    off: "Los enlaces a tiendas todavía no son de afiliado. Cuando lo sean, se indicará aquí.",
  },
  newsletter: { title: "Avisos de nuevas guías y listas", email: "Tu correo", consent: "Acepto recibir correos y la política de privacidad.", send: "Apuntarme", ok: "Apuntado. En esta versión local no se envía ningún correo.", error: "No se ha podido guardar. Revisa el correo y la casilla." },
  notFound: "Página no encontrada",
};

const en: typeof es = {
  nav: { guides: "Guides", tools: "Tools", downloads: "Downloads", gear: "Gear", shop: "Shop" },
  footer: { about: "About", affiliates: "Affiliate disclosure", legal: "Legal notice", privacy: "Privacy", cookies: "Cookies", note: "Local work-in-progress. Copy and design are provisional." },
  home: {
    title: "Bushcraft, knives and mountain gear, thought through",
    intro: "Clear guides, useful tools and printable lists. Manufacturer data and cited regulations; no made-up reviews.",
    topics: "Topics", latest: "Featured guides", tools: "Tools", downloads: "Free downloads",
  },
  guide: { updated: "Reviewed", toc: "In this guide", related: "Keep reading", faq: "Frequently asked questions", topic: "Topic", sources: "Sources" },
  tools: { title: "Tools", intro: "Calculators and checkers that run in your browser, no sign-up." },
  downloads: { title: "Free downloads", intro: "Printable PDF sheets. No sign-up.", get: "Download PDF" },
  gear: { title: "Gear", intro: "Entries with each manufacturer's published data. We have not tested them: unverified figures are left out.", search: "See on Amazon", maker: "Manufacturer page", checked: "Data checked on", specs: "Specs", goodFor: "Good for", watch: "Keep in mind" },
  shop: { title: "Shop", intro: "Our own products are being prepared. Nothing can be bought yet.", soon: "In preparation" },
  affiliate: {
    on: "Some links are affiliate links: if you buy through them we may earn a commission at no extra cost to you.",
    off: "Store links are not affiliate links yet. When they are, this will say so.",
  },
  newsletter: { title: "Get new guides and lists", email: "Your email", consent: "I agree to receive emails and accept the privacy policy.", send: "Sign up", ok: "Saved. This local version sends no email.", error: "Could not save. Check the address and the box." },
  notFound: "Page not found",
};

export type Dict = typeof es;
export const dict = (locale: Locale): Dict => (locale === "en" ? en : es);
