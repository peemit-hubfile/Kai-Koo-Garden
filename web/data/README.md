# Verified catalog data

`plants.json` and `shops.json` are the **only** source the website and KAI KOO AI read.
They start empty on purpose: nothing is published until the market confirms it.

How to add data
1. Collect from the owner: shop list (name, zone/stall, LINE/phone/Facebook), plant photos of the actual plants, price or "ask", size.
2. Open `/th/admin` on the site → paste CSV or JSON → the validator shows errors and a preview.
3. Download the validated JSON and replace the file here, then redeploy.

Every record needs `ref.source` and `ref.checkedAt` (see `src/lib/types.ts`).
Set `price: null` when the price is not confirmed — the site will show "ask the shop".

Demo data: set `NEXT_PUBLIC_DEMO_DATA=1` to load clearly-labelled fake records from
`src/data/demo.ts` for UI testing. Never deploy to production with it on.
