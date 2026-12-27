# FaucetX Rewards — Public Landing Website

The official public website for **FaucetX Rewards**, a Telegram-based rewards and advertising ecosystem. Built as a standalone web app that runs in any modern browser — no Telegram WebApp SDK, backend, or database required.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — hero, features, how it works, about preview, CTA |
| `/about` | About the FaucetX ecosystem |
| `/contact` | Contact channels and enquiry form (frontend only) |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `*` | 404 fallback |

All "Launch App" buttons and CTAs open `https://t.me/FaucetXbot` in a new tab.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router (client-side routing)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build output is written to `dist/`.

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repo in Vercel — the Vite settings are detected automatically (`Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` rewrites all routes to `index.html`, so deep links such as `/privacy` and `/terms` work with the SPA router.

No environment variables are required.

## Before going live

The following placeholders must be replaced with real details:

- `src/lib/constants.ts` — legal placeholders (operator identity, governing law, effective dates). Contact details are configured there as shared constants.
- `index.html` — canonical URL and Open Graph URL (currently `https://faucetx.rewards/`).
- `public/og-image.svg` — replace with a rendered PNG/SVG social preview asset if desired.

The contact form is intentionally not connected to any backend; it states this clearly and should be wired to a real email service before launch.
