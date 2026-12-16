import type { MetadataRoute } from "next";

// Framework routes that must NEVER be indexed, even on a live site: the tour,
// the setup guide, and the styleguide are developer-facing boilerplate pages.
const FRAMEWORK_PATHS = ["/tour", "/fonts", "/type-scale", "/animations", "/split-text", "/pointer", "/parallax", "/sliders", "/transitions", "/preloader", "/strapi", "/setup", "/styleguide"];

// Wireframe-stage gate: disallow all crawlers unless NEXT_PUBLIC_ALLOW_INDEXING
// === "true". Default-blocked so a forgotten/empty var fails safe. Set to "true"
// on the PRODUCTION domain only, at go-live. Even when allowed, the framework
// routes above stay blocked.
export default function robots(): MetadataRoute.Robots {
  const allow = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  return {
    rules: allow
      ? { userAgent: "*", allow: "/", disallow: FRAMEWORK_PATHS }
      : { userAgent: "*", disallow: "/" },
  };
}
