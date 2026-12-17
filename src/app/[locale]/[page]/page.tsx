import { notFound } from "next/navigation";
import { isLocale, SECTIONS } from "@/i18n/routes";
import { getLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { INFO, type InfoId } from "@content/pages";
import { Container, PageTitle } from "@/components/ui";

type Props = { params: Promise<{ locale: string; page: string }> };
const IDS = Object.keys(INFO) as InfoId[];
export const dynamicParams = false;
// El proxy traduce el segmento inglés al nombre español de la carpeta.
export const generateStaticParams = ({ params }: { params: { locale: string } }) => (isLocale(params.locale) ? IDS.map((id) => ({ page: SECTIONS[id].es })) : []);

async function load(params: Props["params"]) {
  const locale = await getLocale(params);
  const { page } = await params;
  const id = IDS.find((i) => SECTIONS[i].es === page);
  if (!id) notFound();
  return { locale, id };
}

export async function generateMetadata({ params }: Props) {
  const { locale, id } = await load(params);
  return pageMetadata(`info:${id}`, locale);
}

export default async function Info({ params }: Props) {
  const { locale, id } = await load(params);
  const page = INFO[id][locale];
  return (
    <Container prose>
      <PageTitle title={page.title} />
      <div className="prose">{page.body.map((p) => <p key={p}>{p}</p>)}</div>
    </Container>
  );
}
