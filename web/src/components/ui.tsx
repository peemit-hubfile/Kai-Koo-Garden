import Link from "next/link";
import type { ReactNode } from "react";
import { MessageCircle, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { MARKET } from "@/data/market";
import type { Dict } from "@/i18n/dict";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}

/** Editorial section head: index number + rule + serif/Thai title. */
export function SectionHead({ index, eyebrow, title, sub, action }: { index?: string; eyebrow?: string; title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="flex items-center gap-4 border-t border-ink pt-3">
        {index && <span className="eyebrow num text-ink">{index}</span>}
        {eyebrow && <span className="eyebrow text-muted">{eyebrow}</span>}
        {action && <span className="ml-auto">{action}</span>}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        <h2 className="display-th text-[34px] text-ink sm:text-5xl lg:col-span-7">{title}</h2>
        {sub && <p className="max-w-md text-muted lg:col-span-4 lg:col-start-9 lg:self-end">{sub}</p>}
      </div>
    </div>
  );
}

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "accent" | "light";
  className?: string;
  external?: boolean;
}) {
  const styles = {
    accent: "bg-forest text-white hover:bg-forest-dark",
    primary: "bg-ink text-white hover:bg-forest",
    ghost: "border border-ink text-ink hover:bg-ink hover:text-paper",
    light: "bg-paper text-ink hover:bg-lime",
  }[variant];
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-[2px] px-6 text-[15px] font-bold tracking-[0.01em] transition-colors duration-300 ease-organic ${styles} ${className}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** Quiet text link with arrow, for secondary navigation. */
export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  const cls = "group inline-flex items-center gap-1.5 text-[15px] font-bold text-ink";
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function EmptyState({ title, body, children, icon }: { title: string; body: string; children?: ReactNode; icon?: ReactNode }) {
  return (
    <div className="grid gap-6 border-y border-ink/20 py-12 sm:grid-cols-12 sm:py-16">
      <div className="sm:col-span-1">{icon && <div className="text-moss">{icon}</div>}</div>
      <div className="sm:col-span-7">
        <h3 className="display-th text-2xl text-ink sm:text-3xl">{title}</h3>
        <p className="mt-3 max-w-xl text-muted">{body}</p>
      </div>
      {children && <div className="flex flex-wrap items-start gap-3 sm:col-span-4 sm:justify-end">{children}</div>}
    </div>
  );
}

/** Market-level contact CTAs (verified channels only). */
export function MarketContact({ d, compact }: { d: Dict; compact?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      <Button href={MARKET.lineUrl} external variant="accent">
        <MessageCircle size={18} /> {d.common.contactLine}
      </Button>
      <a href={`tel:${MARKET.phoneTel}`} className="inline-flex min-h-12 items-center gap-2 border border-ink px-6 font-bold text-ink transition-colors hover:bg-ink hover:text-paper">
        <Phone size={18} /> <span className="num">{MARKET.phone}</span>
      </a>
      {!compact && (
        <Button href={MARKET.mapsUrl} external variant="ghost">
          <MapPin size={18} /> {d.common.directions}
        </Button>
      )}
    </div>
  );
}

export function StatusPill({ status, label }: { status: "verified" | "owner-claim" | "listing" | "unverified"; label: string }) {
  const dot = { verified: "bg-moss", "owner-claim": "bg-lime ring-1 ring-ink/30", listing: "bg-ink/50", unverified: "bg-persimmon" }[status];
  return (
    <span className="eyebrow inline-flex items-center gap-1.5 !text-[10px] text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}

export function DemoBadge({ label }: { label: string }) {
  return <span className="eyebrow inline-flex bg-ink px-1.5 py-0.5 !text-[9px] text-lime">{label}</span>;
}
