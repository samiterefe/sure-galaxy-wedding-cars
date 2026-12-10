# Surafel Car Rental — static demo

Next.js 16 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · lucide-react.
100% static export: no backend, no API routes, no payments.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site written to ./out
npm start          # serve ./out locally
```

Deploy the `out/` folder to any static host (Netlify, Vercel, Cloudflare Pages, S3, cPanel…).

## Fleet (demo rates)

| # | Vehicle | Slug | Category | Gearbox | Fuel | Seats | ETB / day | Available | Featured | Cover image |
|---|---------|------|----------|---------|------|-------|-----------|-----------|----------|-------------|
| 1 | Mercedes 230 — *Classic White Convoy (W124)* | `mercedes-230` | Sedan | Automatic | Petrol | 5 | 8,000 | ✅ | ✅ | `/images/mercedes-230.jpg` |
| 2 | Mercedes “Smiling” — *Popular VIP & Wedding Fleet (W210)* | `mercedes-smiling` | Sedan | Automatic | Petrol | 5 | 13,000 | ✅ | ✅ | `/images/mercedes-smiling.jpg` |
| 3 | Mercedes E-Class Kompressor — *Executive Luxury (W211)* | `mercedes-e-class-kompressor` | Sedan | Automatic | Petrol | 5 | 18,000 | ✅ | ✅ | `/images/mercedes-kompressor.jpg` |
| 4 | White Stretch Limousine — *Bridal & VIP Flagship* | `white-stretch-limousine` | Limousine | Automatic | Petrol | 8 | 35,000 | ✅ | ✅ | `/images/stretch-limousine.jpg` |
| 5 | Toyota Land Cruiser Prado TXL | `toyota-land-cruiser-prado-txl` | SUV | Automatic | Diesel | 7 | 15,000 | ✅ | — | `/images/land-cruiser-prado.jpg` |
| 6 | Toyota Land Cruiser V8 | `toyota-land-cruiser-v8` | SUV | Automatic | Diesel | 7 | 22,000 | ❌ booked | — | `/images/land-cruiser-v8.jpg` |
| 7 | Toyota Corolla | `toyota-corolla` | Economy | Automatic | Petrol | 5 | 4,500 | ✅ | — | `/images/toyota-corolla.jpg` |
| 8 | Toyota Yaris / Vitz | `toyota-yaris-vitz` | Economy | Manual | Petrol | 5 | 3,200 | ✅ | — | `/images/toyota-yaris.jpg` |

Homepage hero: `/images/hero-mercedes.jpg`. Extra gallery shots use a `-2` / `-3` suffix (e.g. `mercedes-smiling-2.jpg`).

## Photos

All images are local files in `public/images/`: representative, model-matched photos from
Wikimedia Commons (public domain, CC0 and CC BY-SA). Attribution is in `src/data/photoCredits.ts`
and shown on the `/credits` page, linked from the footer.

**To use the client's own photos:** overwrite the file with the same name in `public/images/`
(no code change needed), then delete its entry from `src/data/photoCredits.ts`. Once every photo
is replaced, the `/credits` page and footer link can be removed.

## Updating for the real business

| What | Where |
| --- | --- |
| Name, phone, WhatsApp, email, address, hours, currency, demo banner on/off | `src/config/site.ts` |
| Vehicles, rates, availability, specs, amenities, gallery images | `src/data/vehicles.ts` |
| Colours & fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |
| Map | `src/app/contact/page.tsx` — replace the placeholder block with a Google Maps `<iframe>` |

Set `showDemoNotice: false` in `site.ts` to remove the demo bar at launch.
Any image that fails to load is replaced automatically with a styled silhouette card (`SafeImage`).
