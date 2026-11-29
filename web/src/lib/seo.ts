import type { Metadata } from "next";
import type { Locale } from "./types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Build metadata with canonical + hreflang for a locale-relative path ("" | "/plants" ...). */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${lang}${path}`,
      languages: { th: `/th${path}`, en: `/en${path}`, "x-default": `/th${path}` },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: "KAI KOO GARDEN",
      locale: lang === "th" ? "th_TH" : "en_US",
      type: "website",
      images: [{ url: "/brand/duochick-logo.png", width: 1236, height: 1241, alt: "Duo Chick · ตลาดต้นไม้ไก่คู่" }],
    },
  };
}
