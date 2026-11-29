"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, Camera } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORIES } from "@/data/market";
import { CATEGORY_PHOTOS, SPECIES_PHOTOS } from "@/data/photos";

const LIFESTYLE: Record<string, { q: string; img: string }> = {
  easy: { q: "water=low", img: SPECIES_PHOTOS["Dracaena trifasciata"] },
  shade: { q: "light=shade", img: CATEGORY_PHOTOS.indoor },
  form: { q: "cat=form-trees", img: CATEGORY_PHOTOS["form-trees"] },
  rare: { q: "cat=variegated", img: CATEGORY_PHOTOS.variegated },
};

/** Desktop mega menu for "Explore plants": lifestyle photo tiles + categories + AI shortcuts. */
export function MegaMenu({ lang, onNavigate }: { lang: Locale; onNavigate: () => void }) {
  const d = getDict(lang);
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-full pt-3"
    >
      <div className="grid grid-cols-12 gap-8 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-6 shadow-[0_24px_60px_-20px_rgba(37,45,41,0.35)]">
        <div className="col-span-8">
          <p className="eyebrow mb-4 text-muted">{d.lifestyle.title}</p>
          <div className="grid grid-cols-4 gap-3">
            {d.lifestyle.items.map(([id, label, note]) => (
              <Link key={id} href={`/${lang}/plants?${LIFESTYLE[id].q}`} onClick={onNavigate} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-clay">
                  <Image src={`${LIFESTYLE[id].img}?auto=format&fit=crop&w=500&q=70`} alt="" fill sizes="200px" className="object-cover transition-transform duration-700 ease-organic group-hover:scale-[1.06]" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                  <ArrowUpRight size={16} className="absolute top-3 right-3 text-paper opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <p className="mt-2.5 text-[15px] font-semibold text-ink">{label}</p>
                <p className="text-[12px] text-muted">{note}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="col-span-4 flex flex-col border-l border-ink/10 pl-8">
          <p className="eyebrow mb-4 text-muted">{d.explore.category}</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/${lang}/plants?cat=${c.id}`} onClick={onNavigate} className="block py-1.5 text-[14px] text-ink-soft transition-colors hover:text-ink">
                  {c.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto space-y-2 pt-6">
            <Link href={`/${lang}/ai`} onClick={onNavigate} className="flex items-center gap-3 rounded-xl bg-paper-2 px-4 py-3 transition-colors hover:bg-lime/60">
              <Sparkles size={18} className="text-persimmon-ink" />
              <span className="text-[14px] font-semibold text-ink">{d.ai.tabFinder}</span>
            </Link>
            <Link href={`/${lang}/ai?tab=vision`} onClick={onNavigate} className="flex items-center gap-3 rounded-xl bg-paper-2 px-4 py-3 transition-colors hover:bg-lime/60">
              <Camera size={18} className="text-persimmon-ink" />
              <span className="text-[14px] font-semibold text-ink">{d.ai.tabVision}</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
