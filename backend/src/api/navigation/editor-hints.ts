import type { EditorHints } from "../../utils/editor-hints";

/**
 * Dutch hints shown under each field of "Navigation" and its components in the admin.
 * `shared.link` is reused by other features: its hints stay generic.
 */
export const navigationHints: EditorHints = {
    "api::navigation.navigation": {
        logo: "Logo links in de balk. SVG of PNG, liggend, ongeveer 139 × 44 px.",
        items: "Menu-items in de volgorde van de balk. Link: gewone link. Dropdown met kaarten: opent een paneel. Houd het bij 5 à 6 items, zodat ze op één regel passen.",
        secondaryButton: "Omlijnde knop rechts in de balk, bijv. 'Werken bij'.",
        primaryButton: "Groene knop helemaal rechts, bijv. 'Offerte aanvragen'.",
    },
    "shared.link": {
        label: "Tekst van de link of knop. Kort houden, bijv. 'Projecten'.",
        url: "Pad op deze site, beginnend met / (bijv. /projecten), of een volledige URL (https://…).",
        openInNewTab: "Opent de link in een nieuw tabblad. Alleen aanzetten voor externe sites.",
    },
    "navigation.dropdown": {
        label: "Tekst in de balk die het paneel opent, bijv. 'Installaties'.",
        cardStyle: "Product: vrijstaande productafbeelding op een grijze kaart. Photo: foto over de hele kaart met een label.",
        cards: "De kaarten in het paneel, in volgorde. Het ontwerp toont er 4 naast elkaar.",
    },
    "navigation.dropdown-card": {
        title: "Titel op de kaart. Een enter maakt een nieuwe regel, bijv. 'Aannemers en' ↵ 'architecten'.",
        url: "Pad op deze site (bijv. /installaties/warmtepompen) of een volledige URL.",
        image: "Product: PNG met transparante achtergrond. Photo: vierkante foto, minimaal 600 × 600 px.",
        tag: "Alleen bij Photo-kaarten: label linksboven, bijv. 'Zakelijk' of 'Particulier'. Leeg laten bij Product.",
    },
};
