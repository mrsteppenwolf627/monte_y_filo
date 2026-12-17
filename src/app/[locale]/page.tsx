import Link from "next/link";
import { path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { getGuides } from "@/lib/content";
import { absolute, clustersWithGuides } from "@/lib/pages";
import { JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/config/site";
import { CLUSTERS } from "@content/clusters";
import { TOOLS, TOOL_IDS } from "@content/tools";
import { CardGrid, Container, PageTitle } from "@/components/ui";
import { Newsletter } from "@/components/newsletter";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("home", await getLocale(params)); }

export default async function Home({ params }: Props) {
  const locale = await getLocale(params);
  const t = dict(locale);
  const guides = getGuides(locale);
  return (
    <Container>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: absolute(path(locale)), inLanguage: locale }} />
      <PageTitle title={t.home.title} intro={t.home.intro} />
      <h2 className="mb-3 text-2xl font-semibold">{t.home.topics}</h2>
      <ul className="mb-10 flex flex-wrap gap-3">
        {clustersWithGuides(locale).map((c) => <li key={c}><Link href={path(locale, "topics", CLUSTERS[c][locale].slug)} className="btn-ghost">{CLUSTERS[c][locale].name}</Link></li>)}
      </ul>
      <h2 className="mb-3 text-2xl font-semibold">{t.home.latest}</h2>
      <CardGrid items={guides.filter((g) => g.role === "pillar").slice(0, 6).map((g) => ({ href: path(locale, "guides", g.slug), title: g.title, text: g.description }))} />
      <h2 className="mb-3 mt-10 text-2xl font-semibold">{t.home.tools}</h2>
      <CardGrid items={TOOL_IDS.map((id) => ({ href: path(locale, "tools", TOOLS[id][locale].slug), title: TOOLS[id][locale].title, text: TOOLS[id][locale].description }))} />
      <p className="mt-10"><Link href={path(locale, "downloads")} className="btn">{t.home.downloads}</Link></p>
      <div className="mt-10 max-w-md"><Newsletter t={t.newsletter} locale={locale} /></div>
    </Container>
  );
}
