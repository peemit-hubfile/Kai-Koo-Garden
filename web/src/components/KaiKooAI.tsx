"use client";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, Send, Camera, Leaf, MessageCircle, Loader2, ImageUp, Wand2 } from "lucide-react";
import type { Light, Locale, Plant, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";
import { PlantCard } from "./PlantCard";
import { MARKET } from "@/data/market";

type Tab = "finder" | "chat" | "vision";

export function KaiKooAI({ lang, plants, shops, initialTab = "finder" }: { lang: Locale; plants: Plant[]; shops: Shop[]; initialTab?: Tab }) {
  const d = getDict(lang);
  const [tab, setTab] = useState<Tab>(initialTab);
  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "finder", label: d.ai.tabFinder, icon: <Wand2 size={17} /> },
    { id: "chat", label: d.ai.tabChat, icon: <MessageCircle size={17} /> },
    { id: "vision", label: d.ai.tabVision, icon: <Camera size={17} /> },
  ];
  return (
    <div>
      <div role="tablist" aria-label="KAI KOO AI" className="flex gap-1 overflow-x-auto rounded-[2px] bg-paper-2 p-1.5 sm:w-fit">
        {tabs.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={tab === x.id}
            aria-controls={`panel-${x.id}`}
            id={`tab-${x.id}`}
            onClick={() => setTab(x.id)}
            className="relative flex min-h-11 shrink-0 items-center gap-2 rounded-[2px] px-5 text-sm font-semibold"
          >
            {tab === x.id && <motion.span layoutId="ai-tab" className="absolute inset-0 rounded-[2px] bg-ink" transition={{ type: "spring", damping: 30, stiffness: 300 }} />}
            <span className={`relative flex items-center gap-2 ${tab === x.id ? "text-paper" : "text-ink"}`}>
              {x.icon}
              {x.label}
            </span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          role="tabpanel"
          id={`panel-${tab}`}
          aria-labelledby={`tab-${tab}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mt-8"
        >
          {tab === "finder" && <Finder lang={lang} plants={plants} shops={shops} />}
          {tab === "chat" && <Chat lang={lang} />}
          {tab === "vision" && <Vision lang={lang} />}
        </motion.div>
      </AnimatePresence>
      <p className="mt-8 text-xs text-muted">{d.ai.disclaimer}</p>
    </div>
  );
}

/* ---------------- Plant Finder (works without any API key) ---------------- */
type Place = "indoor" | "balcony" | "garden" | "big";
type Care = "low" | "medium" | "high";
type Budget = "b500" | "b2000" | "b10000" | "any";
const PLACE_CATS: Record<Place, string[]> = {
  indoor: ["indoor", "variegated", "small-plants"],
  balcony: ["ornamental", "small-plants", "flowering", "variegated", "fruit"],
  garden: ["landscape", "flowering", "form-trees", "fruit", "ornamental"],
  big: ["large-trees", "form-trees", "landscape"],
};
const BUDGET_MAX: Record<Budget, number> = { b500: 500, b2000: 2000, b10000: 10000, any: Infinity };

function Finder({ lang, plants, shops }: { lang: Locale; plants: Plant[]; shops: Shop[] }) {
  const d = getDict(lang);
  const [place, setPlace] = useState<Place | null>(null);
  const [light, setLight] = useState<Light | null>(null);
  const [care, setCare] = useState<Care | null>(null);
  const [budget, setBudget] = useState<Budget>("any");
  const [done, setDone] = useState(false);

  const results = useMemo(() => {
    if (!done) return [];
    return plants
      .filter((p) => p.availability !== "sold")
      .map((p) => {
        let s = 0;
        if (place && p.categories.some((c) => PLACE_CATS[place].includes(c))) s += 3;
        if (light && p.light === light) s += 3;
        if (light && p.light && p.light !== light) s -= 3;
        if (care === "low" && p.water === "low") s += 2;
        if (care === "low" && p.categories.includes("variegated")) s -= 1;
        if (p.price !== null && p.price > BUDGET_MAX[budget]) s -= 10;
        return { p, s };
      })
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 8)
      .map((x) => x.p);
  }, [done, plants, place, light, care, budget]);

  const pick =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setDone(false);
    };

  return (
    <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
      <div className="space-y-7 bg-paper-2 p-6 sm:p-8">
        <Question label={d.ai.q1} opts={d.ai.places} value={place} set={pick(setPlace)} />
        <Question label={d.ai.q2} opts={d.ai.lights} value={light} set={pick(setLight)} />
        <Question label={d.ai.q3} opts={d.ai.cares} value={care} set={pick(setCare)} />
        <Question label={d.ai.q4} opts={d.ai.budgets} value={budget} set={pick(setBudget)} />
        <button
          type="button"
          disabled={!place || !light}
          onClick={() => setDone(true)}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-forest font-semibold text-white transition hover:bg-forest-dark disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles size={18} /> {d.ai.find}
        </button>
      </div>
      <div aria-live="polite">
        {!done ? (
          <div className="flex h-full min-h-64 flex-col items-center justify-center border border-ink/20 p-8 text-center text-muted">
            <Leaf size={40} className="mb-3 text-moss" />
            {d.home.aiBody}
          </div>
        ) : results.length ? (
          <>
            <h2 className="mb-6 text-2xl font-bold text-ink">{d.ai.results}</h2>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3">
              {results.map((p, i) => (
                <motion.div key={p.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                  <PlantCard plant={p} lang={lang} index={i} shopName={t(shops.find((s) => s.id === p.shopId)?.name, lang)} />
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <div className=" bg-paper-2 p-8 text-center">
            <p className="text-muted">{d.ai.noMatch}</p>
            <a href={MARKET.lineUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-forest px-6 font-semibold text-white">
              <MessageCircle size={18} /> {d.common.contactLine}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function Question<T extends string>({ label, opts, value, set }: { label: string; opts: Record<T, string>; value: T | null; set: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="mb-3 font-bold text-ink">{label}</legend>
      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {(Object.keys(opts) as T[]).map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={value === k}
            onClick={() => set(k)}
            className={`min-h-12 border px-4 text-sm font-semibold transition duration-300 ${value === k ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 hover:border-ink/40"}`}
          >
            {opts[k]}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------------- Chat ---------------- */
type Msg = { role: "user" | "assistant"; content: string };

function RichText({ text, lang }: { text: string; lang: Locale }) {
  const parts = text.split(/(\/plants\/[a-z0-9-]+)/g);
  return (
    <span className="whitespace-pre-wrap">
      {parts.map((p, i) =>
        p.startsWith("/plants/") ? (
          <Link key={i} href={`/${lang}${p}`} className="font-semibold text-persimmon-ink underline underline-offset-2">
            {p.replace("/plants/", "")}
          </Link>
        ) : (
          p
        ),
      )}
    </span>
  );
}

function Chat({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const send = async (text: string) => {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...msgs, { role: "user" as const, content }];
    setMsgs(next);
    setInput("");
    setBusy(true);
    setErr(null);
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }), 50);
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode: "chat", messages: next.slice(-20) }) });
      const j = await r.json();
      if (j.error === "not_configured") setErr(d.ai.unavailable);
      else if (!r.ok || !j.reply) setErr(d.common.error);
      else setMsgs([...next, { role: "assistant", content: j.reply }]);
    } catch {
      setErr(d.common.error);
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }), 50);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="min-h-[360px] space-y-4 bg-paper-2 p-5 sm:p-7" aria-live="polite">
        <Bubble role="assistant">{d.ai.hello}</Bubble>
        <AnimatePresence initial={false}>
          {msgs.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}>
              <Bubble role={m.role}>{m.role === "assistant" ? <RichText text={m.content} lang={lang} /> : m.content}</Bubble>
            </motion.div>
          ))}
        </AnimatePresence>
        {busy && (
          <div className="flex items-center gap-2 pl-1 text-sm text-muted" role="status">
            <span className="flex gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-moss" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
            {d.ai.typing}
          </div>
        )}
        {err && <p className=" bg-persimmon/10 p-4 text-sm text-persimmon-ink">{err}</p>}
        <div ref={endRef} />
      </div>
      {msgs.length === 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {d.ai.suggestions.map((s) => (
            <button key={s} onClick={() => send(s)} className="min-h-10 rounded-[2px] border border-ink bg-paper px-4 text-sm font-medium hover:border-ink/40">
              {s}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="sticky bottom-20 mt-4 flex items-center gap-2 rounded-[2px] border border-ink bg-paper p-1.5 pl-5 lg:bottom-4"
      >
        <label htmlFor="chat" className="sr-only">
          {d.ai.chatPlaceholder}
        </label>
        <input id="chat" value={input} onChange={(e) => setInput(e.target.value)} maxLength={2000} placeholder={d.ai.chatPlaceholder} className="min-w-0 flex-1 bg-transparent py-2.5 focus:outline-none" />
        <button disabled={busy || !input.trim()} aria-label={d.ai.send} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-paper transition disabled:opacity-40">
          {busy ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        </button>
      </form>
    </div>
  );
}

function Bubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  return role === "user" ? (
    <div className="ml-auto w-fit max-w-[85%] bg-ink px-4 py-3 text-paper">{children}</div>
  ) : (
    <div className="w-fit max-w-[92%] bg-paper px-4 py-3">
      <span className="mb-1 flex items-center gap-1.5 text-xs font-bold text-ink">
        <Sparkles size={13} /> KAI KOO AI
      </span>
      {children}
    </div>
  );
}

/* ---------------- Vision ---------------- */
type IdResult = {
  isPlant: boolean;
  candidates: { scientificName: string; cultivar: string | null; commonNameTh: string; commonNameEn: string; confidence: number; matches: { slug: string; name: { th: string; en: string }; demo: boolean }[] }[];
  careTip: string;
  note: string;
};

async function downscale(file: File): Promise<{ dataUrl: string; data: string }> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const dataUrl = c.toDataURL("image/jpeg", 0.85);
  return { dataUrl, data: dataUrl.split(",")[1] };
}

function Vision({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const [img, setImg] = useState<{ dataUrl: string; data: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [res, setRes] = useState<IdResult | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const analyze = async () => {
    if (!img) return;
    setBusy(true);
    setErr(null);
    setRes(null);
    try {
      const r = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "identify", lang, image: { mediaType: "image/jpeg", data: img.data } }),
      });
      const j = await r.json();
      if (j.error === "not_configured") setErr(d.ai.unavailable);
      else if (!r.ok || j.error) setErr(d.common.error);
      else setRes(j);
    } catch {
      setErr(d.common.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <label className="group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden border-2 border-ink/20 bg-paper-2 text-center transition hover:border-ink/40">
          {img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={img.dataUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <>
              <ImageUp size={40} className="text-moss transition group-hover:scale-110" />
              <span className="mt-3 font-semibold text-ink">{d.ai.upload}</span>
            </>
          )}
          <input
            type="file"
            accept="image/*"
            capture="environment"
            className="sr-only"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) {
                setRes(null);
                setImg(await downscale(f));
              }
            }}
          />
        </label>
        <button
          onClick={analyze}
          disabled={!img || busy}
          className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-forest font-semibold text-white transition hover:bg-forest-dark disabled:opacity-40"
        >
          {busy ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />} {busy ? d.common.loading : d.ai.analyze}
        </button>
        <p className="mt-4 text-sm text-muted">{d.ai.gardenSoon}</p>
      </div>
      <div aria-live="polite">
        {busy && (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-24 " />
            ))}
          </div>
        )}
        {err && <p className=" bg-persimmon/10 p-4 text-sm text-persimmon-ink">{err}</p>}
        {res && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            {res.candidates.map((c, i) => (
              <div key={i} className=" bg-paper-2 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-ink">{lang === "th" ? c.commonNameTh : c.commonNameEn}</p>
                    <p className="font-serif text-lg text-muted italic">
                      {c.scientificName}
                      {c.cultivar && <span className="not-italic"> ‘{c.cultivar}’</span>}
                    </p>
                  </div>
                  <span className="text-right text-xs text-muted">
                    {d.ai.confidence}
                    <span className="block text-xl font-bold text-ink">{Math.round(c.confidence * 100)}%</span>
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-2">
                  <motion.div className="h-full rounded-[2px] bg-moss" initial={{ width: 0 }} animate={{ width: `${c.confidence * 100}%` }} transition={{ duration: 0.8 }} />
                </div>
                <div className="mt-3 text-sm">
                  {c.matches.length ? (
                    <p>
                      <span className="font-semibold text-ink">{d.ai.inCatalog}: </span>
                      {c.matches.map((m) => (
                        <Link key={m.slug} href={`/${lang}/plants/${m.slug}`} className="mr-2 text-persimmon-ink underline">
                          {m.name[lang]}
                          {m.demo && ` (${d.common.demo})`}
                        </Link>
                      ))}
                    </p>
                  ) : (
                    <p className="text-muted">{d.ai.notInCatalog}</p>
                  )}
                </div>
              </div>
            ))}
            {(res.candidates[0]?.confidence ?? 0) < 0.6 && <p className=" bg-persimmon/10 p-4 text-sm text-persimmon-ink">{d.ai.lowConfidence}</p>}
            {res.careTip && <p className=" bg-moss/25 p-4 text-sm">{res.careTip}</p>}
            {res.note && <p className="text-sm text-muted">{res.note}</p>}
          </motion.div>
        )}
      </div>
    </div>
  );
}
