import { notFound } from "next/navigation";
import { MapPin, MessageCircle, Phone, Globe, BadgeCheck, Star, Clock } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { getShop, getShops, plantsOfShop } from "@/lib/db";
import { MARKET } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { formatDate, t } from "@/lib/format";
import { PageHead } from "@/components/PageHead";
import { PlantCard } from "@/components/PlantCard";
import { Container, DemoBadge, EmptyState } from "@/components/ui";

export function generateStaticParams() {
  // Cache Components requires at least one param; "_" renders notFound() when no data exists yet.
  const items = getShops();
  if (!items.length) return [{ lang: "th", slug: "_" }];
  return items.flatMap((s) => [{ lang: "th", slug: s.slug }, { lang: "en", slug: s.slug }]);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/shops/[slug]">) {
  const { lang, slug } = await params;
  const s = getShop(slug);
  if (!isLocale(lang) || !s) return {};
  return pageMeta(lang, `/shops/${slug}`, t(s.name, lang), t(s.description, lang));
}

export default async function ShopPage({ params }: PageProps<"/[lang]/shops/[slug]">) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const s = getShop(slug);
  if (!s) notFound();
  const d = getDict(lang);
  const plants = plantsOfShop(s.id);
  const has = s.contact.line || s.contact.phone || s.contact.facebook;
  return (
    <>
      <PageHead
        title={t(s.name, lang)}
        sub={t(s.description, lang)}
        crumbs={[{ href: `/${lang}`, label: d.common.breadcrumbHome }, { href: `/${lang}/shops`, label: d.shops.title }, { label: t(s.name, lang) }]}
      />
      <Container>
        <div className="-mt-4 mb-10 flex flex-wrap items-center gap-2">
          {s.demo && <DemoBadge label={d.common.demo} />}
          {s.typeLabel && <span className="rounded-full bg-forest px-3.5 py-1.5 text-sm font-semibold text-white">{t(s.typeLabel, lang)}</span>}
          {s.google && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3.5 py-1.5 text-sm text-ink">
              <Star size={15} className={s.google.rating ? "fill-persimmon text-persimmon" : "text-muted"} />
              {s.google.rating ? `${s.google.rating.toFixed(1)} · ${s.google.reviews} ${d.shops.reviews}` : d.shops.noReviews}
            </span>
          )}
          {s.hours && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3.5 py-1.5 text-sm text-ink">
              <Clock size={15} className="text-muted" /> {t(s.hours, lang)}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3.5 py-1.5 text-sm text-muted">
            <MapPin size={15} /> {s.zone || d.plant.zoneTbd}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-paper-2 px-3.5 py-1.5 text-sm text-muted">
            {s.verified && <BadgeCheck size={15} className="text-forest" />} {s.verified ? d.status.verified : s.google ? d.shops.fromGoogle : d.shops.unverified}
          </span>
        </div>
        <div className="mb-14 rounded-2xl bg-paper-2 p-6">
          {has ? (
            <div className="flex flex-wrap gap-3">
              {s.contact.line && (
                <a href={`https://line.me/R/ti/p/${s.contact.line}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white">
                  <MessageCircle size={18} /> LINE
                </a>
              )}
              {s.contact.phone && (
                <a href={`tel:${s.contact.phone.replace(/[^0-9+]/g, "")}`} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-6 font-semibold text-ink">
                  <Phone size={18} /> {s.contact.phone}
                </a>
              )}
              {s.google?.url && (
                <a href={s.google.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-6 font-semibold text-ink">
                  <MapPin size={18} /> {d.shops.viewMaps}
                </a>
              )}
              {s.contact.facebook && (
                <a href={s.contact.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 px-6 font-semibold text-ink">
                  <Globe size={18} /> Facebook
                </a>
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-muted">{d.shops.noContact}</p>
              <a href={MARKET.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white">
                <MessageCircle size={18} /> {d.common.contactLine}
              </a>
            </div>
          )}
          <p className="mt-4 text-xs text-muted">
            {d.common.source}: {s.ref.source} · {d.common.checked} {formatDate(s.ref.checkedAt, lang)}
          </p>
        </div>
        <h2 className="mb-8 text-3xl font-bold text-ink">{d.shops.gallery}</h2>
        {plants.length ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
            {plants.map((p, i) => (
              <PlantCard key={p.id} plant={p} lang={lang} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState title={d.explore.noDataTitle} body={d.explore.noDataBody} />
        )}
      </Container>
    </>
  );
}
