import type { FooterData } from "@/components/organisms/Footer/propTypes";
import { strapiFetch } from "./strapi";

/** The site footer (single type `footer`). NL only, so no locale. Null when it can't be read. */
export async function getFooter(): Promise<FooterData | null> {
    try {
        const res = await strapiFetch<FooterData>("/footer", {
            type: "footer",
            populate: {
                logo: true,
                socialLinks: true,
                linkColumns: { populate: { links: true } },
                vacancyCard: { populate: { image: true, link: true } },
                certificationLogos: true,
                legalLinks: true,
            },
        });
        return res.data ?? null;
    } catch (err) {
        console.error(err);
        return null;
    }
}
