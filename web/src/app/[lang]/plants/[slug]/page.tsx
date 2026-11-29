import Link from "next/link";
import { notFound } from "next/navigation";
import { Sun, Droplets, Ruler, MapPin, Store, MessageCircle, Phone, AlertTriangle, PawPrint } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { getPlant, getPlants, getShop, similarPlants } from "@/lib/db";
import { CATEGORIES, MARKET } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { formatDate, formatPrice, t } from "@/lib/format";
import { PageHead } from "@/components/PageHead";
import { PlantGallery, TrackRecent, StaleNote } from "@/components/PlantGallery";
import { FavButton, PlantCard } from "@/components/PlantCard";
import { Container, DemoBadge } from "@/components/ui";

export function generateStaticParams() {
  // Cache Components requires at least one param; "_" renders notFound() when no data exists yet.
  const items = getPlants();
  if (!items.length) return [{ lang: "th", slug: "_" }];
  return items.flatMap((p) => [{ lang: "th", slug: p.slug }, { lang: "en", slug: p.slug }]);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/plants/[slug]">) {
  const { lang, slug } = await params;
  const p = getPlant(slug);
  if (!isLocale(lang) || !p) return {};
  return pageMeta(lang, `/plants/${slug}`, t(p.name, lang), [p.scientificName, t(p.description, lang)].filter(Boolean).join(" — "));
}

