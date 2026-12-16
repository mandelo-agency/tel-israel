import type { Metadata } from "next";
import { BadgeCheck, Sparkles, Database } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Badge } from "@/components/ui/badge";
import { strapiFetch, getStrapiURL } from "@/lib/strapi";
import { buildPageMetadata, getGlobal } from "@/lib/seo";
import { RichText } from "@/components/blocks/RichText";
import type { Page, HeroBlock } from "@/types/strapi";

// One fetch (seo + blocks). generateMetadata and the page share the same URL,
// so Next dedupes it to a single request.
async function getHome(locale: string): Promise<Page | null> {
    try {
        const res = await strapiFetch<Page[]>("/pages", {
            locale,
            type: "page",
            filters: { slug: { $eq: "home" } },
            populate: {
                seo: { populate: ["ogImage"] },
                blocks: { populate: "*" },
            },
        });
        return res.data[0] ?? null;
    } catch (err) {
        // A failed read on a FRESH clone is EXPECTED, not a code bug: no Public-role
        // permissions yet (403) or no/invalid STRAPI_API_TOKEN yet (401). We log it
        // as a WARNING, not an error, so it doesn't trip Next's red "Issues" badge
        // and scare a new developer on first boot. The message says it's expected and
        // points at the fix. (A genuine outage — ECONNREFUSED, 500 — still surfaces
        // here; check the status in the message.) Returning null lets the page render
        // its placeholder instead of crashing the route.
        const message = err instanceof Error ? err.message : String(err);
        console.warn(
            `⚠️ [getHome] No content for locale "${locale}" (${message}). ` +
                `Expected on a fresh clone — grant the Public role find/findOne or set a valid ` +
                `STRAPI_API_TOKEN, then publish a home page. See /setup/local.`
        );
        return null;
    }
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const [page, global] = await Promise.all([getHome(locale), getGlobal(locale)]);
    return buildPageMetadata(page?.seo, locale, "/", global);
}

// Hardcoded chrome — the "what's inside" checklist. Per-project: edit freely.
const features = ["i18n — next-intl, nl + en", "Smooth scroll — Lenis + ScrollTrigger", "Scroll animations — useScrollAnimations", "Page transitions — auto fade per link", "shadcn/ui + shadcnblocks", "Strapi 5 — typed CMS"];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const page = await getHome(locale);

    // Headline + intro are pulled from Strapi (the home Page's Hero block) — this
    // page is a live demo of the CMS connection. The badge, feature list and tour
    // button are hardcoded boilerplate chrome. Fallbacks keep a fresh clone (empty
    // CMS) rendering sensibly until content is added.
    const hero = page?.blocks?.find((b): b is HeroBlock => b.__component === "sections.hero");
    const heading = hero?.heading ?? "Strapi + Next boilerplate";
    const intro = hero?.subheading ?? "This placeholder is where your homepage goes. Before you replace it, take the tour — it walks through everything that's already wired up, using the page transitions themselves.";

    // The Hero is the single Strapi-driven block. Its image + rich-text `content`
    // (plus heading/subheading) are surfaced in a compact "from Strapi" card below
    // the buttons, so everything a user fills shows up. Local image URLs (/uploads/…)
    // get absolutised; Spaces URLs are already absolute and pass through. The card
    // only renders once a Hero exists (skipped on a fresh/empty clone).
    const heroImage = hero?.image ?? null;
    const heroImageURL = heroImage ? (heroImage.url.startsWith("http") ? heroImage.url : getStrapiURL(heroImage.url)) : null;
    const heroContent = hero?.content ?? null;

    return (
        <main data-bg="#ffffff" className="bg-white text-neutral-900">
            <section className="relative flex min-h-svh flex-col overflow-hidden">
                <picture className="pointer-events-none absolute inset-0 z-0 block">
                    <img src="/img/shadow-overlay.png" alt="" aria-hidden className="h-full w-full object-cover object-top" />
                </picture>

                <div className="relative z-10 container flex flex-1 flex-col items-center justify-center gap-8 py-16 text-center">
                    <div className="flex flex-col items-center gap-5">
                        <Badge variant="outline" className="w-fit rounded-full bg-background/70 px-4 py-1 text-sm">
                            Strapi + Next starter
                        </Badge>
                        {/* Strapi-driven headline */}
                        <h1 className="text-center">{heading}</h1>
                        {/* Strapi-driven intro */}
                        <p className="max-w-md text-muted-foreground">{intro}</p>
                    </div>

                    <div className="flex w-full max-w-lg items-center gap-4">
                        <span className="h-px w-full bg-muted-foreground/20" />
                        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground whitespace-nowrap">What&apos;s inside</p>
                        <span className="h-px w-full bg-muted-foreground/20" />
                    </div>

                    <ul className="grid grid-cols-1 gap-x-10 gap-y-3 text-left sm:grid-cols-2">
                        {features.map((item) => (
                            <li key={item} className="flex items-center gap-2">
                                <BadgeCheck className="size-4 shrink-0 text-primary" />
                                <p className="text-foreground">{item}</p>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                        <Link
                            href="/fonts"
                            data-bg="#000000"
                            className="inline-flex w-fit items-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-amber-300"
                        >
                            <Sparkles className="size-4" /> Tour the framework
                        </Link>
                        <Link
                            href="/setup"
                            data-bg="#0a0a0a"
                            className="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:text-neutral-900"
                        >
                            Set up your project
                        </Link>
                    </div>

                    {/* "Live from Strapi" card — holds EVERYTHING the single Hero block returns
                        (image + heading + subheading + rich text). The provenance label is built
                        INTO the card as a violet header strip — reads as "this box = Strapi
                        content" at every screen size, no floating doodle. Renders once a Hero
                        exists; skipped on a fresh clone. */}
                    {hero ? (
                        <div className="mt-8 w-full max-w-md overflow-hidden rounded-2xl border border-[#4945FF]/25 bg-white text-left shadow-[0_8px_30px_-12px_rgba(73,69,255,0.35)]">
                            {/* header strip — the integrated "from Strapi" signal */}
                            <div className="flex items-center gap-2 bg-[#4945FF] px-4 py-2">
                                <Database className="size-3.5 text-white" />
                                <span className="text-xs font-semibold tracking-wide text-white">Live from Strapi</span>
                                <span className="ml-auto flex items-center gap-1.5 text-[0.65rem] font-medium text-white/70">
                                    <span className="relative flex size-1.5">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-white/80" />
                                        <span className="relative inline-flex size-1.5 rounded-full bg-white" />
                                    </span>
                                    connected
                                </span>
                            </div>

                            {/* card body — the actual CMS content */}
                            <div className="flex items-start gap-4 p-5">
                                {heroImageURL ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img
                                        src={heroImageURL}
                                        alt={heroImage?.alternativeText ?? ""}
                                        className="size-12 shrink-0 rounded-full object-cover ring-1 ring-neutral-200"
                                    />
                                ) : null}
                                <div className="flex min-w-0 flex-col gap-1">
                                    {hero.heading ? <p className="text-sm font-medium leading-snug text-neutral-900">{hero.heading}</p> : null}
                                    {hero.subheading ? <p className="text-xs leading-relaxed text-neutral-500">{hero.subheading}</p> : null}
                                    {heroContent ? (
                                        <div className="mt-1 text-xs text-neutral-600 [&_p]:mb-1 [&_p]:leading-relaxed [&_strong]:font-semibold [&_strong]:text-neutral-900 [&_em]:italic [&_a]:underline">
                                            <RichText content={heroContent} bare />
                                        </div>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            </section>
        </main>
    );
}
