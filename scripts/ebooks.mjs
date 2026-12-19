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
import sharp from "sharp";
import { EBOOKS } from "../content/ebooks.ts";
import { FIGS } from "../content/figures.ts";

const SITE_NAME = "Bushcraft España";
const YEAR = new Date().getFullYear();
const CHROME = process.env.CHROME_PATH || "C:/Program Files/Google/Chrome/Application/chrome.exe";

const font = (pkg, file) => readFileSync(`node_modules/@fontsource/${pkg}/files/${file}.woff2`).toString("base64");
const ff = (family, pkg, w, style) => `@font-face{font-family:"${family}";font-weight:${w};font-style:${style};src:url(data:font/woff2;base64,${font(pkg, `${pkg}-latin-${w}-${style}`)}) format("woff2")}`;
const FONT_CSS = [
  ["EB Garamond", "eb-garamond", 400, "normal"], ["EB Garamond", "eb-garamond", 400, "italic"], ["EB Garamond", "eb-garamond", 600, "normal"], ["EB Garamond", "eb-garamond", 700, "normal"],
  ["Cormorant Garamond", "cormorant-garamond", 500, "normal"], ["Cormorant Garamond", "cormorant-garamond", 600, "normal"], ["Cormorant Garamond", "cormorant-garamond", 700, "normal"], ["Cormorant Garamond", "cormorant-garamond", 500, "italic"],
].map((a) => ff(...a)).join("\n");

// Imagen de apertura de cada capítulo (foto temática de la web) y portadas.
const OPENER = { "como-afilar-un-cuchillo": "afilado", "piedras-de-afilar": "piedras", "aceros-para-cuchillos": "forja", "bushcraft-para-principiantes": "campamento", "cuchillo-bushcraft-como-elegirlo": "navaja", "como-hacer-fuego": "fuego", "como-montar-un-tarp": "hamaca", "nudos-basicos-de-acampada": "nudos", "agua-en-la-montana": "agua", "botiquin-y-seguridad-en-montana": "seguridad" };
const COVER_FILE = { "manual-de-afilado": ["portada-afilado-libro", "piedras"], "bushcraft-desde-cero": ["portada-bushcraft-libro", "campamento"] };

const IMG = new Map();
async function loadImg(key, file, w, q = 82) {
  if (IMG.has(key) || !existsSync(file)) return;
  const buf = await sharp(file).resize({ width: w, withoutEnlargement: true }).jpeg({ quality: q, mozjpeg: true }).toBuffer();
  IMG.set(key, `data:image/jpeg;base64,${buf.toString("base64")}`);
}
for (const id of Object.keys(FIGS)) await loadImg(`fig:${id}`, `public/img/guias/${id}.webp`, 1100);
for (const f of new Set(Object.values(OPENER))) await loadImg(`op:${f}`, `public/img/${f}.webp`, 1344, 84);
for (const [id, [a, b]] of Object.entries(COVER_FILE)) { await loadImg(`cv:${id}`, existsSync(`public/img/${a}.webp`) ? `public/img/${a}.webp` : `public/img/${b}.webp`, 1500, 88); }

