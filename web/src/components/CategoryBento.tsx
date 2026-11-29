import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import type { Category, Locale, Plant } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORY_PHOTOS } from "@/data/photos";
import { Photo } from "./Photo";

/** Tile placement for the 6 market categories (12-col bento, 2 rows on desktop). */
const SPANS = [
  "col-span-2 lg:col-span-6 lg:row-span-2", // hero tile
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "col-span-2 sm:col-span-1 lg:col-span-2",
];

/** "Browse by category" — bento photo grid with frosted label cards + remaining categories as chips. */
export function CategoryBento({ lang, plants, categories }: { lang: Locale; plants: Plant[]; categories: Category[] }) {
  const d = getDict(lang);
  const th = lang === "th";
  const main = categories.filter((c) => c.fromMarket);
  const more = categories.filter((c) => !c.fromMarket);
  const count = (id: string) => plants.filter((p) => p.categories.includes(id)).length;

  return (
    <section className="pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="mb-8 grid gap-4 sm:mb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {th ? "หมวดหมู่ต้นไม้" : "Categories"}
            </p>
            <h2 className="display-th text-[34px] text-ink sm:text-5xl">{d.home.categoriesTitle}</h2>
          </div>
          <p className="max-w-md text-[14px] text-muted lg:col-span-4 lg:col-start-9 lg:justify-self-end">{d.home.categoriesSub}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[250px] lg:grid-cols-12 xl:auto-rows-[280px]">
          {main.map((c, i) => {
            const n = count(c.id);
            const hero = i === 0;
            return (
              <Link
                key={c.id}
                href={`/${lang}/plants?cat=${c.id}`}
                className={`group relative block overflow-hidden rounded-2xl bg-clay ${SPANS[i]} ${hero ? "aspect-[4/3] lg:aspect-auto" : "aspect-[4/5] lg:aspect-auto"}`}
              >
                <Photo cover src={CATEGORY_PHOTOS[c.id]} alt={c.name[lang]} sizes={hero ? "(max-width:1024px) 100vw, 50vw" : "(max-width:1024px) 50vw, 25vw"} />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                {n > 0 && (
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur-md sm:top-4 sm:left-4">
                    {n} {d.shops.products}
                  </span>
                )}

                <span
                  className={`absolute right-3 bottom-3 left-3 flex items-center justify-between gap-3 rounded-xl bg-white/92 backdrop-blur-md transition-transform duration-500 ease-organic group-hover:-translate-y-1 sm:right-4 sm:bottom-4 sm:left-4 ${
                    hero ? "px-5 py-4" : "px-3.5 py-3"
                  }`}
                >
                  <span className="min-w-0">
                    <span className={`display-th block truncate text-ink ${hero ? "text-[26px] sm:text-[32px]" : "text-[17px] sm:text-[19px]"}`}>{c.name[lang]}</span>
                    <span className={`block truncate font-serif text-muted italic ${hero ? "text-[17px]" : "text-[14px]"}`}>{th ? c.name.en : c.name.th}</span>
                  </span>
                  <span
                    className={`grid shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-colors duration-300 group-hover:bg-forest group-hover:text-white ${
                      hero ? "h-12 w-12" : "h-9 w-9"
                    }`}
                  >
                    <ArrowUpRight size={hero ? 20 : 16} strokeWidth={1.8} className="transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* remaining categories */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13px] font-semibold text-muted">{d.home.moreCats}</span>
          {more.map((c) => (
            <Link
              key={c.id}
              href={`/${lang}/plants?cat=${c.id}`}
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-full border border-ink/12 bg-white px-4 text-[14px] font-medium text-ink transition-colors hover:border-forest hover:bg-forest hover:text-white"
            >
              <Plus size={14} strokeWidth={2} className="text-muted transition-colors group-hover:text-white" />
              {c.name[lang]}
            </Link>
          ))}
          <span className="ml-auto hidden text-[11px] text-muted sm:inline">{d.home.illustrative} · Unsplash</span>
        </div>
      </div>
    </section>
  );
}
