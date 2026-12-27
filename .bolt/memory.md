# Project memory

## Product intent & audience

- FaucetX Rewards: public-facing landing website (separate from the Telegram Mini App) for a Telegram-based rewards/advertising ecosystem; intended for FaucetPay Merchant API website verification.
- Audiences: potential users (earning), advertisers (campaigns), and reviewers (payment provider verification).
- Routes: `/`, `/about`, `/contact`, `/privacy`, `/terms`. Must run standalone in standard browsers — no Telegram SDK, backend, DB, auth, or payments.

## Brand personality & voice

- Trustworthy, professional, fintech-startup tone suitable for payment-provider review.
- Honesty-first: no fake stats, testimonials, or claims; contact form transparently states it's not yet connected. FCX always described as an in-app reward unit — never a stablecoin or exchange-listed token.

## Visual design & UX direction

- Aesthetic: deep navy/near-black backgrounds, white/light-grey text, restrained electric-blue accent, subtle gradients, premium rounded cards with subdued borders, spacious clean layouts, smooth scrolling with subtle scroll-reveal entrance animations.
- Typography: modern with strong hierarchy.
- Brand logo: operator supplied an official FaucetX image asset (transparent PNG) — now used as the logo mark in the reusable `Logo` component, replacing the earlier Lucide bolt icon; rendered in both header nav and footer with consistent responsive sizing. Wordmark text retained alongside the image.
- Components: reusable `Logo`, feature cards with Lucide icons and hover animations, responsive hamburger mobile nav, dynamic copyright year in footer.
- External Telegram CTAs open safely in new tabs; canonical launch URL is `https://t.me/FaucetXbot`, defined once in the constants file and consumed by all CTAs (navbar, hero, feature cards, how-it-works, about, footer).
- Mobile-first responsive; semantic, keyboard-accessible HTML.
- Avoid: generic crypto templates, neon overload, dashboard clutter, decorative excess.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Lucide + React Router (SPA); SPA routing config for legal/info routes (Vercel deployment).
- SEO: per-page titles/descriptions, Open Graph metadata, custom favicon/social preview; structured data mirrors launch URL.
- Single source of truth for the launch link: all "Launch App" buttons/CTAs derive from one constants entry to prevent stale links.
- No invented content: operator legal identity, retention periods, certifications, founders, licenses all use clearly marked `[BRACKETED]` placeholders in a constants file; canonical URL also flagged for domain setup.
- Contact form is frontend-only with explicit "not yet connected" notice plus direct email link — no fake submissions.
- Logos generally use Lucide per global instructions, but the operator-supplied FaucetX image is the approved exception for the brand logo since it reflects actual branding.

## Open questions & assumptions

- Official support email, Telegram support link, advertiser contact, operator legal identity, governing law, and effective dates are unresolved placeholders pending operator input.
- Canonical production domain not yet confirmed.
- Contact form backend/email service not yet configured (if added later, form should be wired honestly).
- The supplied FaucetX image is now the canonical logo asset; whether a higher-resolution/SVG version exists is unconfirmed.
- Whether `https://t.me/FaucetXbot` should later point to the direct Mini App deep link (`/Rewards`) is unconfirmed — treat current URL as authoritative until stated otherwise.