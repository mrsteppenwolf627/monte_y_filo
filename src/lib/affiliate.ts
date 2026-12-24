import { MONETIZATION } from "../config/monetization";

export type AffiliateGroup = "guias" | "equipo" | "herramientas" | "libros";

/** Con ASIN va a la ficha; sin él, a la búsqueda del modelo. Nunca muestra precios. */
export function amazonUrl(query: string, group: AffiliateGroup, asin?: string): string {
  const url = new URL(`https://${MONETIZATION.amazon.domain}/${asin ? `dp/${asin}` : "s"}`);
  if (!asin) url.searchParams.set("k", query);
  const tag = MONETIZATION.amazon.groupTags[group] || MONETIZATION.amazon.tag;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

export const affiliateActive = () => Boolean(MONETIZATION.amazon.tag || Object.values(MONETIZATION.amazon.groupTags).some(Boolean));
