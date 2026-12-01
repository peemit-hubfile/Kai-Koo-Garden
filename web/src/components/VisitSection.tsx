"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Car, Clock, Coffee, MapPin, MessageCircle, Navigation, Phone, Star, Trees } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { FACTS, MARKET } from "@/data/market";
import { t } from "@/lib/format";
import { StatusPill } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

/* Timeline shown on the hours card: 06:00 → 20:00 */
const T0 = 6;
const T1 = 20;
const OPEN = 7;
const CLOSE = 18;
const CAFE = 6.5;
const pct = (h: number) => `${((h - T0) / (T1 - T0)) * 100}%`;

function bangkokHour() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h + m / 60;
}

function useBangkokHour() {
  const [h, setH] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setH(bangkokHour());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return h;
}

const fact = (key: string) => FACTS.find((f) => f.key === key)!;

function Card({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function HoursCard({ lang }: { lang: Locale }) {
  const th = lang === "th";
  const now = useBangkokHour();
  const reduce = useReducedMotion();
  const open = now !== null && now >= OPEN && now < CLOSE;
  const left = now === null ? null : open ? CLOSE - now : now < OPEN ? OPEN - now : 24 - now + OPEN;
  const fmt = (x: number) => {
    const hh = Math.floor(x);
    const mm = Math.round((x - hh) * 60);
    return th ? `${hh > 0 ? `${hh} ชม. ` : ""}${mm} นาที` : `${hh > 0 ? `${hh}h ` : ""}${mm}m`;
  };
  const needle = now !== null && now >= T0 && now <= T1 ? now : null;

  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl bg-forest p-6 text-white sm:p-8">
      <span aria-hidden className="pointer-events-none absolute -top-10 -right-6 font-sans text-[180px] leading-none font-semibold tracking-tighter text-white/[0.05] tabular-nums">
        07
      </span>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3 py-1 text-[12px] font-semibold">
          <Clock size={14} /> {th ? "เวลาเปิด–ปิด" : "Opening hours"}
        </span>
        {now !== null && (
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[12px] font-bold ${open ? "bg-lime text-ink" : "bg-white/15 text-white"}`}>
            <span className="relative flex h-2 w-2">
              {open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${open ? "bg-forest" : "bg-persimmon"}`} />
            </span>
            {open ? (th ? "เปิดอยู่ตอนนี้" : "Open now") : th ? "ปิดแล้ว" : "Closed"}
          </span>
        )}
      </div>

      <p className="mt-8 font-sans text-[clamp(2.6rem,5vw,4.2rem)] leading-none font-semibold tracking-tight tabular-nums">
        07:00<span className="mx-2 text-white/40">–</span>18:00
      </p>
      <p className="mt-3 text-[15px] text-white/80">
        {th ? "เปิดทุกวัน · วันหยุดนักขัตฤกษ์อาจเปลี่ยน" : "Every day · may differ on public holidays"}
      </p>
      {left !== null && (
        <p className="mt-1 text-[14px] font-semibold text-lime">
          {open ? (th ? `ปิดในอีก ${fmt(left)}` : `Closes in ${fmt(left)}`) : th ? `เปิดในอีก ${fmt(left)}` : `Opens in ${fmt(left)}`}
        </p>
      )}

      {/* day timeline */}
      <div className="mt-auto pt-10">
        <div className="relative h-14">
          {/* track */}
          <div className="absolute inset-x-0 top-5 h-3 rounded-full bg-white/12" />
          {/* open window */}
          <motion.div
            className="absolute top-5 h-3 origin-left rounded-full bg-lime"
            style={{ left: pct(OPEN), width: `calc(${pct(CLOSE)} - ${pct(OPEN)})` }}
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.3, ease }}
          />
          {/* café marker */}
          <div className="absolute top-0 -translate-x-1/2 text-center" style={{ left: pct(CAFE) }} title={th ? "Café Amazon เปิด 06:30" : "Café Amazon opens 6:30"}>
            <span className="grid h-4 w-4 place-items-center rounded-full bg-white text-forest">
              <Coffee size={10} strokeWidth={2.4} />
            </span>
          </div>
          {/* now needle */}
          {needle !== null && (
            <div className="absolute top-3 -translate-x-1/2" style={{ left: pct(needle) }}>
              <span className="block h-7 w-[3px] rounded-full bg-persimmon shadow-[0_0_0_3px_rgba(46,90,67,1)]" />
              <span className="absolute top-8 left-1/2 -translate-x-1/2 rounded-full bg-persimmon px-1.5 py-px text-[10px] font-bold whitespace-nowrap">
                {th ? "ตอนนี้" : "Now"}
              </span>
            </div>
          )}
        </div>
        <div className="relative mt-1 h-4 text-[11px] font-medium text-white/55 tabular-nums">
          {[6, 8, 10, 12, 14, 16, 18, 20].map((h, i, a) => (
            <span
              key={h}
              className={`absolute ${i === 0 ? "" : i === a.length - 1 ? "-translate-x-full" : "-translate-x-1/2"} ${h === OPEN + 0 || h === CLOSE ? "text-lime" : ""}`}
              style={{ left: pct(h) }}
            >
              {String(h).padStart(2, "0")}:00
            </span>
          ))}
        </div>
        <div className="mt-4">
          <span className="eyebrow inline-flex items-center gap-1.5 !text-[10px] text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
            {th ? "จาก Google Maps" : "From Google Maps"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function VisitSection({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const th = lang === "th";
  const reduce = useReducedMotion();

  const tiles = [
    { key: "area", Icon: Trees, big: th ? "300+" : "300+", unit: th ? "ไร่" : "rai", label: th ? "พื้นที่ตลาด" : "Market area" },
    { key: "google", Icon: Star, big: String(MARKET.google.rating), unit: th ? `· ${MARKET.google.reviews} รีวิว` : `· ${MARKET.google.reviews} reviews`, label: th ? "คะแนนบน Google" : "Google rating" },
    { key: "parking", Icon: Car, big: th ? "จอดสะดวก" : "Easy", unit: th ? "" : "parking", label: th ? "ที่จอดรถ" : "Parking" },
    { key: "cafe-amazon", Icon: Coffee, big: "06:30", unit: th ? "น." : "AM", label: "Café Amazon" },
  ];

  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        {/* head */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-4xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {th ? "การเดินทาง" : "How to visit"}
            </p>
            <h2 className="display-th text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.15] text-ink">
              {th ? (
                <>
                  วางแผน<span className="text-forest">มาเที่ยวตลาด</span>
                </>
              ) : (
                <>
                  Plan your <span className="text-forest">visit</span>
                </>
              )}
            </h2>
            <p className="mt-4 max-w-xl text-[17px] text-muted">
              {th
                ? "ริมถนนรังสิต–นครนายก ระหว่างคลอง 13–14 เปิดทุกวัน มีที่จอดรถและร้านกาแฟในตลาด"
                : "On Rangsit–Nakhon Nayok Road between Khlong 13 and 14 — open every day, with parking and coffee on site."}
            </p>
          </div>
          <a
            href={MARKET.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-6 font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <Navigation size={17} /> {d.common.directions}
            <ArrowUpRight size={18} className="transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        {/* bento */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* map */}
          <Card className="lg:col-span-7 lg:row-span-2">
            <div className="group relative isolate h-full min-h-[420px] overflow-hidden rounded-3xl bg-clay sm:min-h-[520px]">
              <iframe
                title={d.map.title}
                src={MARKET.mapsEmbed}
                className="absolute inset-0 h-full w-full border-0 grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* floating address card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4, ease }}
                className="pointer-events-auto absolute inset-x-3 bottom-3 rounded-2xl bg-white/95 p-5 shadow-[0_20px_50px_-20px_rgba(28,38,32,0.45)] backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-6 lg:right-auto lg:max-w-[460px]"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-white">
                    <MapPin size={22} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold text-forest">{MARKET.name[lang]}</p>
                    <p className="mt-1 text-[15px] leading-snug font-semibold text-ink">{MARKET.address[lang]}</p>
                    <p className="mt-2 text-[12px] text-muted">
                      Plus Code <span className="num font-semibold text-ink-soft">{MARKET.geo.plusCode}</span>
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={MARKET.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-forest"
                  >
                    <Navigation size={15} /> {d.common.directions}
                  </a>
                  <a
                    href={MARKET.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/15 px-4 text-[13px] font-semibold text-ink transition-colors hover:border-ink"
                  >
                    {th ? "ดูใน Google Maps" : "View on Google Maps"} <ArrowUpRight size={15} />
                  </a>
                </div>
              </motion.div>
            </div>
          </Card>

          {/* hours */}
          <Card className="lg:col-span-5" delay={0.1}>
            <HoursCard lang={lang} />
          </Card>

          {/* fact tiles */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            {tiles.map(({ key, Icon, big, unit, label }, i) => {
              const f = fact(key);
              return (
                <Card key={key} delay={0.15 + i * 0.07}>
                  <div className="group flex h-full min-h-[170px] flex-col rounded-3xl bg-paper-2 p-5 transition-colors duration-500 hover:bg-lime/60">
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-forest shadow-sm transition-transform duration-500 group-hover:-rotate-6">
                        <Icon size={18} strokeWidth={1.8} className={key === "google" ? "fill-persimmon text-persimmon" : ""} />
                      </span>
                      <span className="text-[12px] font-semibold text-muted">{label}</span>
                    </div>
                    <p className="mt-auto pt-6">
                      <span className="display-th text-[30px] leading-none text-ink">{big}</span>
                      {unit && <span className="ml-1.5 text-[14px] font-semibold text-ink-soft">{unit}</span>}
                    </p>
                    <span className="mt-2">
                      <StatusPill status={f.status} label={d.status[f.status]} />
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* contact strip */}
        <Card delay={0.1} className="mt-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href={MARKET.lineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl bg-ink p-5 text-white transition-colors hover:bg-forest sm:p-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/12">
                <MessageCircle size={22} strokeWidth={1.8} />
              </span>
              <span className="min-w-0">
                <span className="block text-[12px] font-semibold text-white/60">{d.common.contactLine}</span>
                <span className="block truncate text-[17px] font-bold">{MARKET.line}</span>
              </span>
              <ArrowUpRight size={20} className="ml-auto shrink-0 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a href={`tel:${MARKET.phoneTel}`} className="group flex items-center gap-4 rounded-3xl bg-paper-2 p-5 text-ink transition-colors hover:bg-lime/60 sm:p-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-forest shadow-sm">
                <Phone size={22} strokeWidth={1.8} />
              </span>
              <span>
                <span className="block text-[12px] font-semibold text-muted">{th ? "โทรหาตลาด" : "Call the market"}</span>
                <span className="num block text-[17px] font-bold">{MARKET.phone}</span>
              </span>
              <ArrowUpRight size={20} className="ml-auto transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href={MARKET.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl bg-paper-2 p-5 text-ink transition-colors hover:bg-lime/60 sm:p-6"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-forest shadow-sm">
                <span className="text-[20px] font-bold">f</span>
              </span>
              <span>
                <span className="block text-[12px] font-semibold text-muted">{th ? "อัปเดตข่าวสารตลาด" : "Market news"}</span>
                <span className="block text-[17px] font-bold">facebook/kaikoogarden</span>
              </span>
              <ArrowUpRight size={20} className="ml-auto transition-transform duration-300 group-hover:rotate-45" />
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
}
