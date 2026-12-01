"use client";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Search, SearchX, X } from "lucide-react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { GroupTabs, JoinBanner, PagedShopGrid, Pager, groupTabs, shopGroup, usePaging, usePerPage, type ShopGroup } from "./ShopPager";

type Sort = "reviews" | "rating" | "name";

export function ShopDirectory({ lang, shops, counts }: { lang: Locale; shops: Shop[]; counts: Record<string, number> }) {
  const d = getDict(lang);
  const S = d.shops;
  const anchor = useRef<HTMLDivElement>(null);
  const perPage = usePerPage([4, 4, 6, 8]);
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<ShopGroup>("all");
  const [sort, setSort] = useState<Sort>("reviews");

  const tabs = useMemo(() => groupTabs(shops, lang), [shops, lang]);
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const out = shops.filter(
      (s) =>
        (group === "all" || shopGroup(s) === group) &&
        (!needle || `${s.name.th} ${s.name.en} ${s.typeLabel?.th ?? ""} ${s.typeLabel?.en ?? ""} ${s.zone ?? ""}`.toLowerCase().includes(needle)),
    );
    const by: Record<Sort, (a: Shop, b: Shop) => number> = {
      reviews: (a, b) => (b.google?.reviews ?? 0) - (a.google?.reviews ?? 0),
      rating: (a, b) => (b.google?.rating ?? 0) - (a.google?.rating ?? 0) || (b.google?.reviews ?? 0) - (a.google?.reviews ?? 0),
      name: (a, b) => a.name[lang].localeCompare(b.name[lang], lang),
    };
    return out.sort((a, b) => Number(!!a.demo) - Number(!!b.demo) || by[sort](a, b));
  }, [shops, q, group, sort, lang]);

  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const { page, dir, go, reset } = usePaging(pages, anchor);
  const items = list.slice(page * perPage, page * perPage + perPage);
  const from = list.length ? page * perPage + 1 : 0;
  const to = Math.min(list.length, (page + 1) * perPage);

  const sorts: [Sort, string][] = [
    ["reviews", S.sortReviews],
    ["rating", S.sortRating],
    ["name", S.sortName],
  ];

  return (
    <div>
      {/* toolbar */}
      <div ref={anchor} className="scroll-mt-28">
        <div className="own-focus-ring flex flex-col gap-3 rounded-[22px] bg-white p-2 ring-1 ring-ink/8 sm:flex-row sm:items-center">
          <label className="flex min-h-12 flex-1 items-center gap-3 rounded-full bg-paper-2 px-5 transition-shadow focus-within:ring-2 focus-within:ring-forest/40">
            <Search size={18} className="shrink-0 text-muted" aria-hidden="true" />
            <span className="sr-only">{S.search}</span>
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                reset();
              }}
              placeholder={S.search}
              className="min-w-0 flex-1 bg-transparent text-[15px] focus:outline-none"
            />
            <AnimatePresence>
              {q && (
                <motion.button
                  type="button"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  onClick={() => {
                    setQ("");
                    reset();
                  }}
                  aria-label={S.clearSearch}
                  className="grid h-7 w-7 place-items-center rounded-full bg-ink/8 text-ink hover:bg-ink hover:text-white focus-visible:ring-2 focus-visible:ring-forest"
                >
                  <X size={14} />
                </motion.button>
              )}
            </AnimatePresence>
          </label>
          <label className="relative flex min-h-12 items-center gap-2 rounded-full px-4 text-[13px] sm:pl-2">
            <span className="shrink-0 text-muted">{d.explore.sort}</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as Sort);
                reset();
              }}
              className="min-h-10 flex-1 cursor-pointer appearance-none rounded-full bg-paper-2 py-2 pr-9 pl-4 font-semibold text-ink focus:ring-2 focus:ring-forest/40 focus:outline-none"
            >
              {sorts.map(([v, l]) => (
                <option key={v} value={v}>
                  {l}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-7 text-muted" />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="no-scrollbar -mx-5 max-w-[calc(100%+2.5rem)] overflow-x-auto px-5 sm:mx-0 sm:max-w-full sm:px-0">
            <GroupTabs
              id="dir-shops"
              tabs={tabs}
              value={group}
              onChange={(g) => {
                setGroup(g);
                reset();
              }}
            />
          </div>
          <p className="text-[13px] text-muted tabular-nums" aria-live="polite">
            {S.showing} <b className="font-semibold text-ink">{from}–{to}</b> {S.of} <b className="font-semibold text-ink">{list.length}</b> {S.unit}
          </p>
        </div>
      </div>

      {/* grid */}
      <div className="mt-6">
        {list.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center rounded-[22px] bg-white px-6 py-16 text-center ring-1 ring-ink/8"
          >
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-paper-2 text-muted">
              <SearchX size={28} strokeWidth={1.6} />
            </span>
            <p className="mt-4 text-lg font-semibold text-ink">{S.noMatch}</p>
            <button
              type="button"
              onClick={() => {
                setQ("");
                setGroup("all");
                reset();
              }}
              className="mt-5 inline-flex min-h-10 items-center gap-2 rounded-full bg-forest px-5 text-[13px] font-semibold text-white hover:bg-forest-dark"
            >
              <X size={14} /> {S.clearSearch}
            </button>
          </motion.div>
        ) : (
          <PagedShopGrid
            lang={lang}
            items={items}
            products={counts}
            pageKey={`${group}-${sort}-${q}-${page}-${perPage}`}
            dir={dir}
            canSwipe={pages > 1}
            onSwipe={(s) => go(page + s)}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          />
        )}
      </div>

      <Pager id="dir-shops" lang={lang} page={page} pages={pages} dir={dir} onGo={go} />
      <JoinBanner lang={lang} className="mt-12 sm:mt-16" />
    </div>
  );
}
