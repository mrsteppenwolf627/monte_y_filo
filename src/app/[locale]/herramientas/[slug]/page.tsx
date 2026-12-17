import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { getGuides } from "@/lib/content";
import { absolute } from "@/lib/pages";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/config/site";
import { TOOLS, TOOL_IDS } from "@content/tools";
import { PRODUCTS } from "@content/products";
import { Breadcrumbs, Container, PageTitle } from "@/components/ui";
import { KnifeChecker } from "@/components/tools/knife-checker";
import { SharpeningAngle } from "@/components/tools/sharpening-angle";
import { PackWeight } from "@/components/tools/pack-weight";
import { KnifeSelector } from "@/components/tools/knife-selector";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => {
  const { locale } = params;
  return isLocale(locale) ? TOOL_IDS.map((id) => ({ slug: TOOLS[id][locale].slug })) : [];
};

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { slug } = await params;
  const id = TOOL_IDS.find((t) => TOOLS[t][locale].slug === slug);
  if (!id) notFound();
  return { locale, id };
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await load(params);
  return pageMetadata(`tool:${id}`, locale);
}

export default async function Tool({ params }: Props) {
  const { locale, id } = await load(params);
  const meta = TOOLS[id][locale];
  const url = path(locale, "tools", meta.slug);
  const crumbs = [{ name: SITE.name, path: path(locale) }, { name: dict(locale).tools.title, path: path(locale, "tools") }, { name: meta.title, path: url }];
  const guides = getGuides(locale).filter((g) => g.tool === id || g.cluster === TOOLS[id].cluster);
  return (
    <Container prose>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: meta.title, description: meta.description, url: absolute(url), applicationCategory: "UtilitiesApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } }} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <PageTitle title={meta.title} intro={meta.description} />
      {id === "knife-checker" && <KnifeChecker locale={locale} />}
      {id === "sharpening-angle" && <SharpeningAngle locale={locale} />}
      {id === "pack-weight" && <PackWeight locale={locale} />}
      {id === "knife-selector" && <KnifeSelector locale={locale} options={PRODUCTS.map((p) => ({ name: `${p.brand} ${p.name}`, href: path(locale, "gear", p.id), type: p.type, steelKind: p.steelKind }))} />}
      {guides.length > 0 && (
        <nav className="prose">
          <h2>{dict(locale).guide.related}</h2>
          <ul>{guides.map((g) => <li key={g.key}><Link href={path(locale, "guides", g.slug)}>{g.title}</Link></li>)}</ul>
        </nav>
      )}
    </Container>
  );
}
