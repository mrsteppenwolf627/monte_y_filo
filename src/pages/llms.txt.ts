import { SITE } from "../config/site";
import { absolute, allPages } from "../lib/pages";

export async function GET() {
  const pages = (await allPages()).filter((p) => p.key !== "search");
  const list = (prefix: string) => pages.filter((p) => p.locale === "es" && p.key.startsWith(prefix)).map((p) => `- [${p.title}](${absolute(p.path)}): ${p.description}`);
  const body = [`# ${SITE.name}`, "", `> ${SITE.tagline.es}. Guías en español sobre bushcraft, cuchillería y material de montaña, herramientas gratuitas y normativa citada. No publica reseñas de pruebas no realizadas.`, "", "## Guías", ...list("guide:"), "", "## Herramientas", ...list("tool:"), "", "## Directorios de material (enlaces de afiliado)", ...list("dir:"), "", "## Temas", ...list("hub:"), ...list("sub:"), ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