export default async function PlantPage({ params }: PageProps<"/[lang]/plants/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = getPlant(slug);
  if (!p) notFound();
  const d = getDict(lang);
  const shop = getShop(p.shopId);
  const price = formatPrice(p.price, lang);
  const variegated = p.categories.includes("variegated");
  const line = shop?.contact.line || MARKET.line;
  const lineUrl = shop?.contact.line ? `https://line.me/R/ti/p/${shop.contact.line}` : MARKET.lineUrl;
  const phone = shop?.contact.phone || MARKET.phone;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: t(p.name, lang),
    ...(p.scientificName && { alternateName: p.scientificName }),
    ...(p.price !== null && { offers: { "@type": "Offer", price: p.price, priceCurrency: "THB", availability: p.availability === "available" ? "https://schema.org/InStock" : p.availability === "sold" ? "https://schema.org/SoldOut" : "https://schema.org/LimitedAvailability" } }),
  };

  return (
    <>
      {!p.demo && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <TrackRecent id={p.id} />
      <PageHead
        title={t(p.name, lang)}
        crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { href: `/${lang}/plants`, label: d.explore.title }, { label: t(p.name, lang) }]}
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <PlantGallery images={p.images} lang={lang} noPhoto={d.common.noPhoto} exactLabel={d.plant.exactPhoto} sampleLabel={d.plant.samplePhoto} />

          <div>
            <div className="flex flex-wrap items-center gap-2">
              {p.demo && <DemoBadge label={d.common.demo} />}
              {p.categories.map((c) => (
                <Link key={c} href={`/${lang}/plants?cat=${c}`} className="rounded-[2px] bg-moss/25 px-3 py-1 text-xs font-semibold text-ink">
                  {t(CATEGORIES.find((x) => x.id === c)?.name, lang) || c}
                </Link>
              ))}
            </div>
            {p.scientificName && (
              <p className="mt-4 font-serif text-2xl text-muted italic">
                {p.scientificName}
                {p.cultivar && <span className="not-italic"> ‘{p.cultivar}’</span>}
              </p>
            )}
            <div className="mt-6 flex items-end justify-between gap-4 border-b border-ink/10 pb-6">
              <div>
                <p className={price ? "text-4xl font-bold text-ink" : "text-xl font-bold text-persimmon-ink"}>{price ? `฿${price}` : d.common.askShop}</p>
                <p className="mt-1 text-sm text-muted">{d.availability[p.availability]}</p>
              </div>
              <FavButton id={p.id} label={d.common.save} savedLabel={d.common.saved} className="border border-ink/15" />
            </div>

            {variegated && (
              <p className="mt-5 flex gap-2 bg-persimmon/10 p-4 text-sm text-persimmon-ink">
                <AlertTriangle size={18} className="shrink-0" /> {d.plant.variegatedNote}
              </p>
            )}
            <StaleNote updatedAt={p.updatedAt} ask={p.availability === "ask"} text={d.plant.stale} />

            {p.description && <p className="mt-6 text-lg leading-relaxed">{t(p.description, lang)}</p>}

            <dl className="mt-6 grid grid-cols-2 gap-3">
              {p.light && <Spec icon={<Sun size={18} />} k={d.explore.light} v={d.light[p.light]} />}
              {p.water && <Spec icon={<Droplets size={18} />} k={d.explore.water} v={d.water[p.water]} />}
              {p.heightCm && <Spec icon={<Ruler size={18} />} k={d.plant.height} v={`${p.heightCm} cm`} />}
              {p.potSizeInch && <Spec icon={<Ruler size={18} />} k={d.plant.pot} v={`${p.potSizeInch}"`} />}
              {p.petSafe !== undefined && <Spec icon={<PawPrint size={18} />} k={d.plant.petSafe} v={p.petSafe ? "✓" : "✕"} />}
            </dl>

            {p.care && (
              <div className="mt-6">
                <h2 className="mb-2 font-bold text-ink">{d.plant.care}</h2>
                <p className="text-muted">{t(p.care, lang)}</p>
              </div>
            )}

            {/* Seller */}
            <div className="mt-8 bg-paper-2 p-6">
              <p className="text-xs font-semibold tracking-wider text-muted uppercase">{d.plant.seller}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <p className="text-lg font-bold text-ink">{shop ? t(shop.name, lang) : p.demo ? d.common.demo : MARKET.name[lang]}</p>
                {shop && (
                  <Link href={`/${lang}/shops/${shop.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-persimmon-ink hover:underline">
                    <Store size={16} /> {d.plant.viewShop}
                  </Link>
                )}
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <MapPin size={16} /> {d.plant.location}: {shop?.zone || d.plant.zoneTbd}
              </p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-forest font-semibold text-white hover:bg-forest-dark">
                  <MessageCircle size={18} /> {d.common.contactLine}
                </a>
                <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-ink/20 font-semibold text-ink">
                  <Phone size={18} /> {d.common.call}
                </a>
                <Link href={`/${lang}/map`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] border border-ink/20 font-semibold text-ink sm:col-span-2">
                  <MapPin size={18} /> {d.nav.map}
                </Link>
              </div>
              <p className="mt-3 text-xs text-muted">LINE: {line}</p>
            </div>

            <p className="mt-5 text-xs text-muted">
              {d.common.updated}: {formatDate(p.updatedAt, lang)} · {d.common.source}: {p.ref.source}
            </p>
          </div>
        </div>

        {similarPlants(p).length > 0 && (
          <section className="mt-24">
            <h2 className="mb-8 text-3xl font-bold text-ink">{d.plant.similar}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
              {similarPlants(p).map((s, i) => (
                <PlantCard key={s.id} plant={s} lang={lang} shopName={t(getShop(s.shopId)?.name, lang)} index={i} />
              ))}
            </div>
          </section>
        )}

        {/* Sticky mobile CTA */}
        <div className="fixed inset-x-0 bottom-16 z-30 border-t border-ink/10 bg-paper/95 p-3 backdrop-blur lg:hidden">
          <a href={lineUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-[2px] bg-forest font-semibold text-white">
            <MessageCircle size={18} /> {d.common.contactLine}
          </a>
        </div>
      </Container>
    </>
  );
}

function Spec({ icon, k, v }: { icon: React.ReactNode; k: string; v: string }) {
  return (
    <div className=" bg-paper-2 p-4">
      <dt className="flex items-center gap-2 text-xs text-muted">
        {icon} {k}
      </dt>
      <dd className="mt-1 font-semibold text-ink">{v}</dd>
    </div>
  );
}
