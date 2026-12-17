import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import type { Locale } from "@/i18n/routes";
import { CLUSTERS, type ClusterId } from "@content/clusters";
import { TOOLS, type ToolId } from "@content/tools";
import { DOWNLOADS } from "@content/downloads";

const frontmatter = z.object({
  key: z.string(),
  title: z.string().min(10).max(75),
  description: z.string().min(40).max(165),
  cluster: z.enum(Object.keys(CLUSTERS) as [ClusterId, ...ClusterId[]]),
  role: z.enum(["pillar", "spoke"]),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  related: z.array(z.string()).default([]),
  tool: z.enum(Object.keys(TOOLS) as [ToolId, ...ToolId[]]).optional(),
  download: z.string().refine((id) => DOWNLOADS.some((d) => d.id === id), "descarga inexistente").optional(),
  shop: z.array(z.object({ label: z.string(), query: z.string() })).default([]),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
});
export type Guide = z.infer<typeof frontmatter> & { slug: string; locale: Locale; body: string };

const cache = new Map<Locale, Guide[]>();

/** Guías de un idioma. Un error en el frontmatter rompe el build a propósito. */
export function getGuides(locale: Locale): Guide[] {
  const hit = cache.get(locale);
  if (hit && process.env.NODE_ENV === "production") return hit;
  const dir = join(process.cwd(), "content/guides", locale);
  const guides = readdirSync(dir).filter((f) => f.endsWith(".mdx")).map((file) => {
    const { data, content } = matter(readFileSync(join(dir, file), "utf8"));
    const parsed = frontmatter.safeParse(data);
    if (!parsed.success) throw new Error(`${locale}/${file}: ${parsed.error.message}`);
    return { ...parsed.data, slug: file.replace(/\.mdx$/, ""), locale, body: content };
  });
  guides.sort((a, b) => (a.role === b.role ? a.title.localeCompare(b.title) : a.role === "pillar" ? -1 : 1));
  cache.set(locale, guides);
  return guides;
}
