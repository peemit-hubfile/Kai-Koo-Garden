export type Locale = "th" | "en";
export type L10n = { th: string; en: string };

export type Light = "full" | "partial" | "shade";
export type Water = "low" | "medium" | "high";
export type Availability = "available" | "ask" | "sold";

/** Every record carries where it came from and when it was checked. */
export type SourceRef = {
  /** e.g. "facebook:kaikoogarden", "owner-csv-2026-12-01", "shop-submission" */
  source: string;
  url?: string;
  checkedAt: string; // ISO date
};

export type PlantImage = {
  src: string;
  alt: L10n;
  /** true = photo of this exact plant (required for variegated plants). */
  isActualPlant: boolean;
};

export type Plant = {
  id: string;
  slug: string;
  name: L10n;
  scientificName?: string;
  cultivar?: string;
  categories: string[];
  description?: L10n;
  heightCm?: number;
  potSizeInch?: number;
  /** null = not confirmed -> UI shows "ask the shop" */
  price: number | null;
  availability: Availability;
  light?: Light;
  water?: Water;
  care?: L10n;
  petSafe?: boolean;
  images: PlantImage[];
  shopId: string;
  updatedAt: string;
  ref: SourceRef;
  demo?: boolean;
};

export type Shop = {
  id: string;
  slug: string;
  name: L10n;
  description?: L10n;
  /** Zone / stall code from the verified market plan only */
  zone?: string;
  categories: string[];
  contact: { line?: string; phone?: string; facebook?: string };
  logo?: string;
  cover?: string;
  /** Owner's own nursery vs tenant */
  kind: "market-owner" | "tenant";
  /** what the shop sells, e.g. "Florist" */
  typeLabel?: L10n;
  hours?: L10n;
  /** public Google Maps listing figures (not a verification) */
  google?: { rating: number | null; reviews: number; url?: string };
  verified: boolean;
  ref: SourceRef;
  demo?: boolean;
};

export type Category = {
  id: string;
  name: L10n;
  /** true when the category is confirmed from the market's own posts */
  fromMarket: boolean;
};

export type Fact = {
  key: string;
  label: L10n;
  value: L10n;
  status: "verified" | "owner-claim" | "listing" | "unverified";
  ref: SourceRef;
};
