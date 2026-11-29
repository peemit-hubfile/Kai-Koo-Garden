"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X, Clock, ArrowUpRight, Camera, Sparkles } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORIES } from "@/data/market";
import { KEYS, useList } from "@/lib/store";

const LIFESTYLE_QUERY: Record<string, string> = { easy: "water=low", shade: "light=shade", form: "cat=form-trees", rare: "cat=variegated" };

/** Command-palette style search (opens from the header button, ⌘K / Ctrl+K or "/"). */
export function SearchOverlay({ lang, open, onClose }: { lang: Locale; open: boolean; onClose: () => void }) {
  const d = getDict(lang);
  const router = useRouter();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const history = useList(KEYS.searches);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    onClose();
    router.push(href);
  };
  const submit = (value: string) => {
    const v = value.trim();
    if (v) history.push(v, 8);
    go(`/${lang}/plants${v ? `?q=${encodeURIComponent(v)}` : ""}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="fixed inset-0 z-[90] bg-ink/35 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={d.common.search}
            className="fixed inset-x-0 top-0 z-[100] max-h-[90dvh] overflow-y-auto border-b border-ink bg-paper"
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto max-w-[1100px] px-5 pt-6 pb-10 sm:px-8 sm:pt-10">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  submit(q);
                }}
                className="flex items-center gap-3 border-b-2 border-ink pb-3 focus-within:border-persimmon"
              >
                <Search size={26} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
                <label htmlFor="overlay-q" className="sr-only">
                  {d.common.search}
                </label>
                <input
                  ref={inputRef}
                  id="overlay-q"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={d.hero.placeholder}
                  autoComplete="off"
                  className="display-th min-w-0 flex-1 bg-transparent text-[24px] text-ink placeholder:text-muted/70 focus:outline-none sm:text-[34px]"
                />
                <button type="button" onClick={onClose} aria-label={d.nav.close} className="grid h-11 w-11 shrink-0 place-items-center hover:text-persimmon-ink">
                  <X size={24} strokeWidth={1.6} />
                </button>
              </form>

              <div className="mt-8 grid gap-10 sm:grid-cols-3">
                <div>
                  <p className="eyebrow mb-3 text-muted">{d.lifestyle.title}</p>
                  <ul className="space-y-1">
                    {d.lifestyle.items.map(([id, label]) => (
                      <li key={id}>
                        <button onClick={() => go(`/${lang}/plants?${LIFESTYLE_QUERY[id]}`)} className="group flex min-h-10 w-full items-center justify-between text-left font-semibold text-ink">
                          <span className="link-underline">{label}</span>
                          <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-3 text-muted">{d.explore.category}</p>
                  <ul className="flex flex-wrap gap-2">
                    {CATEGORIES.filter((c) => c.fromMarket).map((c) => (
                      <li key={c.id}>
                        <button onClick={() => go(`/${lang}/plants?cat=${c.id}`)} className="min-h-10 border border-ink/25 px-3 text-[14px] font-medium hover:border-ink">
                          {c.name[lang]}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="eyebrow mb-3 text-muted">{history.list.length ? d.explore.recent : "KAI KOO AI"}</p>
                  {history.list.length ? (
                    <ul className="space-y-1">
                      {history.list.slice(0, 5).map((h) => (
                        <li key={h}>
                          <button onClick={() => submit(h)} className="flex min-h-10 items-center gap-2 text-ink hover:text-persimmon-ink">
                            <Clock size={15} className="text-muted" /> {h}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="space-y-2">
                      <Link href={`/${lang}/ai?tab=vision`} onClick={onClose} className="flex min-h-10 items-center gap-2 font-semibold">
                        <Camera size={16} className="text-persimmon-ink" /> {d.ai.tabVision}
                      </Link>
                      <Link href={`/${lang}/ai`} onClick={onClose} className="flex min-h-10 items-center gap-2 font-semibold">
                        <Sparkles size={16} className="text-persimmon-ink" /> {d.ai.tabFinder}
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
