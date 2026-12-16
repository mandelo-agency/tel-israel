import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { ROUTED_COLLECTIONS } from "@/lib/routed-collections";

/**
 * Strapi → Next on-demand revalidation webhook.
 *
 * WHAT'S DYNAMIC (read before assuming "zero edits"):
 *
 *   • DATA cache — fully dynamic, ALWAYS. Every read tags itself `strapi` +
 *     `strapi:<type>` (type = the content type's Strapi singularName, the SAME
 *     string this webhook gets as `model`). A new content type's content
 *     refreshes the moment its fetcher passes that `type` — no edit here, no
 *     pluralization to drift. Genuinely drop-in.
 *
 *   • ROUTE cache — four behaviors:
 *       1. `page` → resolve the URL (home → "/", else "/<slug>") and nudge that
 *          path per locale. Root-level slugs only. Served by [locale]/[slug].
 *       2. a ROUTED_COLLECTIONS type → resolve `${prefix}/${slug}` and nudge per
 *          locale, GENERICALLY from the registry (e.g. event → /events/<slug>).
 *          See touch point 2.
 *       3. a SITEWIDE_MODELS type → regenerate the whole layout (chrome).
 *       4. everything else → TAG-ONLY. No path nudge: revalidateTag already
 *          regenerates every route that read the tag, so those pages refresh on
 *          next visit. Correct AND efficient — the safe-at-scale default.
 *          Editing one of 30 collections does NOT blow up the whole site's
 *          route cache (which is the editor-triggered version of the
 *          Strapi-hammering we designed against).
 *
 * Per-project touch points (all explicit, none silent):
 *   1. SITEWIDE_MODELS — add a type ONLY if it's truly sitewide chrome.
 *   2. A routed collection (its own pages at `${prefix}/<slug>`) — add ONE line
 *      to src/lib/routed-collections.ts; the registry-driven branch below
 *      resolves + nudges its path automatically. NO webhook edit, no per-
 *      collection branch. (`page` is the root-level special case, handled above.)
 *   3. Relations — a page that EMBEDS another type (e.g. a treatment showing
 *      its category name) is tagged by its OWN type, so editing the embedded
 *      type won't refresh it. Add the embedded type's tag to that fetch's
 *      { tags } where you need it. (Classic on-demand-ISR edge; not auto-solved.)
 *
 * Cache model is PURE on-demand (strapiFetch: revalidate:false + tags), so
 * revalidateTag is the real trigger; revalidatePath is a secondary nudge. Tags
 * use { expire: 0 } — the documented Next 16.2 webhook pattern for IMMEDIATE
 * expiration (NOT "max", which serves stale for one reload; NOT the deprecated
 * single-arg form).
 *
 * Manual nuke-all (missed-webhook recovery):
 *   POST /api/revalidate?scope=all     (with the `secret` header)
 */

const SUPPORTED_EVENTS = new Set(["entry.create", "entry.update", "entry.delete", "entry.publish", "entry.unpublish"]);

/**
 * Models whose content appears on EVERY page (sitewide "chrome": footer, nav,
 * SEO defaults, global popups) — editing one regenerates the whole layout.
 * Add a type here ONLY if it's truly sitewide. On a bigger project that might
 * be e.g. "navigation", "menu-item", "mega-menu", a global popup single type.
 * Anything NOT here (and not `page`) is invalidated by tag only — see header.
 */
const SITEWIDE_MODELS = new Set(["global"]);

type Locale = (typeof routing.locales)[number];

type WebhookPayload = {
    event?: string;
    model?: string;
    entry?: { slug?: string; locale?: string };
};

/** `api::page.page` → `page`; `_`→`-`; lowercased. Accepts a short name OR a UID. */
function normalizeModel(model: string | undefined): string {
    const raw = (model ?? "").trim().toLowerCase().replace(/_/g, "-");
    const uid = raw.match(/^api::[a-z0-9-]+\.([a-z0-9-]+)$/);
    return uid ? uid[1] : raw;
}

