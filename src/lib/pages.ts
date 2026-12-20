import { guideHref, dirHref } from "./urls";
import { LOCALES, path, type Locale } from "../i18n/routes";
import { dict } from "../i18n/dict";
import { getGuides } from "./content";
import { CLUSTERS, CLUSTER_IDS, type Cluster, type Sub } from "../../content/clusters";
import { TOOLS, TOOL_IDS } from "../../content/tools";
import { DIRECTORIES } from "../../content/products";
import { EBOOKS } from "../../content/ebooks";
import { INFO, type InfoId } from "../../content/pages";
import { SITE } from "../config/site";

/** Registro único de páginas públicas: de aquí salen las rutas, sitemap, hreflang, cambio de idioma y llms.txt. */
export interface PageRef { key: string; locale: Locale; path: string; title: string; description: string; updated: string }

const BASE = "2026-12-17";

/** Clústeres y subclústeres que tienen página en un idioma (con texto y con guías o directorio). */
export async function tree(locale: Locale) {
  const guides = await getGuides(locale);
  return CLUSTER_IDS.flatMap((id) => {
    const cluster: Cluster = CLUSTERS[id];
    const text = cluster[locale];
    if (!text) return [];
    const subs = Object.entries(cluster.subs as Record<string, Sub>).flatMap(([sub, s]) => {
      const st = s[locale];
      const has = guides.some((g) => g.cluster === id && g.sub === sub) || (locale === "es" && DIRECTORIES.some((d) => d.cluster === id && d.sub === sub));
      return st && has ? [{ id: sub, text: st, path: path(locale, undefined, `${text.slug}/${st.slug}`) }] : [];
    });
    return subs.length ? [{ id, text, path: path(locale, undefined, text.slug), subs }] : [];
  });
}

export async function allPages(): Promise<PageRef[]> {
  const perLocale = await Promise.all(LOCALES.map(async (locale) => {
    const t = dict(locale);
    const ref = (key: string, p: string, title: string, description: string, updated = BASE): PageRef => ({ key, locale, path: p, title, description, updated });
    return [
      ref("home", path(locale), t.home.title, t.home.intro),
      ref("guides", path(locale, "guides"), t.nav.guides, t.home.intro),
      ref("search", path(locale, "search"), locale === "es" ? "Buscar en el sitio" : "Search the site", locale === "es" ? "Busca guías, herramientas, ebooks y directorios de Bushcraft España." : "Search guides, tools and downloads on Bushcraft España."),
      ref("tools", path(locale, "tools"), t.tools.title, t.tools.intro),
      ref("downloads", path(locale, "downloads"), t.downloads.title, t.downloads.intro),
      ...(locale === "es" ? [ref("gear", path(locale, "gear"), t.gear.title, t.gear.intro), ref("ebooks", path(locale, "ebooks"), "Ebooks de cuchillos y bushcraft", "Manuales en PDF sobre afilado y bushcraft, con muestra gratuita para descargar antes de decidir.")] : []),
      ...(await getGuides(locale)).map((g) => ref(`guide:${g.key}`, guideHref(g), g.title, g.description, g.updated)),
      ...(await tree(locale)).flatMap((c) => [ref(`hub:${c.id}`, c.path, c.text.title, c.text.intro), ...c.subs.map((s) => ref(`sub:${c.id}/${s.id}`, s.path, s.text.title, `${s.text.intro} ${locale === "es" ? "Guías prácticas con criterios claros y sin reseñas inventadas." : "Practical guides with clear criteria and no made-up reviews."}`))]),
      ...TOOL_IDS.map((id) => ref(`tool:${id}`, path(locale, "tools", TOOLS[id][locale].slug), TOOLS[id][locale].title, TOOLS[id][locale].description)),
      ...(locale === "es" ? DIRECTORIES.map((d) => ref(`dir:${d.id}`, dirHref(d), d.title, d.description)) : []),
      ...(locale === "es" ? EBOOKS.map((b) => ref(`ebook:${b.id}`, path(locale, "ebooks", b.id), b.title, b.description)) : []),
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

/** Migas simples de una página de primer nivel: Inicio > esta página. */
export const topCrumbs = (page: PageRef) => [{ name: SITE.name, path: locale0(page) }, { name: page.title, path: page.path }];
const locale0 = (page: PageRef) => (page.locale === "es" ? "/" : `/${page.locale}`);
