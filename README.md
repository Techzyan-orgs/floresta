# Floresta Guest House

Website for Floresta Guest House, Kolkata: calm, air-conditioned rooms above Floresta, the forest-themed restaurant.

The guest house and the restaurant are **separate sites, deployed separately**. This repository is the guest house site only.
The restaurant site lives elsewhere; this site links to it through `NEXT_PUBLIC_RESTAURANT_URL` (see below).

| URL | What |
|---|---|
| `/` | Guest house site: rooms, amenities, gallery, reviews, location and contact |
| `/guest-house`, `/guest-house/*` | Permanent (308) redirect to `/` and `/*`, so old links keep working |
| `/sitemap.xml`, `/robots.txt` | Generated from `NEXT_PUBLIC_SITE_URL` |

## Structure

```
src/
  app/               layout.tsx (root layout, guest house palette), page.tsx (home + LodgingBusiness JSON-LD), sitemap.ts, robots.ts
  components/        Page sections (guest-house/), moon and star marks (ornaments/), Hero, MapCard, WhatsAppCard
  styles/            guest-house.css: the guest house palette and fonts
  config/            site.ts (URL, contact, restaurant link), guest-house.ts (rooms, hours, gallery)
  ui/                Floresta design system: tokens (Forest palette), components, forest ambience. Imported as `@/ui`.
public/images/       guest-house/ and dining/ photos
```

It's a single, standalone Next.js app (App Router) at the repo root, with no workspace or monorepo tooling.

Layout and components follow `DESIGN_SYSTEM.md` (Floresta's design system, shared with the restaurant) through
`src/ui`. The guest house changes the tokens, not the structure: a night indigo, brass and linen palette and
Cormorant Garamond with Jost, plus a few small moon and star marks in place of the restaurant's foliage.
See `THEME.md` and `PALETTES.md`.

## Run locally

Requires Node 20.9+ and pnpm 10.

```bash
pnpm install
cp .env.example .env.local
pnpm dev          # http://localhost:3000
```

Other scripts:

```bash
pnpm typecheck
pnpm build
pnpm start        # serves the production build on :3000
```

## Configuration

| Name | Required | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes, in production | `https://floresta.com` | Canonical URLs, Open Graph, sitemap, robots, and the only host allowed to be indexed |
| `NEXT_PUBLIC_RESTAURANT_URL` | no | `https://restaurant.example.com` | The separately deployed Floresta restaurant site. The "Floresta Restaurant" navbar button (desktop and mobile menu) and the "Visit Floresta Restaurant" button in the Stay and dine section always show and open it in a new tab; until this is set they fall back to the restaurant's Facebook page. The footer's "Floresta Cafe" link shows only when this is set. |

Both are read at build time (they're `NEXT_PUBLIC_`), so rebuild after changing them.
Any host other than `NEXT_PUBLIC_SITE_URL`'s gets `X-Robots-Tag: noindex, nofollow`, so preview deployments are not indexed.

## Deploy

On Vercel, import the repository with the default settings: root directory `./`, framework Next.js (auto-detected),
pnpm (detected from `pnpm-lock.yaml`). No `vercel.json` is needed. Set `NEXT_PUBLIC_SITE_URL` to the production
domain and, once the restaurant site is live, `NEXT_PUBLIC_RESTAURANT_URL` to its URL. The domain is not live yet.

## Content still to confirm (placeholders)

All in `src/config/`:

- Whether the phone number takes WhatsApp, a separate front-desk number if there is one, and the Instagram handle (`site.ts`)
- Check-in and check-out times, front desk hours (`guest-house.ts`)
- Room types, names, guest counts and nightly rates (`guest-house.ts`; rates show "Ask for today's rate" until set)
- The restaurant site's URL (`NEXT_PUBLIC_RESTAURANT_URL`)
- Logo (a placeholder wordmark is used, per DESIGN_SYSTEM.md §7.6)

Booking requests are sent to the front desk on WhatsApp for now. There's no reservations backend yet.
