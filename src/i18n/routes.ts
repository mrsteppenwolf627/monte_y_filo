export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";
export const isLocale = (v: string): v is Locale => (LOCALES as readonly string[]).includes(v);

/** Segmento de URL de cada sección por idioma. La carpeta en src/app usa siempre el nombre español. */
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

/** Traduce la URL pública a la ruta interna /[locale]/carpeta-es/…, o indica una redirección. */
export function resolvePublicPath(pathname: string): { rewrite?: string; redirect?: string } {
  const [first = "", ...rest] = pathname.split("/").filter(Boolean);
  // /es/... duplica la versión sin prefijo
  if (first === DEFAULT_LOCALE) return { redirect: "/" + rest.join("/") };
  const locale: Locale = isLocale(first) ? first : DEFAULT_LOCALE;
  const segments = isLocale(first) ? rest : [first, ...rest].filter(Boolean);
  const [section, ...tail] = segments;
  if (section) {
    const found = Object.values(SECTIONS).find((s) => s[locale] === section);
    const spanishOnEnglish = locale !== DEFAULT_LOCALE && !found && Object.values(SECTIONS).find((s) => s.es === section);
    if (spanishOnEnglish) return { redirect: "/" + [locale, spanishOnEnglish[locale], ...tail].join("/") };
    if (found) return { rewrite: "/" + [locale, found.es, ...tail].join("/") };
  }
  return { rewrite: "/" + [locale, ...segments].join("/") };
}
