"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Wand2, MessageCircle, Camera, Sparkles, ArrowRight, Check } from "lucide-react";
import type { Locale, Plant } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { formatPrice, t } from "@/lib/format";
import { PHOTOS } from "@/data/photos";

type Tab = "finder" | "chat" | "vision";
const ease = [0.22, 1, 0.36, 1] as const;
const COPY = {
  th: {
    badge: "KAI KOO AI · ผู้ช่วยต้นไม้",
    title: ["ไม่รู้จะเลือกต้นไหน?", "ให้ AI ช่วย"],
    sub: "ตอบจากข้อมูลจริงของตลาดเท่านั้น ไม่แต่งราคา ร้าน หรือสต็อก",
    try: "ลองใช้ KAI KOO AI",
    demo: "ตัวอย่างการทำงาน",
    finderQ: ["ในบ้าน / คอนโด", "แสงน้อย", "ดูแลน้อย"],
    searching: "กำลังหาต้นไม้ที่เหมาะกับคุณ…",
    chatQ: "ต้นไม้อะไรเลี้ยงในคอนโดแสงน้อยได้บ้างคะ",
    chatA: "ลองดูลิ้นมังกรหรือกวักมรกตค่ะ ทั้งคู่ทนแสงน้อยและรดน้ำไม่บ่อย เหมาะกับมือใหม่ ในตลาดมีให้ดูด้านล่างนี้เลยค่ะ",
    scan: "กำลังวิเคราะห์ภาพ…",
    conf: "ความมั่นใจ",
    descs: { finder: "ตอบ 3 คำถาม ได้รายชื่อต้นไม้ที่เหมาะ", chat: "ถามเรื่องการดูแลได้ทุกเรื่อง", vision: "ถ่ายรูปต้นไม้ที่เจอ รู้ชื่อทันที" },
  },
  en: {
    badge: "KAI KOO AI · Plant assistant",
    title: ["Not sure which plant?", "Let AI help."],
    sub: "Answers only from the market's real data — it never invents prices, shops or stock.",
    try: "Try KAI KOO AI",
    demo: "Demo",
    finderQ: ["Indoors / condo", "Low light", "Little care"],
    searching: "Finding plants that suit you…",
    chatQ: "Which plants handle a low-light condo?",
    chatA: "Try a snake plant or a ZZ plant — both tolerate low light and need little water. Great for beginners. Here are some at the market:",
    scan: "Analyzing photo…",
    conf: "Confidence",
    descs: { finder: "Answer 3 questions, get matching plants", chat: "Ask anything about plant care", vision: "Snap a plant, get its name" },
  },
};

/** Drives a 0..n step counter while `run` is true (for scripted demo animations). */
function useSteps(n: number, run: boolean, ms = 850) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!run || step >= n) return;
    const id = setTimeout(() => setStep((s) => s + 1), ms);
    return () => clearTimeout(id);
  }, [run, step, n, ms]);
  return step;
}

function MiniPlant({ p, lang, delay }: { p: Plant; lang: Locale; delay: number }) {
  const im = p.images[0];
  const price = formatPrice(p.price, lang);
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5, ease }} className="flex items-center gap-3 rounded-2xl bg-paper-2 p-2 pr-4">
      <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-clay">
        {im && <Image src={`${im.src}?auto=format&fit=crop&w=200&q=70`} alt="" fill sizes="56px" className="object-cover" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[14px] font-semibold text-ink">{t(p.name, lang)}</span>
        <span className="block truncate font-serif text-[13px] text-muted italic">{p.scientificName}</span>
      </span>
      <span className="text-[14px] font-bold text-forest">{price ? `฿${price}` : "—"}</span>
    </motion.div>
  );
}

function Typing() {
  return (
    <span className="inline-flex gap-1 rounded-2xl rounded-bl-md bg-paper-2 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} className="h-2 w-2 rounded-full bg-moss" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }} />
      ))}
    </span>
  );
}

