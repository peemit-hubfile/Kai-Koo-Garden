import { z } from "zod";

const L10n = z.object({ th: z.string().min(1), en: z.string().min(1) });
const Ref = z.object({ source: z.string().min(1), url: z.string().url().optional(), checkedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}/) });

export const PlantSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: L10n,
  scientificName: z.string().optional(),
  cultivar: z.string().optional(),
  categories: z.array(z.string()).min(1),
  description: L10n.optional(),
  heightCm: z.number().positive().optional(),
  potSizeInch: z.number().positive().optional(),
  price: z.number().nonnegative().nullable(),
  availability: z.enum(["available", "ask", "sold"]),
  light: z.enum(["full", "partial", "shade"]).optional(),
  water: z.enum(["low", "medium", "high"]).optional(),
  care: L10n.optional(),
  petSafe: z.boolean().optional(),
  images: z.array(z.object({ src: z.string().min(1), alt: L10n, isActualPlant: z.boolean() })),
  shopId: z.string().min(1),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}/),
  ref: Ref,
});

export const ShopSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: L10n,
  description: L10n.optional(),
  zone: z.string().optional(),
  categories: z.array(z.string()),
  contact: z.object({ line: z.string().optional(), phone: z.string().optional(), facebook: z.string().url().optional() }),
  logo: z.string().optional(),
  cover: z.string().optional(),
  kind: z.enum(["market-owner", "tenant"]),
  typeLabel: L10n.optional(),
  hours: L10n.optional(),
  google: z.object({ rating: z.number().nullable(), reviews: z.number(), url: z.string().url().optional() }).optional(),
  verified: z.boolean(),
  ref: Ref,
});

/** Minimal RFC4180-ish CSV parser (quotes, commas, newlines in quotes). */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (c === '"') q = false;
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ",") {
      row.push(cell);
      cell = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else cell += c;
  }
  if (cell || row.length) {
    row.push(cell);
    rows.push(row);
  }
  const [head, ...body] = rows.filter((r) => r.some((x) => x.trim()));
  if (!head) return [];
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const list = (s?: string) => (s ? s.split("|").map((x) => x.trim()).filter(Boolean) : []);
const num = (s?: string) => (s ? Number(s) : undefined);
const opt = (s?: string) => (s ? s : undefined);

export function csvRowToPlant(r: Record<string, string>) {
  const imgs = list(r.image_urls);
  return {
    id: r.id || r.slug,
    slug: r.slug,
    name: { th: r.name_th, en: r.name_en },
    scientificName: opt(r.scientificName),
    cultivar: opt(r.cultivar),
    categories: list(r.categories),
    description: r.description_th ? { th: r.description_th, en: r.description_en || r.description_th } : undefined,
    heightCm: num(r.heightCm),
    potSizeInch: num(r.potSizeInch),
    price: r.price ? Number(r.price) : null,
    availability: r.availability || "ask",
    light: opt(r.light),
    water: opt(r.water),
    images: imgs.map((src) => ({ src, alt: { th: r.name_th, en: r.name_en }, isActualPlant: r.images_actual === "yes" })),
    shopId: r.shopId,
    updatedAt: r.updatedAt || r.checkedAt,
    ref: { source: r.source, url: opt(r.source_url), checkedAt: r.checkedAt },
  };
}

export function csvRowToShop(r: Record<string, string>) {
  return {
    id: r.id,
    slug: r.slug,
    name: { th: r.name_th, en: r.name_en },
    description: r.description_th ? { th: r.description_th, en: r.description_en || r.description_th } : undefined,
    zone: opt(r.zone),
    categories: list(r.categories),
    contact: { line: opt(r.line), phone: opt(r.phone), facebook: opt(r.facebook) },
    kind: r.kind || "tenant",
    verified: r.verified === "yes",
    ref: { source: r.source, url: opt(r.source_url), checkedAt: r.checkedAt },
  };
}

export const PLANT_CSV_HEADER =
  "id,slug,name_th,name_en,scientificName,cultivar,categories,price,availability,light,water,heightCm,potSizeInch,shopId,image_urls,images_actual,description_th,description_en,updatedAt,source,source_url,checkedAt";
export const SHOP_CSV_HEADER = "id,slug,name_th,name_en,zone,kind,line,phone,facebook,categories,verified,description_th,description_en,source,source_url,checkedAt";
