# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
pnpm develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
pnpm start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
pnpm build
```

## ⚙️ Deployment (Railway)

The CMS runs on [Railway](https://railway.com). All settings are in the Railway dashboard (no `railway.json`: Config as Code is deprecated). Railpack runs `pnpm build` and `pnpm start` from `package.json`.

1. New Railway project → **Deploy from GitHub repo** → pick this repo.
2. Service **Settings**: Root Directory `/backend`, Watch Paths `/backend/**`, Healthcheck Path `/_health` with timeout `300`. Leave build/start commands empty.
3. Add a **Postgres** database to the project.
4. Set the service variables listed under "Live: Railway" in `.env.example` (`DATABASE_URL=${{Postgres.DATABASE_URL}}`, fresh Strapi secrets, `PUBLIC_URL`).
5. Media: Railway's disk is wiped on deploy. Attach a volume at `/app/public/uploads`, or set the S3 bucket vars (see `.env.example`).
6. **Settings → Networking → Generate Domain**, put that URL in `PUBLIC_URL`, redeploy, and open `<domain>/admin`.

Health check: `/_health`.
