# Deploy to Vercel — Fondelius Tassar

Complete guide: GitHub → Vercel → Live URL.

---

## Option A — CLI Deploy (fastest)

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
npx vercel login          # one-time, if not logged in
npx vercel --yes          # preview deploy
npx vercel --prod --yes   # production deploy
```

**Estimated time:** 2–3 minutes.

---

## Option B — GitHub → Vercel (recommended for CI/CD)

### 1. Push to GitHub

Follow [GITHUB_SETUP.md](./GITHUB_SETUP.md).

### 2. Import in Vercel

1. Open [vercel.com/new](https://vercel.com/new)
2. Click **Import Git Repository**
3. Select `uppsala-demo-site` (or your repo name)
4. Vercel auto-detects **Next.js**

### 3. Configure Project

| Field | Value |
|-------|-------|
| Project Name | `uppsala-demo-site` |
| Framework Preset | Next.js |
| Root Directory | `./` |
| Build Command | `npm run build` (default) |
| Output Directory | *(leave default — Vercel handles static export)* |

### 4. Deploy

Click **Deploy** → wait ~1–2 min → site is live.

### 5. Verify

- [ ] Homepage loads
- [ ] `/robots.txt` returns sitemap reference
- [ ] `/sitemap.xml` lists 5 URLs with `https://` prefix
- [ ] View source → JSON-LD present
- [ ] Mobile nav works

---

## Vercel Dashboard Buttons (click order)

1. **Add New…** → **Project**
2. **Import** (next to your GitHub repo)
3. **Deploy** (bottom right)
4. After deploy: **Visit** to open live URL
5. Optional: **Settings** → **Domains** → **Add**

---

## Production URL Format

```
https://uppsala-demo-site.vercel.app
```

Preview deploys:
```
https://uppsala-demo-site-<hash>-<team>.vercel.app
```

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fails on Vercel | Run `npm run build` locally first |
| Wrong canonical URL | `VERCEL_URL` is set automatically; update `PRODUCTION_URL` in `src/lib/site.ts` for local builds |
| 404 on routes | Ensure `output: "export"` in `next.config.ts` |
