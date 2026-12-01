"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Heart, Search, Home, Compass, Sparkles, Store, User, ArrowUpRight, ChevronDown } from "lucide-react";
import type { Locale } from "@/lib/types";
import { getDict } from "@/i18n/dict";
import { switchLocalePath } from "@/lib/format";
import { MARKET } from "@/data/market";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { MegaMenu } from "./MegaMenu";
import { OpenStatus } from "./OpenStatus";

function LangSwitch({ lang, pathname }: { lang: Locale; pathname: string }) {
  return (
    <div role="group" aria-label="Language" className="relative flex h-9 items-center rounded-full bg-paper-2 p-[3px] text-[11px] font-bold tracking-[0.12em] ring-1 ring-ink/10">
      {(["th", "en"] as Locale[]).map((l) => (
        <Link
          key={l}
          href={switchLocalePath(pathname, l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`relative z-10 grid h-full w-9 place-items-center transition-colors duration-300 ${l === lang ? "text-paper" : "text-muted hover:text-ink"}`}
        >
          {l === lang && <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", damping: 30, stiffness: 400 }} />}
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

export function Header({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const pathname = usePathname() || `/${lang}`;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const megaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  // ⌘K / Ctrl+K / "/" opens search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = /input|textarea|select/i.test((e.target as HTMLElement)?.tagName || "");
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = [
    { href: `/${lang}/plants`, label: d.nav.explore },
    { href: `/${lang}/shops`, label: d.nav.shops },
    { href: `/${lang}/map`, label: d.nav.map },
    { href: `/${lang}/learn`, label: d.nav.learn },
    { href: `/${lang}/about`, label: d.nav.about },
  ];
  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <>
      <a href="#main" className="sr-only z-[60] bg-ink px-4 py-2 text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        {d.nav.skip}
      </a>
      <header className="sticky top-0 z-50 px-2 pt-2 sm:px-4 sm:pt-3">
        <div
          className="relative mx-auto max-w-[1600px]"
          onMouseLeave={() => {
            megaTimer.current = setTimeout(() => setMega(false), 120);
          }}
          onMouseEnter={() => megaTimer.current && clearTimeout(megaTimer.current)}
        >
          <div
            className={`flex items-center gap-4 rounded-2xl border px-3 transition-all duration-500 sm:px-5 ${
              scrolled || mega
                ? "h-14 border-ink/10 bg-paper/85 shadow-[0_10px_40px_-18px_rgba(37,45,41,0.35)] backdrop-blur-xl backdrop-saturate-150 sm:h-16"
                : "h-16 border-transparent bg-paper sm:h-[72px]"
            }`}
          >
            <Link href={`/${lang}`} aria-label={`${MARKET.name[lang]} — ${d.nav.home}`} className="shrink-0">
              <Logo />
            </Link>
            <span className="hidden h-6 w-px bg-ink/15 2xl:block" aria-hidden="true" />
            <span className="hidden 2xl:block">
              <OpenStatus lang={lang} />
            </span>

            <nav aria-label="main" className="mx-auto hidden items-center gap-0.5 lg:flex">
              {links.map((l, i) => {
                const active = isActive(l.href);
                const hasMega = i === 0;
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    aria-expanded={hasMega ? mega : undefined}
                    onMouseEnter={() => setMega(hasMega)}
                    onFocus={() => setMega(hasMega)}
                    onClick={() => setMega(false)}
                    className={`relative isolate flex h-10 items-center gap-1 rounded-full px-3 text-[14px] font-medium whitespace-nowrap transition-colors duration-300 xl:px-4 xl:text-[15px] ${
                      active ? "text-paper" : "text-ink/70 hover:bg-ink/[0.06] hover:text-ink"
                    }`}
                  >
                    {active && <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-ink" transition={{ type: "spring", damping: 30, stiffness: 380 }} />}
                    {l.label}
                    {hasMega && <ChevronDown size={15} strokeWidth={2} className={`transition-transform duration-300 ${mega ? "rotate-180" : ""}`} />}
                  </Link>
                );
              })}
            </nav>

            <div className="ml-auto flex items-center gap-1 sm:gap-2 lg:ml-0">
              {/* search trigger — looks like a field, opens the command palette */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                onMouseEnter={() => setMega(false)}
                aria-label={d.common.search}
                className="group hidden h-10 w-[220px] items-center gap-2.5 rounded-full bg-paper-2 px-4 text-left text-[14px] text-muted ring-1 ring-ink/10 transition-all hover:ring-ink/30 md:flex xl:w-[260px]"
              >
                <Search size={16} strokeWidth={1.8} className="shrink-0 text-ink" />
                <span className="flex-1 truncate">{d.common.searchShort}</span>
                <kbd className="hidden shrink-0 rounded-md bg-paper px-1.5 py-0.5 font-sans text-[10px] font-semibold text-muted ring-1 ring-ink/10 lg:inline">⌘K</kbd>
              </button>
              <button type="button" onClick={() => setSearchOpen(true)} aria-label={d.common.search} className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-ink/[0.06] md:hidden">
                <Search size={20} strokeWidth={1.7} />
              </button>
              <Link
                href={`/${lang}/ai`}
                aria-label={d.nav.ai}
                title={d.nav.ai}
                onMouseEnter={() => setMega(false)}
                className="hidden h-10 items-center gap-1.5 rounded-full px-3 text-[14px] font-semibold text-ink transition-colors hover:bg-lime lg:inline-flex"
              >
                <Sparkles size={17} strokeWidth={1.8} className="text-persimmon-ink" /> AI
              </Link>
              <Link href={`/${lang}/saved`} aria-label={d.nav.saved} title={d.nav.saved} className="hidden h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-ink/[0.06] sm:grid">
                <Heart size={19} strokeWidth={1.7} />
              </Link>
              <LangSwitch lang={lang} pathname={pathname} />
              <button type="button" onClick={() => setOpen(true)} aria-label={d.nav.menu} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-ink/[0.06] lg:hidden">
                <Menu size={22} strokeWidth={1.7} />
              </button>
            </div>
          </div>

          <AnimatePresence>{mega && <MegaMenu lang={lang} onNavigate={() => setMega(false)} />}</AnimatePresence>
        </div>
      </header>
      <SearchOverlay lang={lang} open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {open && (
          <motion.nav
            role="dialog"
            aria-modal="true"
            aria-label={d.nav.menu}
            className="fixed inset-0 z-[80] flex flex-col bg-paper px-5 pt-4 pb-8"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label={d.nav.close} className="grid h-11 w-11 place-items-center">
                <X size={24} strokeWidth={1.75} />
              </button>
            </div>
            <ol className="mt-10 border-t border-ink">
              {[{ href: `/${lang}`, label: d.nav.home }, ...links, { href: `/${lang}/ai`, label: d.nav.ai }, { href: `/${lang}/saved`, label: d.nav.saved }].map((l, i) => (
                <motion.li key={l.href} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.04 }} className="border-b border-ink/15">
                  <Link href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="eyebrow num w-6 text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display-th text-[28px] text-ink">{l.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ol>
            <OpenStatus lang={lang} className="mt-6" />
            <div className="mt-auto flex items-center justify-between">
              <LangSwitch lang={lang} pathname={pathname} />
              <a href={MARKET.lineUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-bold">
                LINE {MARKET.line} <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export function BottomNav({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  const pathname = usePathname() || "";
  const items = [
    { href: `/${lang}`, label: d.bottom.home, icon: Home, exact: true },
    { href: `/${lang}/plants`, label: d.bottom.explore, icon: Compass },
    { href: `/${lang}/ai`, label: d.bottom.ai, icon: Sparkles },
    { href: `/${lang}/shops`, label: d.bottom.shops, icon: Store },
    { href: `/${lang}/saved`, label: d.bottom.profile, icon: User },
  ];
  return (
    <nav aria-label="bottom" className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/20 bg-paper pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5">
        {items.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <li key={href}>
              <Link href={href} aria-current={active ? "page" : undefined} className="relative flex h-[60px] flex-col items-center justify-center gap-1 text-[11px] font-semibold">
                {active && <motion.span layoutId="bottom-active" className="absolute top-0 h-[2px] w-8 bg-persimmon" />}
                <Icon size={20} strokeWidth={active ? 2.1 : 1.6} className={active ? "text-ink" : "text-muted"} />
                <span className={active ? "text-ink" : "text-muted"}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
