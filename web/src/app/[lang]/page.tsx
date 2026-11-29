import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle, Store } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { CATEGORIES, FACTS, MARKET } from "@/data/market";
import { PHOTOS } from "@/data/photos";
import { getPlants, getShops } from "@/lib/db";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { t } from "@/lib/format";
import { Hero } from "@/components/Hero";
import { LifestyleShowcase } from "@/components/LifestyleShowcase";
import { CategoryBento } from "@/components/CategoryBento";
import { MarketEdit } from "@/components/MarketEdit";
import { StorySection } from "@/components/StorySection";
import { AIShowcase } from "@/components/AIShowcase";
import { Photo } from "@/components/Photo";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ShopCard } from "@/components/ShopCard";
import { Button, Container, EmptyState, MarketContact, SectionHead, StatusPill, TextLink } from "@/components/ui";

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
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
                <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
                {d.shops.eyebrow} · {shops.filter((x) => !x.demo).length}
              </p>
              <h2 className="display-th text-[34px] text-ink sm:text-5xl">{d.home.shopsTitle}</h2>
              <p className="mt-3 text-muted">{d.shops.sub2}</p>
            </div>
            {shops.length > 0 && <TextLink href={`/${lang}/shops`}>{d.common.viewAll}</TextLink>}
          </div>
          {shops.length === 0 ? (
            <EmptyState title={d.home.shopsEmptyTitle} body={d.home.shopsEmptyBody}>
              <Button href={MARKET.lineUrl} external variant="ghost">
                <MessageCircle size={18} /> {d.shops.register}
              </Button>
            </EmptyState>
          ) : (
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[...shops]
                .sort((x, y) => Number(!!x.demo) - Number(!!y.demo) || (y.google?.reviews ?? 0) - (x.google?.reviews ?? 0))
                .slice(0, 7)
                .map((s) => (
                  <StaggerItem key={s.id} className="h-full">
                    <ShopCard shop={s} lang={lang} products={plants.filter((p) => p.shopId === s.id).length} />
                  </StaggerItem>
                ))}
              <StaggerItem className="h-full">
                <a
                  href={MARKET.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full min-h-[240px] flex-col justify-between rounded-2xl bg-forest p-6 text-white transition-colors hover:bg-forest-dark"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/12 transition-transform duration-500 group-hover:rotate-12">
                    <Store size={24} strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="display-th block text-2xl">{d.shops.joinTitle}</span>
                    <span className="mt-2 block text-[14px] text-white/75">{d.shops.joinBody}</span>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-forest">
                      <MessageCircle size={15} /> {d.shops.register}
                      <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </span>
                </a>
              </StaggerItem>
            </Stagger>
          )}
        </Container>
      </section>

      {/* ── 06 Visit ── */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHead index="06" eyebrow="How to visit" title={d.home.visitTitle} />
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="relative aspect-[4/3] border border-ink bg-clay">
                <iframe title={d.map.title} src={MARKET.mapsEmbed} className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="display-th text-2xl text-ink">{MARKET.address[lang]}</p>
              <dl className="mt-8 border-t border-ink">
                {FACTS.filter((f) => ["open", "google", "area", "parking", "cafe-amazon"].includes(f.key)).map((f) => (
                  <div key={f.key} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/20 py-4">
                    <dt className="eyebrow pt-1 !text-[10px] text-muted">{t(f.label, lang)}</dt>
                    <dd>
                      <span className="font-semibold text-ink">{t(f.value, lang)}</span>
                      <span className="mt-1 block">
                        <StatusPill status={f.status} label={d.status[f.status]} />
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <MarketContact d={d} />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 07 Inspiration ── */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <SectionHead index="07" eyebrow="Inspiration" title={d.home.inspirationTitle} sub={d.home.inspirationBody} />
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-12">
            <div className="col-span-2 lg:col-span-5">
              <Photo src={PHOTOS.jungle} alt="" fig="Fig. 04" illustrativeLabel={d.home.illustrative} className="aspect-[4/5]" sizes="(max-width:1024px) 100vw, 40vw" />
            </div>
            <div className="lg:col-span-4 lg:mt-24">
              <Photo src={PHOTOS.shelf} alt="" fig="Fig. 05" illustrativeLabel={d.home.illustrative} className="aspect-[3/4]" sizes="(max-width:1024px) 50vw, 33vw" />
            </div>
            <div className="lg:col-span-3 lg:mt-48">
              <Photo src={PHOTOS.nursery2} alt="" fig="Fig. 06" illustrativeLabel={d.home.illustrative} className="aspect-[3/4]" sizes="(max-width:1024px) 50vw, 25vw" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
