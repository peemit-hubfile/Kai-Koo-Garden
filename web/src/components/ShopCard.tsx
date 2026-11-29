import Link from "next/link";
import { Star, Clock, Phone, MapPin, BadgeCheck, ArrowUpRight, Store, Coffee, Flower2, Trees, Mountain, Package, Sprout } from "lucide-react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";

/** Pick an icon + tint from what the shop sells. */
function look(s: Shop) {
  const k = (s.typeLabel?.en || "").toLowerCase();
  if (k.includes("café") || k.includes("cafe") || k.includes("restaurant")) return { Icon: Coffee, tint: "bg-[#f6e7da] text-[#9a4a26]" };
  if (k.includes("florist")) return { Icon: Flower2, tint: "bg-[#f7e3ea] text-[#9b3a5c]" };
  if (k.includes("stone")) return { Icon: Mountain, tint: "bg-[#ecebe6] text-[#55544d]" };
  if (k.includes("pot")) return { Icon: Package, tint: "bg-[#f3e6d8] text-[#8a5a2b]" };
  if (k.includes("tree")) return { Icon: Trees, tint: "bg-[#e3eee3] text-forest" };
  if (k.includes("nursery")) return { Icon: Sprout, tint: "bg-[#e8f0dc] text-[#4d6b1f]" };
  return { Icon: Store, tint: "bg-paper-2 text-ink" };
}

export function ShopCard({ shop, lang, products }: { shop: Shop; lang: Locale; products?: number }) {
  const d = getDict(lang);
  const { Icon, tint } = look(shop);
  const g = shop.google;
  const tel = shop.contact.phone?.replace(/[^0-9+]/g, "");
  return (
    <article className="group relative flex h-full flex-col rounded-2xl bg-white p-5 ring-1 ring-ink/8 transition-[transform,box-shadow] duration-500 ease-organic hover:-translate-y-1 hover:shadow-[0_22px_44px_-24px_rgba(28,38,32,0.35)]">
      <Link href={`/${lang}/shops/${shop.slug}`} className="absolute inset-0 z-0 rounded-2xl" aria-label={t(shop.name, lang)} />

      <div className="pointer-events-none relative flex items-start gap-4">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105 ${tint}`}>
          <Icon size={24} strokeWidth={1.6} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-[17px] leading-snug font-semibold text-ink">
            {t(shop.name, lang)}
            {shop.verified && <BadgeCheck size={16} className="ml-1 inline -translate-y-px text-forest" aria-label={d.status.verified} />}
          </h3>
          {shop.typeLabel && <p className="mt-0.5 text-[13px] text-muted">{t(shop.typeLabel, lang)}</p>}
        </div>
        <ArrowUpRight size={18} className="shrink-0 text-muted transition-all duration-300 group-hover:rotate-45 group-hover:text-forest" />
      </div>

      <dl className="pointer-events-none relative mt-5 space-y-2 text-[13px]">
        <div className="flex items-center gap-2">
          <Star size={14} className={g?.rating ? "fill-persimmon text-persimmon" : "text-muted"} />
          {g?.rating ? (
            <span className="text-ink">
              <b className="font-semibold tabular-nums">{g.rating.toFixed(1)}</b> <span className="text-muted">· {g.reviews} {d.shops.reviews}</span>
            </span>
          ) : (
            <span className="text-muted">{d.shops.noReviews}</span>
          )}
        </div>
        <div className="flex items-center gap-2 text-ink-soft">
          <Clock size={14} className="text-muted" />
          {shop.hours ? t(shop.hours, lang) : <span className="text-muted">—</span>}
        </div>
        <div className="flex items-center gap-2 text-ink-soft">
          <MapPin size={14} className="text-muted" />
          {shop.zone || d.plant.zoneTbd}
        </div>
      </dl>

      <div className="relative mt-auto flex items-center justify-between gap-2 pt-5">
        {tel ? (
          <a
            href={`tel:${tel}`}
            className="z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-forest px-4 text-[13px] font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <Phone size={14} /> <span className="tabular-nums">{shop.contact.phone}</span>
          </a>
        ) : g?.url ? (
          <a
            href={g.url}
            target="_blank"
            rel="noopener noreferrer"
            className="z-10 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-paper-2 px-4 text-[13px] font-semibold text-ink transition-colors hover:bg-forest hover:text-white"
          >
            <MapPin size={14} /> {d.shops.viewMaps}
          </a>
        ) : (
          <span />
        )}
        {typeof products === "number" && products > 0 && <span className="text-[12px] text-muted">{products} {d.shops.products}</span>}
      </div>

      {!shop.verified && (
        <p className="pointer-events-none relative mt-4 border-t border-ink/8 pt-3 text-[11px] text-muted">{shop.demo ? d.common.demo : d.shops.fromGoogle}</p>
      )}
    </article>
  );
}
