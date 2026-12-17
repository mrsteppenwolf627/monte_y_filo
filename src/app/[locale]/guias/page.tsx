import Link from "next/link";
import { path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { getGuides } from "@/lib/content";
import { clustersWithGuides } from "@/lib/pages";
import { pageMetadata } from "@/lib/seo";
import { CLUSTERS } from "@content/clusters";
import { CardGrid, Container, PageTitle } from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("guides", await getLocale(params)); }

export default async function Guides({ params }: Props) {
  const locale = await getLocale(params);
  return (
    <Container>
      <PageTitle title={dict(locale).nav.guides} />
      {clustersWithGuides(locale).map((c) => (
        <section key={c} className="mb-10">
          <h2 className="mb-3 text-2xl font-semibold"><Link href={path(locale, "topics", CLUSTERS[c][locale].slug)} className="hover:underline">{CLUSTERS[c][locale].name}</Link></h2>
          <CardGrid items={getGuides(locale).filter((g) => g.cluster === c).map((g) => ({ href: path(locale, "guides", g.slug), title: g.title, text: g.description }))} />
        </section>
      ))}
    </Container>
  );
}
