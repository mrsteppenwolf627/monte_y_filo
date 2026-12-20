import { SITE } from "../config/site";

/** Abierto a buscadores y a bots de respuesta (GEO). */
export function GET() {
  const bots = ["*", "OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Claude-User", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "Googlebot"];
  return new Response(bots.map((b) => `User-Agent: ${b}\nAllow: /\nDisallow: /api/\n`).join("\n") + `\nSitemap: ${SITE.url}/sitemap.xml\n`);
}
