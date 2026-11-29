import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Locale } from "@/lib/types";
import { PlantCardSkeleton } from "@/components/PlantCard";
import { getDict, isLocale } from "@/i18n/dict";
import { getPlants, getShops } from "@/lib/db";
import { CATEGORIES } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { PageHead } from "@/components/PageHead";
import { PlantExplorer } from "@/components/PlantExplorer";
import { Container } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]/plants">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/plants", d.explore.title, d.explore.sub);
}

export default async function PlantsPage({ params, searchParams }: PageProps<"/[lang]/plants">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHead title={d.explore.title} sub={d.explore.sub} crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { label: d.explore.title }]} />
      <Container>
        <Suspense fallback={<ExplorerSkeleton />}>
          <Explorer lang={lang} searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}

async function Explorer({ lang, searchParams }: { lang: Locale; searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const cat = typeof sp.cat === "string" ? sp.cat : undefined;
  const light = sp.light === "full" || sp.light === "partial" || sp.light === "shade" ? sp.light : undefined;
  const water = sp.water === "low" || sp.water === "medium" || sp.water === "high" ? sp.water : undefined;
  return (
    <PlantExplorer
      key={`${q}|${cat}|${light}|${water}`}
      lang={lang}
      plants={getPlants()}
      shops={getShops()}
      categories={CATEGORIES}
      initialQ={q}
      initialCat={cat}
      initialLight={light}
      initialWater={water}
    />
  );
}

function ExplorerSkeleton() {
  return (
    <div>
      <div className="skeleton h-14 rounded-[2px]" />
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <PlantCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
