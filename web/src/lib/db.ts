import plantsJson from "../../data/plants.json";
import shopsJson from "../../data/shops.json";
import { DEMO_PLANTS, DEMO_SHOPS } from "@/data/demo";
import type { Plant, Shop } from "./types";

export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_DATA === "1";

const realPlants = plantsJson as unknown as Plant[];
const realShops = shopsJson as unknown as Shop[];

export function getPlants(): Plant[] {
  return DEMO_MODE ? [...realPlants, ...DEMO_PLANTS] : realPlants;
}
export function getShops(): Shop[] {
  return DEMO_MODE ? [...realShops, ...DEMO_SHOPS] : realShops;
}
export function getPlant(slug: string) {
  return getPlants().find((p) => p.slug === slug);
}
export function getShop(idOrSlug: string) {
  return getShops().find((s) => s.id === idOrSlug || s.slug === idOrSlug);
}
export function plantsOfShop(shopId: string) {
  return getPlants().filter((p) => p.shopId === shopId);
}
export function similarPlants(plant: Plant, n = 4) {
  return getPlants()
    .filter((p) => p.id !== plant.id && p.categories.some((c) => plant.categories.includes(c)))
    .slice(0, n);
}
