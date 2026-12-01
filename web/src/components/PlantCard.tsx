"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Heart, Sun, Droplets, Store, ArrowUpRight, MessageCircle } from "lucide-react";
import type { Locale, Plant } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { formatPrice, t } from "@/lib/format";
import { KEYS, useList } from "@/lib/store";
import { MARKET } from "@/data/market";
import { PlantArt } from "./PlantArt";

const BURST = Array.from({ length: 8 }, (_, i) => (i / 8) * Math.PI * 2);

/** Favourite toggle with a small particle burst when saved. */
export function FavButton({ id, label, savedLabel, className = "" }: { id: string; label: string; savedLabel: string; className?: string }) {
  const { list, toggle } = useList(KEYS.fav);
  const on = list.includes(id);
  const reduce = useReducedMotion();
  const [burst, setBurst] = useState(0);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!on) setBurst((b) => b + 1);
        toggle(id);
      }}
      aria-pressed={on}
      aria-label={on ? savedLabel : label}
      className={`relative grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-md transition-transform duration-300 hover:scale-110 active:scale-90 ${className}`}
    >
      <AnimatePresence>
        {!reduce &&
          burst > 0 &&
          BURST.map((a, i) => (
            <motion.span
              key={`${burst}-${i}`}
              className="pointer-events-none absolute h-1.5 w-1.5 rounded-full"
              style={{ background: i % 2 ? "var(--color-persimmon)" : "var(--color-forest)" }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: Math.cos(a) * 22, y: Math.sin(a) * 22, opacity: 0, scale: 0.4 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          ))}
      </AnimatePresence>
      <motion.span key={on ? "on" : "off"} initial={reduce ? false : { scale: 0.4 }} animate={{ scale: [1.35, 1] }} transition={{ duration: 0.35 }}>
        <Heart size={18} strokeWidth={1.8} className={on ? "fill-persimmon text-persimmon" : ""} />
      </motion.span>
    </button>
  );
}

const AVAIL = {
  available: "bg-[#e6f0e4] text-forest",
  ask: "bg-paper-2 text-ink-soft",
  sold: "bg-ink text-white",
} as const;

export function PlantCard({ plant, lang, shopName, index = 0 }: { plant: Plant; lang: Locale; shopName?: string; index?: number }) {
  const d = getDict(lang);
  const price = formatPrice(plant.price, lang);
  const img = plant.images[0];
  const sold = plant.availability === "sold";
  const href = `/${lang}/plants/${plant.slug}`;

  return (
    <article className="group relative flex h-full flex-col rounded-2xl bg-white p-1.5 sm:p-2.5 ring-1 ring-ink/8 transition-[box-shadow,transform] duration-500 ease-organic hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(28,38,32,0.35)] hover:ring-ink/12">
      {/* whole-card link sits underneath the action buttons */}
      <Link href={href} className="absolute inset-0 z-0 rounded-2xl" aria-label={t(plant.name, lang)} />

      <div className="pointer-events-none relative">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-clay">
        {img ? (
          <Image
            src={img.src.includes("unsplash") ? `${img.src}?auto=format&fit=crop&w=900&q=75` : img.src}
            alt={t(img.alt, lang)}
            fill
            sizes="(max-width:640px) 75vw, (max-width:1024px) 33vw, 25vw"
            className={`object-cover transition-transform duration-[1200ms] ease-organic group-hover:scale-[1.07] ${sold ? "grayscale-[60%]" : ""}`}
          />
        ) : (
          <PlantArt seed={index} label={d.common.noPhoto} className="h-full w-full" />
        )}

        {/* right-14 keeps the badges clear of the save (heart) button */}
        <span className="absolute top-2.5 right-14 left-2.5 flex flex-wrap items-start gap-1.5">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${AVAIL[plant.availability]}`}>{d.availability[plant.availability]}</span>
          {plant.demo && <span className="rounded-full bg-ink/75 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-white backdrop-blur-md">{d.common.demo}</span>}
        </span>

        {img && !img.isActualPlant && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-white/85 px-2.5 py-1 text-[10px] font-medium text-ink-soft backdrop-blur-md transition-opacity duration-300 lg:group-hover:opacity-0">
            {d.plant.refShort}
          </span>
        )}
      </div>

        <span className="pointer-events-auto absolute top-2.5 right-2.5 z-10">
          <FavButton id={plant.id} label={d.common.save} savedLabel={d.common.saved} />
        </span>

        {/* quick action — slides up on hover (desktop); a sibling link, not nested */}
        <a
          href={MARKET.lineUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          className="pointer-events-auto absolute inset-x-2.5 bottom-2.5 z-10 hidden translate-y-3 items-center justify-center gap-2 rounded-full bg-forest py-2.5 text-[13px] font-semibold text-white opacity-0 shadow-lg transition-all duration-500 ease-organic group-hover:translate-y-0 group-hover:opacity-100 hover:bg-forest-dark lg:flex"
        >
          <MessageCircle size={15} /> {d.common.contactLine}
        </a>
      </div>

      <div className="relative z-0 flex flex-1 flex-col px-1 pt-3 pb-1 sm:px-2 sm:pt-4 sm:pb-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-[15px] leading-snug font-semibold text-ink sm:line-clamp-1 sm:text-[17px]">{t(plant.name, lang)}</h3>
            {plant.scientificName && (
              <p className="line-clamp-1 font-serif text-[15px] text-muted italic">
                {plant.scientificName}
                {plant.cultivar && <span className="not-italic"> ‘{plant.cultivar}’</span>}
              </p>
            )}
          </div>
          <span className="mt-0.5 hidden h-8 w-8 shrink-0 place-items-center rounded-full bg-paper-2 sm:grid text-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-forest group-hover:text-white">
            <ArrowUpRight size={15} strokeWidth={2} />
          </span>
        </div>

        {(plant.light || plant.water) && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {plant.light && (
              <span className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                <Sun size={12} strokeWidth={2} className="text-persimmon-ink" /> {d.light[plant.light]}
              </span>
            )}
            {plant.water && (
              <span className="inline-flex items-center gap-1 rounded-full bg-paper-2 px-2.5 py-1 text-[11px] font-medium text-ink-soft">
                <Droplets size={12} strokeWidth={2} className="text-forest" /> {plant.water === "low" ? d.plant.easyCare : d.water[plant.water]}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className={`num ${price ? "text-[20px] font-bold tracking-tight text-ink" : "text-[13px] font-semibold text-persimmon-ink"}`}>{price ? `฿${price}` : d.common.askShop}</p>
          {shopName && (
            <span className="hidden min-w-0 items-center gap-1 text-[11px] text-muted sm:flex">
              <Store size={12} strokeWidth={1.8} className="shrink-0" />
              <span className="truncate">{shopName}</span>
            </span>
          )}
        </div>
      </div>

    </article>
  );
}

export function PlantCardSkeleton() {
  return (
    <div className="rounded-2xl bg-white p-2.5 ring-1 ring-ink/8">
      <div className="skeleton aspect-square rounded-xl" />
      <div className="skeleton mt-4 h-4 w-3/4 rounded" />
      <div className="skeleton mt-2 h-3 w-1/2 rounded" />
    </div>
  );
}
