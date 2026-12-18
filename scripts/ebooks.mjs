// Genera cada ebook (completo y muestra) en PDF con maquetación editorial:
// guías en español -> HTML con tipografía incrustada -> Chrome sin interfaz -> PDF.
// Requiere Chrome instalado (ruta por defecto de Windows o variable CHROME_PATH).
import { mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { marked } from "marked";
import YAML from "yaml";
import { EBOOKS } from "../content/ebooks.ts";

const SITE_NAME = "Bushcraft España";
const YEAR = new Date().getFullYear();
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const font = (pkg, file) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}.woff2`).toString("base64");
const FONT_CSS = `
@font-face{font-family:"Source Serif 4";font-weight:400;font-style:normal;src:url(data:font/woff2;base64,${font("source-serif-4", "source-serif-4-latin-400-normal")}) format("woff2")}
@font-face{font-family:"Source Serif 4";font-weight:400;font-style:italic;src:url(data:font/woff2;base64,${font("source-serif-4", "source-serif-4-latin-400-italic")}) format("woff2")}
@font-face{font-family:"Source Serif 4";font-weight:600;font-style:normal;src:url(data:font/woff2;base64,${font("source-serif-4", "source-serif-4-latin-600-normal")}) format("woff2")}
@font-face{font-family:"Source Serif 4";font-weight:700;font-style:normal;src:url(data:font/woff2;base64,${font("source-serif-4", "source-serif-4-latin-700-normal")}) format("woff2")}
@font-face{font-family:"Inter";font-weight:400;font-style:normal;src:url(data:font/woff2;base64,${font("inter", "inter-latin-400-normal")}) format("woff2")}
@font-face{font-family:"Inter";font-weight:600;font-style:normal;src:url(data:font/woff2;base64,${font("inter", "inter-latin-600-normal")}) format("woff2")}
@font-face{font-family:"Inter";font-weight:700;font-style:normal;src:url(data:font/woff2;base64,${font("inter", "inter-latin-700-normal")}) format("woff2")}
`;

const CSS = `
${FONT_CSS}
@page { size: 148mm 210mm; margin: 20mm 17mm 22mm 17mm;
  @bottom-center { content: counter(page); font-family: "Inter", sans-serif; font-size: 8pt; color: #5f6b5c; } }
@page cover { margin: 0; @bottom-center { content: none; } }
* { box-sizing: border-box; }
html { font-family: "Source Serif 4", Georgia, serif; font-size: 10.4pt; line-height: 1.52; color: #1b241c; hyphens: auto; }
body { margin: 0; }
.cover { page: cover; width: 148mm; height: 210mm; background: #1f3a28; color: #f7f4ea; padding: 22mm 18mm; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; }
.cover{position:relative;overflow:hidden}.cover .art{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.5}.cover .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(31,58,40,.55),rgba(31,58,40,.92))}.cover>div{position:relative;z-index:1}
.cover .brand { font-family: "Inter", sans-serif; font-weight: 600; letter-spacing: .22em; text-transform: uppercase; font-size: 8.5pt; color: #cfe3c0; }
.cover .rule { width: 18mm; height: 2px; background: #9ccb86; margin: 8mm 0; }
.cover h1 { font-size: 34pt; line-height: 1.05; font-weight: 700; margin: 0; letter-spacing: -.01em; }
.cover .sub { font-size: 12.5pt; line-height: 1.4; margin-top: 6mm; color: #e3ecd8; font-style: italic; }
.cover .foot { font-family: "Inter", sans-serif; font-size: 8pt; color: #b9cfa8; letter-spacing: .06em; }
.cover.sample .tag { display: inline-block; font-family: "Inter", sans-serif; font-weight: 600; font-size: 8pt; letter-spacing: .12em; text-transform: uppercase; background: #9ccb86; color: #1f3a28; padding: 2mm 3.5mm; border-radius: 1mm; margin-top: 8mm; }
.front { page-break-before: always; }
.front h2 { font-family: "Inter", sans-serif; font-size: 8.5pt; letter-spacing: .16em; text-transform: uppercase; color: #2f5d3a; margin: 0 0 6mm; font-weight: 700; }
.front p { font-size: 9.6pt; color: #3a463a; }
.toc ol { list-style: none; padding: 0; margin: 0; counter-reset: c; }
.toc li { counter-increment: c; display: flex; gap: 5mm; padding: 3.2mm 0; border-bottom: .3mm solid #d9d3bf; font-size: 11pt; }
.toc li::before { content: counter(c, decimal-leading-zero); font-family: "Inter", sans-serif; font-weight: 700; font-size: 9pt; color: #2f5d3a; padding-top: .6mm; min-width: 7mm; }
.chapter { page-break-before: always; }
.chapter .opener { margin: 18mm 0 10mm; padding-bottom: 7mm; border-bottom: .5mm solid #2f5d3a; }
.chapter .num { font-family: "Inter", sans-serif; font-weight: 700; font-size: 8.5pt; letter-spacing: .2em; text-transform: uppercase; color: #2f5d3a; }
.chapter h1 { font-size: 23pt; line-height: 1.12; margin: 3mm 0 0; font-weight: 700; letter-spacing: -.005em; }
.chapter .lead { font-size: 11.2pt; line-height: 1.45; font-weight: 600; color: #234a2d; }
h2 { font-family: "Inter", sans-serif; font-size: 12.5pt; line-height: 1.25; font-weight: 700; color: #234a2d; margin: 9mm 0 2.5mm; page-break-after: avoid; }
h3 { font-size: 11.2pt; font-weight: 700; margin: 6mm 0 1.5mm; page-break-after: avoid; }
p { margin: 0 0 2.6mm; orphans: 3; widows: 3; text-align: left; }
ul, ol { margin: 0 0 3mm; padding-left: 5.5mm; }
li { margin-bottom: 1.2mm; }
blockquote { margin: 4mm 0; padding: 3mm 4mm; background: #ece7d6; border-left: 1.2mm solid #2f5d3a; font-size: 9.6pt; }
blockquote p:last-child { margin-bottom: 0; }
table { width: 100%; border-collapse: collapse; margin: 4mm 0 5mm; font-size: 8.7pt; line-height: 1.35; page-break-inside: auto; }
tr { page-break-inside: avoid; }
thead { display: table-header-group; }
th { font-family: "Inter", sans-serif; font-weight: 600; text-align: left; background: #2f5d3a; color: #f7f4ea; padding: 1.6mm 2mm; font-size: 8pt; }
td { padding: 1.5mm 2mm; border-bottom: .25mm solid #d9d3bf; vertical-align: top; }
tr:nth-child(even) td { background: #f4f1e4; }
strong { font-weight: 700; }
a { color: inherit; text-decoration: none; }
hr { border: none; border-top: .3mm solid #d9d3bf; margin: 6mm 0; }
.sources { margin-top: 9mm; padding-top: 4mm; border-top: .3mm solid #d9d3bf; font-size: 8.4pt; color: #4a5648; }
.sources h4 { font-family: "Inter", sans-serif; font-size: 7.6pt; letter-spacing: .14em; text-transform: uppercase; margin: 0 0 2mm; color: #2f5d3a; }
.sources li { margin-bottom: .8mm; word-break: break-word; }
.more { page-break-before: always; text-align: center; padding-top: 55mm; }
.more h2 { font-size: 17pt; margin: 0 0 5mm; color: #1b241c; }
.more p { font-size: 10.4pt; max-width: 90mm; margin: 0 auto 3mm; }
`;

function prepare(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const front = YAML.parse(m[1]);
  let body = m[2].replace(/\r\n/g, "\n");
  body = body.replace(/<P\s+id="[^"]*">([\s\S]*?)<\/P>/g, "$1").replace(/<\/?[A-Z][A-Za-z]*[^>]*>/g, "");
  // Quita las secciones finales que remiten a páginas de la web.
  body = body.replace(/\n## Cómo seguir[\s\S]*$/, "\n");
  let html = marked.parse(body, { gfm: true, breaks: false });
  // Enlaces: se queda el texto (el papel no navega).
  html = html.replace(/<a\s+[^>]*>([\s\S]*?)<\/a>/g, "$1");
  // El primer párrafo es la respuesta directa.
  html = html.replace(/<p>/, '<p class="lead">');
  return { front, html };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function chapterHtml(slug, index, truncate) {
  const { front, html } = prepare(readFileSync(`content/guides/es/${slug}.mdx`, "utf8"));
  let content = html;
  if (truncate) {
    // Muestra: primeras secciones hasta ~38 % del capítulo.
    const parts = content.split(/(?=<h2>)/);
    const total = content.length;
    let acc = 0; const keep = [];
    for (const p of parts) { if (acc > total * 0.38 && keep.length > 1) break; keep.push(p); acc += p.length; }
    content = keep.join("");
  }
  const sources = !truncate && Array.isArray(front.sources) && front.sources.length
    ? `<div class="sources"><h4>Fuentes y lecturas</h4><ul>${front.sources.map((s) => `<li>${esc(s.label)}: ${esc(s.url)}</li>`).join("")}</ul></div>`
    : "";
  return `<section class="chapter"><div class="opener"><div class="num">Capítulo ${String(index + 1).padStart(2, "0")}</div><h1>${esc(front.title)}</h1></div>${content}${sources}</section>`;
}

function bookHtml(book, chapters, sample, totalChapters) {
  const titles = chapters.map((slug) => YAML.parse(readFileSync(`content/guides/es/${slug}.mdx`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).title);
  const toc = sample ? "" : `<section class="front toc"><h2>Contenido</h2><ol>${titles.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></section>`;
  const about = `<section class="front"><h2>Sobre este libro</h2>
<p><strong>${esc(book.title)}.</strong> ${esc(book.description)}</p>
<p><em>Para quién es:</em> ${esc(book.forWho)}</p>
<p>Los capítulos proceden de las guías de ${SITE_NAME}, reunidas y ordenadas para leerlas sin conexión. El contenido es divulgativo: no sustituye la formación presencial, el asesoramiento de un profesional ni la lectura de la normativa vigente, que puede cambiar. Antes de encender fuego, acampar, llevar un cuchillo o salir al monte, comprueba las normas del lugar y las condiciones del día.</p>
<p>Las medidas, temperaturas, tiempos y rangos son orientativos. Ajusta siempre al equipo, al terreno y a las indicaciones de cada fabricante.</p>
<p style="margin-top:10mm;font-size:8.5pt;color:#5f6b5c">© ${YEAR} ${SITE_NAME}. Todos los derechos reservados. ${sample ? "Muestra gratuita: contiene solo una parte del primer capítulo." : "Uso personal; no se permite su redistribución."}</p></section>`;
  const body = chapters.map((slug, i) => chapterHtml(slug, i, sample && i === 0)).join("");
  const COVER_ART = { "manual-de-afilado": "piedras", "bushcraft-desde-cero": "campamento" };
  const artB64 = readFileSync(`public/img/${COVER_ART[book.id] || "campamento"}.webp`).toString("base64");
  const cover = `<section class="cover${sample ? " sample" : ""}"><div class="art" style="background-image:url(data:image/webp;base64,${artB64})"></div><div class="shade"></div><div><div class="brand">${SITE_NAME}</div><div class="rule"></div></div>
<div><h1>${esc(book.title)}</h1><div class="sub">${esc(book.description)}</div>${sample ? '<div class="tag">Muestra gratuita</div>' : ""}</div>
<div class="foot">${totalChapters} capítulos · ${YEAR}</div></section>`;
  const more = sample ? `<section class="more"><h2>Hasta aquí la muestra</h2><p>El libro completo reúne ${totalChapters} capítulos con todo el contenido, tablas y listas de comprobación.</p><p style="color:#5f6b5c">${SITE_NAME}</p></section>` : "";
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(book.title)}</title><style>${CSS}</style></head><body>${cover}${about}${toc}${body}${more}</body></html>`;
}

function render(htmlString, outFile) {
  const tmp = join(tmpdir(), `ebook-${Date.now()}-${Math.random().toString(36).slice(2)}.html`);
  writeFileSync(tmp, htmlString);
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--no-sandbox", `--print-to-pdf=${outFile}`, "--virtual-time-budget=20000", pathToFileURL(tmp).href], { encoding: "utf8", timeout: 240000 });
  rmSync(tmp, { force: true });
  if (!existsSync(outFile)) throw new Error(`Chrome no generó ${outFile}: ${r.stderr || r.error}`);
}

if (!existsSync(CHROME)) { console.error(`No se encuentra Chrome en ${CHROME}. Define CHROME_PATH.`); process.exit(1); }
mkdirSync("private/ebooks", { recursive: true });
mkdirSync("public/muestras", { recursive: true });
for (const book of EBOOKS) {
  render(bookHtml(book, book.chapters, false, book.chapters.length), `${process.cwd()}/private/ebooks/${book.id}.pdf`);
  render(bookHtml(book, book.chapters.slice(0, 1), true, book.chapters.length), `${process.cwd()}/public/muestras/${book.id}-muestra.pdf`);
  console.log(`  ${book.id}: completo y muestra`);
}
console.log(`Ebooks generados: ${EBOOKS.length}`);
