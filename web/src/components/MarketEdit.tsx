"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Category, Locale, Plant, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";
import { PlantCard } from "./PlantCard";
import { TextLink } from "./ui";

/** "The market edit" — featured plants with animated category tabs. */
export function MarketEdit({ lang, plants, shops, categories }: { lang: Locale; plants: Plant[]; shops: Shop[]; categories: Category[] }) {
  const d = getDict(lang);
  const reduce = useReducedMotion();
  const [tab, setTab] = useState("all");

  const tabs = useMemo(() => {
    const used = categories.filter((c) => plants.some((p) => p.categories.includes(c.id)));
    return [{ id: "all", label: d.explore.all, n: plants.length }, ...used.slice(0, 5).map((c) => ({ id: c.id, label: c.name[lang], n: plants.filter((p) => p.categories.includes(c.id)).length }))];
  }, [categories, plants, lang, d.explore.all]);

  const list = useMemo(
    () =>
      (tab === "all" ? plants : plants.filter((p) => p.categories.includes(tab)))
        .slice()
        .sort((a, b) => Number(b.images.length > 0) - Number(a.images.length > 0) || b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 8),
    [tab, plants],
  );
  const shopName = (id: string) => t(shops.find((s) => s.id === id)?.name, lang);

  return (
    <section className="mt-24 bg-paper-2 py-20 sm:mt-32 sm:py-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {d.home.editEyebrow}
            </p>
            <h2 className="display-th text-[34px] text-ink sm:text-5xl">{d.home.editTitle}</h2>
          </div>
          <TextLink href={`/${lang}/plants`}>{d.common.viewAll}</TextLink>
        </div>

        {/* animated tabs */}
        <div role="tablist" aria-label={d.explore.category} className="no-scrollbar -mx-5 mb-8 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <div className="flex gap-1 rounded-full bg-white p-1 shadow-[0_1px_2px_rgba(28,38,32,0.06)]">
            {tabs.map((x) => {
              const on = tab === x.id;
              return (
                <button
                  key={x.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(x.id)}
                  className={`relative isolate flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 ${on ? "text-white" : "text-ink-soft hover:text-ink"}`}
                >
                  {on && <motion.span layoutId="edit-tab" className="absolute inset-0 -z-10 rounded-full bg-forest" transition={{ type: "spring", damping: 30, stiffness: 380 }} />}
                  {x.label}
                  <span className={`rounded-full px-1.5 text-[11px] tabular-nums ${on ? "bg-white/20" : "bg-paper-2 text-muted"}`}>{x.n}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.ul layout className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => (
              <motion.li
                key={p.id}
                layout
                className="w-[74vw] shrink-0 snap-start sm:w-auto"
                initial={reduce ? false : { opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
              >
                <PlantCard plant={p} lang={lang} shopName={shopName(p.shopId)} index={i} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
