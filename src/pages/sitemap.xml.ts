import { absolute, allPages } from "../lib/pages";

export async function GET() {
  const pages = (await allPages()).filter((p) => p.key !== "search");
  const urls = pages.map((p) => {
    const alt = pages.filter((o) => o.key === p.key).map((o) => `<xhtml:link rel="alternate" hreflang="${o.locale}" href="${absolute(o.path)}"/>`).join("");
    return `<url><loc>${absolute(p.path)}</loc><lastmod>${p.updated}</lastmod>${alt}</url>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
