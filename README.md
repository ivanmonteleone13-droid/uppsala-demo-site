# Fondelius Tassar — Demo Site

Static marketing site for **Fondelius Tassar** (hund-SPA & trim i Uppsala). Built with Next.js 16 App Router and exported as static HTML.

## Stack

- Next.js 16 (`output: "export"`)
- React 19, TypeScript, Tailwind CSS 4
- Deployed on [Vercel](https://vercel.com)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm install
npm run build
```

Static output is written to `out/`. SEO routes: `/robots.txt`, `/sitemap.xml`.

## Quality checks

```bash
npm run lint
npm run build
```

## Deploy

- **GitHub:** push `main` to the linked repository
- **Vercel:** `npx vercel deploy --prod` (or connect the GitHub repo in the Vercel dashboard)

See `DEPLOYMENT_REPORT.md` for live URLs and status.
