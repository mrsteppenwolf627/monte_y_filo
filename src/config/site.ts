/** Identidad de la web. Cambia aquí nombre, dominio y textos de marca (todo es provisional). */
export const SITE = {
  name: "Bushcraft España",
  url: (import.meta.env?.PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  author: "Bushcraft España",
  contactEmail: "aitoralmu21@gmail.com",
  tagline: {
    es: "Bushcraft, cuchillos y material de montaña, sin humo",
    en: "Bushcraft, knives and mountain gear, without the hype",
  },
};
