import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORIES, MARKET } from "@/data/market";
import { PHOTOS } from "@/data/photos";
import { t } from "@/lib/format";
import { LOGO_SRC } from "./Logo";
import { OpenStatus } from "./OpenStatus";

export function Footer({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const th = lang === "th";
  const nav = [
    [d.nav.explore, `/${lang}/plants`],
    [d.nav.shops, `/${lang}/shops`],
    [d.nav.map, `/${lang}/map`],
    [d.nav.ai, `/${lang}/ai`],
    [d.nav.learn, `/${lang}/learn`],
    [d.nav.about, `/${lang}/about`],
  ];
  const cats = CATEGORIES.filter((c) => c.fromMarket);
  const contact = [
    {
      Icon: MessageCircle,
      k: "LINE",
      v: MARKET.line,
      h: MARKET.lineUrl,
      chip: "bg-[#06C755] text-white",
    },
    {
      Icon: Phone,
      k: d.common.call,
      v: MARKET.phone,
      h: `tel:${MARKET.phoneTel}`,
      chip: "bg-lime text-ink",
    },
    {
      Icon: null,
      k: "Facebook",
      v: MARKET.name[lang],
      h: MARKET.facebook,
      chip: "bg-[#1877F2] text-white",
    },
    {
      Icon: Star,
      k: "Google Maps",
      v: `${MARKET.google.rating} · ${MARKET.google.reviews} ${th ? "รีวิว" : "reviews"}`,
      h: MARKET.googleMaps,
      chip: "bg-persimmon text-white",
    },
  ];
  const stats = [
    { k: th ? "ไร่" : "rai", v: "300+" },
    {
      k: th ? "คะแนน Google" : "Google",
      v: String(MARKET.google.rating),
      star: true,
    },
    { k: th ? "เปิดทุกวัน" : "Every day", v: "07–18" },
  ];

  return (
    <footer className="mt-28 pb-24 lg:pb-6">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-5 lg:px-6">
        {/* CTA band */}
        <div className="relative isolate overflow-hidden rounded-[28px] bg-lime px-6 py-7 sm:px-10 sm:py-9 lg:px-12">
          <span
            aria-hidden
            className="absolute -top-24 -right-24 -z-10 h-80 w-80 rounded-full border-[48px] border-forest/[0.07]"
          />
          <span
            aria-hidden
            className="absolute -bottom-32 left-1/3 -z-10 h-72 w-72 rounded-full border-[40px] border-forest/[0.05]"
          />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center rounded-full bg-white px-3 py-1.5">
                <OpenStatus lang={lang} />
              </span>
              <p className="display-th mt-4 text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.15] text-ink">
                {th ? (
                  <>
                    มาเดินเลือก<span className="text-forest">ต้นไม้ที่ใช่</span>
                    <br className="hidden sm:block" /> ที่ตลาดไก่คู่
                  </>
                ) : (
                  <>
                    Come find{" "}
                    <span className="text-forest">the right plant</span>
                    <br className="hidden sm:block" /> at Kai Koo
                  </>
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={MARKET.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                <MessageCircle size={18} /> {d.common.contactLine}
              </a>
              <a
                href={MARKET.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <Navigation size={17} /> {d.common.directions}
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </div>
          </div>
        </div>

        {/* main */}
        <div className="relative isolate mt-3 overflow-hidden rounded-[28px] bg-ink px-5 py-8 text-white sm:px-10 sm:py-12 lg:px-12">
          {/* atmosphere: leafy photo fading in from the right + soft lime glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[55%] [mask-image:linear-gradient(to_left,black_10%,transparent_95%)] lg:block"
          >
            <Image
              src={`${PHOTOS.leafDark}?auto=format&fit=crop&w=1400&q=70`}
              alt=""
              fill
              sizes="55vw"
              className="object-cover opacity-[0.22]"
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* brand */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-4">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white/[0.06] p-1.5">
                  <Image
                    src={LOGO_SRC}
                    alt="Duo Chick · ตลาดต้นไม้ไก่คู่"
                    width={160}
                    height={160}
                    className="h-auto w-full"
                  />
                </span>
                <span>
                  <span className="display block text-[26px] leading-none">
                    Kai Koo
                  </span>
                  <span className="eyebrow mt-1.5 block !text-[10px] !tracking-[0.3em] text-white/50">
                    Garden · ไก่คู่
                  </span>
                </span>
              </div>
              <p className="display mt-5 max-w-sm text-[18px] leading-snug text-lime sm:mt-6 sm:text-[21px]">
                {d.footer.tagline}
              </p>
              <ul className="mt-6 space-y-2.5 text-[13.5px] text-white/70">
                <li className="flex gap-3">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-white/40" />
                  <span className="max-w-xs">{MARKET.address[lang]}</span>
                </li>
                {MARKET.hours && (
                  <li className="flex gap-3">
                    <Clock
                      size={17}
                      className="mt-0.5 shrink-0 text-white/40"
                    />
                    <span className="font-semibold text-white">
                      {MARKET.hours[lang]}
                    </span>
                  </li>
                )}
              </ul>
              {/* quick stats (Facebook page + Google Maps listing) */}
              <dl className="mt-6 grid grid-cols-3 sm:mt-7 sm:max-w-sm divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-3.5 backdrop-blur-sm">
                {stats.map((s) => (
                  <div key={s.k} className="px-3 text-center">
                    <dt className="sr-only">{s.k}</dt>
                    <dd className="font-sans text-[20px] leading-none font-semibold text-white tabular-nums">
                      {s.v}
                      {s.star && (
                        <Star
                          size={13}
                          className="ml-0.5 inline -translate-y-0.5 fill-persimmon text-persimmon"
                        />
                      )}
                    </dd>
                    <dd className="mt-1.5 text-[11px] text-white/50">{s.k}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* menu + categories — side by side even on phones */}
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:gap-10 lg:col-span-4 lg:border-0 lg:pt-0">
              <div>
                <p className="eyebrow mb-5 !text-[10px] text-white/40">
                  {th ? "เมนู" : "Menu"}
                </p>
                <ul className="space-y-2.5">
                  {nav.map(([l, h]) => (
                    <li key={h}>
                      <Link
                        href={h}
                        className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85 transition-colors hover:text-lime"
                      >
                        {l}
                        <ArrowUpRight
                          size={14}
                          className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow mb-5 !text-[10px] text-white/40">
                  {th ? "หมวดต้นไม้" : "Categories"}
                </p>
                <ul className="space-y-2.5">
                  {cats.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/${lang}/plants?cat=${c.id}`}
                        className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/85 transition-colors hover:text-lime"
                      >
                        {t(c.name, lang)}
                        <ArrowUpRight
                          size={14}
                          className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* contact tiles */}
            <div className="border-t border-white/10 pt-8 lg:col-span-4 lg:border-0 lg:pt-0">
              <p className="eyebrow mb-5 !text-[10px] text-white/40">
                {th ? "ติดต่อตลาด" : "Contact"}
              </p>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-1 2xl:grid-cols-2">
                {contact.map(({ Icon, k, v, h, chip }) => (
                  <a
                    key={k}
                    href={h}
                    target={h.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-2.5 rounded-2xl border border-white/[0.06] bg-white/[0.05] p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.1]"
                  >
                    <span
                      className={`grid h-9 w-9 shrink-0 sm:h-10 sm:w-10 place-items-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 ${chip}`}
                    >
                      {Icon ? (
                        <Icon
                          size={18}
                          className={Icon === Star ? "fill-white" : ""}
                        />
                      ) : (
                        <span className="text-[18px] font-bold">f</span>
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] text-white/50">
                        {k}
                      </span>
                      <span className="num block truncate text-[13px] font-semibold sm:text-[14px]">
                        {v}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto hidden shrink-0 text-white/30 sm:block transition-all duration-300 group-hover:rotate-45 group-hover:text-lime"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-2 px-3 py-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          <span>© {d.footer.rights}</span>
          <span>{d.footer.dataNote}</span>
          <span className="flex items-center gap-4">
            {th
              ? "ภาพประกอบบางส่วนจาก Unsplash"
              : "Some illustrative photos via Unsplash"}
            <a
              href="#main"
              aria-label={th ? "กลับขึ้นด้านบน" : "Back to top"}
              className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <ArrowUp size={16} />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
