import { notFound } from "next/navigation";
import { getDict, isLocale } from "@/i18n/dict";
import { getPlants, getShops } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { SavedLists } from "@/components/SavedLists";

export async function generateMetadata({ params }: PageProps<"/[lang]/saved">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return { ...pageMeta(lang, "/saved", d.saved.title, d.saved.sub), robots: { index: false } };
}

export default async function SavedPage({ params }: PageProps<"/[lang]/saved">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.saved.title} sub={d.saved.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: d.nav.saved }]} />
      <Container>
        <SavedLists lang={lang} plants={getPlants()} shops={getShops()} />
      </Container>
    </>
  );
}
