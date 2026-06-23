# Deployment Report — Fondelius Tassar

**Date:** 2026-06-22  
**Status:** ✅ Live verified (HTTP 200)

## Summary

Real Bokadirekt photos and verbatim customer reviews deployed to production.

## Images added (5)

- `/images/hero.jpg` — Hero background
- `/images/gallery-1.jpg` through `/images/gallery-4.jpg` — Gallery grid
- `/images/gallery-3.jpg` — About section

## Reviews added (4 verbatim)

- Tord N. (2026-06-21)
- Mirra R. (2026-06-17)
- Christina N. (2026-06-09)
- Henrik O. (2026-06-08)

## Videos

None added (no public YouTube/Facebook embed found for grooming portfolio).

## Code changes

- `src/lib/business.ts` — heroImage, aboutImage, gallery images, real testimonials
- `src/components/Hero.tsx` — real hero photo with overlay
- `src/components/Gallery.tsx` — supports `image`, `beforeImage`/`afterImage`, gradient fallback
- `src/components/AboutSection.tsx` — real photo, corrected copy
- `src/components/ReviewsCarousel.tsx` — source links and dates
- `src/components/Testimonials.tsx` — source links and dates
- `src/app/page.tsx` — Gallery replaces gradient BeforeAfter section

## Git

- **Commit:** `b3529763a4589315275d75e79754cde1363db765`
- **Message:** Real business assets: Fondelius Tassar images and reviews
- **GitHub:** https://github.com/ivanmonteleone13-droid/uppsala-demo-site/commit/b3529763a4589315275d75e79754cde1363db765

## Vercel

- **Production URL:** https://uppsala-demo-site.vercel.app
- **Deployment URL:** https://uppsala-demo-site-lg0dkfw7q-jet7.vercel.app
- **Live check:** HTTP 200, `/images/` references present in HTML

## Blockers encountered

| Issue | Resolution |
|-------|------------|
| Instagram photos require auth | Used Bokadirekt official business photos |
| Facebook og:image behind login | Skipped; Bokadirekt had 5 usable photos |
| No public before/after pairs | Single-image gallery (no fabricated pairs) |
