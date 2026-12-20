// Genera variantes de 640 px (name-640.webp) de las imágenes de portada y de guías para servirlas con srcset en móvil.
// Uso: node scripts/responsive.mjs   (idempotente; solo crea las que faltan o están desactualizadas)
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const ROOTS = ["public/img", "public/img/guias"];
let made = 0;
for (const root of ROOTS) {
  for (const f of readdirSync(root)) {
    if (!f.endsWith(".webp") || /-640\.webp$/.test(f)) continue;
    const src = join(root, f);
    if (!statSync(src).isFile()) continue;
    const out = join(root, f.replace(/\.webp$/, "-640.webp"));
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
    const meta = await sharp(src).metadata();
    if ((meta.width ?? 0) <= 700) continue;
    await sharp(src).resize({ width: 640 }).webp({ quality: 74 }).toFile(out);
    made++;
  }
}
console.log(`Variantes de 640 px creadas: ${made}`);
