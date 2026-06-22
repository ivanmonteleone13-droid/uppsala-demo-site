# Fondelius Tassar — Demo Site

Static marketing site for **Fondelius Tassar** (hund-SPA & trim i Uppsala), built with Next.js 16 and deployed on Vercel.

## Business

- **Name:** Fondelius Tassar
- **Location:** Salabacksgatan 3C, 754 32 Uppsala
- **Phone:** 070-950 25 52
- **Booking:** [Bokadirekt](https://www.bokadirekt.se/places/fondelius-tassar-28302)

## Stack

- Next.js 16 (App Router, static export)
- React 19, TypeScript, Tailwind CSS v4
- SEO: dynamic `robots.txt`, `sitemap.xml`, Open Graph, JSON-LD LocalBusiness

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3001](http://localhost:3001).

## Build

```bash
npm run build
```

Outputs static files to `out/` (via `output: "export"` in `next.config.ts`).

## Deploy

**Production URL:** `https://uppsala-demo-site.vercel.app`

```bash
npx vercel --prod
```

See [DEPLOY_TO_VERCEL.md](./DEPLOY_TO_VERCEL.md) for full GitHub → Vercel workflow.

## Project Structure

```
src/
  app/          # Pages (/, om-oss, tjanster, galleri, kontakt)
  components/   # UI components
  lib/
    business.ts # Business data (single source of truth)
    site.ts     # Production URL / VERCEL_URL helper
```
