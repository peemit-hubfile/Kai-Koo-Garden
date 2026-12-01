import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";

/** Page header used by the inner pages: breadcrumb, big title, intro, and an optional facts line. */
export function EditorialHead({ lang, crumb, title, sub, children }: { lang: Locale; crumb: string; title: string; sub?: string; children?: ReactNode }) {
  const d = getDict(lang);
  return (
    <section className="pb-12 sm:pb-16">
      <div className="mx-auto max-w-[1600px] px-5 pt-6 sm:px-8 sm:pt-10 lg:px-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-muted">
            <li>
              <Link href={`/${lang}`} className="hover:text-ink">
                {d.common.breadcrumbHome}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <h1 className="display-th text-[44px] leading-[1.08] text-ink sm:text-7xl lg:col-span-8 xl:text-[80px]">{title}</h1>
          <div className="lg:col-span-4 lg:pb-3">
            {sub && <p className="max-w-md text-[16px] text-ink-soft sm:text-[17px]">{sub}</p>}
            {children && <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-muted">{children}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** One "big number + label" item for the facts line. */
export function HeadFact({ value, label, icon }: { value: ReactNode; label: string; icon?: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1">
      {icon}
      <b className="font-sans text-[18px] font-bold text-ink tabular-nums">{value}</b> {label}
    </span>
  );
}

export function HeadSep() {
  return <span aria-hidden="true" className="h-4 w-px bg-ink/15" />;
}
