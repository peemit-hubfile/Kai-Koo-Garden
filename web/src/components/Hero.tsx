"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search, ArrowRight, MapPin, ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { PHOTOS } from "@/data/photos";
import { CATEGORIES } from "@/data/market";
import { t } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Homepage hero — full-screen garden photo under the floating header,
 * centred headline, glass search and quick categories.
 */
export function Hero({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const h = d.hero;
  const th = lang === "th";
  const reduce = useReducedMotion();
  const router = useRouter();
  const [q, setQ] = useState("");
  const up = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } });
  const quick = CATEGORIES.filter((c) => c.fromMarket).slice(0, 4);

  return (
    <section className="-mt-[72px] overflow-x-clip sm:-mt-[84px]">
      <div className="relative isolate flex h-[calc(100svh-62px)] min-h-[620px] flex-col items-center justify-center overflow-hidden bg-ink lg:h-[100svh] lg:min-h-[680px]">
        {/* photo with slow settle-in zoom */}
        <motion.div className="absolute inset-0 -z-20" initial={reduce ? false : { scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
          <Image
            src={`${PHOTOS.heroGarden}?auto=format&fit=crop&w=2400&q=80`}
            alt={h.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[60%_center]"
          />
        </motion.div>
        {/* legibility: even darkening with a soft vignette behind the centred copy */}
        <span className="absolute inset-0 -z-10 bg-ink/35" />
        <span className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(28,38,32,0.55)_0%,rgba(28,38,32,0.15)_60%,transparent_100%)]" />
        <span className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-ink/45 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink/60 to-transparent" />

        {/* centred copy */}
        <div className="mx-auto w-full max-w-5xl px-5 pt-16 text-center sm:px-8">
          <motion.p {...up(0.1)} className="display-th text-[clamp(1.1rem,2vw,1.5rem)] text-lime">
            {h.support}
          </motion.p>
          <motion.h1 {...up(0.15)} className="display-th mt-3 text-[clamp(2.9rem,7.4vw,6.6rem)] leading-[1.08] text-balance text-white">
            {h.line1}
            <br className="sm:hidden" /> {h.line2}
          </motion.h1>
          <motion.p {...up(0.25)} className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-pretty text-white/85 sm:text-[18px]">
            {h.body}
          </motion.p>

          {/* glass search */}
          <motion.form
            {...up(0.35)}
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/${lang}/plants${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
            }}
            className="mx-auto mt-9 flex max-w-2xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 text-left shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] ring-4 ring-white/15 transition-shadow focus-within:ring-lime/60"
          >
            <label htmlFor="hero-q" className="sr-only">
              {d.common.search}
            </label>
            <Search size={20} strokeWidth={1.8} className="shrink-0 text-muted" aria-hidden="true" />
            <input
              id="hero-q"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={h.placeholder}
              className="min-w-0 flex-1 bg-transparent py-3 text-[15px] text-ink placeholder:text-muted focus:outline-none sm:text-[17px]"
            />
            <button className="group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-forest px-4 font-semibold text-white transition-colors hover:bg-forest-dark sm:px-6">
              <span className="hidden sm:inline">{h.primary}</span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </motion.form>

          {/* quick categories */}
          <motion.div {...up(0.45)} className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-1 text-[13px] text-white/65">{th ? "ยอดนิยม:" : "Popular:"}</span>
            {quick.map((c) => (
              <Link
                key={c.id}
                href={`/${lang}/plants?cat=${c.id}`}
                className="rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
              >
                {t(c.name, lang)}
              </Link>
            ))}
            <Link
              href={`/${lang}/map`}
              className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3.5 py-1.5 text-[13px] font-semibold text-ink transition-colors hover:bg-white"
            >
              <MapPin size={14} /> {h.secondary}
            </Link>
          </motion.div>
        </div>

        {/* scroll cue + honesty label */}
        <motion.a
          href="#after-hero"
          aria-label={th ? "เลื่อนลง" : "Scroll down"}
          {...up(0.7)}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 place-items-center text-white/70 transition-colors hover:text-white sm:grid"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/25 backdrop-blur-md">
            <ChevronDown size={20} className={reduce ? "" : "animate-bounce"} />
          </span>
        </motion.a>
        <span className="absolute bottom-4 left-4 rounded-full bg-ink/30 px-2.5 py-1 text-[10px] tracking-wide text-white/75 backdrop-blur-md sm:bottom-6 sm:left-6 lg:left-20">
          {d.home.illustrative}
        </span>
      </div>
      <span id="after-hero" className="block scroll-mt-24" />
    </section>
  );
}
