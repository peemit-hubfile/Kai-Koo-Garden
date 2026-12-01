"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle, Store } from "lucide-react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { MARKET } from "@/data/market";
import { ShopCard } from "./ShopCard";

export const EASE = [0.22, 1, 0.36, 1] as const;
export type ShopGroup = "all" | "plants" | "garden" | "food";

export function shopGroup(s: Shop): Exclude<ShopGroup, "all"> | null {
  const k = (s.typeLabel?.en || "").toLowerCase();
  if (/nursery|tree|landscap/.test(k)) return "plants";
  if (/florist|pot|stone/.test(k)) return "garden";
  if (/caf|restaurant/.test(k)) return "food";
  return null;
}

export function groupTabs(shops: Shop[], lang: Locale) {
  const S = getDict(lang).shops;
  const defs: [ShopGroup, string][] = [
    ["all", S.filterAll],
    ["plants", S.filterPlants],
    ["garden", S.filterGarden],
    ["food", S.filterFood],
  ];
  return defs
    .map(([id, label]) => ({ id, label, count: id === "all" ? shops.length : shops.filter((s) => shopGroup(s) === id).length }))
    .filter((f) => f.count > 0);
}

/** Items per page by breakpoint: [phone, ≥640, ≥1024, ≥1280]. */
export function usePerPage(sizes: [number, number, number, number]) {
  const [n, setN] = useState(sizes[2]);
  const key = sizes.join();
  useEffect(() => {
    const [p, s, l, x] = key.split(",").map(Number);
    const qs = ["(min-width:1280px)", "(min-width:1024px)", "(min-width:640px)"].map((q) => window.matchMedia(q));
    const set = () => setN(qs[0].matches ? x : qs[1].matches ? l : qs[2].matches ? s : p);
    set();
    qs.forEach((q) => q.addEventListener("change", set));
    return () => qs.forEach((q) => q.removeEventListener("change", set));
  }, [key]);
  return n;
}

