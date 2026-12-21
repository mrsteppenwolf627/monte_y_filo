import { CLUSTERS, type Cluster, type ClusterId, type Sub } from "../../content/clusters";
import { path, type Locale } from "../i18n/routes";

/**
 * Arquitectura de URLs: la URL replica la jerarquía visible en las migas.
 *   /<tema>                        hub del tema
 *   /<tema>/<subtema>              subhub
 *   /<tema>/<subtema>/<guía>       guía (satélite del subhub)
 *   /<tema>/<subtema>/directorio   directorio de modelos del subtema (solo español)
 */
const segments = (locale: Locale, cluster: ClusterId, sub: string) => {
  const c = (CLUSTERS[cluster] as Cluster)[locale];
  const s = ((CLUSTERS[cluster] as Cluster).subs as Record<string, Sub>)[sub]?.[locale];
  if (!c || !s) throw new Error(`Sin texto en ${locale} para ${cluster}/${sub}`);
  return `${c.slug}/${s.slug}`;
};

export const guideHref = (g: { locale: Locale; cluster: ClusterId; sub: string; slug: string }) => path(g.locale, undefined, `${segments(g.locale, g.cluster, g.sub)}/${g.slug}`);
export const dirHref = (d: { cluster: ClusterId; sub: string }) => path("es", undefined, `${segments("es", d.cluster, d.sub)}/directorio`);
export const fichaHref = (f: { cluster: ClusterId; sub: string; slug: string }) => path("es", undefined, `${segments("es", f.cluster, f.sub)}/${f.slug}`);
