import type { Metadata } from "next";
import type { Seo, Global } from "@/types/strapi";
import { strapiFetch } from "@/lib/strapi";
import { routing } from "@/i18n/routing";
import { getPathname } from "@/i18n/navigation";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function mediaUrl(url?: string | null): string | undefined {
  if (!url) return undefined;
  return url.startsWith("http") ? url : `${STRAPI_URL}${url}`;
}

function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/**
 * Fetch the Global single type for a locale (site-wide SEO defaults).
 * Returns null on failure so metadata still builds.
 */
export async function getGlobal(locale: string): Promise<Global | null> {
  try {
    const res = await strapiFetch<Global>("/global", {
      locale,
      type: "global",
      populate: { defaultOgImage: true },
    });
    return res.data ?? null;
  } catch {
    return null;
  }
}

/**
 * Build Next Metadata from a page's SEO block, falling back to Global defaults.
 * Fallback chain: page value -> global default -> omitted.
 *  - title:       seo.metaTitle -> global.siteName -> layout title.default (brand)
 *  - description: seo.metaDescription -> global.defaultMetaDescription
 *  - OG image:    seo.ogImage         -> global.defaultOgImage
 *  - siteName feeds openGraph.siteName.
 * canonical + hreflang are computed from href per locale (localePrefix-aware).
 */
export function buildPageMetadata(
  seo: Seo | null | undefined,
  locale: string,
  href: string = "/",
  global?: Global | null,
): Metadata {
  // Document <title> fallback (mirrors the description fallback below):
  //   seo.metaTitle -> global.siteName -> the layout's title.default (the brand).
  // Two Next 16 quirks force "always return a concrete title, never undefined":
  //   1. A title explicitly set to `undefined` is REMOVED, not inherited from the
  //      parent's title.default (vercel/next.js#71668) — so an empty metaTitle
  //      would resurface the URL-as-title bug instead of showing the brand.
  //   2. The layout's title.template/default is NOT applied to the direct home
  //      page (vercel/next.js#60666) — home must carry its own concrete title.
  // metaTitle present  -> bare string, so the layout template appends " | <brand>"
  //                       on child pages (home ignores the template, per #60666).
  // metaTitle empty    -> siteName as `absolute` (bypasses the template so it
  //                       can't double into "<brand> | <brand>").
  // both empty         -> undefined, letting the layout title.default cover child
  //                       pages; fill the Global single type to cover home too.
  const metaTitle = seo?.metaTitle?.trim();
  const title: Metadata["title"] = metaTitle
    ? metaTitle
    : global?.siteName
      ? { absolute: global.siteName }
      : undefined;
  // OG/Twitter titles take no template — give them their own plain-string fallback.
  const socialTitle = metaTitle || global?.siteName || undefined;

  const description =
    seo?.metaDescription ?? global?.defaultMetaDescription ?? undefined;
  const ogImage =
    mediaUrl(seo?.ogImage?.url) ?? mediaUrl(global?.defaultOgImage?.url);
  const siteName = global?.siteName ?? undefined;

  const canonical = seo?.canonicalURL
    ? seo.canonicalURL
    : absoluteUrl(getPathname({ href, locale }));

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = absoluteUrl(getPathname({ href, locale: l }));
  }
  languages["x-default"] = absoluteUrl(
    getPathname({ href, locale: routing.defaultLocale }),
  );

  // Wireframe-stage indexing gate: the WHOLE site is noindex unless
  // NEXT_PUBLIC_ALLOW_INDEXING === "true". Default-blocked so a forgotten/empty
  // var fails safe (never crawled). Set it to "true" on the PRODUCTION domain
  // only, at go-live, to fall back to the normal per-page preventIndexing logic.
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
  const robots: Metadata["robots"] =
    !allowIndexing || seo?.preventIndexing
      ? { index: false, follow: false }
      : { index: true, follow: true };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    robots,
    alternates: { canonical, languages },
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      locale,
      url: canonical,
      ...(siteName ? { siteName } : {}),
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}