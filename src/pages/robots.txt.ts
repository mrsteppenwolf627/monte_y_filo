import { SITE } from "../config/site";

/** Abierto a buscadores y a bots de respuesta (GEO). */
export function GET() {
  const bots = ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Bingbot"];
  return new Response(bots.map((b) => `User-Agent: ${b}\nAllow: /\n`).join("\n") + `\nSitemap: ${SITE.url}/sitemap.xml\n`);
}
