"use client";
import type { Locale, Plant, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { t } from "@/lib/format";
import { KEYS, useList } from "@/lib/store";
import { PlantCard } from "./PlantCard";

export function SavedLists({ lang, plants, shops }: { lang: Locale; plants: Plant[]; shops: Shop[] }) {
  const d = getDict(lang);
  const fav = useList(KEYS.fav).list;
  const recent = useList(KEYS.recent).list;
  const pick = (ids: string[]) => ids.map((id) => plants.find((p) => p.id === id)).filter(Boolean) as Plant[];
  const shopName = (id: string) => t(shops.find((s) => s.id === id)?.name, lang);
  const favs = pick(fav);
  const rec = pick(recent);
  return (
    <div className="space-y-16">
      {favs.length ? <Grid list={favs} lang={lang} shopName={shopName} /> : <p className=" border border-ink/20 p-10 text-center text-muted">{d.saved.empty}</p>}
      {rec.length > 0 && (
        <section>
          <h2 className="mb-6 text-2xl font-bold text-ink">{d.saved.recent}</h2>
          <Grid list={rec} lang={lang} shopName={shopName} />
        </section>
      )}
    </div>
  );
}

function Grid({ list, lang, shopName }: { list: Plant[]; lang: Locale; shopName: (id: string) => string }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
      {list.map((p, i) => (
        <PlantCard key={p.id} plant={p} lang={lang} shopName={shopName(p.shopId)} index={i} />
      ))}
    </div>
  );
}
