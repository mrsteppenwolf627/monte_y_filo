import { LOCALES, path, type Locale } from "../i18n/routes";
import { dict } from "../i18n/dict";
import { getGuides } from "./content";
import { CLUSTERS, type ClusterId } from "../../content/clusters";
import { TOOLS, TOOL_IDS } from "../../content/tools";
import { PRODUCTS } from "../../content/products";
import { INFO, type InfoId } from "../../content/pages";
import { SITE } from "../config/site";

/** Registro único de páginas públicas: de aquí salen las rutas, sitemap, hreflang, cambio de idioma y llms.txt. */
export interface PageRef { key: string; locale: Locale; path: string; title: string; description: string; updated: string }

const BASE = "2026-12-17";

export async function clustersWithGuides(locale: Locale) {
  const guides = await getGuides(locale);
  return (Object.keys(CLUSTERS) as ClusterId[]).filter((c) => guides.some((g) => g.cluster === c));
}

export async function allPages(): Promise<PageRef[]> {
  const perLocale = await Promise.all(LOCALES.map(async (locale) => {
    const t = dict(locale);
    const ref = (key: string, p: string, title: string, description: string, updated = BASE): PageRef => ({ key, locale, path: p, title, description, updated });
    return [
      ref("home", path(locale), t.home.title, t.home.intro),
      ref("guides", path(locale, "guides"), t.nav.guides, t.home.intro),
      ref("tools", path(locale, "tools"), t.tools.title, t.tools.intro),
      ref("downloads", path(locale, "downloads"), t.downloads.title, t.downloads.intro),
      ref("gear", path(locale, "gear"), t.gear.title, t.gear.intro),
      ref("shop", path(locale, "shop"), t.shop.title, t.shop.intro),
      ...(await getGuides(locale)).map((g) => ref(`guide:${g.key}`, path(locale, "guides", g.slug), g.title, g.description, g.updated)),
      ...(await clustersWithGuides(locale)).map((c) => ref(`topic:${c}`, path(locale, "topics", CLUSTERS[c][locale].slug), CLUSTERS[c][locale].name, CLUSTERS[c][locale].intro)),
      ...TOOL_IDS.map((id) => ref(`tool:${id}`, path(locale, "tools", TOOLS[id][locale].slug), TOOLS[id][locale].title, TOOLS[id][locale].description)),
      ...PRODUCTS.map((p) => ref(`product:${p.id}`, path(locale, "gear", p.id), `${p.brand} ${p.name}: ${locale === "es" ? "datos" : "specs"}`, p.goodFor[locale], p.checked)),
      ...(Object.keys(INFO) as InfoId[]).map((id) => ref(`info:${id}`, path(locale, id), INFO[id][locale].title, INFO[id][locale].body[0])),
    ];
  }));
  return perLocale.flat();
}

/** URL equivalentes en cada idioma (solo las que existen). */
export async function alternates(key: string): Promise<Partial<Record<Locale, string>>> {
  return Object.fromEntries((await allPages()).filter((p) => p.key === key).map((p) => [p.locale, p.path]));
}

export const absolute = (p: string) => SITE.url + (p === "/" ? "" : p);
export const crumbsLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
});
