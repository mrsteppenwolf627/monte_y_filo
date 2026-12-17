import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

/** Abierto a buscadores y a bots de respuesta (GEO). Las API responden solo a POST. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "PerplexityBot", "ClaudeBot", "Claude-SearchBot", "Google-Extended", "Bingbot"], allow: "/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
