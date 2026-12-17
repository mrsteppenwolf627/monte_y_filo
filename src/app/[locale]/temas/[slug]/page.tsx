import { notFound } from "next/navigation";
import { isLocale, path } from "@/i18n/routes";
import { getLocale } from "@/lib/params";
import { getGuides } from "@/lib/content";
import { clustersWithGuides } from "@/lib/pages";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/config/site";
import { CLUSTERS } from "@content/clusters";
import { TOOLS, TOOL_IDS } from "@content/tools";
import { Breadcrumbs, CardGrid, Container, PageTitle } from "@/components/ui";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => {
  const { locale } = params;
  return isLocale(locale) ? clustersWithGuides(locale).map((c) => ({ slug: CLUSTERS[c][locale].slug })) : [];
};

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const id = clustersWithGuides(locale).find((c) => CLUSTERS[c][locale].slug === slug);
  if (!id) notFound();
  return { locale, id };
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await load(params);
  return pageMetadata(`topic:${id}`, locale);
}

export default async function Topic({ params }: Props) {
  const { locale, id } = await load(params);
  const c = CLUSTERS[id][locale];
  const crumbs = [{ name: SITE.name, path: path(locale) }, { name: c.name, path: path(locale, "topics", c.slug) }];
  return (
    <Container>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <PageTitle title={c.name} intro={c.intro} />
      <CardGrid items={[
        ...getGuides(locale).filter((g) => g.cluster === id).map((g) => ({ href: path(locale, "guides", g.slug), title: g.title, text: g.description })),
        ...TOOL_IDS.filter((t) => TOOLS[t].cluster === id).map((t) => ({ href: path(locale, "tools", TOOLS[t][locale].slug), title: TOOLS[t][locale].title, text: TOOLS[t][locale].description })),
      ]} />
    </Container>
  );
}
