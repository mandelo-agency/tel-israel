import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { strapiFetch } from "@/lib/strapi";
import { buildPageMetadata, getGlobal } from "@/lib/seo";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import type { Page } from "@/types/strapi";

/**
 * Root-level CMS pages — /<slug> (e.g. /about, /contact) driven by Strapi's
 * `page` collection. Mirrors the home page's getHome fetch pattern exactly, but
 * filtered to the slug param and EXCLUDING "home" (the home page at "/" is owned
 * by app/page.tsx — two routes must never claim the same URL).
 *
 * This route is what makes "create a page in Strapi → it appears on the site"
 * work without a redeploy. generateStaticParams pre-renders known slugs;
 * dynamicParams=true renders slugs created AFTER build on first hit; the
 * revalidate webhook keeps them fresh (tagged strapi:page automatically).
 */

// Render slugs not returned by generateStaticParams on-demand (fresh content) instead of 404ing them.
export const dynamicParams = true;

const LOG = "📄 [page/[slug]]";

// One fetch (seo + blocks); generateMetadata + the page share the URL so Next
// dedupes to a single request. try/catch → null + console.warn (NOT error):
// a failed read on a fresh clone (no Public perms / no token) is EXPECTED and
// must not trip Next's red "Issues" badge. Returning null → notFound().
async function getPageBySlug(slug: string): Promise<Page | null> {
    console.log(`${LOG} fetch attempt — slug="${slug}"`);
    try {
        const res = await strapiFetch<Page[]>("/pages", {
            type: "page",
            filters: { slug: { $eq: slug } },
            populate: {
                seo: { populate: ["ogImage"] },
                blocks: { populate: "*" },
            },
        });
        const page = res.data[0] ?? null;
        if (page) {
            console.log(`${LOG} HIT — slug="${slug}" (documentId=${page.documentId})`);
        } else {
            console.warn(`${LOG} MISS — no published page for slug="${slug}"`);
        }
        return page;
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(
            `${LOG} fetch failed for slug="${slug}" (${message}). ` +
                `Expected on a fresh clone — set a valid STRAPI_API_TOKEN ` +
                `(Strapi's Read Only token), then publish a page. See /setup/local.`
        );
        return null;
    }
}

// Pre-render published page slugs, EXCLUDING "home". try/catch
// → [] so a fresh/empty CMS (or Strapi down at build) degrades to zero static
// paths instead of crashing the build (dynamicParams fills them in on-demand).
export async function generateStaticParams() {
    const params: { slug: string }[] = [];
    try {
        const res = await strapiFetch<Page[]>("/pages", {
            type: "page",
            fields: ["slug"],
            pagination: { pageSize: 100 },
        });
        for (const p of res.data) {
            if (p.slug && p.slug !== "home") params.push({ slug: p.slug });
        }
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(`${LOG} generateStaticParams skipped (${message}) — fresh clone, empty list.`);
    }
    console.log(`${LOG} generateStaticParams → ${params.length} path(s)`);
    return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const [page, global] = await Promise.all([getPageBySlug(slug), getGlobal()]);
    return buildPageMetadata(page?.seo, `/${slug}`, global);
}

export default async function CmsPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // "home" is owned by app/page.tsx ("/"). Never claim it here, so the two
    // routes can't fight over the same URL.
    if (slug === "home") {
        console.warn(`${LOG} slug="home" is owned by the root route ("/") — notFound()`);
        notFound();
    }

    const page = await getPageBySlug(slug);
    if (!page) {
        console.warn(`${LOG} notFound — slug="${slug}"`);
        notFound();
    }

    console.log(`${LOG} render — slug="${slug}" blocks=${page.blocks?.length ?? 0}`);
    return (
        <main data-bg="#ffffff">
            <BlockRenderer blocks={page.blocks ?? []} />
        </main>
    );
}
