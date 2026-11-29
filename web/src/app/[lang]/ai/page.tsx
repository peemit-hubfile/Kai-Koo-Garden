import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/types";
import { getDict, isLocale } from "@/i18n/dict";
import { getPlants, getShops } from "@/lib/db";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { Container } from "@/components/ui";
import { KaiKooAI } from "@/components/KaiKooAI";

export async function generateMetadata({ params }: PageProps<"/[lang]/ai">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/ai", d.ai.title, d.ai.sub);
}

export default async function AiPage({ params, searchParams }: PageProps<"/[lang]/ai">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.ai.title} sub={d.ai.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: "AI" }]} />
      <Container>
        <Suspense fallback={<div className="skeleton h-96 " />}>
          <Assistant lang={lang} searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function Assistant({ lang, searchParams }: { lang: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const tab = sp.tab === "vision" || sp.tab === "chat" ? sp.tab : "finder";
  return <KaiKooAI key={tab} lang={lang} plants={getPlants()} shops={getShops()} initialTab={tab} />;
}
