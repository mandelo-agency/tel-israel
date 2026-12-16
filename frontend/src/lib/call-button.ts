import type { CallButtonData } from "@/components/organisms/CallButton/propTypes";
import { strapiFetch } from "@/lib/strapi";

/** Floating call button content. Null when it's missing or the CMS can't be reached, so the page still renders. */
export async function getCallButton(): Promise<CallButtonData | null> {
    try {
        const res = await strapiFetch<CallButtonData | null>("/call-button", {
            type: "call-button",
            populate: { avatar: { fields: ["url", "alternativeText", "width", "height"] } },
        });
        return res.data ?? null;
    } catch (err) {
        console.error("[call-button]", err instanceof Error ? err.message : err);
        return null;
    }
}
