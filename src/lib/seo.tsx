import "server-only";
import type { Metadata } from "next";
import type { Locale } from "@/i18n/routes";
import { SITE } from "@/config/site";
import { absolute, allPages, alternates } from "./pages";

export function pageMetadata(key: string, locale: Locale): Metadata {
  const page = allPages().find((p) => p.key === key && p.locale === locale);
  if (!page) return {};
  const alt = alternates(key);
  const languages: Record<string, string> = Object.fromEntries(Object.entries(alt).map(([l, p]) => [l, absolute(p!)]));
  if (alt.es) languages["x-default"] = absolute(alt.es);
  const title = key === "home" ? `${page.title} | ${SITE.name}` : page.title;
  const description = page.description.slice(0, 165);
  return {
    title: key === "home" ? { absolute: title } : title,
    description,
    alternates: { canonical: absolute(page.path), languages },
    openGraph: { title: page.title, description, url: absolute(page.path), siteName: SITE.name, locale: locale === "es" ? "es_ES" : "en_US", type: key.startsWith("guide:") ? "article" : "website" },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absolute(it.path) })),
});
