import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { CATEGORIES, MARKET } from "@/data/market";
import { getPlants, getShops } from "@/lib/db";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { LifestyleShowcase } from "@/components/LifestyleShowcase";
import { CategoryBento } from "@/components/CategoryBento";
import { MarketEdit } from "@/components/MarketEdit";
import { StorySection } from "@/components/StorySection";
import { AIShowcase } from "@/components/AIShowcase";
import { VisitSection } from "@/components/VisitSection";
import { InspirationSection } from "@/components/InspirationSection";
import { ShopShowcase } from "@/components/ShopShowcase";
import { Button, Container, EmptyState, MarketContact, SectionHead } from "@/components/ui";

export async function generateMetadata({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "", lang === "th" ? "ตลาดต้นไม้ไก่คู่ | KAI KOO GARDEN" : "Kai Koo Garden — Plant Market", d.home.sub);
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const th = lang === "th";
  const plants = getPlants();
  const shops = getShops();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: MARKET.name[lang],
    alternateName: MARKET.name[th ? "en" : "th"],
    logo: `${SITE_URL}/brand/duochick-logo.png`,
    image: `${SITE_URL}/brand/duochick-logo.png`,
    telephone: MARKET.phoneTel,
    email: MARKET.email,
    address: { "@type": "PostalAddress", streetAddress: MARKET.address[lang], addressLocality: "Thanyaburi", addressRegion: "Pathum Thani", postalCode: "12110", addressCountry: "TH" },
    hasMap: MARKET.googleMaps,
    geo: { "@type": "GeoCoordinates", latitude: MARKET.geo.lat, longitude: MARKET.geo.lng },
    openingHours: MARKET.openingHoursSchema,
    sameAs: [MARKET.facebook],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero lang={lang} />

      <LifestyleShowcase lang={lang} plants={plants} />

      <CategoryBento lang={lang} plants={plants} categories={CATEGORIES} />

      {plants.length === 0 ? (
        <section className="pt-24 sm:pt-32">
          <Container>
            <SectionHead index="02" eyebrow={d.home.editEyebrow} title={d.home.editTitle} />
            <EmptyState title={d.home.featuredEmptyTitle} body={d.home.featuredEmptyBody}>
              <MarketContact d={d} compact />
            </EmptyState>
          </Container>
        </section>
      ) : (
        <MarketEdit lang={lang} plants={plants} shops={shops} categories={CATEGORIES} />
      )}

      <StorySection lang={lang} />

      <AIShowcase lang={lang} plants={plants} />

      {/* ── Shops directory ── */}
      <section className="mt-24 bg-paper-2 py-20 sm:mt-32 sm:py-28">
        <Container>
          {shops.length === 0 ? (
            <>
              <h2 className="display-th mb-8 text-[34px] text-ink sm:text-5xl">{d.home.shopsTitle}</h2>
              <EmptyState title={d.home.shopsEmptyTitle} body={d.home.shopsEmptyBody}>
                <Button href={MARKET.lineUrl} external variant="ghost">
                  <MessageCircle size={18} /> {d.shops.register}
                </Button>
              </EmptyState>
            </>
          ) : (
            <ShopShowcase
              lang={lang}
              shops={[...shops].sort((x, y) => Number(!!x.demo) - Number(!!y.demo) || (y.google?.reviews ?? 0) - (x.google?.reviews ?? 0))}
              products={Object.fromEntries(shops.map((s) => [s.id, plants.filter((p) => p.shopId === s.id).length]))}
            />
          )}
        </Container>
      </section>

      {/* ── 06 Visit ── */}
      <VisitSection lang={lang} />

      {/* ── 07 Inspiration ── */}
      <InspirationSection lang={lang} />
    </>
  );
}
