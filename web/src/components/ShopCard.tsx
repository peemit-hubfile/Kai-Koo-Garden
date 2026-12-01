import Link from "next/link";
import { Star, Clock, Phone, MapPin, BadgeCheck, ArrowUpRight, Store, Coffee, Flower2, Trees, Mountain, Package, Sprout, UtensilsCrossed } from "lucide-react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";

/** Pick an icon + colour pair from what the shop sells. */
export function shopLook(s: Shop) {
  const k = (s.typeLabel?.en || "").toLowerCase();
  if (k.includes("café") || k.includes("cafe")) return { Icon: Coffee, bg: "#f4e4d6", fg: "#9a4a26" };
  if (k.includes("restaurant")) return { Icon: UtensilsCrossed, bg: "#f6e6d3", fg: "#a0521f" };
  if (k.includes("florist")) return { Icon: Flower2, bg: "#f6e0e8", fg: "#9b3a5c" };
  if (k.includes("stone")) return { Icon: Mountain, bg: "#e7e6e0", fg: "#55544d" };
  if (k.includes("pot")) return { Icon: Package, bg: "#f1e2d2", fg: "#8a5a2b" };
  if (k.includes("tree")) return { Icon: Trees, bg: "#dcebdf", fg: "#2e5a43" };
  if (k.includes("nursery")) return { Icon: Sprout, bg: "#e4eed5", fg: "#4d6b1f" };
  return { Icon: Store, bg: "#e9ece8", fg: "#1c2620" };
}

export function ShopCard({ shop, lang, products }: { shop: Shop; lang: Locale; products?: number }) {
  const d = getDict(lang);
  const { Icon } = shopLook(shop);
  const g = shop.google;
  const tel = shop.contact.phone?.replace(/[^0-9+]/g, "");
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[22px] bg-white ring-1 ring-ink/8 transition-[transform,box-shadow] duration-500 ease-organic hover:-translate-y-1.5 hover:shadow-[0_28px_50px_-28px_rgba(28,38,32,0.45)]">
      <Link href={`/${lang}/shops/${shop.slug}`} className="absolute inset-0 z-0" aria-label={t(shop.name, lang)} />

      {/* tinted cover */}
      <div className="pointer-events-none relative h-28 overflow-hidden bg-paper-2 text-ink">
        <span
          className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1.2px)", backgroundSize: "14px 14px" }}
        />
        <Icon
          size={132}
          strokeWidth={1}
          className="absolute -right-5 -bottom-9 opacity-[0.07] transition-transform duration-700 ease-organic group-hover:-translate-y-2 group-hover:-rotate-12"
        />
        <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between gap-2">
          {shop.typeLabel ? (
            <span className="truncate rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-soft">{t(shop.typeLabel, lang)}</span>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-ink shadow-sm">
            <Star size={12} className={g?.rating ? "fill-persimmon text-persimmon" : "text-muted"} />
            {g?.rating ? (
              <>
                <span className="tabular-nums">{g.rating.toFixed(1)}</span>
                <span className="font-medium text-muted tabular-nums">({g.reviews})</span>
              </>
            ) : (
              <span className="font-medium text-muted">—</span>
            )}
          </span>
        </div>
      </div>

      {/* icon tile overlapping the cover edge */}
      <span
        className="pointer-events-none absolute top-[84px] left-5 grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-[0_8px_20px_-10px_rgba(28,38,32,0.5)] text-ink ring-1 ring-ink/5 transition-transform duration-500 ease-organic group-hover:-rotate-6 group-hover:scale-105"
      >
        <Icon size={24} strokeWidth={1.7} />
      </span>

      <div className="pointer-events-none relative flex flex-1 flex-col px-5 pt-10 pb-5">
        <h3 className="line-clamp-2 text-[17px] leading-snug font-semibold text-ink">
          {t(shop.name, lang)}
          {shop.verified && <BadgeCheck size={16} className="ml-1 inline -translate-y-px text-forest" aria-label={d.status.verified} />}
        </h3>

        <dl className="mt-3 space-y-1.5 text-[13px] text-ink-soft">
          <div className="flex items-center gap-2">
            <Clock size={14} className="shrink-0 text-muted" />
            <span className="truncate">{shop.hours ? t(shop.hours, lang) : <span className="text-muted">—</span>}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="shrink-0 text-muted" />
            <span className="truncate">{shop.zone || d.plant.zoneTbd}</span>
          </div>
        </dl>

        <div className="mt-auto flex items-center gap-2 pt-5">
          {tel ? (
            <a
              href={`tel:${tel}`}
              className="pointer-events-auto relative z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-[13px] font-semibold text-white transition-colors hover:bg-forest-dark"
            >
              <Phone size={14} /> <span className="tabular-nums">{shop.contact.phone}</span>
            </a>
          ) : g?.url ? (
            <a
              href={g.url}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto relative z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-paper-2 px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-forest hover:text-white"
            >
              <MapPin size={14} /> {d.shops.viewMaps}
            </a>
          ) : null}
          {typeof products === "number" && products > 0 && (
            <span className="text-[12px] text-muted">
              {products} {d.shops.products}
            </span>
          )}
          <span className="ml-auto grid h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-all duration-300 group-hover:bg-forest group-hover:text-white">
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </div>

        {!shop.verified && <p className="mt-4 border-t border-ink/8 pt-3 text-[11px] text-muted">{shop.demo ? d.common.demo : d.shops.fromGoogle}</p>}
      </div>
    </article>
  );
}
