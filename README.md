# Mandelo web starter

A Strapi 5 + Next.js 16 monorepo starter for web projects. Clone it, install, boot, then follow the **in-app deploy guide** to take it live.

---

## 🚀 Get it running locally

Three steps: **use the template**, **install**, **boot**. ~5 minutes.

### Use this template

Click the green **`Use this template`** button (top right) → **Create a new repository** → name it for your project → Create. Then clone it:

```bash
git clone https://github.com//.git
cd 
```

### Install + scaffold

Run these from the repo root.

**macOS / Linux:**

```bash
cd backend && pnpm install && cd ../frontend && pnpm install && cd ..
pnpm run setup
```

**Windows (PowerShell):**

```powershell
cd backend; pnpm install; cd ../frontend; pnpm install; cd ..; pnpm run setup
```

`pnpm run setup` writes `backend/.env` and `frontend/.env.local` with fresh secrets. It's safe to re-run; it won't overwrite existing env files.

> This repo uses **pnpm** (`corepack enable` once if you don't have it). Don't use npm or yarn: they'd create a second lockfile.
>
> Ignore vulnerability warnings on Strapi/Next — normal noise. **Never** force-upgrade dependencies to silence them.

### Boot both apps

Two terminals, leave both running.

```bash
# Terminal 1 — Strapi backend
cd backend
pnpm develop         # → http://localhost:1337/admin
```

```bash
# Terminal 2 — Next.js frontend
cd frontend
pnpm dev
```

When Strapi finishes booting (~30s first time), open its admin and create your local admin user. Then open the frontend.

---

## 👉 Then follow the in-app deploy guide

The frontend home page has two buttons:

- **Set up your project** → a guided, phase-by-phase journey from local to a live production site
- **Tour the framework** → a walkthrough of every front-end system

Click **Set up your project** and follow it phase by phase. Your progress is saved in the browser, and every gotcha is called out at the exact step it matters.

---

## Stack

Strapi 5 · Next.js 16 · React 19 · Tailwind v4 · GSAP. Dutch only (no i18n).

Reference notes and conventions live in the in-app guide at **`/setup/reference`**.

## Website redirects

In Strapi, open **Content Manager → Redirect**. A Super Admin can choose **Import or export CSV**.
Use `from,to,statusCode,host` as the column names. `from` is an exact source path and `to` is a
destination path or HTTP(S) URL. The default status is 301. Leave `host` blank for all site addresses.
**Check CSV** shows valid rows, duplicates and errors. **Save drafts** imports the valid new rows.
Publish the rules in Strapi once their destinations have been checked. The site only reads published rules.

Enable `STRAPI_REDIRECTS_ENABLED=true` on the frontend after the schema is deployed. The read-only API
token needs `redirect.find`. Keep the existing `REVALIDATE_SECRET` and configure the Strapi webhook for
publish and unpublish so published redirects refresh. Protected Vercel previews also need their existing
automation bypass secret. An empty Redirect collection is ready for each project's own rules.

Run `node frontend/scripts/test-cms-redirects.mjs` from the repository root to check routing and access.
In `backend`, compile with `pnpm exec tsc` and run `node scripts/test-redirect-csv.cjs` to check the importer
against a temporary local database.
