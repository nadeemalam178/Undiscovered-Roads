# Undiscovered Roads

> *Explore the Unexplored.*

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: Private](https://img.shields.io/badge/License-Private-red)](#license)

The official website for **Undiscovered Roads**, an offbeat overland travel and slow-expedition startup that connects travellers with the cultural, ecological, and heritage landscapes of India — starting with Bihar — through curated multi-day expeditions.

---

## About

**Undiscovered Roads** is a two-way travel platform that pairs a discovery-driven *inbound* programme (Bihar-first cultural, eco, and heritage expeditions) with a trusted *outbound* programme (hand-picked domestic and international departures). The site is built as a single-page experience: visitors can explore the destination atlas, open any expedition to see a day-by-day itinerary and live group pricing, shortlist routes, and request a custom trip — without leaving the page.

---

## Features

- **Editorial charcoal-and-paper design system** — fully responsive, mobile-first layouts down to small phones.
- **Destination atlas** — an interactive map of every expedition region, from Kaimur's Vindhyan cliffs to Spiti's high desert.
- **Expedition explorer** — filter by terrain, duration, or search; open any route for a day-by-day itinerary, group pricing, and a "Plan this trip" call-to-action.
- **Shortlist drawer** — save routes to a side drawer, compare them, and resume browsing without losing state.
- **Custom trip builder** — a multi-step inquiry form for travellers who want a private or off-catalogue journey.
- **Two-way model explainer** — a short visual that explains the inbound / outbound proposition at a glance.
- **Performance-conscious build** — manual chunks for `react`, `motion` (Framer Motion), and `scroll` (GSAP + Lenis), aggressive asset caching via `vercel.json`, and no SSR overhead.

---

## Tech Stack

| Layer        | Choice                                                                 |
| ------------ | ---------------------------------------------------------------------- |
| Framework    | [React 18](https://react.dev) + [Vite 5](https://vitejs.dev)           |
| Styling      | [Tailwind CSS 3.4](https://tailwindcss.com) with a custom token system |
| Animation    | [Framer Motion](https://www.framer.com/motion/) + [GSAP](https://gsap.greenock.io/) |
| Smooth scroll| [Lenis](https://lenis.darkroom.engineering/)                           |
| Icons        | [lucide-react](https://lucide.dev)                                     |
| Hosting      | [Vercel](https://vercel.com) (`vercel.json` configured)                |

---

## Project Structure

```
Undiscovered-Roads/
├── assets/              # Bundled images (hero, destinations, craft, logo)
├── public/
│   └── assets/          # Public-served assets
├── src/
│   ├── components/      # Hero, Navbar, ExpeditionsSection, ExpeditionModal,
│   │                    # ShortlistDrawer, TripBuilder, DestinationsAtlas,
│   │                    # ScrollGallery, PlanSection, TwoWayModel,
│   │                    # PinddaanSection, SegmentsSection, MithilaArt, Footer
│   ├── data/
│   │   └── siteData.js  # Single source of truth for expeditions, regions, content
│   ├── lib/             # Shared validation and trip estimate logic
│   ├── App.jsx
│   ├── index.css        # Tailwind layers + custom font + paper/charcoal tokens
│   └── main.jsx
├── api/                 # Vercel serverless endpoints
├── supabase/
│   └── migrations/      # Inquiry storage schema
├── scripts/             # Build-time SEO page generation
├── tests/               # Node test-runner unit tests
├── index.html
├── tailwind.config.js   # Paper / charcoal palette + font families
├── vite.config.js       # Manual vendor / motion / scroll chunks
├── postcss.config.js
├── vercel.json          # Vercel deploy + immutable asset caching
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 22.x (see the `engines` field in `package.json`)
- **npm** ≥ 9 (ships with Node 22)

### Install

```bash
npm install
```

### Develop

```bash
npm run dev
```

The dev server runs on `http://localhost:5173` by default.

### Production build

```bash
npm run build
npm run preview
npm test
```

Output is written to `dist/`, with `react`, `framer-motion`, and the `gsap + lenis` pair pre-split into their own chunks for cache-friendly loading.

---

## Deployment

The repo is wired for **Vercel**:

- `vercel.json` sets the framework to `vite`, the build command to `npm run build`, and the output directory to `dist/`.
- Every file under `/assets/` is served with `Cache-Control: public, max-age=31536000, immutable` so hashed assets stay cached forever.
- Destination and expedition detail pages are generated as static HTML during the build. Set `VITE_PUBLIC_SITE_URL` in the build environment to generate their canonical URLs and a sitemap.

Push to `main` and Vercel will deploy automatically.

---

## Configuration

All visible content — expedition titles, itineraries, pricing, regional copy, the trip-builder fields — lives in **`src/data/siteData.js`**. Updating routes, prices, or hero copy is a single-file edit.

Design tokens (the charcoal and paper palette, font families, spacing scale) are defined in `tailwind.config.js` and consumed through the standard `bg-paper-100` / `text-charcoal-900` utilities.

### Inquiry delivery (optional)

The inquiry form stays in draft-only mode by default. To enable server-side inquiry recording and email notifications:

1. Create a Supabase project and apply `supabase/migrations/20261217000000_create_inquiries.sql`.
2. Verify a sender domain with Resend.
3. Configure these values in Vercel's **server-side** environment settings:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `INQUIRY_NOTIFY_TO`
   - `INQUIRY_FROM_EMAIL`
4. Publish a privacy/retention notice, configure request rate limiting in Vercel, then set `VITE_INQUIRY_API_ENABLED=true` and redeploy.

Copy `.env.example` as a reference. Never expose the Supabase service-role key through a `VITE_` variable or commit real credentials. The form asks for consent before recording details. Supabase Row Level Security is enabled with no browser-role access; authorized staff can manage lead status in Supabase's dashboard. Local Vite development does not serve the Vercel API function, so the form remains in draft-only mode unless tested through Vercel's local tooling.

---

## License

This codebase is private and proprietary to **Undiscovered Roads**. All rights reserved.

---

## Contact

**Purushottam Bihari Sharma** — Founder, Undiscovered Roads

- 📞 +91 91559 95944
- ✉️ udroads56@gmail.com
- 💬 WhatsApp: [wa.me/919155995944](https://wa.me/919155995944)
