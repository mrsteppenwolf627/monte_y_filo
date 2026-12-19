// Uso: node scripts/ingest-product.mjs <id-producto>
// Toma la última imagen "Gemini_Generated_Image_*" de Descargas, la pasa a WebP (máx. 1200 px)
// en public/img/productos-ia/<id>.webp, borra el original y apunta sus medidas en content/product-images-ia.json.
import { readdirSync, statSync, unlinkSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";
import sharp from "sharp";
const id = process.argv[2];
if (!/^[a-z0-9-]+$/.test(id ?? "")) { console.error("id inválido"); process.exit(1); }
const dir = join(homedir(), "Downloads");
const files = readdirSync(dir).filter((f) => /^Gemini_Generated_Image_.*\.(jpe?g|png|webp)$/i.test(f)).map((f) => ({ f, t: statSync(join(dir, f)).mtimeMs })).sort((a, b) => b.t - a.t);
if (!files.length) { console.error("sin descargas"); process.exit(1); }
if (Date.now() - files[0].t > 5 * 60_000) { console.error("la última descarga tiene más de 5 min"); process.exit(1); }
mkdirSync("public/img/productos-ia", { recursive: true });
const info = await sharp(join(dir, files[0].f)).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 82 }).toFile(`public/img/productos-ia/${id}.webp`);
unlinkSync(join(dir, files[0].f));
const file = "content/product-images-ia.json";
const data = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
data[id] = { src: `/img/productos-ia/${id}.webp`, width: info.width, height: info.height };
writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
console.log(id, info.width + "x" + info.height, Math.round(info.size / 1024) + " KB");
