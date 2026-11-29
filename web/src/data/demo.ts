import type { Plant, Shop } from "@/lib/types";
import { SPECIES_PHOTOS } from "./photos";

/**
 * DEMO FIXTURE — for UI testing only (NEXT_PUBLIC_DEMO_DATA=1).
 * Shops and prices here are NOT real. Every record is flagged demo:true and the UI
 * shows a "Demo data" badge. Species names are real botany, nothing else is.
 */
const ref = { source: "demo-fixture", checkedAt: "2026-11-29" };

/** Demo shops removed — demo plants below are not attached to any shop. */
export const DEMO_SHOPS: Shop[] = [];

const p = (x: Omit<Plant, "images" | "ref" | "demo" | "updatedAt" | "availability"> & Partial<Plant>): Plant => ({
  // Species reference photo only (isActualPlant: false) — UI labels it as not the plant for sale.
  images:
    x.scientificName && SPECIES_PHOTOS[x.scientificName]
      ? [{ src: SPECIES_PHOTOS[x.scientificName], alt: x.name, isActualPlant: false }]
      : [],
  ref,
  demo: true,
  updatedAt: "2026-11-29",
  availability: "ask",
  ...x,
});

export const DEMO_PLANTS: Plant[] = [
  p({ id: "d1", slug: "monstera-thai-constellation-demo", name: { th: "มอนสเตอร่า ไทยคอนสเตลเลชั่น", en: "Monstera Thai Constellation" }, scientificName: "Monstera deliciosa", cultivar: "Thai Constellation", categories: ["variegated", "indoor"], price: 1890, light: "partial", water: "medium", heightCm: 60, potSizeInch: 8, shopId: "demo", availability: "available" }),
  p({ id: "d2", slug: "philodendron-pink-princess-demo", name: { th: "ฟิโลเดนดรอน พิงค์ปริ๊นเซส", en: "Philodendron Pink Princess" }, scientificName: "Philodendron erubescens", cultivar: "Pink Princess", categories: ["variegated", "indoor"], price: null, light: "partial", water: "medium", heightCm: 35, potSizeInch: 6, shopId: "demo" }),
  p({ id: "d3", slug: "sansevieria-demo", name: { th: "ลิ้นมังกร", en: "Snake Plant" }, scientificName: "Dracaena trifasciata", categories: ["indoor", "ornamental"], price: 250, light: "shade", water: "low", heightCm: 50, potSizeInch: 8, shopId: "demo", availability: "available" }),
  p({ id: "d4", slug: "zz-plant-demo", name: { th: "กวักมรกต", en: "ZZ Plant" }, scientificName: "Zamioculcas zamiifolia", categories: ["indoor", "ornamental"], price: 320, light: "shade", water: "low", heightCm: 55, potSizeInch: 8, shopId: "demo", availability: "available" }),
  p({ id: "d5", slug: "tamarind-form-demo", name: { th: "มะขามฟอร์มดัด", en: "Sculpted Tamarind" }, scientificName: "Tamarindus indica", categories: ["form-trees", "large-trees", "landscape"], price: null, light: "full", water: "medium", heightCm: 220, shopId: "demo" }),
  p({ id: "d6", slug: "plumeria-demo", name: { th: "ลีลาวดี", en: "Frangipani" }, scientificName: "Plumeria rubra", categories: ["flowering", "landscape", "large-trees"], price: 3500, light: "full", water: "low", heightCm: 180, shopId: "demo", availability: "available" }),
  p({ id: "d7", slug: "lime-tree-demo", name: { th: "มะนาว", en: "Lime Tree" }, scientificName: "Citrus aurantiifolia", categories: ["fruit", "small-plants"], price: 450, light: "full", water: "medium", heightCm: 90, potSizeInch: 12, shopId: "demo", availability: "available" }),
  p({ id: "d8", slug: "bougainvillea-demo", name: { th: "เฟื่องฟ้า", en: "Bougainvillea" }, scientificName: "Bougainvillea glabra", categories: ["flowering", "landscape"], price: 280, light: "full", water: "low", heightCm: 70, potSizeInch: 10, shopId: "demo", availability: "sold" }),
];