const CSS = `
${FONT_CSS}
@page { size: 148mm 210mm; margin: 22mm 16mm 24mm 16mm;
  @top-center { content: string(booktitle); font-family: "EB Garamond", serif; font-size: 7.6pt; letter-spacing: .22em; text-transform: uppercase; color: #8a8576; }
  @bottom-center { content: counter(page); font-family: "EB Garamond", serif; font-size: 9.5pt; font-feature-settings: "onum"; color: #4a463c; } }
@page :left { margin-left: 15mm; margin-right: 21mm; }
@page :right { margin-left: 21mm; margin-right: 15mm; }
@page cover { margin: 0; @top-center { content: none; } @bottom-center { content: none; } }
@page plain { @top-center { content: none; } @bottom-center { content: none; } }
@page opener { margin: 0; @top-center { content: none; } @bottom-center { content: none; } }
* { box-sizing: border-box; }
html { font-family: "EB Garamond", Garamond, serif; font-size: 11pt; line-height: 1.46; color: #1d1c18; hyphens: auto; font-feature-settings: "liga", "onum"; }
body { margin: 0; overflow-wrap: anywhere; }
.bt { string-set: booktitle content(text); }
.cover { page: cover; position: relative; width: 148mm; height: 209.6mm; overflow: hidden; background: #14201a; color: #f6f1e4; break-after: page; }
.cover img.art { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.cover .shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,16,12,.62) 0%, rgba(10,16,12,.18) 34%, rgba(10,16,12,0) 52%, rgba(10,16,12,.55) 100%); }
.cover .top { position: absolute; top: 17mm; left: 0; right: 0; text-align: center; }
.cover .brand { font-family: "Cormorant Garamond", serif; font-weight: 600; letter-spacing: .42em; text-transform: uppercase; font-size: 8.4pt; padding-left: .42em; }
.cover h1 { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 40pt; line-height: 1.02; margin: 7mm 12mm 0; letter-spacing: .01em; text-shadow: 0 1px 14px rgba(0,0,0,.35); }
.cover .rule { width: 14mm; height: .35mm; background: #e2cfa0; margin: 6mm auto 0; }
.cover .sub { display: none; }
.cover .foot { position: absolute; bottom: 12mm; left: 0; right: 0; text-align: center; font-family: "Cormorant Garamond", serif; font-weight: 600; letter-spacing: .3em; text-transform: uppercase; font-size: 8pt; color: #e8dfc6; }
.cover .tag { display: inline-block; margin-top: 7mm; border: .3mm solid #e2cfa0; padding: 1.2mm 4mm; font-size: 7.6pt; letter-spacing: .24em; text-transform: uppercase; font-family: "Cormorant Garamond", serif; font-weight: 600; color: #f1e6c8; }
.leaf { page: plain; break-before: page; height: 160mm; display: flex; flex-direction: column; justify-content: center; text-align: center; }
.halftitle h1 { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 21pt; letter-spacing: .04em; margin: 0; }
.title-page h1 { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 31pt; line-height: 1.05; margin: 0 6mm; }
.title-page .rule { width: 12mm; height: .3mm; background: #8c6a3a; margin: 8mm auto; }
.title-page .sub { font-family: "Cormorant Garamond", serif; font-style: italic; font-size: 13pt; color: #4a463c; margin: 0 10mm; line-height: 1.3; }
.title-page .by { margin-top: 26mm; font-family: "Cormorant Garamond", serif; font-weight: 600; letter-spacing: .34em; text-transform: uppercase; font-size: 9pt; color: #4a463c; padding-left: .34em; }
.imprint { page: plain; break-before: page; height: 160mm; display: flex; flex-direction: column; justify-content: flex-end; font-size: 8.6pt; line-height: 1.5; color: #4a463c; }
.imprint p { margin: 0 0 2.2mm; text-align: left; text-indent: 0; }
.toc { break-before: page; }
.toc h2 { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 20pt; letter-spacing: .04em; text-align: center; margin: 14mm 0 12mm; color: #1d1c18; }
.toc h2:after { content: ""; display: block; width: 12mm; height: .3mm; background: #8c6a3a; margin: 5mm auto 0; }
.toc ol { list-style: none; padding: 0; margin: 0; counter-reset: c; }
.toc li { counter-increment: c; display: flex; align-items: baseline; gap: 6mm; padding: 2.9mm 0; font-size: 12pt; margin: 0; }
.toc li::before { content: counter(c, upper-roman) "."; font-family: "Cormorant Garamond", serif; font-weight: 700; color: #8c6a3a; min-width: 9mm; text-align: right; font-size: 12.5pt; }
.opener { page: opener; position: relative; width: 148mm; height: 209.6mm; break-before: page; break-after: page; overflow: hidden; background: #fff; }
.opener img { display: block; width: 100%; height: 98mm; object-fit: cover; }
.opener .txt { padding: 15mm 21mm 0 21mm; }
.opener .num { font-family: "Cormorant Garamond", serif; font-weight: 600; letter-spacing: .34em; text-transform: uppercase; font-size: 8.6pt; color: #8c6a3a; text-align: center; padding-left: .34em; }
.opener h1 { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 25pt; line-height: 1.08; margin: 4mm 0 0; text-align: center; letter-spacing: .005em; hyphens: manual; }
.opener .rule { width: 12mm; height: .3mm; background: #8c6a3a; margin: 6mm auto 7mm; }
.opener .stand { font-style: italic; font-size: 11.4pt; line-height: 1.45; text-align: center; color: #3b382f; margin: 0 4mm; text-indent: 0; hyphens: manual; }
.body > p:first-child::first-letter { font-family: "Cormorant Garamond", serif; font-weight: 700; float: left; font-size: 38pt; line-height: .8; padding: 1.6mm 2.2mm 0 0; color: #8c6a3a; }
h2 { font-family: "Cormorant Garamond", serif; font-weight: 700; font-size: 15.5pt; line-height: 1.15; margin: 8mm 0 2.6mm; color: #1d1c18; break-after: avoid; letter-spacing: .005em; }
h3 { font-family: "EB Garamond", serif; font-style: italic; font-weight: 600; font-size: 11.6pt; margin: 5mm 0 1mm; break-after: avoid; }
p { margin: 0; text-indent: 5mm; orphans: 3; widows: 3; text-align: justify; }
h2 + p, h3 + p, figure + p, blockquote + p, table + p, ul + p, ol + p, .body > p:first-child, p.noind { text-indent: 0; }
ul, ol { margin: 1.5mm 0 2.5mm; padding-left: 6mm; }
li { margin-bottom: .8mm; text-align: left; }
li p { text-indent: 0; }
blockquote { margin: 4mm 6mm; padding: 0 0 0 4mm; border-left: .35mm solid #8c6a3a; font-style: italic; font-size: 10.6pt; color: #3b382f; break-inside: avoid; }
blockquote p { text-indent: 0; }
table { width: 100%; border-collapse: collapse; margin: 4mm 0 5mm; font-size: 9.4pt; line-height: 1.32; border-top: .5mm solid #1d1c18; border-bottom: .5mm solid #1d1c18; }
tr { break-inside: avoid; }
thead { display: table-header-group; }
th { font-family: "Cormorant Garamond", serif; font-weight: 700; text-align: left; font-size: 9.6pt; letter-spacing: .06em; text-transform: uppercase; padding: 1.6mm 2mm; border-bottom: .25mm solid #1d1c18; }
td { padding: 1.5mm 2mm; border-bottom: .15mm solid #cfc9b8; vertical-align: top; text-align: left; }
tr:last-child td { border-bottom: none; }
strong { font-weight: 700; }
a { color: inherit; text-decoration: none; }
hr { border: none; text-align: center; margin: 6mm 0; height: 3mm; }
hr:after { content: "\\2022\\2003\\2022\\2003\\2022"; color: #8c6a3a; letter-spacing: .1em; }
figure { margin: 5mm 0 5mm; break-inside: avoid; counter-increment: fig; }
figure img { display: block; width: 100%; max-height: 74mm; object-fit: cover; }
figcaption { margin-top: 1.8mm; font-size: 8.8pt; font-style: italic; color: #5a564a; text-align: center; line-height: 1.3; }
figcaption::before { content: "Fig. " counter(fig) " \\2014\\00a0"; font-style: normal; letter-spacing: .04em; }
.chapter-body { counter-reset: fig; }
.sources { margin-top: 9mm; padding-top: 3.5mm; border-top: .2mm solid #cfc9b8; font-size: 8.6pt; color: #5a564a; }
.sources h4 { font-family: "Cormorant Garamond", serif; font-size: 8.4pt; letter-spacing: .22em; text-transform: uppercase; margin: 0 0 2mm; color: #8c6a3a; }
.sources li { margin-bottom: .6mm; word-break: break-word; }
.more { page: plain; break-before: page; text-align: center; padding-top: 55mm; }
.more h2 { font-size: 19pt; margin: 0 0 5mm; }
.more p { text-indent: 0; text-align: center; max-width: 90mm; margin: 0 auto 3mm; }
`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

