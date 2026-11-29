# KAI KOO GARDEN — ตลาดต้นไม้ไก่คู่

Bilingual (TH/EN), mobile-first plant marketplace for Kai Koo Garden, Khlong 14, Pathum Thani.
Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS 4 · Motion · Anthropic SDK.

## Run

```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /th
```

Environment (`.env.local`, never committed):

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Enables KAI KOO AI chat + photo identification (Claude Opus 5.5). Without it the Plant Finder still works and AI tabs show a "not enabled" notice. |
| `NEXT_PUBLIC_SITE_URL` | Production origin for canonical / hreflang / sitemap. |
| `NEXT_PUBLIC_DEMO_DATA=1` | Loads clearly-labelled **fake** shops/plants from `src/data/demo.ts` for UI testing. Must be off in production. |

## Real-data-first rules

- `data/plants.json` and `data/shops.json` are the only catalog the site and AI read. They are empty until the market supplies verified data.
- Market facts live in `src/data/market.ts`, each with source + check date + status (`verified` / `owner-claim` / `unverified`).
- Opening hours, zone plan, shop list and photos are **not** filled in — see `/th/admin` for the list of what to request from the owner and the CSV/JSON validator.

## Data audit (2026-11-29)

From the public Facebook page `facebook.com/kaikoogarden` (logged-out view) and the owner's poster set:

| Item | Value | Status |
|---|---|---|
| Area | กว่า 300 ไร่ | owner claim (FB intro) |
| Parking / coffee | จอดรถสะดวก / จิ๊บกาแฟ | owner claim (FB intro) |
| Phone | 099-965-4595 | verified (FB about + poster) |
| LINE | @kaikoo.markettrees | poster |
| Email | duoochickz@gmail.com | FB about |
| Services | In-store collection | FB about |
| Reviews | 100% recommend (11) | FB about |
| Hours | Daily 07:00–18:00 | Google Maps listing (confirm holidays with owner) |
| Google rating | 4.5 ★ · 742 reviews | Google Maps listing |
| Location | 62 Rangsit–Nakhon Nayok Rd, Bueng Nam Rak · 14.0861813, 100.9094339 · 3WM5+3GW | Google Maps |
| Shops inside | 11 places tagged in the Maps directory → `data/shop-candidates.json` (not published until each shop confirms) | Google Maps |

Posts, photos and shop names beyond the first post were behind Facebook's login wall and were not collected.

## Structure

```
src/app/[lang]/          pages: home, plants, plants/[slug], shops, shops/[slug], map, ai, learn, about, saved, admin
src/app/api/ai/route.ts  KAI KOO AI (chat grounded on the catalog + structured plant ID)
src/i18n/dict.ts         all UI strings TH/EN
src/data/                market facts, categories, demo fixture
src/lib/                 types, db access, zod schemas + CSV import, SEO helpers, localStorage store
```

## Not built yet (next phases)

Authentication and roles (SUPER ADMIN / SHOP OWNER / CONTENT ADMIN) with a database (e.g. Supabase/Postgres), shop self-service, verified market map, AI garden designer, image-similarity search, real photography.
