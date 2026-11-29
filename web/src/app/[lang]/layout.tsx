import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Anuphan, Manrope, Cormorant_Garamond } from "next/font/google";
import "../globals.css";
import { getDict, isLocale, LOCALES } from "@/i18n/dict";
import { Header, BottomNav } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { DEMO_MODE } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

const anuphan = Anuphan({ subsets: ["thai", "latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-anuphan", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });

export const generateStaticParams = () => LOCALES.map((lang) => ({ lang }));

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const th = lang === "th";
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: th ? "ตลาดต้นไม้ไก่คู่ | KAI KOO GARDEN" : "Kai Koo Garden | Plant Market, Pathum Thani",
      template: "%s | KAI KOO GARDEN",
    },
    description: th
      ? "ตลาดต้นไม้ไก่คู่ คลอง 14 ถนนรังสิต–นครนายก ปทุมธานี แหล่งรวมต้นไม้ฟอร์มสวย หลากหลายสายพันธุ์ ค้นหาต้นไม้ ร้านค้า และให้ AI ช่วยเลือก"
      : "Kai Koo Garden plant market at Khlong 14, Rangsit–Nakhon Nayok Rd, Pathum Thani. Discover sculptural trees and many species, find shops, and get AI help choosing.",
  };
}

export const viewport: Viewport = { themeColor: "#173D32", width: "device-width", initialScale: 1 };

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <html lang={lang} className={`${anuphan.variable} ${manrope.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh">
        {DEMO_MODE && (
          <p role="note" className="fixed bottom-[76px] left-4 z-40 hidden sm:block max-w-[calc(100vw-11rem)] border border-ink/20 bg-paper px-3 py-2 text-[11px] leading-snug text-ink-soft lg:bottom-8 lg:left-8 lg:max-w-xs">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 -translate-y-px rounded-full bg-persimmon align-middle" />
            {d.common.demoBanner}
          </p>
        )}
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <FloatingChat lang={lang} />
        <BottomNav lang={lang} />
      </body>
    </html>
  );
}
