import { path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { TOOLS, TOOL_IDS } from "@content/tools";
import { CardGrid, Container, PageTitle } from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("tools", await getLocale(params)); }

export default async function Tools({ params }: Props) {
  const locale = await getLocale(params);
  const t = dict(locale).tools;
  return (
    <Container>
      <PageTitle title={t.title} intro={t.intro} />
      <CardGrid items={TOOL_IDS.map((id) => ({ href: path(locale, "tools", TOOLS[id][locale].slug), title: TOOLS[id][locale].title, text: TOOLS[id][locale].description }))} />
    </Container>
  );
}
