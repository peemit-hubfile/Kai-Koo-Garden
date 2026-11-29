"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, ArrowRight, Clock, Star, Leaf, MapPin } from "lucide-react";

const TRUST_ICONS = { clock: Clock, star: Star, leaf: Leaf, pin: MapPin };
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { PHOTOS } from "@/data/photos";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Homepage hero — one headline, one line, one search, two actions, one photograph.
 */
export function Hero({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const h = d.hero;
  const reduce = useReducedMotion();
  const router = useRouter();
  const [q, setQ] = useState("");
  const up = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } });

  return (
    <section>
      <div className="grid items-stretch lg:min-h-[calc(100svh-76px)] lg:grid-cols-2">
        {/* Copy + search — left edge aligned with the page container */}
        <div className="min-w-0 self-center px-5 pt-8 pb-12 sm:px-8 sm:pt-12 lg:py-16 lg:pr-16 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))]">
          <motion.h1 {...up(0.05)} className="display-th text-[clamp(2.9rem,11vw,6.2rem)] text-ink">
            {h.line1}
            <br />
            {h.line2}
          </motion.h1>
          <motion.p {...up(0.15)} className="display mt-4 text-[clamp(1.6rem,3.4vw,2.4rem)] text-ink-soft italic">
            {h.support}
          </motion.p>
          <motion.p {...up(0.2)} className="mt-6 max-w-lg text-[17px] leading-relaxed text-muted text-pretty">
            {h.body}
          </motion.p>

          <motion.form
            {...up(0.3)}
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/${lang}/plants${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
            }}
            className="mt-10 flex max-w-xl items-center border-b-2 border-ink transition-colors focus-within:border-persimmon"
          >
            <label htmlFor="hero-q" className="sr-only">
              {d.common.search}
            </label>
            <Search size={22} strokeWidth={1.6} className="shrink-0 text-ink" aria-hidden="true" />
            <input
              id="hero-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={h.placeholder}
              className="min-w-0 flex-1 bg-transparent px-4 py-4 text-[17px] text-ink placeholder:text-muted focus:outline-none sm:text-[19px]"
            />
            <button aria-label={d.common.search} className="grid h-11 w-11 shrink-0 place-items-center text-ink transition-colors hover:text-persimmon-ink">
              <ArrowRight size={22} strokeWidth={1.8} />
            </button>
          </motion.form>

          <motion.div {...up(0.4)} className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${lang}/plants`} className="inline-flex min-h-12 items-center bg-forest px-7 font-bold text-white transition-colors hover:bg-forest-dark">
              {h.primary}
            </Link>
            <Link href={`/${lang}/map`} className="inline-flex min-h-12 items-center border border-ink px-7 font-bold text-ink transition-colors hover:bg-ink hover:text-paper">
              {h.secondary}
            </Link>
          </motion.div>
        </div>

        {/* One photograph */}
        <motion.div
          className="relative aspect-[4/5] overflow-hidden bg-clay sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[560px]"
          initial={reduce ? false : { opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease }}
        >
          <Image
            src={`${PHOTOS.heroMain}?auto=format&fit=crop&w=1600&q=80`}
            alt={h.imageAlt}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
          {/* honesty note — kept small and quiet */}
          <span className="absolute right-3 bottom-3 text-[10px] tracking-wide text-paper/80">{d.home.illustrative}</span>
        </motion.div>
      </div>

      {/* trust strip */}
      <dl className="mx-auto grid max-w-[1600px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-10">
        {h.trust.map(([icon, value, unit, label, src], i) => {
          const Icon = TRUST_ICONS[icon as keyof typeof TRUST_ICONS];
          return (
            <div
              key={icon}
              className={`flex gap-4 min-w-0 border-b border-ink/12 py-6 lg:py-8 ${i % 2 ? "border-l pl-5 sm:pl-8" : "pr-5"} ${i > 0 ? "lg:border-l lg:pl-8" : ""} border-ink/12`}
            >
              <span className="mt-1 hidden h-10 w-10 shrink-0 place-items-center rounded-full bg-paper-2 text-ink sm:grid">
                <Icon size={18} strokeWidth={1.7} className={icon === "star" ? "fill-persimmon text-persimmon" : ""} />
              </span>
              <div className="min-w-0">
                <dt className="flex items-baseline gap-1 font-sans text-[22px] leading-none whitespace-nowrap sm:gap-1.5 font-semibold tracking-[-0.02em] text-ink tabular-nums sm:text-[30px]">
                  {value}
                  {unit && <span className="text-[12px] font-medium sm:text-[15px] tracking-normal text-muted">{unit}</span>}
                </dt>
                <dd className="mt-2 text-[14px] font-medium text-ink-soft">{label}</dd>
                <dd className="mt-0.5 text-[11px] text-muted">{src}</dd>
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
