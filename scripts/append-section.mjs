// Uso: node scripts/append-section.mjs <archivo.mdx> <borrador.md>
// Inserta el borrador justo antes de "## Cómo seguir" (o al final si no existe).
import fs from "fs";
const [file, draft] = process.argv.slice(2);
const p = file.includes("/") || file.includes("\\") ? file : `content/guides/es/${file}`;
let s = fs.readFileSync(p, "utf8");
const add = fs.readFileSync(draft, "utf8").trim() + "\n\n";
const i = s.lastIndexOf("## Cómo seguir");
s = i >= 0 ? s.slice(0, i) + add + s.slice(i) : s.trimEnd() + "\n\n" + add;
fs.writeFileSync(p, s);
const words = s.split(/^---$/m).pop().split(/\s+/).filter(Boolean).length;
console.log(file, words, "palabras");
