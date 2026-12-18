import { landingFallback, type LandingContent, type SectionHeading } from "@/content/tel-israel-boek";
import { getStrapiMediaUrl, strapiFetch, type StrapiMedia } from "./strapi";

// Strapi-vorm van het single type `tel-israel-landing` (zie backend/src/api/tel-israel-landing).
type RawMedia = Pick<StrapiMedia, "url" | "alternativeText"> | null | undefined;
type RawHeading = { eyebrow?: string | null; heading?: string | null } | null | undefined;
type RawLanding = {
    metaDescription?: string | null;
    title?: string | null;
    subtitle?: string | null;
    heroText?: string | null;
    heroImage?: RawMedia;
    heroButtonLabel?: string | null;
    intro?: string | null;
    body?: string | null;
    overviewHeading?: RawHeading;
    benefits?: { title: string; text?: string | null }[];
    figureImage?: RawMedia;
    videosHeading?: RawHeading;
    videos?: { eyebrow?: string | null; headline: string; caption?: string | null; poster?: RawMedia; vimeoId?: string | null; facebookUrl?: string | null }[];
    reviewsHeading?: RawHeading;
    reviews?: { quote: string; by: string }[];
    examplesHeading?: RawHeading;
    examples?: { image?: RawMedia }[];
    specsHeading?: RawHeading;
    specs?: { label: string; value: string }[];
    hardcoverPrice?: number | null;
    softcoverPrice?: number | null;
    shippingCost?: number | null;
    orderHeading?: RawHeading;
    coverImage?: RawMedia;
    ctaEyebrow?: string | null;
    ctaTitle?: string | null;
    ctaTitleHighlight?: string | null;
    ctaText?: string | null;
    ctaButtonLabel?: string | null;
    travelLabel?: string | null;
    travelUrl?: string | null;
    contactHeading?: RawHeading;
    contactEmail?: string | null;
    contactPhone?: string | null;
};

const POPULATE = {
    overviewHeading: true,
    benefits: true,
    videosHeading: true,
    videos: { populate: ["poster"] },
    reviewsHeading: true,
    reviews: true,
    examplesHeading: true,
    examples: { populate: ["image"] },
    specsHeading: true,
    specs: true,
    orderHeading: true,
    contactHeading: true,
    heroImage: true,
    figureImage: true,
    coverImage: true,
};

// Beeld uit Strapi als dat er is, anders het beeld uit de repo. Zo kan de site live gaan voordat alle beelden geüpload zijn.
function image(media: RawMedia, fallback: string): string {
    return media?.url ? getStrapiMediaUrl(media.url) : fallback;
}

function heading(raw: RawHeading, fallback: SectionHeading): SectionHeading {
    if (!raw) return fallback;
    return { eyebrow: raw.eyebrow ?? "", heading: raw.heading ?? fallback.heading };
}

function fromStrapi(raw: RawLanding): LandingContent {
    const fb = landingFallback;
    return {
        metaDescription: raw.metaDescription ?? "",
        title: raw.title ?? fb.title,
        subtitle: raw.subtitle ?? "",
        heroText: raw.heroText ?? "",
        heroImage: image(raw.heroImage, fb.heroImage),
        heroButtonLabel: raw.heroButtonLabel ?? "",

        intro: raw.intro ?? "",
        body: raw.body ?? "",
        overviewHeading: heading(raw.overviewHeading, fb.overviewHeading),
        benefits: (raw.benefits ?? []).map((b) => ({ title: b.title, text: b.text ?? "" })),
        figureImage: image(raw.figureImage, fb.figureImage),

        videosHeading: heading(raw.videosHeading, fb.videosHeading),
        videos: (raw.videos ?? [])
            .filter((v) => v.vimeoId || v.facebookUrl)
            .map((v, i) => ({
                eyebrow: v.eyebrow ?? "",
                headline: v.headline,
                caption: v.caption ?? "",
                // Per positie terugvallen op het beeld uit de repo.
                poster: image(v.poster, fb.videos[i]?.poster ?? ""),
                ...(v.vimeoId ? { vimeoId: v.vimeoId } : { facebookUrl: v.facebookUrl ?? "" }),
            })),

        reviewsHeading: heading(raw.reviewsHeading, fb.reviewsHeading),
        reviews: (raw.reviews ?? []).map((r) => ({ quote: r.quote, by: r.by })),

        examplesHeading: heading(raw.examplesHeading, fb.examplesHeading),
        examples: (raw.examples ?? []).map((e, i) => ({ image: image(e.image, fb.examples[i]?.image ?? "") })).filter((e) => e.image),

        specsHeading: heading(raw.specsHeading, fb.specsHeading),
        specs: (raw.specs ?? []).map((s) => ({ label: s.label, value: s.value })),

        prices: {
            hardcover: raw.hardcoverPrice ?? fb.prices.hardcover,
            softcover: raw.softcoverPrice ?? fb.prices.softcover,
            shipping: raw.shippingCost ?? fb.prices.shipping,
        },
        orderHeading: heading(raw.orderHeading, fb.orderHeading),
        coverImage: image(raw.coverImage, fb.coverImage),

        cta: {
            eyebrow: raw.ctaEyebrow ?? "",
            title: raw.ctaTitle ?? "",
            highlight: raw.ctaTitleHighlight ?? "",
            text: raw.ctaText ?? "",
            buttonLabel: raw.ctaButtonLabel ?? "",
        },
        travel: { label: raw.travelLabel ?? "", href: raw.travelUrl ?? "" },
        contact: {
            heading: heading(raw.contactHeading, fb.contact.heading),
            email: raw.contactEmail ?? "",
            phone: raw.contactPhone ?? "",
        },
    };
}

/**
 * De Tel Israël-landingspagina uit Strapi. Null als Strapi niet te lezen is of het single type leeg is;
 * de aanroeper valt dan terug op `landingFallback`. Caching en herladen gaan via de tag `strapi:tel-israel-landing`.
 */
export async function getLanding(): Promise<LandingContent | null> {
    try {
        const res = await strapiFetch<RawLanding | null>("/tel-israel-landing", {
            type: "tel-israel-landing",
            populate: POPULATE,
        });
        if (!res.data) {
            console.warn("[tel-israel-landing] geen entry in Strapi, terugval op de repo-tekst.");
            return null;
        }
        return fromStrapi(res.data);
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        console.warn(`[tel-israel-landing] Strapi niet te lezen (${message}), terugval op de repo-tekst.`);
        return null;
    }
}
