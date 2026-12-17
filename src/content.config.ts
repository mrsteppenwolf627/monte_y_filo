import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { CLUSTERS, CLUSTER_IDS, type ClusterId } from "../content/clusters";
import { TOOLS, type ToolId } from "../content/tools";
import { DOWNLOADS } from "../content/downloads";
import { DIRECTORIES, findProduct } from "../content/products";
import VIDEOS from "../content/videos.json";

/** Guías: content/guides/{es,en}/*.mdx. Un error en el frontmatter rompe el build a propósito. */
const guides = defineCollection({
  loader: glob({ base: "./content/guides", pattern: "*/*.mdx", generateId: ({ entry }) => entry.replace(/\.mdx$/, "") }),
  schema: z.object({
    key: z.string(),
    title: z.string().min(10).max(75),
    description: z.string().min(40).max(165),
    cluster: z.enum(CLUSTER_IDS as [ClusterId, ...ClusterId[]]),
    sub: z.string(),
    /** ids de content/products.ts mencionados en el texto con <P id="...">. */
    products: z.array(z.string().refine((id) => Boolean(findProduct(id)), "producto inexistente")).default([]),
    directory: z.string().refine((id) => DIRECTORIES.some((d) => d.id === id), "directorio inexistente").optional(),
    role: z.enum(["pillar", "spoke"]),
    updated: z.coerce.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    related: z.array(z.string()).default([]),
    tool: z.enum(Object.keys(TOOLS) as [ToolId, ...ToolId[]]).optional(),
    download: z.string().refine((id) => DOWNLOADS.some((d) => d.id === id), "descarga inexistente").optional(),
    /** Foto de portada opcional (ruta dentro de public/). Sin ella, portada tipográfica. */
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    /** ids de vídeos de YouTube comprobados con scripts/videos.mjs (content/videos.json). */
    videos: z.array(z.string().refine((id) => id in VIDEOS, "vídeo no registrado: usa scripts/videos.mjs add")).default([]),
    shop: z.array(z.object({ label: z.string(), query: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }).refine((g) => g.sub in CLUSTERS[g.cluster].subs, "subclúster inexistente"),
});

export const collections = { guides };
