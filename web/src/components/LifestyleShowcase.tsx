import Link from "next/link";
import { ArrowRight, Sprout, Sofa, Trees, Gem } from "lucide-react";
import type { Locale, Plant } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { CATEGORY_PHOTOS, SPECIES_PHOTOS } from "@/data/photos";
import { Photo } from "./Photo";
import { TextLink } from "./ui";

type Id = "easy" | "shade" | "form" | "rare";

const META: Record<Id, { q: string; img: string; icon: typeof Sprout; match: (p: Plant) => boolean }> = {
  easy: { q: "water=low", img: SPECIES_PHOTOS["Dracaena trifasciata"], icon: Sprout, match: (p) => p.water === "low" },
  shade: { q: "light=shade", img: CATEGORY_PHOTOS.indoor, icon: Sofa, match: (p) => p.light === "shade" },
  form: { q: "cat=form-trees", img: CATEGORY_PHOTOS["form-trees"], icon: Trees, match: (p) => p.categories.includes("form-trees") },
  rare: { q: "cat=variegated", img: CATEGORY_PHOTOS.variegated, icon: Gem, match: (p) => p.categories.includes("variegated") },
};

/**
 * "Shop by lifestyle" — desktop: an expanding photo accordion (hovered panel widens and
 * reveals details; the first panel is open by default). Mobile: a swipeable card row.
 */
export function LifestyleShowcase({ lang, plants }: { lang: Locale; plants: Plant[] }) {
  const d = getDict(lang);
  const L = d.lifestyle;

  return (
    <section className="pt-20 sm:pt-28">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-paper-2 px-3 py-1 text-[12px] font-semibold text-forest">
              <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
              {L.eyebrow}
            </p>
            <h2 className="display-th text-[34px] text-ink sm:text-5xl">{L.title}</h2>
            <p className="mt-2 max-w-lg text-muted">{L.sub}</p>
          </div>
          <TextLink href={`/${lang}/plants`}>{d.common.viewAll}</TextLink>
        </div>

        {/* Desktop accordion */}
        <div className="group/row hidden h-[540px] gap-3 lg:flex">
          {L.items.map(([id, label, note], i) => {
            const m = META[id as Id];
            const Icon = m.icon;
            const count = plants.filter(m.match).length;
            return (
              <Link
                key={id}
                href={`/${lang}/plants?${m.q}`}
                className={`group/tile relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-clay transition-[flex-grow] duration-700 ease-organic hover:flex-[2.4] ${
                  i === 0 ? "flex-[2.4] group-hover/row:flex-1 group-hover/row:hover:flex-[2.4]" : ""
                }`}
              >
                <Photo cover src={m.img} alt={label} sizes="(max-width:1600px) 50vw, 800px" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/0" />

                {/* top row */}
                <span className="absolute top-5 right-5 left-5 flex items-center justify-between text-white">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-md">
                    <Icon size={20} strokeWidth={1.7} />
                  </span>
                  <span className="font-sans text-[13px] font-semibold tabular-nums text-white/80">0{i + 1}</span>
                </span>

                {/* bottom content */}
                <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="display-th block text-[26px] leading-tight whitespace-nowrap xl:text-[30px]">{label}</span>
                  <span className="mt-1 block text-[14px] text-white/80">{note}</span>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-organic ${
                      i === 0 ? "grid-rows-[1fr] opacity-100 group-hover/row:grid-rows-[0fr] group-hover/row:opacity-0" : "grid-rows-[0fr] opacity-0"
                    } group-hover/tile:!grid-rows-[1fr] group-hover/tile:!opacity-100`}
                  >
                    <span className="overflow-hidden">
                      <span className="mt-4 flex flex-wrap gap-1.5">
                        {L.chips[id as Id].map((c) => (
                          <span key={c} className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium whitespace-nowrap ring-1 ring-white/25 backdrop-blur-md">
                            {c}
                          </span>
                        ))}
                      </span>
                      <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[14px] font-semibold whitespace-nowrap text-ink">
                        {L.cta}
                        {count > 0 && <span className="text-muted">· {count} {L.count}</span>}
                        <ArrowRight size={16} />
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>

        {/* Mobile / tablet: compact grid — all four visible at once, no side-scroll */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:hidden">
          {L.items.map(([id, label, note], i) => {
            const m = META[id as Id];
            const Icon = m.icon;
            const count = plants.filter(m.match).length;
            return (
              <Link
                key={id}
                href={`/${lang}/plants?${m.q}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-clay sm:aspect-[3/4]"
              >
                <Photo cover src={m.img} alt={label} sizes="(max-width:768px) 50vw, 25vw" />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-ink/0" />
                <span className="absolute top-3 right-3 left-3 flex items-center justify-between text-white sm:top-4 sm:right-4 sm:left-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 backdrop-blur-md sm:h-10 sm:w-10">
                    <Icon size={16} strokeWidth={1.7} />
                  </span>
                  <span className="text-[11px] font-semibold tabular-nums text-white/75">0{i + 1}</span>
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3.5 text-white sm:p-5">
                  <span className="display-th block text-[19px] leading-tight sm:text-2xl">{label}</span>
                  <span className="mt-1 block truncate text-[12px] text-white/75 sm:text-[13px]">{note}</span>
                  <span className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
                    {L.chips[id as Id].slice(0, 2).map((c) => (
                      <span key={c} className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] ring-1 ring-white/25">
                        {c}
                      </span>
                    ))}
                  </span>
                  <span className="mt-2.5 flex items-center justify-between text-[13px] font-semibold sm:mt-4 sm:text-[14px]">
                    <span>
                      {L.cta}
                      {count > 0 && <span className="font-medium text-white/70"> · {count}</span>}
                    </span>
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink">
                      <ArrowRight size={14} />
                    </span>
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
