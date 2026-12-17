import { amazonUrl, affiliateActive, type AffiliateGroup } from "@/lib/affiliate";
import { dict } from "@/i18n/dict";
import type { Locale } from "@/i18n/routes";
import { TrackedLink } from "./links";

/** Bloque de enlaces a tiendas, siempre con su aviso. */
export function ShopLinks({ links, group, locale }: { links: readonly { label: string; query: string }[]; group: AffiliateGroup; locale: Locale }) {
  if (!links.length) return null;
  const t = dict(locale);
  return (
    <aside className="card my-8">
      <ul className="flex flex-wrap gap-3">
        {links.map((l) => (
          <li key={l.query}>
            <TrackedLink href={amazonUrl(l.query, group)} metric="affiliate_click" group={group} className="btn-ghost">{l.label} · {t.gear.search}</TrackedLink>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-muted">{affiliateActive() ? t.affiliate.on : t.affiliate.off}</p>
    </aside>
  );
}
