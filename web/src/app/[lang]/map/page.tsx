import { notFound } from "next/navigation";
import { Car, Clock, Coffee, DoorOpen, ExternalLink, LayoutGrid, MapPin, MessageCircle, Navigation, Phone, ShoppingBag, Star, Toilet, Upload } from "lucide-react";
import { getDict, isLocale } from "@/i18n/dict";
import { FACTS, MARKET } from "@/data/market";
import { pageMeta } from "@/lib/seo";
import { t } from "@/lib/format";
import { Container, StatusPill } from "@/components/ui";
import { OpenStatus } from "@/components/OpenStatus";
import { CopyButton } from "@/components/CopyButton";
import { EditorialHead, HeadFact, HeadSep } from "@/components/EditorialHead";

export async function generateMetadata({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta(lang, "/map", d.map.title, d.map.sub);
}

const FACT_ICON = { open: Clock, parking: Car, coffee: Coffee, "cafe-amazon": Coffee, services: ShoppingBag, google: Star } as const;
const LAYER_ICON = [DoorOpen, Car, LayoutGrid, Coffee, Toilet];

export default async function MapPage({ params }: PageProps<"/[lang]/map">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const M = d.map;
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${MARKET.geo.lat},${MARKET.geo.lng}`;
  const facts = FACTS.filter((f) => f.key in FACT_ICON);

  return (
    <>
      <EditorialHead lang={lang} crumb={d.nav.map} title={M.title} sub={M.sub}>
        <OpenStatus lang={lang} className="!text-[14px]" />
        <HeadSep />
        <HeadFact
          icon={<Star size={14} className="fill-persimmon text-persimmon" />}
          value={MARKET.google.rating.toFixed(1)}
          label={`· ${MARKET.google.reviews.toLocaleString()} ${d.shops.reviews}`}
        />
      </EditorialHead>

      <section className="border-t border-ink/8 pt-10 pb-16 sm:pt-12 sm:pb-24">
        <Container>
          <div className="grid gap-4 lg:grid-cols-12">
            {/* map */}
            <div className="relative h-[380px] overflow-hidden rounded-[22px] bg-clay ring-1 ring-ink/8 sm:h-[520px] lg:col-span-8 lg:h-auto lg:min-h-[640px]">
              <iframe title={M.title} src={MARKET.mapsEmbed} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>

            <div className="flex flex-col gap-4 lg:col-span-4">
              {/* address + directions */}
              <div className="rounded-[22px] bg-white p-6 ring-1 ring-ink/8">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-paper-2 text-persimmon">
                  <MapPin size={20} />
                </span>
                <p className="mt-4 text-[17px] leading-relaxed font-semibold text-ink">{MARKET.address[lang]}</p>
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-paper-2 py-2 pr-2 pl-4">
                  <span className="text-[13px] text-muted">
                    {M.plusCode} <b className="ml-1 font-sans font-semibold text-ink">{MARKET.geo.plusCode}</b>
                  </span>
                  <CopyButton value={`${MARKET.geo.plusCode} Thanyaburi, Pathum Thani`} label={M.copy} done={M.copied} />
                </div>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-5 text-[14px] font-semibold text-white transition-colors hover:bg-forest-dark"
                  >
                    <Navigation size={16} /> {d.common.directions}
                  </a>
                  <a
                    href={MARKET.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[14px] font-semibold text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-white"
                  >
                    <ExternalLink size={16} /> {M.open}
                  </a>
                </div>
              </div>

              {/* ask before you travel */}
              <div className="rounded-[22px] bg-forest p-6 text-white">
                <p className="text-[17px] font-semibold">{M.askTitle}</p>
                <p className="mt-1 text-[14px] text-white/75">{M.askBody}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <a
                    href={MARKET.lineUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-forest transition-colors hover:bg-lime"
                  >
                    <MessageCircle size={16} /> LINE
                  </a>
                  <a
                    href={`tel:${MARKET.phoneTel}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-5 text-[14px] font-semibold ring-1 ring-white/25 transition-colors hover:bg-white/20"
                  >
                    <Phone size={16} /> <span className="tabular-nums">{MARKET.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* before you go */}
          <h2 className="mt-14 mb-5 text-[24px] font-bold text-ink sm:text-[28px]">{M.visitTitle}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {facts.map((f) => {
              const Icon = FACT_ICON[f.key as keyof typeof FACT_ICON];
              return (
                <li key={f.key} className="flex gap-4 rounded-[20px] bg-white p-5 ring-1 ring-ink/8">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-paper-2 text-forest">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[12px] text-muted">{t(f.label, lang)}</p>
                    <p className="mt-0.5 text-[15px] leading-snug font-semibold text-ink">{t(f.value, lang)}</p>
                    <p className="mt-2">
                      <StatusPill status={f.status} label={d.status[f.status]} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* inner plan — placeholder until the market provides a verified plan */}
          <h2 className="mt-14 mb-5 text-[24px] font-bold text-ink sm:text-[28px]">{M.planTitle}</h2>
          <div className="grid gap-4 lg:grid-cols-12">
            <div
              className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[22px] border-2 border-dashed border-ink/15 bg-white p-8 lg:col-span-8"
              style={{ backgroundImage: "linear-gradient(rgba(28,38,32,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(28,38,32,0.05) 1px, transparent 1px)", backgroundSize: "32px 32px" }}
            >
              <div className="max-w-md text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-paper-2 text-forest">
                  <Upload size={24} />
                </span>
                <p className="mt-4 font-semibold text-ink">{M.planPending}</p>
                <p className="mt-2 text-[14px] text-muted">{M.planNeed}</p>
              </div>
            </div>
            <ul className="grid content-start gap-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1" aria-label={M.planTitle}>
              {M.layers.map((l, i) => {
                const Icon = LAYER_ICON[i] ?? LayoutGrid;
                return (
                  <li key={l} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-ink/8">
                    <Icon size={18} strokeWidth={1.8} className="text-muted" />
                    <span className="flex-1 text-[15px] text-ink-soft">{l}</span>
                    <span className="rounded-full bg-paper-2 px-2.5 py-1 text-[11px] font-semibold text-muted">{M.pendingShort}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}
