import { Star } from "lucide-react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { EditorialHead, HeadFact, HeadSep } from "./EditorialHead";

/** /shops header — title, intro and the Google Maps figures in one line. */
export function ShopsHero({ lang, shops }: { lang: Locale; shops: Shop[] }) {
  const S = getDict(lang).shops;
  const rated = shops.filter((s) => s.google?.rating);
  const avg = rated.length ? rated.reduce((n, s) => n + (s.google!.rating ?? 0), 0) / rated.length : 0;
  const reviews = shops.reduce((n, s) => n + (s.google?.reviews ?? 0), 0);
  return (
    <EditorialHead lang={lang} crumb={S.title} title={S.title} sub={S.sub}>
      <HeadFact value={shops.length} label={S.unit} />
      <HeadSep />
      <HeadFact icon={<Star size={14} className="fill-persimmon text-persimmon" />} value={avg.toFixed(1)} label={S.statRating} />
      <HeadSep />
      <HeadFact value={reviews} label={S.reviews} />
    </EditorialHead>
  );
}
