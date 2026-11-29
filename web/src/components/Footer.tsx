import Link from "next/link";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { MARKET } from "@/data/market";
import { Logo } from "./Logo";

export function Footer({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const cols = [
    [d.nav.explore, `/${lang}/plants`],
    [d.nav.shops, `/${lang}/shops`],
    [d.nav.map, `/${lang}/map`],
    [d.nav.ai, `/${lang}/ai`],
    [d.nav.learn, `/${lang}/learn`],
    [d.nav.about, `/${lang}/about`],
  ];
  const contact = [
    ["Facebook", MARKET.name.th, MARKET.facebook],
    ["LINE", MARKET.line, MARKET.lineUrl],
    [d.common.call, MARKET.phone, `tel:${MARKET.phoneTel}`],
    ["Google Maps", `★ ${MARKET.google.rating} · ${MARKET.google.reviews}`, MARKET.googleMaps],
  ];
  return (
    <footer className="mt-28 bg-paper-2 pb-24 lg:pb-0">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-t border-ink pt-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="display max-w-sm text-[34px] text-ink italic">{d.footer.tagline}</p>
            <p className="mt-6 max-w-sm text-[14px] text-ink-soft">{MARKET.address[lang]}</p>
            {MARKET.hours && <p className="mt-2 text-[14px] font-semibold text-ink">{MARKET.hours[lang]}</p>}
          </div>
          <ul className="space-y-2.5 md:col-span-3">
            <li className="eyebrow mb-4 text-muted">Index</li>
            {cols.map(([l, h]) => (
              <li key={h}>
                <Link href={h} className="link-underline font-semibold text-ink">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2.5 md:col-span-4">
            <li className="eyebrow mb-4 text-muted">{lang === "th" ? "ติดต่อ" : "Contact"}</li>
            {contact.map(([k, v, h]) => (
              <li key={k} className="flex justify-between gap-4 border-b border-ink/15 pb-2.5">
                <span className="text-muted">{k}</span>
                <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="link-underline num font-semibold text-ink">
                  {v}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16 overflow-hidden">
          <Logo size="lg" />
        </div>
        <div className="flex flex-col gap-2 border-t border-ink/20 py-6 text-[12px] text-muted sm:flex-row sm:justify-between">
          <span>© {d.footer.rights}</span>
          <span>{d.footer.dataNote}</span>
          <span>{lang === "th" ? "ภาพประกอบบางส่วนจาก Unsplash" : "Some illustrative photos via Unsplash"}</span>
        </div>
      </div>
    </footer>
  );
}
