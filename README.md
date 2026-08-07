# APEX — Premium Wheels & Tires

A premium tire and wheel ecommerce experience — inspired by Apple, Porsche, Nike, Rivian, and Vossen — not by other tire retailers.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) (or whichever port Next.js reports).

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — run Next.js ESLint

## Pages

| Route | Description |
| --- | --- |
| `/` | Homepage — hero + all 10 sections |
| `/wheels` | Wheels collection with filter chips |
| `/tires` | Tires collection with filter chips |
| `/brands` | Curated brand grid, split by category |
| `/vehicle-finder` | Year / Make / Model / Trim glass panel + suggested results |
| `/product/[id]` | Product detail — gallery, 360° badge, finish + size selector, specs, sticky add-to-cart |
| `/gallery` | Editorial masonry archive |
| `/about` | Brand story with stats and pillars |
| `/contact` | Contact form + channels (call, email, chat, visit) |
| `/financing` | Klarna / Affirm / APEX Card plans |
| `/faq` | Grouped, animated accordion |
| `/dealers` | Dealer locator with zip search + cards |
| `/cart` | Cart with sticky summary |

## Design system

- **Colors:** black, graphite, dark gray, white; electric blue accent (`accent-electric`). Swap the accent in `tailwind.config.ts` for orange or lime if the client's branding leans that way.
- **Type:** Space Grotesk (display, oversized) + Inter (body).
- **Motion:** parallax hero, scroll-based wheel rotation, staggered fade-ups, hover wheel-rotate on cards, glass sticky nav that changes on scroll, marquee brand row, sticky add-to-cart bar.
- **Surfaces:** rounded 3–4xl cards, soft shadows, glass blur, subtle noise overlay, dark gradients.
- **Mobile-first** — every page reflows down to 375px with a full mobile drawer navigation.

## Structure

```
app/
  layout.tsx            Root layout, nav + footer, fonts
  page.tsx              Homepage
  {wheels,tires,brands,gallery,about,contact,financing,faq,dealers,cart,vehicle-finder}/page.tsx
  product/[id]/page.tsx Dynamic product detail
components/
  navigation.tsx        Glass sticky nav w/ mobile drawer
  footer.tsx            Large editorial footer
  hero.tsx              Cinematic parallax hero + rotating wheel
  brand-marquee.tsx     Popular brands section
  shop-by-vehicle.tsx   Section wrapper for VehicleFinder
  vehicle-finder.tsx    Year/Make/Model/Trim glass panel (reusable)
  featured-wheels.tsx   Featured wheel collection grid
  featured-tires.tsx    Featured tire collection grid
  lifestyle-banner.tsx  Editorial banner with parallax
  customer-builds.tsx   Owner spotlight grid
  latest-products.tsx   Tabbed latest arrivals
  why-choose-us.tsx     6-tile feature grid
  instagram-feed.tsx    IG grid with hover overlays
  wheel-card.tsx        Product card (wheel) w/ hover rotate
  tire-card.tsx         Product card (tire)
  product-view.tsx      Full product detail w/ sticky add-to-cart
  page-hero.tsx         Reusable page hero
  section-heading.tsx   Reusable section heading
lib/
  data.ts               All sample products, brands, images
  utils.ts              cn(), formatUSD()
```

All product imagery is loaded from Unsplash via `next/image` with `remotePatterns` allowlisted in `next.config.mjs`. Swap URLs in `lib/data.ts` when the client provides real photography.

## Notes on the design direction

- Build layouts flow, not stack — each section has its own rhythm, background treatment, and reveal.
- Copy leans editorial ("Performance starts from the ground up", "Where the pavement ends", "The APEX archive").
- Nav uses two states — a translucent chip on load, tightening into a fully solid glass pill after scroll.
- Product cards use a slow multi-second hover transition on the wheel image (scale + rotate) — the "wheel rotates on hover" behavior you called out.
- The vehicle finder is placed on both the homepage and its own dedicated page, and can be dropped into any layout in `compact` mode.
