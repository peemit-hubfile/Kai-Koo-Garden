"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Camera, MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORIES, MARKET } from "@/data/market";
import { PHOTOS } from "@/data/photos";
import { t } from "@/lib/format";

const ease = [0.22, 1, 0.36, 1] as const;
const img = (src: string, w = 1400) => `${src}?auto=format&fit=crop&w=${w}&q=78`;

type Idea = {
  src: string;
  title: { th: string; en: string };
  body: { th: string; en: string };
  cats: string[];
  span: string;
  big?: boolean;
};

/** Garden-style ideas. Photos are illustrative (Unsplash); categories link to the real market catalogue. */
const IDEAS: Idea[] = [
  {
    src: PHOTOS.jungle,
    title: { th: "สวนป่าทรอปิคอล", en: "Tropical jungle garden" },
    body: {
      th: "ใบใหญ่ ซ้อนหลายระดับ ให้ความร่มรื่นเหมือนอยู่ในป่า เหมาะกับพื้นที่รับแดดรำไร",
      en: "Big leaves layered at many heights for a shady, forest-like feel. Suits dappled light.",
    },
    cats: ["ornamental", "large-trees"],
    span: "lg:col-span-6 lg:row-span-2",
    big: true,
  },
  {
    src: PHOTOS.shelf,
    title: { th: "มุมต้นไม้ในบ้าน", en: "Indoor plant corner" },
    body: { th: "ชั้นวางกับกระถางเล็ก เปลี่ยนมุมริมหน้าต่างให้สดชื่น", en: "A shelf and small pots turn a window corner green." },
    cats: ["small-plants", "ornamental"],
    span: "lg:col-span-3",
  },
  {
    src: PHOTOS.nursery2,
    title: { th: "สวนไม้ดอกสีสด", en: "Colourful flower garden" },
    body: { th: "ไม้ดอกหลายสีจัดเป็นกลุ่ม ให้สีสันทั้งปี", en: "Flowering plants grouped by colour for year-round bloom." },
    cats: ["flowering"],
    span: "lg:col-span-3",
  },
  {
    src: PHOTOS.heroSecond,
    title: { th: "ไม้ฟอร์มเป็นจุดเด่น", en: "A sculptural centrepiece" },
    body: { th: "ไม้ฟอร์มสวยต้นเดียว ก็เป็นจุดโฟกัสของสวนได้", en: "One well-shaped tree can anchor a whole garden." },
    cats: ["form-trees"],
    span: "lg:col-span-3",
  },
];

function IdeaCard({ idea, i, lang, illustrative }: { idea: Idea; i: number; lang: Locale; illustrative: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay: i * 0.1, ease }}
      className={`group relative isolate overflow-hidden rounded-3xl bg-clay ${idea.big ? "min-h-[520px] lg:min-h-[680px]" : "min-h-[330px]"} ${idea.span}`}
    >
      <Image
        src={img(idea.src, idea.big ? 1600 : 900)}
        alt={t(idea.title, lang)}
        fill
        sizes={idea.big ? "(max-width:1024px) 100vw, 50vw" : "(max-width:1024px) 100vw, 25vw"}
        className="-z-10 scale-105 object-cover transition-transform duration-[1400ms] ease-organic group-hover:scale-100"
      />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent transition-opacity duration-700 group-hover:opacity-90" />

      {/* top row */}
      <div className="flex items-start justify-between p-5 sm:p-6">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">{illustrative}</span>
        <span className="font-sans text-[44px] leading-none font-semibold tracking-tighter text-white/30 tabular-nums">0{i + 1}</span>
      </div>

      {/* bottom content */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 lg:p-7">
        <h3 className={`display-th ${idea.big ? "text-[34px] sm:text-[44px]" : "text-[24px]"} leading-tight`}>{t(idea.title, lang)}</h3>
        <p
          className={`mt-2 text-[14px] leading-relaxed text-white/80 ${idea.big ? "max-w-md sm:text-[16px]" : "max-h-0 opacity-0 transition-all duration-500 ease-organic group-hover:max-h-24 group-hover:opacity-100 [@media(hover:none)]:max-h-24 [@media(hover:none)]:opacity-100"}`}
        >
          {t(idea.body, lang)}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {idea.cats.map((id) => {
            const c = CATEGORIES.find((x) => x.id === id);
            if (!c) return null;
            return (
              <Link
                key={id}
                href={`/${lang}/plants?cat=${id}`}
                className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:bg-lime"
              >
                {t(c.name, lang)}
                <ArrowUpRight size={13} />
              </Link>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

export function InspirationSection({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const th = lang === "th";
  const reduce = useReducedMotion();

  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {th ? "แรงบันดาลใจ" : "Inspiration"}
            </p>
            <h2 className="display-th text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.15] text-ink">
              {th ? (
                <>
                  ไอเดีย<span className="text-forest">จัดสวน</span>
                </>
              ) : (
                <>
                  Garden <span className="text-forest">ideas</span>
                </>
              )}
            </h2>
            <p className="mt-4 max-w-xl text-[17px] text-muted">
              {th
                ? "เลือกสไตล์ที่ชอบ แล้วไปดูต้นไม้หมวดนั้นในตลาดได้เลย"
                : "Pick a style you like, then browse that category in the market."}
            </p>
          </div>
          <Link
            href={`/${lang}/plants`}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink transition-colors hover:border-ink"
          >
            {th ? "ดูต้นไม้ทั้งหมด" : "Browse all plants"}
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {IDEAS.map((idea, i) => (
            <IdeaCard key={i} idea={idea} i={i} lang={lang} illustrative={d.home.illustrative} />
          ))}

          {/* share your garden */}
          <motion.a
            href={MARKET.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.4, ease }}
            className="group relative isolate flex min-h-[330px] flex-col justify-between overflow-hidden rounded-3xl bg-forest p-6 text-white transition-colors hover:bg-forest-dark lg:col-span-3"
          >
            <span aria-hidden className="pointer-events-none absolute -right-8 -bottom-8 -z-10 h-48 w-48 rounded-full border-[28px] border-white/[0.06] transition-transform duration-700 group-hover:scale-110" />
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/12 transition-transform duration-500 group-hover:-rotate-12">
              <Camera size={24} strokeWidth={1.6} />
            </span>
            <span>
              <span className="display-th block text-[26px] leading-tight">{th ? "ส่งรูปสวนของคุณ" : "Share your garden"}</span>
              <span className="mt-2 block text-[14px] text-white/75">
                {th
                  ? "จัดสวนด้วยต้นไม้จากไก่คู่? ส่งรูปมาทาง LINE เพื่อแบ่งปันเป็นไอเดียให้คนอื่น"
                  : "Planted with Kai Koo trees? Send us a photo on LINE to inspire others."}
              </span>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-forest">
                <MessageCircle size={15} /> {MARKET.line}
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
