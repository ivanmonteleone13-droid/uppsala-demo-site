# Project Audit — Fondelius Tassar (uppsala-demo-site)

**Date:** 2026-06-22  
**Business:** Fondelius Tassar — Hund-SPA & trim i Uppsala  
**Path:** `C:\Jarvis\projects\uppsala-demo-site`

---

## Stack Summary

| Item | Value |
|------|-------|
| Framework | Next.js 16.2.9 (App Router) |
| React | 19.2.4 |
| Styling | Tailwind CSS v4 |
| TypeScript | Yes |
| Export mode | `output: "export"` (static) |
| Dev port | 3001 (default Next) |

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Home — hero, services preview, testimonials, CTA |
| `/om-oss` | About the salon and Maria Fondelius |
| `/tjanster` | Full service list with pricing |
| `/galleri` | Gallery placeholder |
| `/kontakt` | Contact form, map, hours |
| `/robots.txt` | Dynamic robots (allow all) |
| `/sitemap.xml` | Dynamic sitemap (5 routes) |

## Business Data

- **Source:** `src/lib/business.ts`
- **Address:** Salabacksgatan 3C, 754 32 Uppsala
- **Phone:** 070-950 25 52
- **Booking:** Bokadirekt
- **Rating:** 4.8★ (696 reviews)

## SEO Status (post-audit)

| Feature | Status |
|---------|--------|
| `metadataBase` | ✅ Vercel-aware via `getSiteUrl()` |
| Open Graph | ✅ sv_SE locale, title, description |
| Twitter Card | ✅ summary_large_image |
| robots.txt | ✅ `src/app/robots.ts` |
| sitemap.xml | ✅ `src/app/sitemap.ts` |
| JSON-LD | ✅ PetGrooming + LocalBusiness |
| Canonical URL | ✅ Dynamic |

## Build Status

```
npm install  → OK
npm run lint → OK (0 errors)
npm run build → OK (10 static pages)
```

## Git Status

- Repository initialized (`master` branch)
- `.gitignore` present (node_modules, .next, out, .vercel)
- Ready for first commit

## Deployment Readiness

| Check | Result |
|-------|--------|
| Static export compatible | ✅ |
| `vercel.json` | ✅ Added |
| Production URL placeholder | `https://uppsala-demo-site.vercel.app` |
| Images unoptimized | ✅ Required for static export |

## Known Limitations

- Contact form is client-side only (no backend/email integration)
- Gallery uses placeholder content
- OG image references `/og-image.png` (add to `public/` for rich previews)

## Recommended Vercel Project Name

`uppsala-demo-site` or `fondelius-tassar`
