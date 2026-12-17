import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import { LOCALES, path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { SITE } from "@/config/site";
import { allPages, alternates } from "@/lib/pages";
import { getLocale } from "@/lib/params";
import { LangSwitch } from "@/components/links";

export const dynamicParams = false;
export const generateStaticParams = () => LOCALES.map((locale) => ({ locale }));
export const metadata: Metadata = { metadataBase: new URL(SITE.url), title: { default: SITE.name, template: `%s | ${SITE.name}` } };

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const locale = await getLocale(params);
  const t = dict(locale);
  const other = locale === "es" ? "en" : "es";
  const pairs = Object.fromEntries(allPages().filter((p) => p.locale === locale).flatMap((p) => {
    const to = alternates(p.key)[other];
    return to ? [[p.path, to]] : [];
  }));
  return (
    <html lang={locale}>
      <body>
        <header className="border-b border-line">
          <nav className="mx-auto flex max-w-[var(--container-page)] flex-wrap items-center gap-x-5 gap-y-2 px-4 py-4">
            <Link href={path(locale)} className="mr-auto text-xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>{SITE.name}</Link>
            {(["guides", "tools", "downloads", "gear", "shop"] as const).map((s) => <Link key={s} href={path(locale, s)} className="hover:underline">{t.nav[s]}</Link>)}
            <LangSwitch pairs={pairs} label={other.toUpperCase()} fallback={path(other)} />
          </nav>
        </header>
        <main>{children}</main>
        <footer className="mt-12 border-t border-line">
          <div className="mx-auto max-w-[var(--container-page)] px-4 py-6 text-sm text-muted">
            <nav className="flex flex-wrap gap-4">
              {(["about", "affiliates", "legal", "privacy", "cookies"] as const).map((s) => <Link key={s} href={path(locale, s)} className="underline">{t.footer[s]}</Link>)}
            </nav>
            <p className="mt-3">{SITE.name}. {t.footer.note}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
