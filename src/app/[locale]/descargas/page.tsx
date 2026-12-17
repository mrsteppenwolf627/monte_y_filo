import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { DOWNLOADS } from "@content/downloads";
import { Container, PageTitle } from "@/components/ui";
import { TrackedLink } from "@/components/links";
import { Newsletter } from "@/components/newsletter";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("downloads", await getLocale(params)); }

export default async function Downloads({ params }: Props) {
  const locale = await getLocale(params);
  const t = dict(locale);
  return (
    <Container prose>
      <PageTitle title={t.downloads.title} intro={t.downloads.intro} />
      {locale === "en" && <p className="mb-4 text-muted">The sheets are currently available in Spanish only.</p>}
      <ul className="space-y-4">
        {DOWNLOADS.map((d) => (
          <li key={d.id} className="card" lang="es">
            <h2 className="text-lg font-semibold">{d.title}</h2>
            <p className="mb-3 text-sm text-muted">{d.description}</p>
            <TrackedLink href={`/descargas/${d.id}.pdf`} metric="download" group="descargas" download className="btn">{t.downloads.get}</TrackedLink>
          </li>
        ))}
      </ul>
      <div className="mt-10"><Newsletter t={t.newsletter} locale={locale} /></div>
    </Container>
  );
}
