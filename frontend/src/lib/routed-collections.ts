/**
 * Routed-collection registry — the SINGLE source the revalidate webhook reads to
 * resolve a routed collection's URL path. A "routed collection" is one that has
 * its own pages at `${prefix}/${slug}` (e.g. an event at /events/<slug>, a case
 * study at /case-studies/<slug>).
 *
 * `page` is NOT listed here — root-level pages (home → "/", else "/<slug>") are
 * handled by the webhook's generic root rule, and rendered by
 * app/[locale]/[slug]/page.tsx.
 *
 * ── Adding a routed collection (3 steps, ~5 min) ───────────────────────────────
 *   1. Add ONE line here:  "case-study": { prefix: "/case-studies" }
 *      (key = the content type's Strapi `singularName`; prefix = its URL base.)
 *   2. Add a route file:   app/[locale]/case-studies/[slug]/page.tsx
 *      (copy app/[locale]/[slug]/page.tsx, swap type "page" → "case-study" and
 *       point the fetch path at the collection, e.g. "/case-studies".)
 *   3. Add the type:        a CaseStudy interface in types/strapi.ts (mirror Page).
 *   The webhook needs ZERO edits — it reads this registry to resolve the path.
 * ───────────────────────────────────────────────────────────────────────────────
 *
 * Keys are the content type's Strapi `singularName` — the exact string passed as
 * `type` to strapiFetch AND received as the webhook's `model`. No pluralization
 * anywhere (strapi-fetch law), so the key can never drift from the tag.
 *
 * Empty by default — the boilerplate ships with only root-level `page` routing.
 * Each project adds its own routed collections above.
 */
export const ROUTED_COLLECTIONS: Record<string, { prefix: string }> = {
    // "case-study": { prefix: "/case-studies" },   // ← example; uncomment + adapt
};
