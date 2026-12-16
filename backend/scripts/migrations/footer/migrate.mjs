#!/usr/bin/env node
/**
 * Fills the "Footer" single type with the design's content (Home.dc.html).
 * Convention and options: ../_lib/README.md
 *
 *   node scripts/migrations/footer/migrate.mjs --url=<cms url>           # dry run
 *   node scripts/migrations/footer/migrate.mjs --url=<cms url> --apply   # write + read back
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateSingleType, run } from "../_lib/strapi-migration.mjs";

const CONTENT = {
    address: "Plantageweg 8,\n3833 AZ Leusden",
    phone: "<leeg>",
    email: "<leeg>",
    // The design links both to "#": the editor fills in the real profile URLs.
    socialLinks: [
        { platform: "facebook", url: "#" },
        { platform: "linkedin", url: "#" },
    ],
    linkColumns: [
        {
            heading: "Ontdek",
            links: [
                { label: "Projecten", url: "/projecten", openInNewTab: false },
                { label: "Blog", url: "/blog", openInNewTab: false },
                { label: "Over ons", url: "/over-ons", openInNewTab: false },
                { label: "Werken bij", url: "/werken-bij", openInNewTab: false },
                { label: "Contact", url: "/contact", openInNewTab: false },
            ],
        },
        {
            heading: "Installaties",
            links: [
                { label: "Aquathermie", url: "/aquathermie", openInNewTab: false },
                { label: "Warmtepomp", url: "/warmtepomp", openInNewTab: false },
                { label: "Boilers", url: "/boilers", openInNewTab: false },
                { label: "Airconditioning", url: "/airconditioning", openInNewTab: false },
                { label: "(WTW) installaties", url: "/wtw-installaties", openInNewTab: false },
                { label: "Merken & Certificering", url: "/merken-en-certificering", openInNewTab: false },
            ],
        },
    ],
    vacancyCard: {
        title: "Werkt u graag met\ndeze techniek?",
        link: { label: "Bekijk onze vacatures", url: "/werken-bij", openInNewTab: false },
    },
    copyrightName: "Samen Duurzaam BV",
    legalLinks: [
        { label: "Algemene voorwaarden", url: "/algemene-voorwaarden", openInNewTab: false },
        { label: "Privacy Statement", url: "/privacy-statement", openInNewTab: false },
        { label: "Cookiesbeleid", url: "/cookiesbeleid", openInNewTab: false },
    ],
};

const MEDIA = {
    logo: { file: "footer-logo-samen-duurzaam.svg", name: "footer-logo-samen-duurzaam.svg", alt: "Samen Duurzaam" },
    certTechniekNederland: { file: "footer-cert-techniek-nederland.svg", name: "footer-cert-techniek-nederland.svg", alt: "Techniek Nederland" },
    certInstallQ: { file: "footer-cert-installq.svg", name: "footer-cert-installq.svg", alt: "InstallQ" },
    vacancy: { file: "footer-vacancy-pand.jpg", name: "footer-vacancy-pand.jpg", alt: "Luchtfoto van het pand van Samen Duurzaam" },
};

const link = (l) => l && { label: l.label, url: l.url, openInNewTab: l.openInNewTab };

/** Same shape for the API entry and the expected content: no ids, media by file name. */
const shape = (e) => ({
    address: e.address,
    phone: e.phone,
    email: e.email,
    socialLinks: (e.socialLinks ?? []).map(({ platform, url }) => ({ platform, url })),
    linkColumns: (e.linkColumns ?? []).map((c) => ({ heading: c.heading, links: (c.links ?? []).map(link) })),
    vacancyCard: e.vacancyCard && {
        title: e.vacancyCard.title,
        link: link(e.vacancyCard.link),
        image: e.vacancyCard.image?.name ?? null,
    },
    copyrightName: e.copyrightName,
    legalLinks: (e.legalLinks ?? []).map(link),
    logo: e.logo?.name ?? null,
    certificationLogos: (e.certificationLogos ?? []).map((f) => f.name),
});

run(() =>
    migrateSingleType({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/footer",
        populate: [
            "populate[logo]=true",
            "populate[socialLinks]=true",
            "populate[linkColumns][populate][links]=true",
            "populate[vacancyCard][populate][image]=true",
            "populate[vacancyCard][populate][link]=true",
            "populate[certificationLogos]=true",
            "populate[legalLinks]=true",
        ].join("&"),
        media: MEDIA,
        data: (media) => ({
            ...CONTENT,
            vacancyCard: { ...CONTENT.vacancyCard, image: media.vacancy.id },
            logo: media.logo.id,
            certificationLogos: [media.certTechniekNederland.id, media.certInstallQ.id],
        }),
        summarize: (e) => e && shape(e),
        expected: shape({
            ...CONTENT,
            vacancyCard: { ...CONTENT.vacancyCard, image: { name: MEDIA.vacancy.name } },
            logo: { name: MEDIA.logo.name },
            certificationLogos: [{ name: MEDIA.certTechniekNederland.name }, { name: MEDIA.certInstallQ.name }],
        }),
    }),
);
