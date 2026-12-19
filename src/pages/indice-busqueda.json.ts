import { allPages } from "../lib/pages";

/** Índice para el buscador del navegador: una entrada por página pública (sin legales ni la propia búsqueda). */
export async function GET() {
  const pages = await allPages();
  const rows = pages
    .filter((p) => p.key !== "search" && !p.key.startsWith("info:"))
    .map((p) => ({ l: p.locale, t: p.title, d: p.description.slice(0, 160), u: p.path, k: p.key.split(":")[0] }));
  return new Response(JSON.stringify(rows), { headers: { "Content-Type": "application/json" } });
}
