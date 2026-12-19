// Uso: node scripts/ingest-image.mjs <id>
// Toma la última imagen "Gemini_Generated_Image_*" de Descargas, la pasa a WebP (máx. 1344 px de ancho)
// en public/img/guias/<id>.webp, borra el original y escribe sus medidas en content/figures.dims.json.
import { readdirSync, statSync, unlinkSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import sharp from "sharp";
const id = process.argv[2];
if (!/^[a-z0-9-]+$/.test(id ?? "")) { console.error("id inválido"); process.exit(1); }
const dir = join(homedir(), "Downloads");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
for (let n = 0; n < 120 && !readdirSync(dir).some((f) => f.startsWith(`BW_${id}.`) && !f.endsWith(".crdownload")); n++) await wait(1000);
await wait(1500);
const files = readdirSync(dir).filter((f) => (f.startsWith(`BW_${id}.`) || /^Gemini_Generated_Image_.*\.(jpe?g|png|webp)$/i.test(f))).map((f) => ({ f, t: statSync(join(dir, f)).mtimeMs })).sort((a, b) => b.t - a.t);
if (!files.length) { console.error("sin descargas"); process.exit(1); }
if (Date.now() - files[0].t > 5 * 60_000) { console.error("la última descarga tiene más de 5 min"); process.exit(1); }
mkdirSync("public/img/guias", { recursive: true });
const out = id.startsWith("cover-") ? `public/img/${id.slice(6)}.webp` : `public/img/guias/${id}.webp`;
const info = await sharp(join(dir, files[0].f)).resize({ width: 1344, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out);
unlinkSync(join(dir, files[0].f));
if (id.startsWith("cover-")) { console.log(id, info.width + "x" + info.height); process.exit(0); }
const dimsFile = "content/figures.dims.json";
const dims = existsSync(dimsFile) ? JSON.parse(readFileSync(dimsFile, "utf8")) : {};
dims[id] = { width: info.width, height: info.height };
writeFileSync(dimsFile, JSON.stringify(dims, null, 2) + "\n");
console.log(id, info.width + "x" + info.height, Math.round(info.size / 1024) + " KB");
