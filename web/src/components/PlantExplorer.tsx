"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X, Clock, Sparkles, Camera } from "lucide-react";
import Link from "next/link";
import type { Category, Light, Locale, Plant, Shop, Water, Availability } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";
import { KEYS, useList } from "@/lib/store";
import { PlantCard } from "./PlantCard";

type Sort = "new" | "priceAsc" | "priceDesc" | "name";
type Filters = { cats: string[]; light: Light[]; water: Water[]; shops: string[]; avail: Availability[]; maxPrice: number | null };
const EMPTY_F: Filters = { cats: [], light: [], water: [], shops: [], avail: [], maxPrice: null };
export const PRESETS: Record<"easy" | "shade" | "form" | "rare", Filters> = {
  easy: { ...EMPTY_F, water: ["low"] },
  shade: { ...EMPTY_F, light: ["shade"] },
  form: { ...EMPTY_F, cats: ["form-trees"] },
  rare: { ...EMPTY_F, cats: ["variegated"] },
};
const PRICE_STEPS = [500, 2000, 10000];

const norm = (s: string) => s.toLowerCase().normalize("NFKC").trim();

export function PlantExplorer({
  lang,
  plants,
  shops,
  categories,
  initialQ = "",
  initialCat,
  initialLight,
  initialWater,
}: {
  lang: Locale;
  plants: Plant[];
  shops: Shop[];
  categories: Category[];
  initialQ?: string;
  initialCat?: string;
  initialLight?: Light;
  initialWater?: Water;
}) {
  const d = getDict(lang);
  const [q, setQ] = useState(initialQ);
  const [f, setF] = useState<Filters>({
    ...EMPTY_F,
    cats: initialCat ? [initialCat] : [],
    light: initialLight ? [initialLight] : [],
    water: initialWater ? [initialWater] : [],
  });
  // Lifestyle presets (quick tabs above the grid)
  const presets: { id: string; label: string; f: Filters }[] = [
    { id: "all", label: d.explore.all, f: EMPTY_F },
    ...d.lifestyle.items.map(([id, label]) => ({ id, label, f: PRESETS[id as keyof typeof PRESETS] })),
  ];
  const presetOn = (p: Filters) => JSON.stringify(p) === JSON.stringify(f);
  const [sort, setSort] = useState<Sort>("new");
  const [sheet, setSheet] = useState(false);
  const [focus, setFocus] = useState(false);
  const history = useList(KEYS.searches);
  const shopName = (id: string) => t(shops.find((s) => s.id === id)?.name, lang);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
  }, [sheet]);

  const results = useMemo(() => {
    const nq = norm(q);
    let r = plants.filter((p) => {
      if (nq) {
        const hay = norm([p.name.th, p.name.en, p.scientificName, p.cultivar, p.shopId && shopName(p.shopId)].filter(Boolean).join(" "));
        if (!nq.split(/\s+/).every((w) => hay.includes(w))) return false;
      }
      if (f.cats.length && !f.cats.some((c) => p.categories.includes(c))) return false;
      if (f.light.length && (!p.light || !f.light.includes(p.light))) return false;
      if (f.water.length && (!p.water || !f.water.includes(p.water))) return false;
      if (f.shops.length && !f.shops.includes(p.shopId)) return false;
      if (f.avail.length && !f.avail.includes(p.availability)) return false;
      if (f.maxPrice !== null && (p.price === null || p.price > f.maxPrice)) return false;
      return true;
    });
    r = [...r].sort((a, b) => {
      if (sort === "name") return t(a.name, lang).localeCompare(t(b.name, lang), lang);
      if (sort === "priceAsc") return (a.price ?? Infinity) - (b.price ?? Infinity);
      if (sort === "priceDesc") return (b.price ?? -1) - (a.price ?? -1);
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, f, sort, plants, lang]);

  const suggestions = useMemo(() => {
    const nq = norm(q);
    if (!nq) return [];
    const set = new Set<string>();
    plants.forEach((p) => [t(p.name, lang), p.scientificName].forEach((s) => s && norm(s).includes(nq) && set.add(s)));
    return [...set].slice(0, 6);
  }, [q, plants, lang]);

  const activeCount = f.cats.length + f.light.length + f.water.length + f.shops.length + f.avail.length + (f.maxPrice !== null ? 1 : 0);
  const toggle = <K extends keyof Filters>(k: K, v: Filters[K] extends (infer U)[] ? U : never) =>
    setF((cur) => {
      const arr = cur[k] as unknown[];
      return { ...cur, [k]: arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v] };
    });

  const commit = (value: string) => {
    setQ(value);
    if (value.trim()) history.push(value.trim(), 8);
    setFocus(false);
  };

  const FilterPanel = (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">{d.explore.category}</legend>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Chip key={c.id} on={f.cats.includes(c.id)} onClick={() => toggle("cats", c.id)}>
              {t(c.name, lang)}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">{d.explore.light}</legend>
        <div className="flex flex-wrap gap-2">
          {(["full", "partial", "shade"] as Light[]).map((l) => (
            <Chip key={l} on={f.light.includes(l)} onClick={() => toggle("light", l)}>
              {d.light[l]}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">{d.explore.water}</legend>
        <div className="flex flex-wrap gap-2">
          {(["low", "medium", "high"] as Water[]).map((w) => (
            <Chip key={w} on={f.water.includes(w)} onClick={() => toggle("water", w)}>
              {d.water[w]}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">{d.explore.price}</legend>
        <div className="flex flex-wrap gap-2">
          <Chip on={f.maxPrice === null} onClick={() => setF({ ...f, maxPrice: null })}>
            {d.explore.priceAny}
          </Chip>
          {PRICE_STEPS.map((p) => (
            <Chip key={p} on={f.maxPrice === p} onClick={() => setF({ ...f, maxPrice: p })}>
              ≤ ฿{p.toLocaleString()}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-ink">{d.explore.availability}</legend>
        <div className="flex flex-wrap gap-2">
          {(["available", "ask", "sold"] as Availability[]).map((a) => (
            <Chip key={a} on={f.avail.includes(a)} onClick={() => toggle("avail", a)}>
              {d.availability[a]}
            </Chip>
          ))}
        </div>
      </fieldset>
      {shops.length > 0 && (
        <fieldset>
          <legend className="mb-3 text-sm font-bold text-ink">{d.explore.shop}</legend>
          <div className="flex flex-wrap gap-2">
            {shops.map((s) => (
              <Chip key={s.id} on={f.shops.includes(s.id)} onClick={() => toggle("shops", s.id)}>
                {t(s.name, lang)}
              </Chip>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );

  return (
    <div>
      {/* Search */}
      <div className="relative">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            commit(q);
          }}
          className="flex items-center gap-2 rounded-[2px] border border-ink bg-paper p-1.5 pl-5 focus-within:border-ink/40"
        >
          <Search size={20} className="text-ink" aria-hidden="true" />
          <label htmlFor="q" className="sr-only">
            {d.common.search}
          </label>
          <input
            id="q"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocus(true)}
            onBlur={() => setTimeout(() => setFocus(false), 150)}
            placeholder={d.common.searchPlaceholder}
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent py-2.5 text-[15px] focus:outline-none"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label={d.explore.clear} className="grid h-10 w-10 place-items-center rounded-[2px] text-muted hover:bg-ink/5">
              <X size={18} />
            </button>
          )}
          <Link href={`/${lang}/ai?tab=vision`} aria-label={d.explore.visual} className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-ink/5">
            <Camera size={20} />
          </Link>
        </form>
        <AnimatePresence>
          {focus && (suggestions.length > 0 || (!q && history.list.length > 0)) && (
            <motion.ul
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden border border-ink/10 bg-paper-2 py-2"
            >
              {!q && <li className="px-5 pt-1 pb-2 text-xs font-semibold text-muted">{d.explore.recent}</li>}
              {(q ? suggestions : history.list).map((s) => (
                <li key={s}>
                  <button type="button" onMouseDown={() => commit(s)} className="flex w-full items-center gap-3 px-5 py-2.5 text-left hover:bg-paper">
                    {q ? <Search size={15} className="text-muted" /> : <Clock size={15} className="text-muted" />}
                    {s}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      {/* lifestyle quick tabs */}
      <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label={d.lifestyle.title}>
        {presets.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={presetOn(p.f)}
            onClick={() => setF(p.f)}
            className={`min-h-11 shrink-0 border px-4 text-[14px] font-semibold transition-colors ${presetOn(p.f) ? "border-ink bg-ink text-paper" : "border-ink/25 text-ink hover:border-ink"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">{FilterPanel}</div>
        </aside>

        <div>
          {/* toolbar */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">
              <strong className="text-ink">{results.length}</strong> {d.explore.results}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSheet(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-ink bg-paper px-4 text-sm font-semibold text-ink lg:hidden"
              >
                <SlidersHorizontal size={16} /> {d.explore.filters}
                {activeCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-persimmon px-1 text-[11px] text-white">{activeCount}</span>}
              </button>
              <label className="sr-only" htmlFor="sort">
                {d.explore.sort}
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="min-h-11 rounded-[2px] border border-ink bg-paper px-4 text-sm font-semibold text-ink"
              >
                <option value="new">{d.explore.sortNew}</option>
                <option value="priceAsc">{d.explore.sortPriceAsc}</option>
                <option value="priceDesc">{d.explore.sortPriceDesc}</option>
                <option value="name">{d.explore.sortName}</option>
              </select>
              {activeCount > 0 && (
                <button type="button" onClick={() => setF(EMPTY_F)} className="hidden text-sm font-semibold text-persimmon-ink underline-offset-4 hover:underline lg:block">
                  {d.explore.clear}
                </button>
              )}
            </div>
          </div>

          {plants.length === 0 ? (
            <Empty title={d.explore.noDataTitle} body={d.explore.noDataBody} lang={lang} cta={d.ai.open} />
          ) : results.length === 0 ? (
            <Empty title={d.explore.emptyTitle} body={d.explore.emptyBody} lang={lang} cta={d.ai.open} onClear={() => { setF(EMPTY_F); setQ(""); }} clearLabel={d.explore.clear} />
          ) : (
            <motion.ul layout className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {results.map((p, i) => (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0, transition: { delay: Math.min(i, 8) * 0.04, duration: 0.45 } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                  >
                    <PlantCard plant={p} lang={lang} shopName={shopName(p.shopId)} index={i} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {sheet && (
          <>
            <motion.div className="fixed inset-0 z-[70] bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSheet(false)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={d.explore.filters}
              className="fixed inset-x-0 bottom-0 z-[80] flex max-h-[85dvh] flex-col bg-paper"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 300 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.5 }}
              onDragEnd={(_, info) => info.offset.y > 120 && setSheet(false)}
            >
              <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-ink/20" />
              <div className="flex items-center justify-between px-6 pt-3 pb-4">
                <h2 className="text-lg font-bold text-ink">{d.explore.filters}</h2>
                <button onClick={() => setSheet(false)} aria-label={d.nav.close} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5">
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 pb-4">{FilterPanel}</div>
              <div className="flex gap-3 border-t border-ink/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <button onClick={() => setF(EMPTY_F)} className="min-h-12 flex-1 rounded-[2px] border border-ink/20 font-semibold text-ink">
                  {d.explore.clear}
                </button>
                <button onClick={() => setSheet(false)} className="min-h-12 flex-[2] rounded-[2px] bg-ink font-semibold text-paper">
                  {d.explore.apply} ({results.length})
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`min-h-10 rounded-[2px] border px-4 text-sm font-medium transition duration-300 ${
 on ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2 text-ink hover:border-ink/40"
 }`}
    >
      {children}
    </button>
  );
}

function Empty({ title, body, lang, cta, onClear, clearLabel }: { title: string; body: string; lang: Locale; cta: string; onClear?: () => void; clearLabel?: string }) {
  return (
    <div className="flex flex-col items-center border border-ink/20 bg-transparent px-6 py-16 text-center">
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-muted">{body}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {onClear && (
          <button onClick={onClear} className="min-h-12 rounded-[2px] border border-ink/20 px-6 font-semibold text-ink">
            {clearLabel}
          </button>
        )}
        <Link href={`/${lang}/ai`} className="inline-flex min-h-12 items-center gap-2 rounded-[2px] bg-ink px-6 font-semibold text-paper">
          <Sparkles size={18} /> {cta}
        </Link>
      </div>
    </div>
  );
}
