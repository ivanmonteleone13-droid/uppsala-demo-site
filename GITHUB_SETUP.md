# GitHub Setup — Fondelius Tassar

## Prerequisites

- Git installed
- GitHub account: `ivanmonteleone2-2937` (or your account)
- Repository name suggestion: `fondelius-tassar` or `uppsala-demo-site`

## Step 1 — First Commit (local)

```powershell
cd C:\Jarvis\projects\uppsala-demo-site
git add -A
git commit -m "Initial commit: Fondelius Tassar static site ready for Vercel"
```

## Step 2 — Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. **Repository name:** `uppsala-demo-site` (or `fondelius-tassar`)
3. **Visibility:** Private (recommended for client demos) or Public
4. **Do NOT** initialize with README, .gitignore, or license (repo already exists locally)
5. Click **Create repository**

## Step 3 — Push to GitHub

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/uppsala-demo-site.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

## Step 4 — Verify

- Open the repo on GitHub
- Confirm all source files are present
- Confirm `node_modules/`, `.next/`, `out/`, `.vercel/` are **not** tracked

## SSH Alternative

```powershell
git remote add origin git@github.com:YOUR_USERNAME/uppsala-demo-site.git
git push -u origin main
```

## Branch Strategy

- `main` → production (Vercel production deploys)
- Feature branches → preview deploys on Vercel automatically
