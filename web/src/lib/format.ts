import type { L10n, Locale } from "./types";

export const t = (v: L10n | undefined, l: Locale) => (v ? v[l] || v.th : "");

export function formatPrice(price: number | null, l: Locale) {
  if (price === null) return null;
  return new Intl.NumberFormat(l === "th" ? "th-TH" : "en-US").format(price);
}

export function formatDate(iso: string, l: Locale) {
  return new Intl.DateTimeFormat(l === "th" ? "th-TH" : "en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

export function daysSince(iso: string) {
  return (Date.now() - new Date(iso).getTime()) / 864e5;
}

/** Swap /th <-> /en in a pathname */
export function switchLocalePath(pathname: string, to: Locale) {
  const parts = pathname.split("/");
  if (parts[1] === "th" || parts[1] === "en") parts[1] = to;
  else parts.splice(1, 0, to);
  return parts.join("/") || `/${to}`;
}
