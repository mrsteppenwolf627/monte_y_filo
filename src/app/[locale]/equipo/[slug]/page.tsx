import { notFound } from "next/navigation";
import { path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/config/site";
import { PRODUCTS } from "@content/products";
import { Breadcrumbs, Container, PageTitle } from "@/components/ui";
import { ShopLinks } from "@/components/shop-links";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PRODUCTS.map((p) => ({ slug: p.id }));

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.id === slug);
  if (!product) notFound();
  return { locale, product };
}

export async function generateMetadata({ params }: Props) {
  const { locale, product } = await load(params);
  return pageMetadata(`product:${product.id}`, locale);
}

export default async function ProductPage({ params }: Props) {
  const { locale, product: p } = await load(params);
  const t = dict(locale).gear;
  const name = `${p.brand} ${p.name}`;
  const crumbs = [{ name: SITE.name, path: path(locale) }, { name: t.title, path: path(locale, "gear") }, { name, path: path(locale, "gear", p.id) }];
  return (
    <Container prose>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <PageTitle title={name} intro={t.intro} />
      <div className="prose">
        <h2>{t.specs}</h2>
        <table><tbody>{p.specs[locale].map(([k, v]) => <tr key={k}><th>{k}</th><td>{v}</td></tr>)}</tbody></table>
        <h2>{t.goodFor}</h2>
        <p>{p.goodFor[locale]}</p>
        <h2>{t.watch}</h2>
        <p>{p.watch[locale]}</p>
        <p><a href={p.maker} target="_blank" rel="noopener">{t.maker}</a> · {t.checked} {p.checked}</p>
        {p.verification === "pending" && <p className="rounded-card bg-warn-bg p-3 text-warn">{locale === "es" ? "Dato provisional: pendiente de contrastar con la ficha oficial." : "Provisional data: still to be checked against the official page."}</p>}
      </div>
      <ShopLinks links={[{ label: name, query: p.query }]} group="equipo" locale={locale} />
    </Container>
  );
}
