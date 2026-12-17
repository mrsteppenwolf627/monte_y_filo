import { SITE } from "@/config/site";
import { absolute, allPages } from "@/lib/pages";

export const dynamic = "force-static";

export function GET() {
  const list = (prefix: string) => allPages().filter((p) => p.locale === "es" && p.key.startsWith(prefix)).map((p) => `- [${p.title}](${absolute(p.path)}): ${p.description}`);
  const body = [`# ${SITE.name}`, "", `> ${SITE.tagline.es}. Guías en español sobre bushcraft, cuchillería y material de montaña, herramientas gratuitas y normativa citada. No publica reseñas de pruebas no realizadas.`, "", "## Guías", ...list("guide:"), "", "## Herramientas", ...list("tool:"), "", "## Material (datos de fabricante)", ...list("product:"), ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
