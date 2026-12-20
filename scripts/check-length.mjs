// Informe de longitud de las guias (palabras del cuerpo, sin frontmatter). Norma: minimo 5.000.
import fs from "fs";
const dirs = ["content/guides/es", "content/guides/en"];
const MIN = 5000;
const rows = dirs.flatMap((dir) => fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((f) => {
  const body = fs.readFileSync(`${dir}/${f}`, "utf8").split(/^---$/m).pop();
  return [`${dir.split("/").pop()}/${f.replace(".mdx", "")}`, body.split(/\s+/).filter(Boolean).length];
})).sort((a, b) => a[1] - b[1]);
for (const [n, w] of rows) console.log(String(w).padStart(6), w >= MIN ? "ok " : "FALTA", n);
const ok = rows.filter((r) => r[1] >= MIN).length;
console.log(`\n${ok}/${rows.length} guias con al menos ${MIN} palabras`);
