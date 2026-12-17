import { dict } from "@/i18n/dict";
import { getLocale } from "@/lib/params";
import { pageMetadata } from "@/lib/seo";
import { Container, PageTitle } from "@/components/ui";
import { Newsletter } from "@/components/newsletter";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) { return pageMetadata("shop", await getLocale(params)); }

/** Productos propios previstos. Sin precio ni botón de compra hasta que existan. */
const ITEMS = {
  es: [["Cuaderno de campo (libro impreso)", "Registro de salidas, listas y afilado para escribir a mano."], ["Planificador de rutas (PDF)", "Versión ampliada de las fichas gratuitas."]],
  en: [["Field notebook (printed book)", "Trip, packing and sharpening logs to fill in by hand."], ["Trip planner (PDF)", "An extended version of the free sheets."]],
};

export default async function Shop({ params }: Props) {
  const locale = await getLocale(params);
  const t = dict(locale);
  return (
    <Container prose>
      <PageTitle title={t.shop.title} intro={t.shop.intro} />
      <ul className="space-y-4">
        {ITEMS[locale].map(([title, text]) => (
          <li key={title} className="card">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="text-sm text-muted">{text}</p>
            <p className="mt-2 text-sm font-semibold">{t.shop.soon}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10"><Newsletter t={t.newsletter} locale={locale} /></div>
    </Container>
  );
}
