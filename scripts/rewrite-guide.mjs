// Uso: node scripts/rewrite-guide.mjs borrador.txt
// El borrador tiene: @@META (JSON) y @@BODY (markdown). Conserva el frontmatter existente y
// reemplaza description/videos/sources, añade FAQ nuevas al final de las existentes y cambia el cuerpo.
import { readFileSync, writeFileSync } from "node:fs";
import YAML from "yaml";
const raw = readFileSync(process.argv[2], "utf8");
const [, metaTxt, body] = raw.match(/@@META\s*([\s\S]*?)\s*@@BODY\s*([\s\S]*)$/);
const meta = JSON.parse(metaTxt);
const file = new URL(`../content/guides/es/${meta.file}`, import.meta.url);
const src = readFileSync(file, "utf8");
const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
const fm = YAML.parse(m[1]);
if (meta.title) fm.title = meta.title;
if (meta.description) fm.description = meta.description;
if (meta.videos) fm.videos = meta.videos;
if (meta.sources) fm.sources = meta.sources;
if (meta.faq) fm.faq = [...(fm.faq ?? []), ...meta.faq];
if (meta.faqReplace) fm.faq = meta.faqReplace;
if (meta.related) fm.related = meta.related;
if (meta.products) fm.products = meta.products;
fm.updated = "2026-12-17";
const yml = YAML.stringify(fm, { lineWidth: 0 }).replace(/^updated: (\d{4}-\d{2}-\d{2})$/m, (_, d) => `updated: "${d}"`);
const out = `---\n${yml}---\n\n${body.trim()}\n`;
writeFileSync(file, out);
console.log(meta.file, body.trim().split(/\s+/).length, "palabras");
