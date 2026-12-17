import { imageFor } from "../../content/images";
import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/routes";

export type Guide = CollectionEntry<"guides">["data"] & { slug: string; locale: Locale; entry: CollectionEntry<"guides"> };

/** Guías de un idioma: primero los pilares, luego por título. */
export async function getGuides(locale: Locale): Promise<Guide[]> {
  const entries = await getCollection("guides", ({ id }) => id.startsWith(`${locale}/`));
  return entries
    .map((entry) => ({ ...entry.data, cover: entry.data.cover ?? imageFor(`guide:${entry.data.key}`), slug: entry.id.slice(locale.length + 1), locale, entry }))
    .sort((a, b) => (a.role === b.role ? a.title.localeCompare(b.title) : a.role === "pillar" ? -1 : 1));
}
