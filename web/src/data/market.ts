import type { Category, Fact } from "@/lib/types";

/**
 * Market facts. ONLY values that were seen on a real source.
 * Data audit: 2026-11-29 (public Facebook page, logged-out view + owner's poster set)
 *             2026-11-29 (Google Maps business listing "Kai Koo Plant Market").
 */
const FB = "https://www.facebook.com/kaikoogarden";
const AUDIT = "2026-11-29";
export const GMAPS =
  "https://www.google.com/maps/place/Kai+Koo+Plant+Market/@14.0861813,100.9094339,17z/data=!4m6!3m5!1s0x311d9f9e16a3bcd9:0xc67939371db0d8f9!8m2!3d14.0861813!4d100.9094339!16s%2Fg%2F11kcx6h_hk";

export const MARKET = {
  name: { th: "ตลาดต้นไม้ไก่คู่", en: "Kai Koo Garden" },
  brand: "KAI KOO GARDEN",
  facebook: FB,
  line: "@kaikoo.markettrees",
  lineUrl: "https://line.me/R/ti/p/@kaikoo.markettrees",
  phone: "099-965-4595",
  phoneTel: "+66999654595",
  email: "duoochickz@gmail.com",
  mapsUrl: "https://maps.app.goo.gl/6maLC3TCrMaX5Ld86",
  googleMaps: GMAPS,
  /** Embed pinned to the exact Google place (coordinates), not a name search. */
  mapsEmbed: "https://www.google.com/maps?q=Kai+Koo+Plant+Market&ll=14.0861813,100.9094339&z=16&output=embed",
  geo: { lat: 14.0861813, lng: 100.9094339, plusCode: "3WM5+3GW" },
  address: {
    th: "62 ถนนรังสิต–นครนายก (ระหว่างคลอง 13–14) ต.บึงน้ำรักษ์ อ.ธัญบุรี จ.ปทุมธานี 12110",
    en: "62 Rangsit–Nakhon Nayok Rd (between Khlong 13–14), Bueng Nam Rak, Thanyaburi, Pathum Thani 12110, Thailand",
  },
  /** From the Google Maps business listing (Google notes "hours might differ" on holidays). Confirm with owner. */
  hours: { th: "เปิดทุกวัน 07:00–18:00 น.", en: "Open daily, 7 AM – 6 PM" } as null | { th: string; en: string },
  openingHoursSchema: "Mo-Su 07:00-18:00",
  google: { rating: 4.5, reviews: 742 },
};

export const FACTS: Fact[] = [
  {
    key: "area",
    label: { th: "พื้นที่", en: "Area" },
    value: { th: "กว่า 300 ไร่", en: "Over 300 rai (~48 ha)" },
    status: "owner-claim",
    ref: { source: "facebook:intro", url: FB, checkedAt: AUDIT },
  },
  {
    key: "parking",
    label: { th: "ที่จอดรถ", en: "Parking" },
    value: { th: "จอดรถสะดวก", en: "Easy parking" },
    status: "owner-claim",
    ref: { source: "facebook:intro", url: FB, checkedAt: AUDIT },
  },
  {
    key: "coffee",
    label: { th: "ร้านกาแฟ", en: "Coffee" },
    value: { th: "มีร้าน “จิ๊บกาแฟ” ในตลาด", en: "“Jib Coffee” on site" },
    status: "owner-claim",
    ref: { source: "facebook:intro", url: FB, checkedAt: AUDIT },
  },
  {
    key: "open",
    label: { th: "เวลาเปิด", en: "Hours" },
    value: { th: "ทุกวัน 07:00–18:00 น. (วันหยุดนักขัตฤกษ์อาจเปลี่ยน)", en: "Daily 7 AM – 6 PM (may differ on public holidays)" },
    status: "listing",
    ref: { source: "google-maps", url: GMAPS, checkedAt: AUDIT },
  },
  {
    key: "google",
    label: { th: "รีวิว Google", en: "Google reviews" },
    value: { th: "4.5 จาก 5 · 742 รีวิว", en: "4.5 of 5 · 742 reviews" },
    status: "listing",
    ref: { source: "google-maps", url: GMAPS, checkedAt: AUDIT },
  },
  {
    key: "cafe-amazon",
    label: { th: "ร้านกาแฟ (Google)", en: "Café (Google)" },
    value: { th: "Café Amazon ตลาดต้นไม้ไก่คู่ เปิด 06:30 น.", en: "Café Amazon at the market, opens 6:30 AM" },
    status: "listing",
    ref: { source: "google-maps", url: GMAPS, checkedAt: AUDIT },
  },
  {
    key: "services",
    label: { th: "บริการ", en: "Services" },
    value: { th: "รับสินค้าที่หน้าร้าน", en: "In-store collection" },
    status: "verified",
    ref: { source: "facebook:about", url: FB + "/about", checkedAt: AUDIT },
  },
  {
    key: "reviews",
    label: { th: "รีวิวบน Facebook", en: "Facebook reviews" },
    value: { th: "แนะนำ 100% (11 รีวิว)", en: "100% recommend (11 reviews)" },
    status: "verified",
    ref: { source: "facebook:about", url: FB + "/about", checkedAt: AUDIT },
  },
  {
    key: "followers",
    label: { th: "ผู้ติดตามเพจ", en: "Page followers" },
    value: { th: "5.2K", en: "5.2K" },
    status: "verified",
    ref: { source: "facebook:page", url: FB, checkedAt: AUDIT },
  },
];

