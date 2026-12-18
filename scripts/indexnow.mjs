/**
 * Envía a IndexNow (Bing, Yandex y otros) las URL del sitemap. La clave es pública por diseño:
 * el archivo public/<clave>.txt la demuestra. Uso: SITE=https://dominio node scripts/indexnow.mjs
 */
import { readdirSync } from "node:fs";
const site = (process.env.SITE || "https://monte-y-filo.vercel.app").replace(/\/$/, "");
const key = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace(".txt", "");
if (!key) throw new Error("Falta public/<clave>.txt");
const xml = await (await fetch(site + "/sitemap.xml")).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: site + "/" + key + ".txt", urlList }),
});
console.log(urlList.length + " URL enviadas, respuesta " + res.status);
