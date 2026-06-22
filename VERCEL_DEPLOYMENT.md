# Vercel Deployment — Fondelius Tassar

## Configuration

| Setting | Value |
|---------|-------|
| Framework | Next.js (auto-detected) |
| Build Command | `npm run build` |
| Output | Static (`out/` via `output: "export"`) |
| Install Command | `npm install` |
| Node.js | 20.x (default) |
| Root Directory | `.` (project root) |

## vercel.json

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "installCommand": "npm install"
}
```

## Environment Variables

None required. The site uses `VERCEL_URL` automatically at build time for canonical URLs.

Optional (after custom domain):

| Variable | Value |
|----------|-------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-custom-domain.se` |

Then update `src/lib/site.ts` → `PRODUCTION_URL`.

## Static Export Notes

- `next.config.ts` uses `output: "export"` and `images: { unoptimized: true }`
- Vercel serves the static `out/` directory
- No serverless functions needed
- All routes pre-rendered at build time

## Expected Production URL

```
https://uppsala-demo-site.vercel.app
```

(Custom slug can be set in Vercel project settings.)

## Custom Domain (optional)

1. Vercel Dashboard → Project → **Settings** → **Domains**
2. Add domain (e.g. `fondeliustassar.se`)
3. Update DNS per Vercel instructions
4. Update `PRODUCTION_URL` in `src/lib/site.ts`

## Build Time Estimate

~45–90 seconds on Vercel (first deploy may take ~2 min with dependency install).
