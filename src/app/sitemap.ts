import type { MetadataRoute } from "next";
import { absolute, allPages, alternates } from "@/lib/pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages().map((p) => ({
    url: absolute(p.path),
    lastModified: p.updated,
    alternates: { languages: Object.fromEntries(Object.entries(alternates(p.key)).map(([l, to]) => [l, absolute(to!)])) },
  }));
}
