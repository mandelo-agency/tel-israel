import type { NavigationData, SharedLink } from "@/components/organisms/Navigation/propTypes";
import { strapiFetch } from "@/lib/strapi";

const POPULATE = {
    logo: true,
    secondaryButton: true,
    primaryButton: true,
    items: {
        on: {
            "shared.link": true,
            "navigation.dropdown": { populate: { cards: { populate: { image: true } } } },
        },
    },
};

/** The site navigation (Dutch only). Null when the CMS can't be reached, so pages still render. */
export async function getNavigation(): Promise<NavigationData | null> {
    try {
        const { data } = await strapiFetch<NavigationData | null>("/navigation", { type: "navigation", populate: POPULATE });
        return data ?? null;
    } catch {
        return null;
    }
}

/** href / target / rel for a shared.link, for AtomLink or AtomButton. */
export function sharedLinkProps(link: SharedLink) {
    return link.openInNewTab ? { href: link.url, target: "_blank", rel: "noopener noreferrer" } : { href: link.url };
}
