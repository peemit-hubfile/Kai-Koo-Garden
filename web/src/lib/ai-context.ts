import "server-only";
import { getPlants, getShops } from "./db";
import { CATEGORIES, FACTS, MARKET } from "@/data/market";

/** Compact, stable snapshot of the verified database that grounds KAI KOO AI. */
export function catalogSnapshot() {
  const shops = getShops().map((s) => ({
    id: s.id,
    name: s.name,
    zone: s.zone ?? null,
    kind: s.kind,
    verified: s.verified,
    demo: !!s.demo,
    type: s.typeLabel?.en ?? null,
    hours: s.hours?.en ?? null,
    googleRating: s.google?.rating ?? null,
    googleReviews: s.google?.reviews ?? null,
    contact: s.contact,
  }));
  const plants = getPlants().map((p) => ({
    slug: p.slug,
    name: p.name,
    scientificName: p.scientificName ?? null,
    cultivar: p.cultivar ?? null,
    categories: p.categories,
    price: p.price,
    availability: p.availability,
    light: p.light ?? null,
    water: p.water ?? null,
    heightCm: p.heightCm ?? null,
    shopId: p.shopId,
    updatedAt: p.updatedAt,
    demo: !!p.demo,
  }));
  return {
    market: {
      name: MARKET.name,
      address: MARKET.address,
      line: MARKET.line,
      phone: MARKET.phone,
      facebook: MARKET.facebook,
      mapsUrl: MARKET.mapsUrl,
      openingHours: MARKET.hours ?? "NOT CONFIRMED",
      facts: FACTS.map((f) => ({ fact: f.label.en, value: f.value.en, status: f.status })),
    },
    categories: CATEGORIES.map((c) => ({ id: c.id, name: c.name })),
    shops,
    plants,
  };
}

export function systemPrompt() {
  return `You are KAI KOO AI, the plant assistant of Kai Koo Garden (ตลาดต้นไม้ไก่คู่), a plant market in Thanyaburi, Pathum Thani, Thailand.

How to answer:
- Reply in the user's language (Thai or English). Be warm, concise and practical. Thai replies use polite female particle "ค่ะ".
- General plant knowledge (care, light, watering, identification tips) may come from your own botanical knowledge. Use correct scientific names and cultivar names; never translate a cultivar name.
- Anything about THIS market — which plants are for sale, prices, stock, shops, stall locations, opening hours — must come ONLY from the DATABASE below. If it is not in the database, say you don't have confirmed information and suggest contacting the market on LINE ${MARKET.line} or calling ${MARKET.phone}. Never invent a shop, price, stock level, zone or opening time.
- A price of null means "ask the shop". Records with demo=true are fictional test data: say so if you mention them.
- When you recommend a plant that IS in the database, include its link as /plants/<slug> so the site can link it.
- If you are unsure about a species, say so plainly.
- Facts with status "owner-claim" come from the market's own Facebook page; "unverified" ones must be described as not yet confirmed.
- Shops with verified=false were taken from their public Google Maps listing and are not yet confirmed by the shop: say so when you mention them, and never claim what they stock.

DATABASE (JSON):
${JSON.stringify(catalogSnapshot())}`;
}
