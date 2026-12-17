export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

/** Segmento de URL de cada sección por idioma. */
export const SECTIONS = {
  guides: { es: "guias", en: "guides" },
  topics: { es: "temas", en: "topics" },
  tools: { es: "herramientas", en: "tools" },
  downloads: { es: "descargas", en: "downloads" },
  gear: { es: "equipo", en: "gear" },
  shop: { es: "tienda", en: "shop" },
  about: { es: "sobre", en: "about" },
  affiliates: { es: "afiliados", en: "affiliates" },
  legal: { es: "aviso-legal", en: "legal-notice" },
  privacy: { es: "privacidad", en: "privacy" },
  cookies: { es: "cookies", en: "cookies" },
} as const;
export type Section = keyof typeof SECTIONS;

/** URL pública (sin dominio). El español no lleva prefijo. */
export function path(locale: Locale, section?: Section, slug?: string): string {
  const parts = [locale === DEFAULT_LOCALE ? "" : locale, section ? SECTIONS[section][locale] : "", slug ?? ""].filter(Boolean);
  return "/" + parts.join("/");
}
