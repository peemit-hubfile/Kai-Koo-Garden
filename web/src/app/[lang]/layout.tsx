import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Anuphan, Bricolage_Grotesque } from "next/font/google";
import "../globals.css";
import { getDict, isLocale, LOCALES } from "@/i18n/dict";
import { Header, BottomNav } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingChat } from "@/components/FloatingChat";
import { SITE_URL } from "@/lib/seo";

const anuphan = Anuphan({ subsets: ["thai", "latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-anuphan", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-bricolage", display: "swap" });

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
  return (
    <html lang={lang} className={`${anuphan.variable} ${bricolage.variable}`}>
      <body className="min-h-dvh">
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <FloatingChat lang={lang} />
        <BottomNav lang={lang} />
      </body>
    </html>
  );
}
