"use client";

// frontend/src/components/tour-demos/StrapiDemo.tsx
//
// No GSAP, no exception needed — pure presentational component.
// The actual fetch happens server-side in the strapi tour page; this
// component just renders the request shape next to what the response
// turned into. "One typed call, one component renders the result."
//
// Pedagogically: the LEFT column is what a developer writes. The RIGHT
// column is what shows up on the page. The arrow is the boilerplate.

import { Link } from "@/i18n/navigation";
import { ArrowRight } from "lucide-react";

export interface StrapiDemoData {
    ok: boolean;
    /** When ok: the actual hero heading from Strapi. */
    heading?: string;
    /** When ok: the actual hero subheading from Strapi (may be absent). */
    subheading?: string | null;
    /** When !ok: the human-readable error message (network, 401, 403, etc.). */
    error?: string;
}

interface StrapiDemoProps {
    data?: StrapiDemoData;
}

const REQUEST_CODE = `// app/[locale]/page.tsx — the actual home page fetch
const res = await strapiFetch<Page[]>("/pages", {
  type: "page",
  locale,
  filters: { slug: { $eq: "home" } },
  populate: {
    seo: { populate: ["ogImage"] },
    blocks: { populate: "*" },
  },
});
const home = res.data[0] ?? null;`;

export function StrapiDemo({ data }: StrapiDemoProps) {
    return (
        <div className="w-full max-w-xl rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-left">
            <p className="mb-5 text-sm text-muted-foreground">
                <span className="font-mono text-xs uppercase tracking-widest">Demo — </span>
                the request your home page makes, and what it turned into. This is a real fetch — what you see on the right is live from your Strapi.
            </p>

            <div className="flex flex-col gap-3">
                {/* TOP — the request */}
                <div className="flex flex-col">
                    <span className="mb-2 font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500">
                        Request
                    </span>
                    <pre className="overflow-x-auto rounded-lg bg-black/90 p-4">
                        <code className="font-mono text-[0.7rem] leading-relaxed text-white/85 whitespace-pre">{REQUEST_CODE}</code>
                    </pre>
                </div>

                {/* ARROW — the boilerplate IS this arrow */}
                <div className="flex items-center justify-center py-1">
                    <span className="font-mono text-2xl text-neutral-400" aria-hidden>
                        ↓
                    </span>
                </div>

                {/* BOTTOM — what the response turned into */}
                <div className="flex flex-col">
                    <span className="mb-2 font-mono text-[0.65rem] uppercase tracking-widest text-neutral-500">
                        Rendered
                    </span>
                    {data?.ok ? (
                        <div className="flex flex-col gap-2 rounded-lg border border-neutral-200 bg-white p-4">
                            <span className="text-lg font-semibold leading-tight text-neutral-900">
                                {data.heading ?? <span className="text-neutral-400">(no heading)</span>}
                            </span>
                            {data.subheading ? (
                                <span className="text-sm text-neutral-600">{data.subheading}</span>
                            ) : (
                                <span className="text-xs italic text-neutral-400">(no subheading set)</span>
                            )}
                        </div>
                    ) : (
                        <div className="flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                            <span className="font-mono text-[0.65rem] uppercase tracking-widest text-amber-700">
                                Fallback
                            </span>
                            <span className="text-sm text-amber-900">
                                Strapi didn&apos;t return a hero — so this is showing placeholder content. On a fresh clone that&apos;s expected: the read is blocked until you set up permissions. Here&apos;s the fix:
                            </span>
                            <ol className="flex flex-col gap-1.5 text-sm text-amber-900">
                                <li><span className="font-mono text-xs text-amber-700">1.</span> In Strapi admin, grant the <strong>Public</strong> role <code className="font-mono text-xs">find</code> + <code className="font-mono text-xs">findOne</code> on <strong>Page</strong> (and <strong>Global</strong>).</li>
                                <li><span className="font-mono text-xs text-amber-700">2.</span> If you set <code className="font-mono text-xs">STRAPI_API_TOKEN</code>, make sure it was minted in <em>this</em> database (a stale token gives a 401).</li>
                                <li><span className="font-mono text-xs text-amber-700">3.</span> Create + publish a <strong>Page</strong> with slug <code className="font-mono text-xs">home</code>.</li>
                            </ol>
                            <Link
                                href="/setup/local"
                                data-bg="#0a0a0a"
                                className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-amber-500 px-4 py-2 text-xs font-semibold text-white no-underline transition-colors hover:bg-amber-600"
                            >
                                Walk me through it — Phase 01 <ArrowRight className="size-3.5" />
                            </Link>
                            {data?.error ? (
                                <span className="font-mono text-[0.65rem] text-amber-700/80">{data.error}</span>
                            ) : null}
                        </div>
                    )}
                </div>
            </div>

            <p className="mt-4 text-[0.7rem] text-muted-foreground">
                <span className="font-mono uppercase tracking-widest">Note — </span>
                cache revalidation happens automatically via the <code className="font-mono">type</code> tag — when you edit the page in Strapi, the webhook fires and this read updates on the next reload. No redeploy.
            </p>
        </div>
    );
}