/** Value propositions quoted from the market's own Facebook post (2026-11-27). */
export const PILLARS = [
  {
    title: { th: "รวมต้นไม้หลากสไตล์", en: "Every style of plant" },
    body: {
      th: "มีทั้งต้นเล็ก ต้นใหญ่ และไม้ฟอร์มสวย ครบจบในที่เดียว",
      en: "Small plants, big trees and sculptural specimens — all in one place.",
    },
  },
  {
    title: { th: "คุยกับผู้ขายได้โดยตรง", en: "Talk to the growers" },
    body: {
      th: "สอบถามข้อมูลเพื่อเลือกต้นไม้ที่ใช่ให้เหมาะกับพื้นที่",
      en: "Ask the people who grow them which plant suits your space.",
    },
  },
  {
    title: { th: "เห็นต้นจริงก่อนซื้อ", en: "See the real plant first" },
    body: {
      th: "ตัดสินใจได้มั่นใจขึ้น เห็นฟอร์ม ขนาด และสภาพต้นไม้ด้วยตาตัวเอง",
      en: "Judge form, size and health with your own eyes before you buy.",
    },
  },
];

export const CATEGORIES: Category[] = [
  { id: "form-trees", name: { th: "ไม้ฟอร์มสวย", en: "Sculptural Trees" }, fromMarket: true },
  { id: "large-trees", name: { th: "ไม้ใหญ่", en: "Large Trees" }, fromMarket: true },
  { id: "small-plants", name: { th: "ต้นไม้เล็ก", en: "Small Plants" }, fromMarket: true },
  { id: "flowering", name: { th: "ไม้ดอก", en: "Flowering Plants" }, fromMarket: true },
  { id: "ornamental", name: { th: "ไม้ประดับ", en: "Ornamental Plants" }, fromMarket: true },
  { id: "fruit", name: { th: "ไม้ผล", en: "Fruit Trees" }, fromMarket: true },
  { id: "variegated", name: { th: "ไม้ด่าง", en: "Variegated Plants" }, fromMarket: false },
  { id: "indoor", name: { th: "ไม้ในบ้าน", en: "Indoor Plants" }, fromMarket: false },
  { id: "landscape", name: { th: "ไม้จัดสวน", en: "Landscape Plants" }, fromMarket: false },
  { id: "cactus", name: { th: "แคคตัสและไม้อวบน้ำ", en: "Cactus & Succulents" }, fromMarket: false },
  { id: "accessories", name: { th: "อุปกรณ์จัดสวน", en: "Garden Accessories" }, fromMarket: false },
];
