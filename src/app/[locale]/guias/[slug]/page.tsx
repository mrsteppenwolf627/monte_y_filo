import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { isLocale, path, type Locale } from "@/i18n/routes";
import { dict } from "@/i18n/dict";
import { getGuides } from "@/lib/content";
import { getLocale } from "@/lib/params";
import { absolute } from "@/lib/pages";
import { breadcrumbLd, JsonLd, pageMetadata } from "@/lib/seo";
import { SITE } from "@/config/site";
import { CLUSTERS } from "@content/clusters";
import { TOOLS } from "@content/tools";
import { DOWNLOADS } from "@content/downloads";
import { Breadcrumbs, Container } from "@/components/ui";
import { ShopLinks } from "@/components/shop-links";
import { TrackedLink } from "@/components/links";

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { locale: string } }) => (isLocale(params.locale) ? getGuides(params.locale).map((g) => ({ slug: g.slug })) : []);

async function load(params: Props["params"]) {
  const locale: Locale = await getLocale(params);
  const { slug } = await params;
  const found = getGuides(locale).find((g) => g.slug === slug);
  if (!found) notFound();
  return { locale, guide: found };
}

export async function generateMetadata({ params }: Props) {
  const { locale, guide } = await load(params);
  return pageMetadata(`guide:${guide.key}`, locale);
}

export default async function GuidePage({ params }: Props) {
  const { locale, guide } = await load(params);
  const t = dict(locale);
  const all = getGuides(locale);
  const cluster = CLUSTERS[guide.cluster][locale];
  const url = path(locale, "guides", guide.slug);
  // Enlaces relacionados declarados más el resto del clúster (así todo satélite enlaza a su pilar y viceversa).
  const related = [...new Set([...guide.related.map((k) => all.find((g) => g.key === k)), ...all.filter((g) => g.cluster === guide.cluster)])].filter((g) => g && g.key !== guide.key);
  const crumbs = [{ name: SITE.name, path: path(locale) }, { name: cluster.name, path: path(locale, "topics", cluster.slug) }, { name: guide.title, path: url }];
  const tool = guide.tool ? TOOLS[guide.tool][locale] : null;
  const download = locale === "es" ? DOWNLOADS.find((d) => d.id === guide.download) : undefined;
  return (
    <Container prose>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.description, dateModified: guide.updated, inLanguage: locale, mainEntityOfPage: absolute(url), author: { "@type": "Organization", name: SITE.author }, publisher: { "@type": "Organization", name: SITE.name } }} />
      <JsonLd data={breadcrumbLd(crumbs)} />
      {guide.faq.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: guide.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />}
      <Breadcrumbs items={crumbs} />
      <article>
        <h1 className="text-3xl font-bold">{guide.title}</h1>
        <p className="mt-2 text-sm text-muted">{t.guide.updated}: <time dateTime={guide.updated}>{guide.updated}</time></p>
        <div className="prose mt-6">
          <MDXRemote source={guide.body} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
        </div>
        {(tool || download) && (
          <div className="card my-8 flex flex-wrap gap-3">
            {tool && <Link href={path(locale, "tools", tool.slug)} className="btn">{tool.title}</Link>}
            {download && <TrackedLink href={`/descargas/${download.id}.pdf`} metric="download" group="guias" download className="btn-ghost">{t.downloads.get}: {download.title}</TrackedLink>}
          </div>
        )}
        <ShopLinks links={guide.shop} group="guias" locale={locale} />
        {guide.faq.length > 0 && (
          <section className="prose">
            <h2>{t.guide.faq}</h2>
            {guide.faq.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
          </section>
        )}
        {guide.sources.length > 0 && (
          <section className="prose">
            <h2>{t.guide.sources}</h2>
            <ul>{guide.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank">{s.label}</a></li>)}</ul>
          </section>
        )}
      </article>
      {related.length > 0 && (
        <nav className="prose">
          <h2>{t.guide.related}</h2>
          <ul>{related.map((g) => <li key={g!.key}><Link href={path(locale, "guides", g!.slug)}>{g!.title}</Link></li>)}</ul>
        </nav>
      )}
    </Container>
  );
}
