# Kavora coffee site (Next.js)

A one-page coffee shop site built with Next.js (App Router), React and GSAP. The page is fully static and is prerendered at build time.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected defaults (Framework: Next.js, Build: `next build`). No environment variables are needed.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod`.

## Where to edit

| What | Where |
| --- | --- |
| Menu, reviews, FAQ, marquee words, film video path | `lib/content.ts` |
| Page text and sections | `app/page.tsx` |
| Colours and type sizes | `:root` variables at the top of `app/globals.css` |
| Page title and description | `metadata` in `app/layout.tsx` |
| Images | `public/images/` (keep the same filenames; menu images are `menu-{tab}-{1..6}.webp`). Full-size originals are kept in `assets/originals/` (not served). |
| Animations | `components/Animations.tsx` |

- **Film:** put a video in `public/images/` and set `FILM_VIDEO = "/images/film.mp4"` in `lib/content.ts`.
- **Brand name:** find and replace "Kavora" in `app/` and `components/`.

Before launch, replace the sample reviews, ratings, prices, contact details and social links. "Add to cart" is a visual counter only and is not connected to a checkout.

Fonts: Boldonse, Bayon and Manrope (SIL Open Font License), self-hosted via `next/font/local`. Animation: GSAP with ScrollTrigger. Animations are skipped for visitors who prefer reduced motion.
