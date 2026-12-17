// Avisa a los buscadores de URL nuevas. Solo para la web ya publicada; sin --send no envía nada.
const site = process.env.NEXT_PUBLIC_SITE_URL;
const key = process.env.INDEXNOW_KEY;
if (!site || site.includes("localhost") || !key) {
  console.log("IndexNow desactivado: define NEXT_PUBLIC_SITE_URL (dominio público) e INDEXNOW_KEY.");
  process.exit(0);
}
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!process.argv.includes("--send")) {
  console.log(`Simulación: ${urlList.length} URL. Añade --send para enviarlas.`);
  process.exit(0);
}
const res = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }) });
console.log(res.status);
