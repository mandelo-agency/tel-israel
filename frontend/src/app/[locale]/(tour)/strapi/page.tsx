import { TourStep } from "@/components/TourStep";
import { getStep } from "@/lib/tour-steps";
import { strapiFetch } from "@/lib/strapi";
import type { Page as PageType, HeroBlock } from "@/types/strapi";
import type { StrapiDemoData } from "@/components/tour-demos/StrapiDemo";
import { notFound } from "next/navigation";

// Live fetch for the StrapiDemo. Same shape as app/[locale]/page.tsx's getHome
// (typed call + try/catch + log-loudly-then-fallback). The demo renders whatever
// this returns — real heading on success, friendly fallback on error.
async function getStrapiDemoData(locale: string): Promise<StrapiDemoData> {
    try {
        const res = await strapiFetch<PageType[]>("/pages", {
            type: "page",
            locale,
            filters: { slug: { $eq: "home" } },
            populate: { blocks: { populate: "*" } },
        });
        const home = res.data[0];
        const hero = home?.blocks?.find((b): b is HeroBlock => b.__component === "sections.hero");
        if (!hero) return { ok: false, error: "No hero block on the home page." };
        return { ok: true, heading: hero.heading, subheading: hero.subheading ?? null };
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error(`❌ [getStrapiDemo] Strapi fetch failed for locale "${locale}":`, msg);
        return { ok: false, error: msg };
    }
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    const s = getStep("strapi");
    if (!s) notFound();
    const demoData = await getStrapiDemoData(locale);
    return <TourStep step={s} demoData={demoData} />;
}