export async function POST(request: NextRequest) {
    const startTime = Date.now();
    console.log("🔔 [Revalidate] Incoming POST");

    try {
        const secret = request.headers.get("secret");
        if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
            console.error("❌ [Revalidate] Invalid secret — rejected");
            return NextResponse.json({ revalidated: false, error: "Invalid secret token" }, { status: 401 });
        }
        console.log("✅ [Revalidate] Secret validated");

        // Manual nuke-all escape hatch — clears the entire Strapi data cache.
        if (request.nextUrl.searchParams.get("scope") === "all") {
            revalidateTag("strapi", { expire: 0 });
            revalidatePath("/", "layout");
            const durationMs = Date.now() - startTime;
            console.log(`🧹 [Revalidate] Manual nuke-all (tag 'strapi' + sitewide) in ${durationMs}ms`);
            return NextResponse.json({ revalidated: true, scope: "all", durationMs });
        }

        const payload = (await request.json()) as WebhookPayload;
        const event = payload?.event;
        const rawModel = payload?.model ?? "";
        const entry = payload?.entry ?? {};

        if (!event || !SUPPORTED_EVENTS.has(event)) {
            console.error(`❌ [Revalidate] Unsupported event: ${event || "missing"}`);
            return NextResponse.json({ revalidated: false, error: "Unsupported or missing event" }, { status: 400 });
        }

        const model = normalizeModel(rawModel);
        console.log(`📋 [Revalidate] event=${event} model=${model || "missing"}`);

        if (!model) {
            // Anomaly — can't form a tag or resolve a path. Be safe-but-blunt.
            console.warn("⚠️  [Revalidate] No model — sitewide fallback");
            revalidatePath("/", "layout");
            const durationMs = Date.now() - startTime;
            return NextResponse.json({
                revalidated: true,
                scope: "sitewide",
                event,
                model: rawModel,
                durationMs,
            });
        }

        // 1) Data cache — invalidate this type's canonical tag. The webhook's
        //    singular `model` reproduces the exact `strapi:<type>` string the
        //    fetch emitted, so there's no plural/singular bridge to maintain.
        const dataTags = [`strapi:${model}`];
        for (const tag of dataTags) {
            revalidateTag(tag, { expire: 0 });
            console.log(`🏷️  [Revalidate] Tag invalidated: ${tag}`);
        }

        // 2) Route cache.
        if (model === "page") {
            // The one generic (root-level) page rule: home → "/", else "/<slug>".
            const slug = (entry.slug ?? "").trim().replace(/^\/+|\/+$/g, "");

            if (!slug) {
                // No slug to resolve — the tag above already refreshed the data;
                // nudge sitewide so home/listings pick the change up.
                console.warn("⚠️  [Revalidate] page event without slug — sitewide nudge");
                revalidatePath("/", "layout");
                const durationMs = Date.now() - startTime;
                return NextResponse.json({
                    revalidated: true,
                    scope: "page-noslug",
                    tags: dataTags,
                    event,
                    model,
                    durationMs,
                });
            }

            const href = slug === "home" ? "/" : `/${slug}`;

            // Slugs are localized, so resolve the path for the EDITED locale only.
            // If the locale is missing/unknown, fall back to all locales (the tag
            // above already cleared data for every locale regardless of this).
            //
            // Non-home slugs are served by [locale]/[slug]. These revalidatePath
            // calls nudge the concrete URL; if a future edit shows the dynamic
            // route needs the pattern form instead, use
            // revalidatePath("/[locale]/[slug]", "page") — confirm with a real edit.
            const payloadLocale = (entry.locale ?? "").trim().toLowerCase();
            const targetLocales: readonly Locale[] = (routing.locales as readonly string[]).includes(payloadLocale) ? [payloadLocale as Locale] : routing.locales;

            const paths = targetLocales.map((locale) => getPathname({ href, locale }));
            for (const p of paths) {
                revalidatePath(p);
                console.log(`🎯 [Revalidate] Path revalidated: ${p}`);
            }

            const durationMs = Date.now() - startTime;
            console.log(`✅ [Revalidate] Done (page, slug='${slug}') in ${durationMs}ms`);
            return NextResponse.json({
                revalidated: true,
                scope: "page",
                slug,
                paths,
                tags: dataTags,
                event,
                model,
                durationMs,
            });
        }

        if (SITEWIDE_MODELS.has(model)) {
            // Sitewide chrome (footer, nav, SEO defaults) — regenerate the layout.
            console.log(`🌐 [Revalidate] ${model} — sitewide layout revalidation`);
            revalidatePath("/", "layout");
            const durationMs = Date.now() - startTime;
            console.log(`✅ [Revalidate] Done (sitewide) in ${durationMs}ms`);
            return NextResponse.json({
                revalidated: true,
                scope: "sitewide",
                tags: dataTags,
                event,
                model,
                durationMs,
            });
        }

        // Registry-driven routed collections (e.g. event → /events/<slug>). The
        // path logic is GENERIC: look the model up in ROUTED_COLLECTIONS, resolve
        // `${prefix}/${slug}` and nudge it per locale (mirrors the `page` branch).
        // Adding a routed collection = one line in routed-collections.ts, ZERO
        // edits here. The tag invalidation above still stands.
        const routed = ROUTED_COLLECTIONS[model];
        if (routed) {
            const slug = (entry.slug ?? "").trim().replace(/^\/+|\/+$/g, "");

            if (!slug) {
                // No slug to resolve — the tag already refreshed the data; pages
                // that read it regenerate on next visit. Nothing to path-nudge.
                console.warn(`⚠️  [Revalidate] ${model} (routed) event without slug — tag-only`);
                const durationMs = Date.now() - startTime;
                console.log(`✅ [Revalidate] Done (routed ${model}, no slug → tag-only) in ${durationMs}ms`);
                return NextResponse.json({
                    revalidated: true,
                    scope: "routed-noslug",
                    tags: dataTags,
                    event,
                    model,
                    durationMs,
                });
            }

            const href = `${routed.prefix}/${slug}`;

            // Slugs are localized → resolve the EDITED locale only; unknown/missing
            // locale falls back to all (the tag above cleared data for every locale).
            const payloadLocale = (entry.locale ?? "").trim().toLowerCase();
            const targetLocales: readonly Locale[] = (routing.locales as readonly string[]).includes(payloadLocale) ? [payloadLocale as Locale] : routing.locales;

            console.log(`🧭 [Revalidate] ${model} — routed collection (prefix='${routed.prefix}', slug='${slug}')`);
            const paths = targetLocales.map((locale) => getPathname({ href, locale }));
            for (const p of paths) {
                revalidatePath(p);
                console.log(`🎯 [Revalidate] Path revalidated: ${p}`);
            }

            const durationMs = Date.now() - startTime;
            console.log(`✅ [Revalidate] Done (routed ${model}, slug='${slug}') in ${durationMs}ms`);
            return NextResponse.json({
                revalidated: true,
                scope: "routed",
                model,
                slug,
                prefix: routed.prefix,
                paths,
                tags: dataTags,
                event,
                durationMs,
            });
        }

        // Default: TAG-ONLY. The tag above already invalidated the data AND the
        // full-route cache of every page that read it, so those pages regenerate on
        // next visit — no whole-site path nudge needed. Safe + efficient at scale.
        // (A model with its OWN routed pages belongs in routed-collections.ts — the
        // branch above resolves it generically; no per-collection code goes here.)
        console.log(`🏷️  [Revalidate] ${model} — tag-only (pages regenerate via tag)`);
        const durationMs = Date.now() - startTime;
        console.log(`✅ [Revalidate] Done (tag-only) in ${durationMs}ms`);
        return NextResponse.json({
            revalidated: true,
            scope: "tag-only",
            tags: dataTags,
            event,
            model,
            durationMs,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        console.error(`❌ [Revalidate] Failed: ${message}`);
        return NextResponse.json({ revalidated: false, error: message }, { status: 500 });
    }
}
