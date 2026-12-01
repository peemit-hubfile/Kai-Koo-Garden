"use client";
import { useMemo, useRef, useState } from "react";
import type { Locale, Shop } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { TextLink } from "./ui";
import { GroupTabs, JoinBanner, PagedShopGrid, Pager, groupTabs, shopGroup, usePaging, usePerPage, type ShopGroup } from "./ShopPager";

/** Home-page shop section: type tabs, 3×2 paged grid, join banner. */
export function ShopShowcase({ lang, shops, products }: { lang: Locale; shops: Shop[]; products: Record<string, number> }) {
  const d = getDict(lang);
  const S = d.shops;
  const anchor = useRef<HTMLDivElement>(null);
  const perPage = usePerPage([3, 4, 6, 6]);
  const [filter, setFilter] = useState<ShopGroup>("all");

  const tabs = useMemo(() => groupTabs(shops, lang), [shops, lang]);
  const list = useMemo(() => (filter === "all" ? shops : shops.filter((s) => shopGroup(s) === filter)), [shops, filter]);
  const pages = Math.max(1, Math.ceil(list.length / perPage));
  const { page, dir, go, reset } = usePaging(pages, anchor);
  const items = list.slice(page * perPage, page * perPage + perPage);

  return (
    <div ref={anchor} className="scroll-mt-28">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-5 sm:mb-10">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-forest">
            <span className="h-1.5 w-1.5 rounded-full bg-persimmon" />
            {S.eyebrow} · {shops.filter((x) => !x.demo).length}
          </p>
          <h2 className="display-th text-[34px] text-ink sm:text-5xl">{d.home.shopsTitle}</h2>
          <p className="mt-3 text-muted">{S.sub2}</p>
        </div>
        <TextLink href={`/${lang}/shops`}>{d.common.viewAll}</TextLink>
      </div>

      <div className="no-scrollbar -mx-5 mb-6 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <GroupTabs
          id="home-shops"
          tabs={tabs}
          value={filter}
          onChange={(f) => {
            setFilter(f);
            reset();
          }}
        />
      </div>

      <PagedShopGrid
        lang={lang}
        items={items}
        products={products}
        pageKey={`${filter}-${page}-${perPage}`}
        dir={dir}
        canSwipe={pages > 1}
        onSwipe={(s) => go(page + s)}
      />
      <Pager id="home-shops" lang={lang} page={page} pages={pages} dir={dir} onGo={go} />
      <JoinBanner lang={lang} className="mt-10 sm:mt-12" />
    </div>
  );
}
