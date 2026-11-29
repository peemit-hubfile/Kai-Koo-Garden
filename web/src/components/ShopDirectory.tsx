"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import type { Category, Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";
import { ShopCard } from "./ShopCard";

export function ShopDirectory({ lang, shops, counts, categories }: { lang: Locale; shops: Shop[]; counts: Record<string, number>; categories: Category[] }) {
  const d = getDict(lang);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const list = useMemo(
    () =>
      [...shops].sort((x, y) => Number(!!x.demo) - Number(!!y.demo) || (y.google?.reviews ?? 0) - (x.google?.reviews ?? 0)).filter(
        (s) => (!q || `${s.name.th} ${s.name.en} ${s.zone ?? ""}`.toLowerCase().includes(q.toLowerCase())) && (!cat || s.categories.includes(cat)),
      ),
    [shops, q, cat],
  );
  const usedCats = categories.filter((c) => shops.some((s) => s.categories.includes(c.id)));
  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex flex-1 items-center gap-2 rounded-[2px] border border-ink bg-paper px-5">
          <Search size={18} className="text-ink" aria-hidden="true" />
          <span className="sr-only">{d.shops.search}</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={d.shops.search} className="min-h-12 flex-1 bg-transparent focus:outline-none" />
        </label>
      </div>
      {usedCats.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {usedCats.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(cat === c.id ? null : c.id)}
              aria-pressed={cat === c.id}
              className={`min-h-10 rounded-[2px] border px-4 text-sm font-medium transition ${cat === c.id ? "border-ink bg-ink text-paper" : "border-ink/15 bg-paper-2"}`}
            >
              {t(c.name, lang)}
            </button>
          ))}
        </div>
      )}
      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence>
          {list.map((s) => (
            <motion.li key={s.id} layout className="h-full" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <ShopCard shop={s} lang={lang} products={counts[s.id] ?? 0} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="py-16 text-center text-muted">{d.explore.emptyTitle}</p>}
    </div>
  );
}
