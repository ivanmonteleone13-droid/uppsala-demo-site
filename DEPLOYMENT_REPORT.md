# Deployment Report — Fondelius Tassar

**Project:** `C:\Jarvis\projects\uppsala-demo-site`  
**Business:** Fondelius Tassar (Hund-SPA & trim, Uppsala)  
**Date:** 2026-06-22

---

## Live URLs

| Service | URL | Status |
|---------|-----|--------|
| **Vercel (production)** | https://uppsala-demo-site.vercel.app | ✅ Live |
| **Vercel dashboard** | https://vercel.com/jet7/uppsala-demo-site | ✅ Connected |
| **GitHub** | https://github.com/ivanmonteleone2/fondelius-tassar-demo | ⚠️ **Not created yet** |

---

## Build & Quality Checks

| Check | Result |
|-------|--------|
| `npm install` | ✅ Pass |
| `npm run build` | ✅ Pass (static export → `out/`) |
| `npm run lint` | ✅ Pass (0 errors) |
| TypeScript | ✅ Pass (via `next build`) |
| `robots.txt` | ✅ https://uppsala-demo-site.vercel.app/robots.txt |
| `sitemap.xml` | ✅ https://uppsala-demo-site.vercel.app/sitemap.xml |
| `metadataBase` | ✅ `https://uppsala-demo-site.vercel.app` |

### Stack

- Next.js 16.2.9 with `output: "export"` (static)
- React 19, TypeScript, Tailwind CSS 4
- `vercel.json` configured for Next.js framework

---

## Git Status

| Item | Value |
|------|-------|
| Branch | `main` |
| Latest commit | `48350b4` — Fix canonical SEO URLs and update README for production deploy |
| Remote | `origin` → `https://github.com/ivanmonteleone2/fondelius-tassar-demo.git` |
| Push status | ⚠️ **Blocked** — repository does not exist on GitHub yet |

---

## Blockers & Manual Steps

### 1. GitHub — Repository creation required

**Blocker:** GitHub CLI (`gh`) is not installed. `git push` failed with `Repository not found`.

**Option A — Browser (recommended, ~2 minutes):**

1. Open https://github.com/new
2. **Repository name:** `fondelius-tassar-demo`
3. **Visibility:** Public
4. **Do NOT** check "Add a README", ".gitignore", or license
5. Click **Create repository**
6. In PowerShell:

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
git push -u origin main
```

7. If prompted to sign in, click **Sign in with your browser** and authorize GitHub.

**Option B — Install GitHub CLI, then one command:**

```powershell
winget install --id GitHub.cli -e
# Restart terminal, then:
gh auth login
# Choose: GitHub.com → HTTPS → Login with a web browser → paste one-time code

cd C:\Jarvis\projects\uppsala-demo-site
gh repo create fondelius-tassar-demo --public --source=. --push
```

### 2. Vercel — Connect GitHub (optional, for auto-deploy)

Vercel is already deployed via CLI. To link GitHub for future pushes:

1. Open https://vercel.com/jet7/uppsala-demo-site/settings/git
2. Click **Connect Git Repository**
3. Select **GitHub** → authorize if prompted
4. Choose `ivanmonteleone2/fondelius-tassar-demo`
5. Click **Connect**

---

## Deploy Commands (reference)

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
npm install
npm run build
npm run lint
npx vercel deploy --prod --yes
```

---

## Secondary Sites (prepared)

| Project | Build | Lint | Vercel |
|---------|-------|------|--------|
| `business-2-skotjanst` | ✅ | ✅ | ⏳ Ready — run `npx vercel deploy --prod --yes` |
| `business-3-1-frisor-uppsala` | ✅ | ⚠️ 1 warning | ✅ https://business-3-1-frisor-uppsala.vercel.app |

SEO URL fix applied to both secondary projects (`src/lib/site.ts`). Redeploy business-3 after fix:

```powershell
cd C:\Jarvis\projects\business-3-1-frisor-uppsala
npx vercel deploy --prod --yes
```

---

## Secrets

- `.env*` files are in `.gitignore` — no secrets committed
- `.vercel/` directory is gitignored

---

## Summary

**Production site is live at https://uppsala-demo-site.vercel.app**

Remaining action: create the GitHub repo and push `main` (steps above).
