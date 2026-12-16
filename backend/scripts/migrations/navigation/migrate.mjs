#!/usr/bin/env node
/**
 * Fills the "Navigation" single type with the design's content (Home.dc.html).
 * Convention and options: ../_lib/README.md
 *
 *   node scripts/migrations/navigation/migrate.mjs --url=<cms url>           # dry run
 *   node scripts/migrations/navigation/migrate.mjs --url=<cms url> --apply   # write + read back
 *
 * Most links are "#" in the design: the paths below are starting points the editor can change.
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateSingleType, run } from "../_lib/strapi-migration.mjs";

// Media key -> file in ./assets (also its unique Media Library name) and alt text.
const media = (file, alt) => ({ file, name: file, alt });
const MEDIA = {
    logo: media("navigation-logo-samen-duurzaam.svg", "Samen Duurzaam"),
    aquathermie: media("navigation-installatie-aquathermie.png", "Aquathermie"),
    warmtepompen: media("navigation-installatie-warmtepompen.png", "Warmtepompen"),
    boilers: media("navigation-installatie-boilers.png", "Boilers"),
    airconditioning: media("navigation-installatie-airconditioning.png", "Airconditioning"),
    projectontwikkelaars: media("navigation-voor-wie-projectontwikkelaars.jpg", "Projectontwikkelaars en vastgoedbeheerders"),
    woningcorporaties: media("navigation-voor-wie-woningcorporaties.jpg", "Woningcorporaties en VvE’s"),
    aannemers: media("navigation-voor-wie-aannemers.jpg", "Aannemers en architecten"),
    huiseigenaren: media("navigation-voor-wie-huiseigenaren.jpg", "Huiseigenaren en grondbezitters"),
};

// Content with a media key where a file goes; `content(pick)` swaps each key for pick(key).
const content = (pick) => ({
    logo: pick("logo"),
    items: [
        {
            __component: "navigation.dropdown",
            label: "Installaties",
            cardStyle: "Product",
            cards: [
                { title: "Aquathermie", url: "/installaties/aquathermie", image: pick("aquathermie"), tag: null },
                { title: "Warmtepompen", url: "/installaties/warmtepompen", image: pick("warmtepompen"), tag: null },
                { title: "Boilers", url: "/installaties/boilers", image: pick("boilers"), tag: null },
                { title: "Airconditioning", url: "/installaties/airconditioning", image: pick("airconditioning"), tag: null },
            ],
        },
        {
            __component: "navigation.dropdown",
            label: "Voor wie",
            cardStyle: "Photo",
            cards: [
                { title: "Projectontwikkelaars en\nvastgoedbeheerders", url: "/voor-wie/projectontwikkelaars", image: pick("projectontwikkelaars"), tag: "Zakelijk" },
                { title: "Woningcorporaties\nen VvE’s", url: "/voor-wie/woningcorporaties", image: pick("woningcorporaties"), tag: "Zakelijk" },
                { title: "Aannemers en\narchitecten", url: "/voor-wie/aannemers", image: pick("aannemers"), tag: "Zakelijk" },
                { title: "Huiseigenaren en\ngrondbezitters", url: "/voor-wie/particulieren", image: pick("huiseigenaren"), tag: "Particulier" },
            ],
        },
        { __component: "shared.link", label: "Projecten", url: "/projecten", openInNewTab: false },
        { __component: "shared.link", label: "Blog", url: "/blog", openInNewTab: false },
        { __component: "shared.link", label: "Samen Duurzaam", url: "/over-ons", openInNewTab: false },
    ],
    secondaryButton: { label: "Werken bij", url: "/werken-bij", openInNewTab: false },
    primaryButton: { label: "Offerte aanvragen", url: "/contact", openInNewTab: false },
});

const link = (l) => l && { label: l.label, url: l.url, openInNewTab: l.openInNewTab };

run(() =>
    migrateSingleType({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/navigation",
        populate: [
            "populate[logo]=true",
            "populate[secondaryButton]=true",
            "populate[primaryButton]=true",
            "populate[items][on][shared.link]=true",
            "populate[items][on][navigation.dropdown][populate][cards][populate][image]=true",
        ].join("&"),
        media: MEDIA,
        data: (files) => content((key) => files[key].id),
        summarize: (e) =>
            e && {
                logo: e.logo?.name ?? null,
                items: (e.items || []).map((i) =>
                    i.__component === "navigation.dropdown"
                        ? {
                              __component: i.__component,
                              label: i.label,
                              cardStyle: i.cardStyle,
                              cards: (i.cards || []).map((c) => ({ title: c.title, url: c.url, image: c.image?.name ?? null, tag: c.tag ?? null })),
                          }
                        : { __component: i.__component, ...link(i) },
                ),
                secondaryButton: link(e.secondaryButton),
                primaryButton: link(e.primaryButton),
            },
        expected: content((key) => MEDIA[key].name),
    }),
);
