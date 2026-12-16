import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // Public URL of the CMS (e.g. https://cms-production.up.railway.app). Needed behind Railway's proxy.
  url: env('PUBLIC_URL', ''),
  // Trust X-Forwarded-* headers from Railway's proxy, so secure admin cookies work over https.
  proxy: env.bool('IS_PROXIED', true),
  app: {
    keys: env.array('APP_KEYS'),
  },
});

export default config;
