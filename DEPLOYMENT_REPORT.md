# Deployment Report — Fondelius Tassar (uppsala-demo-site)

**Date:** 2026-06-22  
**Project:** `C:\Jarvis\projects\uppsala-demo-site`  
**Business:** Fondelius Tassar — Hund-SPA & trim i Uppsala

---

## Summary

| Step | Status | Details |
|------|--------|---------|
| Build (`npm run build`) | ✅ PASS | 10 static pages, 0 errors |
| Lint (`npm run lint`) | ✅ PASS | 0 errors |
| SEO / metadata | ✅ DONE | `getSiteUrl()`, robots.ts, sitemap.ts, JSON-LD |
| Git commit | ✅ DONE | `993a3fc` on `main` |
| GitHub push | ⚠️ BLOCKED | `gh` not authenticated — manual steps below |
| Vercel production deploy | ✅ LIVE | See URLs below |

---

## Live URLs

| Type | URL |
|------|-----|
| **Production (alias)** | **https://uppsala-demo-site.vercel.app** |
| Deployment URL | https://uppsala-demo-site-5ad35xt3i-jet7.vercel.app |
| Vercel Inspector | https://vercel.com/jet7/uppsala-demo-site/BfbYEHT6bautn9QFWeMbdcVxKBrm |
| Vercel Dashboard | https://vercel.com/jet7/uppsala-demo-site |

### SEO Endpoints (production)

| Endpoint | URL |
|----------|-----|
| robots.txt | https://uppsala-demo-site.vercel.app/robots.txt |
| sitemap.xml | https://uppsala-demo-site.vercel.app/sitemap.xml |

---

## Git

| Item | Value |
|------|-------|
| Branch | `main` |
| Commit | `993a3fc` — *Prepare Fondelius Tassar demo for Vercel deployment* |
| Files | 45 files committed |
| Remote | Not configured (GitHub auth pending) |

---

## GitHub — Manual Steps Required

`gh` CLI was installed but **not authenticated**. Complete these steps:

### 1. Authenticate GitHub CLI

```powershell
gh auth login
```

Choose: GitHub.com → HTTPS → Login with browser → authorize.

Device code (if prompted): visit https://github.com/login/device

### 2. Create public repo and push

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
gh repo create uppsala-demo-site --public --source=. --remote=origin --push
```

Or if repo already exists on GitHub:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/uppsala-demo-site.git
git push -u origin main
```

### 3. Connect GitHub → Vercel (optional, for auto-deploy)

1. [vercel.com/jet7/uppsala-demo-site/settings/git](https://vercel.com/jet7/uppsala-demo-site/settings/git)
2. **Connect Git Repository** → select `uppsala-demo-site`
3. Future pushes to `main` auto-deploy

---

## Vercel Configuration

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "installCommand": "npm install"
}
```

- **Account:** `ivanmonteleone2-2937` (jet7 team)
- **Project:** `uppsala-demo-site`
- **Build time:** ~15s on Vercel
- **Export mode:** Static (`out/`)

---

## Commands Run

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
npm run build                    # PASS
git add -A
git commit -m "Prepare Fondelius Tassar demo for Vercel deployment"
git branch -M main
npx vercel deploy --prod --yes   # LIVE
```

---

## Verification Checklist

- [x] Homepage loads at production URL
- [x] Business name and content correct (Fondelius Tassar)
- [x] Vercel build succeeded remotely
- [x] Static routes generated (/, om-oss, tjanster, galleri, kontakt)
- [ ] GitHub repo created and pushed (pending auth)
- [ ] Git connected in Vercel dashboard (optional)

---

## Related Docs

- [PROJECT_AUDIT.md](./PROJECT_AUDIT.md)
- [DEPLOY_TO_VERCEL.md](./DEPLOY_TO_VERCEL.md)
- [GITHUB_SETUP.md](./GITHUB_SETUP.md)
- [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md)
- [Master guide](../DEPLOY_TO_VERCEL_MASTER.md)
