// Puerta de calidad sobre el HTML ya construido (tras `next build`): títulos, descripciones, canonical, hreflang,
// JSON-LD, enlaces internos, páginas huérfanas y sitemap. No levanta servidor.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { SECTIONS, resolvePublicPath } from "../src/i18n/routes.ts";

const ROOT = ".next/server/app";
const errors = [];
const walk = (d, acc = []) => {
  for (const n of readdirSync(d)) {
    const f = join(d, n);
    if (statSync(f).isDirectory()) walk(f, acc);
    else if (f.endsWith(".html")) acc.push(f);
  }
  return acc;
};

/** es/guias/x.html → /guias/x ; en/guias/x.html → /en/guides/x */
function publicPath(file) {
  const [locale, section, ...rest] = relative(ROOT, file).split(sep).join("/").replace(/\.html$/, "").split("/");
  const known = Object.values(SECTIONS).find((s) => s.es === section);
  return "/" + [locale === "es" ? "" : locale, known ? known[locale] : section, ...rest].filter(Boolean).join("/");
}

const pages = new Map();
for (const f of walk(ROOT)) {
  if (!/^(es|en)([/\\.])/.test(relative(ROOT, f))) continue;
  if (/_not-found|not-found/.test(f)) continue;
  pages.set(publicPath(f), readFileSync(f, "utf8"));
}
if (!pages.size) errors.push("No hay HTML construido: ejecuta `next build` antes.");

const xml = readFileSync(join(ROOT, "sitemap.xml.body"), "utf8");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1"));
const site = new URL(xml.match(/<loc>([^<]+)<\/loc>/)[1]).origin;
for (const p of locs) if (!pages.has(p)) errors.push(`sitemap sin página: ${p}`);
for (const p of pages.keys()) if (!locs.includes(p)) errors.push(`página fuera del sitemap: ${p}`);

const linked = new Set(["/", "/en"]);
const titles = new Map();
for (const [url, html] of pages) {
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  if (!title) errors.push(`${url}: sin <title>`);
  else if (titles.has(title)) errors.push(`${url}: título repetido con ${titles.get(title)}`);
  else titles.set(title, url);
  if (!/<meta name="description" content="[^"]{20,}"/.test(html)) errors.push(`${url}: sin descripción`);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== site + (url === "/" ? "" : url)) errors.push(`${url}: canonical incorrecto (${canonical})`);
  for (const m of html.matchAll(/<link rel="alternate" hrefLang="[^"]+" href="([^"]+)"/g)) {
    const to = new URL(m[1]).pathname.replace(/(.)\/$/, "$1");
    if (!pages.has(to)) errors.push(`${url}: hreflang roto ${to}`);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) errors.push(`${url}: debe tener un único h1`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      if (data["@context"] !== "https://schema.org" || !data["@type"]) errors.push(`${url}: JSON-LD sin @context o @type`);
      if (data["@type"] === "FAQPage") for (const q of data.mainEntity) if (!html.includes(`>${q.name.replace(/"/g, "&quot;")}<`)) errors.push(`${url}: pregunta marcada pero no visible: ${q.name}`);
    } catch {
      errors.push(`${url}: JSON-LD no válido`);
    }
  }
  for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    const to = m[1].replace(/(.)\/$/, "$1");
    if (to.includes(".")) {
      if (!existsSync(join("public", to))) errors.push(`${url}: archivo inexistente ${to}`);
      continue;
    }
    if (!pages.has(to) || resolvePublicPath(to).redirect) errors.push(`${url}: enlace interno roto ${to}`);
    else if (to !== url) linked.add(to);
  }
}
for (const p of pages.keys()) if (!linked.has(p)) errors.push(`huérfana: ${p}`);

if (errors.length) {
  console.error(`${errors.length} errores:\n` + [...new Set(errors)].slice(0, 60).join("\n"));
  process.exit(1);
}
console.log(`Sitio correcto: ${pages.size} páginas, ${locs.length} URL en el sitemap, sin enlaces rotos ni huérfanas.`);
