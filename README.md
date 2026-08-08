# Lone Star Wheel & Tire Co.

Heavy-duty wheels, tires, and truck accessories — aimed squarely at commercial buyers, ranchers, and truck folks in Texas and beyond. This is the **`lonestar-texas`** branch of the demo repo (a separate design direction from the premium APEX version on `main`).

Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL Next.js reports (usually `http://localhost:3000`).

## The two demos

| Branch | Vibe | Best for |
| --- | --- | --- |
| `main` (APEX) | Apple × Porsche × Vossen · dark glassmorphism · Italic Space Grotesk · electric blue accent | Performance, luxury, enthusiast clients |
| `lonestar-texas` (this one) | Cabela's × Yeti × John Deere · warm parchment · Anton display · barn red + amber | Commercial, ranch, HD pickup, older audience |

## Design system

- **Palette:** bone/parchment `#f4ecd8`, deep coal `#0e0c09`, barn red `#a12828`, amber gold `#c98a15`, flag red/blue accents. Everything warm, textured, high-contrast.
- **Type:** Anton (display, uppercase, industrial), DM Serif Display (heritage italic accents), Barlow (body). Base body copy is 16-18px — larger than the APEX version to serve the 40-60+ demo.
- **Surfaces:** hard 2px borders, tactile shadows (`0 4px 0 rgba(0,0,0,0.15)` — the "printed matter" look), no glass blur, paper-texture backgrounds, subtle warm noise overlay.
- **Trust signals everywhere:** phone number pinned to the top, MADE IN USA badges, VETERAN OWNED, FAMILY OWNED SINCE 1987, star ratings on every card, "★" flourishes as visual hallmarks.
- **Copy:** plain-spoken, Texas-flavored, second-person. "Trucks that show up when Monday morning does." "A handshake still means something here."

## Pages

| Route | What it does |
| --- | --- |
| `/` | Homepage — hero + 13 sections |
| `/wheels` | Commercial + HD + Dually wheels |
| `/tires` | Heavy-duty tires (AT/MT/HW/commercial) |
| `/accessories` | Jacks, winches, lift kits, lighting, air, toolboxes |
| `/jacks` | Jacks & lift kits (subset) |
| `/brands` | Curated brands, 3 categories |
| `/vehicle-finder` | Shop By Truck — Year/Make/Model/Trim panel + results |
| `/product/[id]` | Product detail with sticky add-to-cart |
| `/gallery` | Customer trucks & builds (masonry) |
| `/about` | Family-owned story since 1987 |
| `/contact` | Phone, email, text, visit + form |
| `/financing` | Klarna / Affirm / Snap Finance |
| `/faq` | Grouped accordion |
| `/dealers` | 6 Texas + OK locations |
| `/cart` | Cart with sticky order summary |

## Homepage sections (in order)

1. **Hero** — big rig photo, headline "Built to Haul. Made to Last.", CTA to Shop By Truck + phone number, 4.9★ review stamp on the right
2. **Trust strip** — marquee: MADE IN USA · 5-YR WARRANTY · FREE US SHIPPING · VETERAN OWNED · SINCE 1987 · FREE MOUNTING
3. **Shop by Category** — 6 large tiles (Wheels, Tires, Jacks & Lifts, Accessories, Suspension, Lighting)
4. **Bestsellers** — 4 top-selling wheels
5. **Shop By Truck** — dark section with the fitment glass panel
6. **Accessories showcase** — Hi-Lift jack feature tile + 4 accessory cards
7. **Heavy-Duty Tires** — 6-tire grid
8. **Fleet Program banner** — parallax editorial
9. **Customer Rigs** — 3 real-truck builds
10. **Testimonials** — 3 quoted reviews with Texas location tags
11. **Why Texas Trusts Us** — 4-pillar grid (Family Owned / Ships from Fort Worth / Real Techs / 5-Year Warranty)
12. **Financing** — Klarna, Affirm, Snap, Progressive, Katapult
13. **Brand marquee** — full-width scrolling brand names + 4 featured tiles
14. **Footer** — signup, columns, USA/Veteran badges

## Deploying two versions on Vercel

Import the repo twice, or set up per-branch preview URLs (Vercel does this automatically). You'll get:

- `https://rickdemo.vercel.app` — main (APEX)
- `https://rickdemo-git-lonestar-texas.vercel.app` — this branch

Share both links with the client. Whichever they pick, you can promote it to a custom domain later.
