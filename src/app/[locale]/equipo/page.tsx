import { path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { PRODUCTS } from "@content/products";
import { CardGrid, Container, PageTitle } from "@/components/ui";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("gear", await getLocale(params)); }

export default async function Gear({ params }: Props) {
  const locale = await getLocale(params);
  const t = dict(locale).gear;
  return (
    <Container>
      <PageTitle title={t.title} intro={t.intro} />
      <CardGrid items={PRODUCTS.map((p) => ({ href: path(locale, "gear", p.id), title: `${p.brand} ${p.name}`, text: p.goodFor[locale] }))} />
    </Container>
  );
}
