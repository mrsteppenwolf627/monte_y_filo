// Genera content/figures.ts a partir del manifiesto y las medidas reales, e inserta <Fig id="..."/> en cada guía
// (tras el primer párrafo de las secciones ## a ~25 %, ~55 % y ~85 % del texto). Idempotente. Solo usa imágenes que ya existen.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { FIGS } from "./figures-manifest.mjs";
const dims = JSON.parse(readFileSync("content/figures.dims.json", "utf8"));
const have = FIGS.filter((f) => existsSync(`public/img/guias/${f.id}.webp`) && dims[f.id]);
const entries = have.map((f) => `  ${JSON.stringify(f.id)}: { alt: ${JSON.stringify(f.alt)}, caption: ${JSON.stringify(f.caption)}, width: ${dims[f.id].width}, height: ${dims[f.id].height} },`);
writeFileSync("content/figures.ts", `/**
 * GENERADO por scripts/apply-figures.mjs (no editar a mano). Imágenes dentro de las guías (<Fig id="..." />),
 * creadas con Gemini y guardadas en /public/img/guias. Son ilustraciones generadas por IA: cuando aparecen marcas
 * o modelos reales, son representaciones, no fotografías del producto.
 */
export interface Fig { alt: string; caption: string; width: number; height: number }
export const FIGS: Record<string, Fig> = {
${entries.join("\n")}
};
`);
const byGuide = {};
for (const f of have) (byGuide[f.guide] ??= []).push(f);
for (const [guide, figs] of Object.entries(byGuide)) {
  const file = `content/guides/es/${guide}.mdx`;
  let text = readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const pending = figs.filter((f) => !text.includes(`<Fig id="${f.id}"`));
  if (!pending.length) continue;
  const lines = text.split("\n");
  // el cuerpo empieza tras el frontmatter
  const bodyStart = lines.indexOf("---", 1) + 1;
  const h2 = []; let inCode = false;
  for (let i = bodyStart; i < lines.length; i++) { if (lines[i].startsWith("```")) inCode = !inCode; if (!inCode && /^## /.test(lines[i])) h2.push(i); }
  const all = figs.map((f) => f.id);
  const marks = [0.22, 0.52, 0.82];
  const inserts = [];
  for (const f of pending) {
    const k = all.indexOf(f.id);
    let target = h2[Math.min(h2.length - 1, Math.floor(h2.length * marks[Math.min(k, 2)]))];
    // saltar hasta el final del primer párrafo tras el encabezado (siguiente línea en blanco tras texto)
    let i = target + 1; while (i < lines.length && lines[i].trim() === "") i++;
    while (i < lines.length && lines[i].trim() !== "") i++; // hasta la línea en blanco que cierra el bloque
    inserts.push({ at: i, tag: `<Fig id="${f.id}" />` });
  }
  inserts.sort((a, b) => b.at - a.at);
  for (const { at, tag } of inserts) lines.splice(at, 0, "", tag);
  writeFileSync(file, lines.join("\n"));
  console.log(guide, "+", pending.map((f) => f.id).join(", "));
}
