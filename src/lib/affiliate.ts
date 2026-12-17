import { MONETIZATION } from "../config/monetization";

export type AffiliateGroup = "guias" | "equipo" | "herramientas";

/** Enlace a la búsqueda de Amazon: no depende de ASIN ni muestra precios. */
export function amazonUrl(query: string, group: AffiliateGroup): string {
  const url = new URL(`https://${MONETIZATION.amazon.domain}/s`);
  url.searchParams.set("k", query);
  const tag = MONETIZATION.amazon.groupTags[group] || MONETIZATION.amazon.tag;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

export const affiliateActive = () => Boolean(MONETIZATION.amazon.tag || Object.values(MONETIZATION.amazon.groupTags).some(Boolean));