/** Pill tabs with a sliding active background. */
export function GroupTabs<T extends string>({
  tabs,
  value,
  onChange,
  id,
}: {
  tabs: { id: T; label: string; count: number }[];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <div role="tablist" className="inline-flex gap-1 rounded-full bg-white p-1 ring-1 ring-ink/8">
      {tabs.map((f) => {
        const on = f.id === value;
        return (
          <button
            key={f.id}
            role="tab"
            aria-selected={on}
            onClick={() => onChange(f.id)}
            className={`relative inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 ${
              on ? "text-white" : "text-ink-soft hover:text-ink"
            }`}
          >
            {on && <motion.span layoutId={`${id}-pill`} className="absolute inset-0 rounded-full bg-forest" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
            <span className="relative">{f.label}</span>
            <span
              className={`relative grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[11px] tabular-nums transition-colors ${
                on ? "bg-white/20 text-white" : "bg-paper-2 text-muted"
              }`}
            >
              {f.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Card grid that slides between pages (direction-aware) and can be swiped. */
export function PagedShopGrid({
  lang,
  items,
  products,
  pageKey,
  dir,
  canSwipe,
  onSwipe,
  className = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
}: {
  lang: Locale;
  items: Shop[];
  products: Record<string, number>;
  pageKey: string;
  dir: number;
  canSwipe: boolean;
  onSwipe: (step: 1 | -1) => void;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const dragged = useRef(false);
  const slide = reduce ? 0 : 56;
  return (
    <div className="relative" aria-live="polite">
      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <motion.div
          key={pageKey}
          custom={dir}
          variants={{
            enter: (dr: number) => ({ opacity: 0, x: dr * slide }),
            center: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE, staggerChildren: reduce ? 0 : 0.06 } },
            exit: (dr: number) => ({ opacity: 0, x: dr * -slide * 0.6, transition: { duration: 0.22, ease: "easeIn" } }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          drag={canSwipe ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          dragSnapToOrigin
          onDragStart={() => (dragged.current = true)}
          onDragEnd={(_, info: PanInfo) => {
            const swipe = info.offset.x + info.velocity.x * 0.2;
            if (swipe < -70) onSwipe(1);
            else if (swipe > 70) onSwipe(-1);
            setTimeout(() => (dragged.current = false), 0);
          }}
          onClickCapture={(e) => {
            if (dragged.current) {
              e.preventDefault();
              e.stopPropagation();
            }
          }}
          style={{ touchAction: "pan-y" }}
          className={`${className} ${canSwipe ? "cursor-grab active:cursor-grabbing" : ""}`}
        >
          {items.map((s) => (
            <motion.div
              key={s.id}
              className="h-full"
              variants={{
                enter: { opacity: 0, y: reduce ? 0 : 22, scale: reduce ? 1 : 0.97 },
                center: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
                exit: { opacity: 0 },
              }}
            >
              <ShopCard shop={s} lang={lang} products={products[s.id] ?? 0} />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Flip counter + progress line + numbered pills + prev/next. */
export function Pager({ lang, page, pages, dir, onGo, id }: { lang: Locale; page: number; pages: number; dir: number; onGo: (p: number) => void; id: string }) {
  const S = getDict(lang).shops;
  if (pages <= 1) return null;
  return (
    <nav aria-label={S.page} className="mt-8 flex items-center justify-between gap-4 sm:mt-10">
      <div className="flex min-w-0 items-center gap-4">
        <span className="flex items-baseline gap-1 font-sans text-ink tabular-nums">
          <span className="relative inline-block h-[30px] w-[30px] overflow-hidden text-[26px] leading-[30px] font-bold">
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.span
                key={page}
                custom={dir}
                className="absolute inset-0"
                variants={{
                  enter: (dr: number) => ({ y: dr >= 0 ? "100%" : "-100%", opacity: 0 }),
                  center: { y: 0, opacity: 1 },
                  exit: (dr: number) => ({ y: dr >= 0 ? "-100%" : "100%", opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: EASE }}
              >
                {pad(page + 1)}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-[14px] font-medium text-muted">/ {pad(pages)}</span>
        </span>
        <span className="relative hidden h-[3px] w-32 overflow-hidden rounded-full bg-ink/10 sm:block lg:w-48">
          <motion.span
            className="absolute inset-y-0 left-0 rounded-full bg-forest"
            initial={false}
            animate={{ width: `${((page + 1) / pages) * 100}%` }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </span>
        <span className="truncate text-[12px] text-muted sm:hidden">{S.swipe}</span>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1 rounded-full bg-white p-1 ring-1 ring-ink/8 sm:flex">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              onClick={() => onGo(i)}
              aria-label={`${S.page} ${i + 1}`}
              aria-current={i === page ? "page" : undefined}
              className={`relative grid h-9 min-w-9 place-items-center rounded-full px-2 text-[13px] font-semibold tabular-nums transition-colors ${
                i === page ? "text-white" : "text-ink-soft hover:text-ink"
              }`}
            >
              {i === page && <motion.span layoutId={`${id}-page-pill`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}
              <span className="relative">{i + 1}</span>
            </button>
          ))}
        </div>
        <PagerButton label={S.prev} disabled={page === 0} onClick={() => onGo(page - 1)}>
          <ArrowLeft size={18} />
        </PagerButton>
        <PagerButton label={S.next} disabled={page === pages - 1} onClick={() => onGo(page + 1)} primary>
          <ArrowRight size={18} />
        </PagerButton>
      </div>
    </nav>
  );
}

function PagerButton({ label, disabled, onClick, primary, children }: { label: string; disabled: boolean; onClick: () => void; primary?: boolean; children: ReactNode }) {
  return (
    <motion.button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      whileTap={disabled ? undefined : { scale: 0.9 }}
      className={`grid h-11 w-11 place-items-center rounded-full transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-35 ${
        primary
          ? "bg-forest text-white hover:bg-forest-dark disabled:hover:bg-forest"
          : "bg-white text-ink ring-1 ring-ink/10 hover:bg-ink hover:text-white disabled:hover:bg-white disabled:hover:text-ink"
      }`}
    >
      {children}
    </motion.button>
  );
}

/** Paging state: [page, direction]; `go` clamps and scrolls the anchor back into view. */
export function usePaging(pages: number, anchor: React.RefObject<HTMLElement | null>) {
  const reduce = useReducedMotion();
  const [[page, dir], setState] = useState<[number, number]>([0, 0]);
  const current = Math.min(page, pages - 1);
  const go = (next: number) => {
    if (next < 0 || next >= pages || next === current) return;
    setState([next, next > current ? 1 : -1]);
    const top = anchor.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) anchor.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const reset = () => setState([0, 0]);
  return { page: current, dir, go, reset };
}

export function JoinBanner({ lang, className = "" }: { lang: Locale; className?: string }) {
  const S = getDict(lang).shops;
  return (
    <a
      href={MARKET.lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative flex flex-col gap-5 overflow-hidden rounded-[22px] bg-forest p-6 text-white transition-colors hover:bg-forest-dark sm:flex-row sm:items-center sm:p-8 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1.2px)", backgroundSize: "16px 16px" }} />
      <Store
        size={180}
        strokeWidth={0.8}
        className="pointer-events-none absolute -right-6 -bottom-12 text-white/10 transition-transform duration-700 ease-organic group-hover:-rotate-6 group-hover:scale-105"
      />
      <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/12 ring-1 ring-white/20 transition-transform duration-500 group-hover:rotate-12">
        <Store size={24} strokeWidth={1.6} />
      </span>
      <span className="relative flex-1">
        <span className="display-th block text-2xl sm:text-[28px]">{S.joinTitle}</span>
        <span className="mt-1 block text-[14px] text-white/75">{S.joinBody}</span>
      </span>
      <span className="relative inline-flex min-h-11 items-center gap-2 self-start rounded-full bg-white px-5 text-[14px] font-semibold text-forest sm:self-auto">
        <MessageCircle size={16} /> {S.register}
        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </a>
  );
}
