"use client";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { MARKET } from "@/data/market";

/** Always-reachable LINE chat (hidden where a page already pins its own LINE CTA). */
export function FloatingChat({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const pathname = usePathname() || "";
  if (/\/plants\/[^/]+$/.test(pathname) || pathname.endsWith("/ai")) return null;
  return (
    <a
      href={MARKET.lineUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed right-4 bottom-[76px] z-40 inline-flex min-h-12 items-center gap-2 bg-ink px-4 text-paper shadow-[4px_4px_0_0_var(--color-persimmon)] transition-transform hover:-translate-y-0.5 lg:right-8 lg:bottom-8"
    >
      <MessageCircle size={18} strokeWidth={1.8} className="text-lime" />
      <span className="text-[14px] font-bold">{d.chat.label}</span>
      <span className="eyebrow hidden !text-[9px] text-paper/60 sm:inline">{d.chat.sub}</span>
    </a>
  );
}
