import { guideHref, dirHref, fichaHref } from "./urls";
import { LOCALES, path, type Locale } from "../i18n/routes";
import { dict } from "../i18n/dict";
import { getGuides } from "./content";
import { CLUSTERS, CLUSTER_IDS, type Cluster, type Sub } from "../../content/clusters";
import { TOOLS, TOOL_IDS } from "../../content/tools";
import { DIRECTORIES } from "../../content/products";
import { FICHAS } from "../../content/fichas";
import { EBOOKS } from "../../content/ebooks";
import { INFO, type InfoId } from "../../content/pages";
import { SITE } from "../config/site";
import { editorialFor } from "../../content/editorial";
import { META } from "../../content/seo-meta";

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
      ...(locale === "es" ? FICHAS.map((f) => ref(`ficha:${f.slug}`, fichaHref(f), f.title, f.description, f.updated)) : []),
      ...(locale === "es" ? EBOOKS.map((b) => ref(`ebook:${b.id}`, path(locale, "ebooks", b.id), b.title, b.description)) : []),
      ...(Object.keys(INFO) as InfoId[]).map((id) => ref(`info:${id}`, path(locale, id), INFO[id][locale].title, INFO[id][locale].body[0])),
    ];
  }));
  return perLocale.flat().map((pg) => (META[`${pg.locale}:${pg.key}`] ?? DESC[`${pg.locale}:${pg.key}`] ? { ...pg, description: META[`${pg.locale}:${pg.key}`] ?? DESC[`${pg.locale}:${pg.key}`] } : pg));
}

/** Descripciones propias (120-160 caracteres) para páginas cuyo texto por defecto es corto o repite el de la portada. */
const DESC: Record<string, string> = {
  "es:guides": "Todas las guías de Bushcraft España: bushcraft, cuchillos, afilado, fuego, refugio y material de montaña, con datos de fabricante y normativa citada.",
  "en:guides": "All Bushcraft España guides in English: how to choose a bushcraft knife, how to sharpen it and where to start, with sources and Spanish rules cited.",
  "es:hub:consejos-bushcraft": "Consejos de bushcraft para empezar: por dónde comenzar, fuego, refugio, nudos y seguridad, con normas españolas y sin humo.",
  "es:hub:equipamiento-acampada": "Equipamiento de acampada explicado sin humo: tiendas, sacos de dormir, hamacas, vivac y hornillos, con criterios claros para elegir.",
  "es:downloads": "Descargas gratuitas en PDF para imprimir: listas de material, registro de afilado y fichas de campo. Sin registro y sin coste.",
  "en:downloads": "Free printable PDF sheets: gear checklists, a sharpening log and field cards. No sign-up and no cost.",
  "en:hub:consejos-bushcraft": "Bushcraft tips for beginners: where to begin, how to learn in a sensible order and how to practise safely, with Spanish rules cited.",
  "en:hub:cuchillos": "Field knives, sharpening and how to choose a bushcraft knife: guides in English with clear criteria and Spanish knife law cited.",
  "en:tools": "Free calculators and checkers that run in your browser with no sign-up: sharpening angle, pack weight, knife selector and Spanish knife law.",
  "en:tool:knife-selector": "Answer three questions to find the features to look for in a field knife: length, grind, steel and handle, with no sign-up.",
  "en:tool:pack-weight": "Build your pack list, add the weight of each item and compare the total with your body weight. Free, in your browser, no sign-up.",
  "en:tool:sharpening-angle": "Calculate how many millimetres to raise the spine of the blade to sharpen at the angle you want. Free and in your browser.",
  "en:search": "Search the guides, tools and downloads of Bushcraft España, in English or Spanish.",
  "es:search": "Busca en las guías, herramientas, ebooks y descargas de Bushcraft España, en español o en inglés.",
};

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

/** JSON-LD FAQPage con las preguntas de la capa editorial de la página (si las tiene). */
export function faqLd(page: PageRef) {
  const faq = editorialFor(page.locale, page.key)?.faq;
  return faq && faq.length ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/\*\*/g, "") } })) }] : [];
}
