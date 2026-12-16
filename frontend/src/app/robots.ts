import type { MetadataRoute } from "next";

// Framework routes that must NEVER be indexed, even on a live site: the tour,
// the setup guide, and the styleguide are developer-facing boilerplate pages.
// The `/*/` variants cover locale-prefixed URLs (e.g. /en/tour).
const FRAMEWORK_PATHS = ["/tour", "/fonts", "/type-scale", "/animations", "/split-text", "/pointer", "/parallax", "/sliders", "/transitions", "/preloader", "/strapi", "/setup", "/styleguide"];
const FRAMEWORK_DISALLOW = FRAMEWORK_PATHS.flatMap((p) => [p, `/*${p}`]);

// Wireframe-stage gate: disallow all crawlers unless NEXT_PUBLIC_ALLOW_INDEXING
// === "true". Default-blocked so a forgotten/empty var fails safe. Set to "true"
// on the PRODUCTION domain only, at go-live. Even when allowed, the framework
// routes above stay blocked.
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow
      ? { userAgent: "*", allow: "/", disallow: FRAMEWORK_DISALLOW }
      : { userAgent: "*", disallow: "/" },
  };
}
