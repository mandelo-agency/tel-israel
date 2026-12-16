import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { strapiFetch } from "@/lib/strapi";
import { buildPageMetadata, getGlobal } from "@/lib/seo";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { routing } from "@/i18n/routing";
import type { Page } from "@/types/strapi";

/**
 * Root-level CMS pages — /<slug> (e.g. /about, /contact) driven by Strapi's
 * `page` collection. Mirrors the home page's getHome fetch pattern exactly, but
 * filtered to the slug param and EXCLUDING "home" (the home page at "/" is owned
 * by [locale]/page.tsx — two routes must never claim the same URL).
 *
 * This route is what makes "create a page in Strapi → it appears on the site"
 * work without a redeploy. generateStaticParams pre-renders known slugs;
 * dynamicParams=true renders slugs created AFTER build on first hit; the
 * revalidate webhook keeps them fresh (tagged strapi:page automatically).
 */

// Render slugs not returned by generateStaticParams on-demand (fresh content,
// new locales) instead of 404ing them.
export const dynamicParams = true;

const LOG = "📄 [page/[slug]]";

// One fetch (seo + blocks); generateMetadata + the page share the URL so Next
// dedupes to a single request. try/catch → null + console.warn (NOT error):
// a failed read on a fresh clone (no Public perms / no token) is EXPECTED and
// must not trip Next's red "Issues" badge. Returning null → notFound().
async function getPageBySlug(slug: string, locale: string): Promise<Page | null> {
    console.log(`${LOG} fetch attempt — slug="${slug}" locale="${locale}"`);
    try {
        const res = await strapiFetch<Page[]>("/pages", {
            locale,
            type: "page",
            filters: { slug: { $eq: slug } },
            populate: {
                seo: { populate: ["ogImage"] },
                blocks: { populate: "*" },
            },
        });
        const page = res.data[0] ?? null;
        if (page) {
            console.log(`${LOG} HIT — slug="${slug}" locale="${locale}" (documentId=${page.documentId})`);
        } else {
            console.warn(`${LOG} MISS — no published page for slug="${slug}" locale="${locale}"`);
        }
        return page;
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(
            `${LOG} fetch failed for slug="${slug}" locale="${locale}" (${message}). ` +
                `Expected on a fresh clone — grant the Public role find/findOne or set a valid ` +
                `STRAPI_API_TOKEN, then publish a page. See /setup/local.`
        );
        return null;
    }
}

// Pre-render published page slugs for every locale, EXCLUDING "home". try/catch
// → [] so a fresh/empty CMS (or Strapi down at build) degrades to zero static
// paths instead of crashing the build (dynamicParams fills them in on-demand).
export async function generateStaticParams() {
    const params: { locale: string; slug: string }[] = [];
    for (const locale of routing.locales) {
        try {
            const res = await strapiFetch<Page[]>("/pages", {
                locale,
                type: "page",
                fields: ["slug"],
                pagination: { pageSize: 100 },
            });
            for (const p of res.data) {
                if (p.slug && p.slug !== "home") params.push({ locale, slug: p.slug });
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : String(err);
            console.warn(`${LOG} generateStaticParams skipped for locale="${locale}" (${message}) — fresh clone, empty list.`);
        }
    }
    console.log(`${LOG} generateStaticParams → ${params.length} path(s)`);
    return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
    const { locale, slug } = await params;
    const [page, global] = await Promise.all([getPageBySlug(slug, locale), getGlobal(locale)]);
    return buildPageMetadata(page?.seo, locale, `/${slug}`, global);
}

export default async function CmsPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
    const { locale, slug } = await params;

    // "home" is owned by [locale]/page.tsx ("/"). Never claim it here, so the two
    // routes can't fight over the same URL.
    if (slug === "home") {
        console.warn(`${LOG} slug="home" is owned by the root route ("/") — notFound()`);
        notFound();
    }

    const page = await getPageBySlug(slug, locale);
    if (!page) {
        console.warn(`${LOG} notFound — slug="${slug}" locale="${locale}"`);
        notFound();
    }

    console.log(`${LOG} render — slug="${slug}" locale="${locale}" blocks=${page.blocks?.length ?? 0}`);
    return (
        <main data-bg="#ffffff">
            <BlockRenderer blocks={page.blocks ?? []} />
        </main>
    );
}
