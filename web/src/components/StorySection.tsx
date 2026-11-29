"use client";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Layers, MessagesSquare, Eye, ArrowUpRight } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { PILLARS } from "@/data/market";
import { PHOTOS } from "@/data/photos";
import { t } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;
const img = (src: string, w = 1000) => `${src}?auto=format&fit=crop&w=${w}&q=75`;

const ICONS = [Layers, MessagesSquare, Eye];
const IMAGES = [PHOTOS.nursery, PHOTOS.shopFront, PHOTOS.heroSecond];
const TAGS = {
  th: [
    ["ต้นเล็ก", "ต้นใหญ่", "ไม้ฟอร์ม"],
    ["ถามได้ตรงจุด", "คำแนะนำการดูแล"],
    ["ฟอร์ม", "ขนาด", "สภาพต้น"],
  ],
  en: [
    ["Small plants", "Big trees", "Sculptural"],
    ["Ask the grower", "Care advice"],
    ["Form", "Size", "Health"],
  ],
};

/** A small rounded photo that sits inside the headline and grows in when scrolled into view. */
function InlinePhoto({ src, delay }: { src: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="relative mx-[0.12em] inline-block h-[0.82em] -translate-y-[0.06em] overflow-hidden rounded-full bg-clay align-middle"
      initial={reduce ? { width: "1.9em" } : { width: 0, opacity: 0 }}
      whileInView={{ width: "1.9em", opacity: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      <Image src={img(src, 300)} alt="" fill sizes="160px" className="object-cover" />
    </motion.span>
  );
}

function Word({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className="inline-block"
      initial={reduce ? false : { opacity: 0, y: "0.4em" }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.span>
  );
}

export function StorySection({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const th = lang === "th";
  const reduce = useReducedMotion();

  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-5xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {th ? "ทำไมต้องไก่คู่" : "Why Kai Koo"}
            </p>
            {/* headline with inline photos */}
            <h2 className="display-th text-[clamp(2.2rem,5.6vw,5rem)] leading-[1.18] text-ink">
              {th ? (
                <>
                  <Word delay={0}>ตลาดที่คุณได้</Word>
                  <InlinePhoto src={IMAGES[0]} delay={0.15} />
                  <Word delay={0.1}>
                    <span className="text-forest">เห็นต้นจริง</span>
                  </Word>{" "}
                  <Word delay={0.2}>คุยกับ</Word>
                  <InlinePhoto src={IMAGES[1]} delay={0.35} />
                  <Word delay={0.3}>
                    <span className="text-forest">คนปลูกจริง</span>
                  </Word>
                </>
              ) : (
                <>
                  <Word delay={0}>A market where you</Word> <InlinePhoto src={IMAGES[0]} delay={0.15} />{" "}
                  <Word delay={0.1}>
                    <span className="text-forest">see the real plant</span>
                  </Word>{" "}
                  <Word delay={0.2}>and meet the</Word> <InlinePhoto src={IMAGES[1]} delay={0.35} />{" "}
                  <Word delay={0.3}>
                    <span className="text-forest">grower.</span>
                  </Word>
                </>
              )}
            </h2>
          </div>
          <Link href={`/${lang}/map`} className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white transition-colors hover:bg-forest-dark">
            {d.home.ctaVisit}
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>

        {/* three pillars — hover reveals the photo */}
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <motion.li
                key={i}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease }}
                className="group relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-3xl bg-paper-2 p-6 sm:p-7 lg:min-h-[400px]"
              >
                {/* photo layer: always visible on touch, revealed on hover for pointer devices */}
                <span className="absolute inset-0 -z-10 opacity-100 transition-opacity duration-700 ease-organic [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                  <Image
                    src={img(IMAGES[i])}
                    alt=""
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="scale-110 object-cover transition-transform duration-[1200ms] ease-organic group-hover:scale-100"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/20" />
                </span>

                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-forest shadow-sm transition-colors duration-500 group-hover:bg-white/15 group-hover:text-white group-hover:backdrop-blur-md [@media(hover:none)]:bg-white/15 [@media(hover:none)]:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="font-sans text-[64px] leading-none font-semibold tracking-tighter text-ink/[0.07] tabular-nums transition-colors duration-500 group-hover:text-white/25 [@media(hover:none)]:text-white/25">
                    0{i + 1}
                  </span>
                </div>

                <div className="mt-auto">
                  <h3 className="display-th text-[28px] text-ink transition-colors duration-500 group-hover:text-white [@media(hover:none)]:text-white xl:text-[32px]">{t(p.title, lang)}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft transition-colors duration-500 group-hover:text-white/85 [@media(hover:none)]:text-white/85">{t(p.body, lang)}</p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {TAGS[lang][i].map((x, k) => (
                      <span
                        key={x}
                        className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-ink-soft transition-all duration-500 group-hover:bg-white/15 group-hover:text-white group-hover:backdrop-blur-md [@media(hover:none)]:bg-white/15 [@media(hover:none)]:text-white"
                        style={{ transitionDelay: `${k * 60}ms` }}
                      >
                        {x}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
        <p className="mt-3 text-right text-[11px] text-muted">{d.home.illustrative} · Unsplash</p>
      </div>
    </section>
  );
}
