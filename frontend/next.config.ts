import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

// Remote image hosts for next/image. Strapi media lives on localhost in dev and
// on the DigitalOcean Spaces CDN in prod. The CDN host is env-driven so clones
// never hand-edit this file — set NEXT_PUBLIC_MEDIA_HOST to the Spaces CDN
// hostname (e.g. "my-bucket.fra1.cdn.digitaloceanspaces.com"), no protocol.
// pathname is "/**" because the Spaces upload provider's baseUrl stores files at
// the bucket root, NOT under /uploads/. `search` is intentionally omitted:
// Strapi CDN URLs carry no query string, and Next 16 can 400 on some S3-style
// hosts when search is set to "" (vercel/next.js#88873).
const mediaHost = process.env.NEXT_PUBLIC_MEDIA_HOST;

// LAN / phone testing. scripts/dev.mjs sets DEV_LAN=1 on every `npm run dev`,
// so the dev server is reachable from a phone on the same network with no
// separate command. These settings are dev-only and ignored in prod builds.
const lan = process.env.DEV_LAN === "1";
// scripts/dev.mjs detects this machine's real LAN IP(s) and passes them here.
// Next's allowedDevOrigins matches EXACT origins (a `192.168.*` glob does NOT
// match an IP), so we must list the actual IP or the phone's HMR socket is
// blocked as cross-origin and the page reload-loops.
const lanOrigins = (process.env.DEV_LAN_ORIGINS ?? "").split(",").filter(Boolean);

const nextConfig: NextConfig = {
    // ── LAN / device testing (dev only) ──────────────────────────────────
    // Next 16.2.x over a non-localhost address (a phone at 192.168.x.x:PORT)
    // needs two things or the page reload-loops every ~minute on the phone:
    //
    // 1. allowedDevOrigins — the phone's origin must be explicitly allowed or
    //    Next blocks its HMR WebSocket as cross-origin; the blocked socket
    //    flaps and the dev client recovers by doing a FULL PAGE RELOAD. Next
    //    matches EXACT origins (or `*.host` DNS-label wildcards), NOT IP globs
    //    — `192.168.*` never matches an IP — so scripts/dev.mjs detects the
    //    real IP and passes it via DEV_LAN_ORIGINS. THIS is the fix for the
    //    reload loop.
    // 2. reactDebugChannel: false — separately, React 19.2's hydration debug
    //    channel rides that same HMR socket; over a LAN IP it can hang first
    //    paint on the preloader. Moving the debug info into the RSC payload
    //    (plain HTTP) keeps non-localhost first paint from hanging.
    //
    // Both are dev-only and ignored in production. Ref: vercel/next.js #91770.
    ...(lan
        ? {
              experimental: { reactDebugChannel: false },
              allowedDevOrigins: ["localhost", "127.0.0.1", ...lanOrigins],
          }
        : {}),
    images: {
        remotePatterns: [
            // Local Strapi media in dev.
            { protocol: "http", hostname: "localhost", port: "1337", pathname: "/**" },
            // Spaces CDN in prod (only added when the env var is set).
            ...(mediaHost
                ? [{ protocol: "https" as const, hostname: mediaHost, pathname: "/**" }]
                : []),
        ],
    },
};

export default withNextIntl(nextConfig);