function FinderDemo({ lang, picks, run }: { lang: Locale; picks: Plant[]; run: boolean }) {
  const c = COPY[lang];
  const step = useSteps(6, run);
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {c.finderQ.map((q, i) => (
          <motion.span
            key={q}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={step > i ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", damping: 18, stiffness: 300 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-2 text-[13px] font-semibold text-white"
          >
            <Check size={14} /> {q}
          </motion.span>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {step >= 3 && step < 5 && (
          <motion.div key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-[14px] text-ink-soft">
            <Sparkles size={16} className="animate-pulse text-persimmon" /> {c.searching}
          </motion.div>
        )}
      </AnimatePresence>
      {step >= 5 && (
        <div className="space-y-2">
          {picks.map((p, i) => (
            <MiniPlant key={p.id} p={p} lang={lang} delay={i * 0.12} />
          ))}
        </div>
      )}
    </div>
  );
}

function ChatDemo({ lang, picks, run }: { lang: Locale; picks: Plant[]; run: boolean }) {
  const c = COPY[lang];
  const step = useSteps(4, run, 1000);
  return (
    <div className="flex h-full flex-col gap-3">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={step >= 1 ? { opacity: 1, y: 0 } : {}} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-forest px-4 py-3 text-[14px] text-white">
        {c.chatQ}
      </motion.div>
      {step === 2 && <Typing />}
      {step >= 3 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="max-w-[92%] rounded-2xl rounded-bl-md bg-paper-2 px-4 py-3 text-[14px] leading-relaxed text-ink">
          <span className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-forest">
            <Sparkles size={12} /> KAI KOO AI
          </span>
          {c.chatA}
        </motion.div>
      )}
      {step >= 4 && (
        <div className="space-y-2">
          {picks.map((p, i) => (
            <MiniPlant key={p.id} p={p} lang={lang} delay={i * 0.12} />
          ))}
        </div>
      )}
    </div>
  );
}

function VisionDemo({ lang, run }: { lang: Locale; run: boolean }) {
  const c = COPY[lang];
  const step = useSteps(3, run, 1200);
  const reduce = useReducedMotion();
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-clay">
        <Image src={`${PHOTOS.heroMain}?auto=format&fit=crop&w=800&q=70`} alt="" fill sizes="400px" className="object-cover" />
        {/* viewfinder corners */}
        {["top-3 left-3 border-t-2 border-l-2", "top-3 right-3 border-t-2 border-r-2", "bottom-3 left-3 border-b-2 border-l-2", "bottom-3 right-3 border-b-2 border-r-2"].map((k) => (
          <span key={k} className={`absolute h-6 w-6 rounded-[3px] border-white ${k}`} />
        ))}
        {step < 2 && !reduce && (
          <motion.span
            className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-lime/60 to-transparent"
            animate={{ top: ["-10%", "90%", "-10%"] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        {step < 2 && (
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-ink/70 px-3 py-1 text-[12px] text-white backdrop-blur-md">{c.scan}</span>
        )}
      </div>
      {step >= 2 && (
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ ease }} className="rounded-2xl bg-paper-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold text-ink">{lang === "th" ? "มอนสเตอร่าด่าง" : "Variegated Monstera"}</p>
              <p className="font-serif text-[15px] text-muted italic">Monstera deliciosa ‘Albo Variegata’</p>
            </div>
            <span className="text-right text-[11px] text-muted">
              {c.conf}
              <span className="block text-[20px] font-bold text-forest">92%</span>
            </span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-2">
            <motion.div className="h-full rounded-full bg-forest" initial={{ width: 0 }} animate={{ width: "92%" }} transition={{ duration: 1, ease }} />
          </div>
        </motion.div>
      )}
    </div>
  );
}

export function AIShowcase({ lang, plants }: { lang: Locale; plants: Plant[] }) {
  const d = getDict(lang);
  const c = COPY[lang];
  const [tab, setTab] = useState<Tab>("finder");
  const [touched, setTouched] = useState(false);
  const [cycle, setCycle] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { margin: "-120px" });

  // plants for the finder/chat demos — real catalog entries (low light / easy care first)
  const picks = plants.filter((p) => p.light === "shade" || p.water === "low").slice(0, 2);

  // auto-advance tabs until the visitor clicks one
  useEffect(() => {
    if (touched || !inView) return;
    const id = setTimeout(() => {
      setTab((x) => (x === "finder" ? "chat" : x === "chat" ? "vision" : "finder"));
      setCycle((n) => n + 1);
    }, 7000);
    return () => clearTimeout(id);
  }, [tab, touched, inView]);

  const tabs: { id: Tab; label: string; icon: typeof Wand2 }[] = [
    { id: "finder", label: d.ai.tabFinder, icon: Wand2 },
    { id: "chat", label: d.ai.tabChat, icon: MessageCircle },
    { id: "vision", label: d.ai.tabVision, icon: Camera },
  ];

  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-8">
        <div ref={box} className="relative isolate overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          {/* real foliage photo under a flat dark overlay — no gradients, no blobs */}
          <Image src={`${PHOTOS.leafDark}?auto=format&fit=crop&w=2000&q=70`} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <span className="absolute inset-0 -z-10 bg-[#101a14]/80" />

          <div className="relative grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[12px] font-semibold ring-1 ring-white/20">
                <Sparkles size={14} className="text-lime" /> {c.badge}
              </p>
              <h2 className="display-th mt-6 text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.12]">
                <span className="block">{c.title[0]}</span>
                <span className="block text-lime">{c.title[1]}</span>
              </h2>
              <p className="mt-4 max-w-md text-[16px] text-white/75">{c.sub}</p>

              <div className="mt-8 space-y-2" role="tablist" aria-label="KAI KOO AI">
                {tabs.map(({ id, label, icon: Icon }) => {
                  const on = tab === id;
                  return (
                    <button
                      key={id}
                      role="tab"
                      aria-selected={on}
                      onClick={() => {
                        setTouched(true);
                        setTab(id);
                        setCycle((n) => n + 1);
                      }}
                      className={`relative flex w-full max-w-md items-center gap-4 overflow-hidden rounded-2xl px-4 py-3.5 text-left transition-colors duration-300 ${on ? "bg-white text-ink" : "bg-white/5 text-white hover:bg-white/10"}`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? "bg-forest text-white" : "bg-white/10"}`}>
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <span className="flex-1">
                        <span className="block text-[15px] font-semibold">{label}</span>
                        <span className={`block text-[13px] ${on ? "text-muted" : "text-white/60"}`}>{c.descs[id]}</span>
                      </span>
                      <ArrowRight size={18} className={`transition-transform duration-300 ${on ? "translate-x-0" : "-translate-x-1 opacity-50"}`} />
                      {on && !touched && (
                        <motion.span key={cycle} className="absolute bottom-0 left-0 h-[3px] bg-forest" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 7, ease: "linear" }} />
                      )}
                    </button>
                  );
                })}
              </div>

              <Link href={`/${lang}/ai?tab=${tab}`} className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-forest transition-colors hover:bg-lime">
                {c.try}
                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* live demo panel */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-md rounded-[28px] bg-white/8 p-2 ring-1 ring-white/15">
                <div className="rounded-[22px] bg-white p-4 text-ink sm:p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex items-center gap-2 text-[13px] font-bold text-forest">
                      <span className="grid h-7 w-7 place-items-center rounded-full bg-forest text-white">
                        <Sparkles size={14} />
                      </span>
                      KAI KOO AI
                    </span>
                    <span className="rounded-full bg-paper-2 px-2.5 py-1 text-[11px] text-muted">{c.demo}</span>
                  </div>
                  <div className="min-h-[340px]">
                    <AnimatePresence mode="wait">
                      <motion.div key={`${tab}-${cycle}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35, ease }}>
                        {tab === "finder" && <FinderDemo lang={lang} picks={picks} run={inView} />}
                        {tab === "chat" && <ChatDemo lang={lang} picks={picks} run={inView} />}
                        {tab === "vision" && <VisionDemo lang={lang} run={inView} />}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