function prepare(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  const front = YAML.parse(m[1]);
  let body = m[2].replace(/\r\n/g, "\n");
  body = body.replace(/<Fig\s+id="([^"]+)"\s*\/>/g, '\n\n<figure data-fig="$1"></figure>\n\n');
  body = body.replace(/<P\s+id="[^"]*">([\s\S]*?)<\/P>/g, "$1").replace(/<\/?(?!figure)[A-Z][A-Za-z]*[^>]*>/g, "");
  body = body.replace(/\n## Cómo seguir[\s\S]*$/, "\n");
  let html = marked.parse(body, { gfm: true, breaks: false });
  html = html.replace(/<a\s+[^>]*>([\s\S]*?)<\/a>/g, "$1");
  html = html.replace(/<figure data-fig="([^"]+)"><\/figure>/g, (_, id) => (IMG.has(`fig:${id}`) && FIGS[id] ? `<figure><img src="${IMG.get(`fig:${id}`)}" alt=""><figcaption>${esc(FIGS[id].caption)}</figcaption></figure>` : ""));
  let lead = "";
  html = html.replace(/^\s*<p>([\s\S]*?)<\/p>/, (_, t) => { lead = t; return ""; });
  return { front, html, lead };
}

function chapterHtml(slug, index, truncate) {
  const { front, html, lead } = prepare(readFileSync(`content/guides/es/${slug}.mdx`, "utf8"));
  let content = html;
  if (truncate) {
    const parts = content.split(/(?=<h2>)/);
    const total = content.length;
    let acc = 0; const keep = [];
    for (const p of parts) { if (acc > total * 0.38 && keep.length > 1) break; keep.push(p); acc += p.length; }
    content = keep.join("");
  }
  const sources = !truncate && Array.isArray(front.sources) && front.sources.length
    ? `<div class="sources"><h4>Fuentes y lecturas</h4><ul>${front.sources.map((s) => `<li>${esc(s.label)}: ${esc(s.url)}</li>`).join("")}</ul></div>`
    : "";
  const art = IMG.get(`op:${OPENER[slug]}`);
  const opener = `<section class="opener">${art ? `<img src="${art}" alt="">` : ""}<div class="txt"><div class="num">Capítulo ${ROMAN[index]}</div><h1>${esc(front.title)}</h1><div class="rule"></div><p class="stand">${lead}</p></div></section>`;
  return `${opener}<section class="chapter-body body">${content}${sources}</section>`;
}

