# Cody Cordova Website

A modern Next.js 16 website for Cody Cordova, Music Producer/DJ.

## Tech Stack

- **Next.js 16** with App Router ([Project structure](https://nextjs.org/docs/app/getting-started/project-structure))
- **TypeScript**
- **Resend** for email form submissions ([Resend docs](https://resend.com/docs))
- **ESLint** via `eslint` CLI ([Next.js ESLint](https://nextjs.org/docs/app/api-reference/config/eslint)) — `next lint` was removed in Next.js 16
- **Google Fonts** (Roboto, Droid Serif, Luckiest Guy, Architects Daughter)

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Resend API key (for contact and booking forms)

### Installation (PowerShell)

```powershell
cd d:\site-archive\codycordova\www.codycordova.com
npm install
```

Copy [.env.example](.env.example) to `.env.local` and set variables (see [Environment variables](#environment-variables)).

```powershell
npm run dev
```

- Dev server: [http://localhost:3000](http://localhost:3000) (default Next.js port).

```powershell
npm run build
npm run start
```

```powershell
npm run lint
```

Uses `eslint .` with [eslint.config.mjs](eslint.config.mjs) (`eslint-config-next` core-web-vitals + TypeScript).

## Project structure

Routes stay under `app/` (App Router). Shared UI is under `components/`; non-secret defaults and helpers live under `lib/`.

```
├── app/                         # Routes (pages, layouts, route handlers)
│   ├── api/contact/             # POST → Resend (contact)
│   ├── api/bookme/              # POST → Resend (booking)
│   ├── bookme/
│   │   ├── _components/         # Book Me page UI (client)
│   │   ├── booking-form-state.ts
│   │   └── page.tsx             # Re-exports Book Me UI
│   ├── sotu/                    # Blog (SOTU) + static content slugs
│   └── ...
├── components/                  # Shared React components (Header, Footer, …)
├── components/ui/               # shadcn-style primitives
├── lib/
│   ├── site-config.ts           # Canonical URL, analytics IDs, email defaults (non-secrets)
│   ├── email/send-transactional.ts   # Shared Resend plaintext send
│   ├── unreleased-manifest.ts   # Unreleased JSON schema + track id allowlist (server)
│   ├── navigation.ts
│   ├── metadata.ts
│   ├── sotu.ts
│   └── utils.ts
├── content/
│   ├── sotu/                    # posts.json manifest + per-post HTML
│   └── unreleased.json          # Unreleased page copy + track ids / filenames
├── private/unreleased-audio/    # Cookie-gated audio (gitignored except README.txt)
├── public/                      # Static assets
├── eslint.config.mjs
├── next.config.js
├── package.json
└── tsconfig.json
```

## Environment variables

Defined in [.env.example](.env.example). Secrets are **never** committed; defaults for public IDs and copy are in [lib/site-config.ts](lib/site-config.ts).

| Variable | Required | Purpose |
|----------|----------|---------|
| `RESEND_API_KEY` | Yes (forms) | Resend API key ([docs](https://resend.com/docs)) |
| `NOTIFICATION_EMAIL` | No | Where contact/booking notifications are delivered |
| `RESEND_CONTACT_FROM` | No | Resend `from` for contact emails |
| `RESEND_BOOKING_FROM` | No | Resend `from` for booking emails |
| `UNRELEASED_PASSWORD` | No | Gate for `/unreleased` (httpOnly cookie) |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical origin for Open Graph / metadata |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | No | Google Analytics measurement ID |
| `NEXT_PUBLIC_UMAMI_SCRIPT_URL` | No | Umami script URL |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | No | Umami website id |
| `NEXT_PUBLIC_DEBUG_CLIENT_LOG` | No | Set to `0` to disable dev client debug ingest |
| `NEXT_PUBLIC_DEBUG_INGEST_URL` | No | Override localhost ingest URL in development |

## Email configuration

1. Create a Resend API key: [Resend API keys](https://resend.com/api-keys).
2. Set `RESEND_API_KEY` in `.env.local`.
3. Verify your sending domain in Resend and set `RESEND_CONTACT_FROM` / `RESEND_BOOKING_FROM` to addresses on that domain.
4. Set `NOTIFICATION_EMAIL` to the inbox that should receive submissions.

Route handlers: `POST` `/api/contact`, `POST` `/api/bookme` (implementation uses [lib/email/send-transactional.ts](lib/email/send-transactional.ts)).

## Unreleased / VIP (`/unreleased`)

**Gate:** Set `UNRELEASED_PASSWORD` in `.env.local`. Unlocking sets an httpOnly cookie (`unreleased_unlocked`, 30 days). Server actions live in [app/unreleased/actions.ts](app/unreleased/actions.ts).

**Do not put unreleased masters in `public/`** — those URLs are public. This project serves audio only through:

- `GET` `/api/unreleased/audio/[trackId]` — checks the cookie, resolves `trackId` against an allowlist built from [content/unreleased.json](content/unreleased.json), streams bytes from `private/unreleased-audio/` with `Accept-Ranges` for seeking ([MDN: Range requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Range_requests)).

**Setup:**

1. Add files under `private/unreleased-audio/` (e.g. `mytrack.mp3`). The folder is gitignored except [private/unreleased-audio/README.txt](private/unreleased-audio/README.txt).
2. In `content/unreleased.json`, add `tracks` entries: `{ "id": "stable-id", "file": "mytrack.mp3", "title": "Optional label" }`. Use basename only for `file`; paths are rejected in [lib/unreleased-manifest.ts](lib/unreleased-manifest.ts).
3. The Songs nav menu does **not** link here (share `/unreleased` directly).

**UI:** [components/UnreleasedTrackPlayer.tsx](components/UnreleasedTrackPlayer.tsx) — play/pause, seek, volume. Optional `embedHtml` per item still works for legacy embeds.

**Scaling (Cloudflare R2):** For heavy traffic or large files, keep the bucket private and issue **short-lived presigned GET** URLs after the same cookie check (or a Worker). See [Cloudflare R2](https://developers.cloudflare.com/r2/) and [.env.example](.env.example) placeholder vars.

## Scaling and reliability (≈10k DAU)

These are the first pressure points to plan for as traffic grows:

1. **Unauthenticated POST to `/api/contact` and `/api/bookme`**  
   *Failure mode:* abuse, Resend quota burn, spam.  
   *Mitigation:* rate limiting (edge middleware or host WAF), honeypot fields, stricter validation, monitoring. See [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers).

2. **Resend rate and account limits**  
   *Failure mode:* throttling or dropped sends under spikes.  
   *Mitigation:* queue/retry where appropriate, alerts on error rate, tier upgrade; keep `NOTIFICATION_EMAIL` and `from` addresses in env for fast ops changes.

3. **Caching and static generation**  
   *Failure mode:* unnecessary per-request work on mostly static pages.  
   *Mitigation:* rely on static generation where possible; for content-driven routes (e.g. SOTU), use [`generateStaticParams`](https://nextjs.org/docs/app/api-reference/functions/generate-static-params) and fetching/caching patterns from [Data fetching](https://nextjs.org/docs/app/getting-started/fetching-data).

4. **Heavy pages and images**  
   *Failure mode:* slow LCP, large transfer.  
   *Mitigation:* `next/image`, audit largest assets, host very large uploads on a suitable origin/CDN.

5. **Client bundle size**  
   *Failure mode:* slower TTI on mobile.  
   *Mitigation:* keep `'use client'` boundaries small ([Server Components](https://react.dev/reference/rsc/server-components)); lazy-load non-critical UI.

## Structural audit (dead code / hygiene)

- **ESLint:** Unused imports/vars cleaned across multiple pages; `Navigation.tsx` agent-only ingest `fetch` blocks removed; `tailwind.config.ts` uses ESM import instead of `require`.
- **Orphan components:** No unused files under `components/`; all entry components are referenced from `app/` or other components.
- **Song landing pages:** Intentional per-route pages under `app/songs/`; not deduplicated to avoid breaking URLs.

## Deployment

- **Vercel** (typical for Next.js), **Netlify**, **Fly.io** ([docker-entrypoint.js](docker-entrypoint.js)), or any Node host.

Production checklist:

1. Set env vars on the host (at minimum `RESEND_API_KEY`, plus `NOTIFICATION_EMAIL` / from-address overrides as needed).
2. `npm run build`
3. Run the production server per your platform (`npm run start` or platform-specific command).

## Features

- Dark theme with glass-style cards
- Responsive navigation (desktop + sheet menu)
- SEO metadata and Open Graph (canonical base from `NEXT_PUBLIC_SITE_URL` / `site-config`)
- Google Analytics + Umami (IDs from env / `site-config`)
- Contact and Book Me forms (Resend)
- Password-gated `/unreleased` with cookie-checked audio streaming
- Photo gallery, SOTU blog, song pages

## License

All content and assets are owned by Cody Cordova.
