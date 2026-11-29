import type { MetadataRoute } from "next";
import { getPlants, getShops } from "@/lib/db";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/plants",
    "/shops",
    "/map",
    "/ai",
    "/learn",
    "/about",
    ...getPlants().filter((p) => !p.demo).map((p) => `/plants/${p.slug}`),
    ...getShops().filter((s) => !s.demo).map((s) => `/shops/${s.slug}`),
  ];
  return paths.map((p) => ({
    url: `${SITE_URL}/th${p}`,
    alternates: { languages: { th: `${SITE_URL}/th${p}`, en: `${SITE_URL}/en${p}` } },
  }));
}