function bookHtml(book, chapters, sample, totalChapters) {
  const titles = chapters.map((slug) => YAML.parse(readFileSync(`content/guides/es/${slug}.mdx`, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).title);
  const toc = sample ? "" : `<section class="toc"><h2>Índice</h2><ol>${titles.map((t) => `<li>${esc(t)}</li>`).join("")}</ol></section>`;
  const imprint = `<section class="imprint"><p><strong>${esc(book.title)}</strong></p>
<p>${esc(book.description)}</p>
<p>El contenido es divulgativo: no sustituye la formación presencial, el asesoramiento de un profesional ni la lectura de la normativa vigente, que puede cambiar. Las medidas, temperaturas, tiempos y rangos son orientativos; ajusta siempre al equipo, al terreno y a las indicaciones de cada fabricante.</p>
<p>© ${YEAR} ${SITE_NAME}. Todos los derechos reservados. ${sample ? "Muestra gratuita: contiene solo una parte del primer capítulo." : "Prohibida su reproducción o distribución sin permiso."}</p></section>`;
  const body = chapters.map((slug, i) => chapterHtml(slug, i, sample && i === 0)).join("");
  const art = IMG.get(`cv:${book.id}`);
  const cover = `<section class="cover">${art ? `<img class="art" src="${art}" alt="">` : ""}<div class="shade"></div><div class="top"><div class="brand">${SITE_NAME}</div><h1>${esc(book.title)}</h1><div class="rule"></div><div class="sub">${esc(book.description.split(".")[0])}.</div>${sample ? '<div class="tag">Muestra gratuita</div>' : ""}</div><div class="foot">${YEAR}</div></section>`;
  const front = sample ? "" : `<section class="leaf halftitle"><h1>${esc(book.title)}</h1></section><section class="leaf title-page"><h1>${esc(book.title)}</h1><div class="rule"></div><div class="sub">${esc(book.forWho)}</div><div class="by">${SITE_NAME}</div></section>${imprint}${toc}`;
  const more = sample ? `<section class="more"><h2>Hasta aquí la muestra</h2><p>El libro completo reúne ${totalChapters} capítulos con todo el contenido, tablas y listas de comprobación.</p><p style="color:#8a8576">${SITE_NAME}</p></section>` : "";
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${esc(book.title)}</title><style>${CSS.replace("string(booktitle)", JSON.stringify(book.title))}</style></head><body><span class="bt" style="position:absolute;height:0;overflow:hidden">${esc(book.title)}</span>${cover}${front}${body}${more}</body></html>`;
}

function render(htmlString, outFile) {
  const tmp = join(tmpdir(), `ebook-${Date.now()}-${Math.random().toString(36).slice(2)}.html`);
  writeFileSync(tmp, htmlString);
  const r = spawnSync(CHROME, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--no-sandbox", `--print-to-pdf=${outFile}`, "--virtual-time-budget=30000", pathToFileURL(tmp).href], { encoding: "utf8", timeout: 300000 });
  rmSync(tmp, { force: true });
  if (!existsSync(outFile)) throw new Error(`Chrome no generó ${outFile}: ${r.stderr || r.error}`);
}

if (!existsSync(CHROME)) { console.error(`No se encuentra Chrome en ${CHROME}. Define CHROME_PATH.`); process.exit(1); }
mkdirSync("private/ebooks", { recursive: true });
mkdirSync("public/muestras", { recursive: true });
const only = process.argv[2];
for (const book of EBOOKS) {
  if (only && only !== book.id) continue;
  render(bookHtml(book, book.chapters, false, book.chapters.length), `${process.cwd()}/private/ebooks/${book.id}.pdf`);
  render(bookHtml(book, book.chapters.slice(0, 1), true, book.chapters.length), `${process.cwd()}/public/muestras/${book.id}-muestra.pdf`);
  console.log(`  ${book.id}: completo y muestra`);
}
console.log(`Ebooks generados`);
