// Gestiona content/videos.json. Uso:
//   node scripts/videos.mjs add ID [ID...]   comprueba cada vídeo con oEmbed de YouTube y lo guarda
//   node scripts/videos.mjs check            vuelve a comprobar que todos los vídeos siguen existiendo
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const FILE = new URL("../content/videos.json", import.meta.url);
const db = existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);
async function oembed(id) {
  const r = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent("https://www.youtube.com/watch?v=" + id)}`);
  return r.ok ? r.json() : null;
}
const [cmd, ...ids] = process.argv.slice(2);
if (cmd === "add") {
  for (const id of ids) {
    const o = await oembed(id);
    if (!o) { console.log("NO EXISTE o no es público:", id); continue; }
    db[id] = { title: o.title, channel: o.author_name, checked: today };
    console.log("ok", id, "|", o.title, "|", o.author_name);
  }
  writeFileSync(FILE, JSON.stringify(db, null, 2) + "\n");
} else if (cmd === "check") {
  let bad = 0;
  for (const id of Object.keys(db)) { const o = await oembed(id); if (!o) { bad++; console.log("ROTO:", id, db[id].title); } else db[id].checked = today; }
  writeFileSync(FILE, JSON.stringify(db, null, 2) + "\n");
  console.log(bad ? `${bad} vídeo(s) rotos` : `${Object.keys(db).length} vídeos correctos`);
  process.exit(bad ? 1 : 0);
}
