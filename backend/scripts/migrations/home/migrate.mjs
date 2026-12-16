#!/usr/bin/env node
/**
 * Fills the homepage (Page with slug "home") with the design's content (Home.dc.html): title, SEO,
 * hero and the 8 blocks in the design's order. Published. Dry run unless --apply.
 *
 * RUN ORDER: after the brand and project seeds (and review-score for the score in the hero):
 *   node scripts/migrations/review-score/migrate.mjs --apply
 *   node scripts/migrations/brand/migrate.mjs --apply
 *   node scripts/migrations/project/migrate.mjs --apply
 *   node scripts/migrations/home/migrate.mjs --apply
 * The sliders link brands by name and projects by slug; it stops if one is missing.
 *
 * Re-running is safe: the page is found by its slug, media by their Media Library name. `hero` and
 * `blocks` are replaced as a whole, so edits an editor made to the homepage are overwritten.
 * The installaties images are the same files the navigation migration uploaded, so their names are
 * reused (no second copy where navigation already ran).
 * Convention and options: ../_lib/README.md
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient, loadConfig, migrateCollection, run } from "../_lib/strapi-migration.mjs";

const link = (label, url) => ({ label, url, openInNewTab: false });
const text = (t, extra = {}) => ({ type: "text", text: t, ...extra });

// Media: key -> file in ./assets, unique Media Library name, alt text from the design.
const media = {
    hero: { file: "home-hero.jpg", name: "home-hero.jpg", alt: "" },
    intro: { file: "home-intro-team.webp", name: "home-intro-team.webp", alt: "Het team van Samen Duurzaam voor het pand" },
    aanpak: { file: "home-aanpak-woning.jpg", name: "home-aanpak-woning.jpg", alt: "Duurzame woning met zonnepanelen" },
    nibe: { file: "home-nibe-warmtepomp.png", name: "home-nibe-warmtepomp.png", alt: "NIBE warmtepomp" },
    nibeLogo: { file: "home-nibe-logo.svg", name: "home-nibe-logo.svg", alt: "NIBE" },
    aquathermie: { file: "navigation-installatie-aquathermie.png", name: "navigation-installatie-aquathermie.png", alt: "Aquathermie" },
    warmtepompen: { file: "navigation-installatie-warmtepompen.png", name: "navigation-installatie-warmtepompen.png", alt: "Warmtepompen" },
    boilers: { file: "navigation-installatie-boilers.png", name: "navigation-installatie-boilers.png", alt: "Boilers" },
    airconditioning: { file: "navigation-installatie-airconditioning.png", name: "navigation-installatie-airconditioning.png", alt: "Airconditioning" },
    frisseLucht: { file: "home-frisse-lucht.webp", name: "home-frisse-lucht.webp", alt: "Warmtepomp op een plat dak" },
    gecertificeerd: { file: "home-gecertificeerd-monteur.jpg", name: "home-gecertificeerd-monteur.jpg", alt: "Monteur van Samen Duurzaam met gereedschapskoffer" },
};

const BRANDS = ["Mark AIRSTREAM", "Weheat", "M-TEC", "Mitsubishi Electric"];
const PROJECTS = [
    "wtw-warmtepomp-en-serverkoeling-databank-amersfoort",
    "aquathermie-installatie-zeewolde",
    "w-installaties-38-nieuwbouw-appartementen-apeldoorn",
];

/**
 * The page in "summary" shape: media by name, brands by name, projects by slug.
 * `toData` turns it into the PUT body; `summarize` turns the API response into this same shape.
 */
const page = {
    title: "Home",
    slug: "home",
    seo: {
        metaTitle: "Samen Duurzaam: van begroting tot besparing",
        metaDescription: "Sinds 2019 verzorgen we de verwarming, koeling en ventilatie van woningen en bedrijfspanden.",
        ogImage: "hero",
    },
    hero: [
        {
            __component: "heros.hero-image",
            heading: "Van begroting\ntot besparing.",
            text: "Uw partner in installatie, op ons kunt u rekenen.",
            buttons: [link("Vraag een offerte aan", "/contact"), link("Onze installaties", "/installaties/warmtepompen")],
            image: "hero",
            showReviewScore: true,
        },
    ],
    blocks: [
        {
            __component: "sections.intro",
            eyebrow: "Maak kennis met Samen Duurzaam",
            intro: "Sinds 2019 verzorgen we de verwarming, koeling en ventilatie van woningen en bedrijfspanden.",
            text: "Vaak begint dat aan tafel, met uw bouwtekeningen erbij. Samen bepalen we welke installatie past, wat die kost en waarom. Onze monteurs werken alles netjes af en kijken ook na de eerste winter met u mee.",
            buttons: [link("Leer ons kennen", "/over-ons"), link("Kom werken bij Samen Duurzaam", "/werken-bij")],
            image: "intro",
            usps: [
                { text: "Eerlijk over de keuzes en kosten" },
                { text: "Vakmanschap tot aan de laatste instelling" },
                { text: "Verbeteren is voor ons vanzelfsprekend" },
            ],
        },
        {
            __component: "sections.accordion-image",
            heading: "Voor ieder een eigen aanpak",
            image: "aanpak",
            showReviewScore: true,
            items: [
                {
                    title: "Projectontwikkelaars en vastgoedbeheerders",
                    text: "Welke installatie past binnen de begroting én blijft straks goed te onderhouden? We rekenen vanaf het ontwerp met u mee. Zo kunt u de investering, het verwachte verbruik en het onderhoud tegen elkaar afwegen.",
                    link: link("Lees meer", "/voor-wie/projectontwikkelaars"),
                },
                {
                    title: "Woningcorporaties en VvE’s",
                    text: "Als meerdere woningen overstappen op een ander verwarmingssysteem, wilt u bewoners kunnen uitleggen wat er verandert. Daarom maken we de mogelijkheden en kosten inzichtelijk. Zo heeft het bestuur iets concreets om te bespreken.",
                    link: link("Lees meer", "/voor-wie/woningcorporaties"),
                },
                {
                    title: "Aannemers en architecten",
                    text: "Waar lopen de ventilatiekanalen en hoeveel ruimte vraagt de warmtepomp? We kijken mee op tekening, zodat u daar in het ontwerp al rekening mee kunt houden. Vervolgens verzorgen we de levering, montage en inbedrijfstelling.",
                    link: link("Lees meer", "/voor-wie/aannemers"),
                },
                {
                    title: "Particulieren",
                    text: "Wilt u uw huis verduurzamen? We bekijken samen uw huidige verwarming, de isolatie en uw behoefte aan warm water. In onze demoruimte in Leusden kunt u vervolgens zien hoe zo’n installatie er in het echt uitziet.",
                    link: link("Lees meer", "/voor-wie/particulieren"),
                },
            ],
        },
        {
            __component: "sections.text-image-panel",
            heading: "NIBE dealer in Leusden",
            content: [
                {
                    type: "list",
                    format: "unordered",
                    children: [
                        { type: "list-item", children: [text("Meer dan 45 jaar ervaring")] },
                        { type: "list-item", children: [text("Installatie door onze eigen monteurs")] },
                        { type: "list-item", children: [text("Inzicht in de prestaties en maximaal rendement")] },
                    ],
                },
                {
                    type: "paragraph",
                    children: [
                        text(
                            "Een warmtepomp laat pas echt zien wat hij doet wanneer u de woning bewoont. Daarom monitoren we bij NIBE-installaties het eerste jaar elk kwartaal de prestaties als onderdeel van onze onderhoudsservice kosteloos. Waar nodig passen we de instellingen aan, bijvoorbeeld als uw woning op koude dagen te langzaam opwarmt.",
                        ),
                    ],
                },
            ],
            image: "nibe",
            imagePosition: "right",
            logo: "nibeLogo",
            buttons: [link("Meer over NIBE", "/merken-en-certificering"), link("Ontdek onze warmtepompen", "/installaties/warmtepompen")],
        },
        {
            __component: "sections.card-grid",
            heading: "Onze installaties",
            cards: [
                { image: "aquathermie", title: "Aquathermie", text: "Gebruik het water rond uw woning als warmtebron.", url: "/installaties/aquathermie" },
                { image: "warmtepompen", title: "Warmtepompen", text: "Haal warmte uit lucht, water of bodem.", url: "/installaties/warmtepompen" },
                { image: "boilers", title: "Boilers", text: "Houd warm water op voorraad voor keuken en badkamer.", url: "/installaties/boilers" },
                { image: "airconditioning", title: "Airconditioning", text: "Koel of verwarm de ruimtes die u gebruikt.", url: "/installaties/airconditioning" },
            ],
        },
        {
            __component: "sections.brand-slider",
            heading: "Merken waarmee we werken",
            brands: BRANDS,
            button: link("Bekijk onze merken en certificeringen", "/merken-en-certificering"),
        },
        {
            __component: "sections.text-image-panel",
            heading: "Frisse lucht, ook als de ramen dicht zijn",
            content: [
                {
                    type: "paragraph",
                    children: [
                        text(
                            "Tijdens het koken, douchen en slapen komt er vocht in huis. Een ventilatiesysteem met warmteterugwinning (WTW) voert gebruikte lucht af en brengt verse buitenlucht naar binnen. Daarbij geeft de uitgaande lucht warmte af aan de binnenkomende lucht. Zo hoeft de verwarming minder bij te springen.",
                        ),
                    ],
                },
            ],
            image: "frisseLucht",
            imagePosition: "left",
            logo: null,
            buttons: [link("Meer over WTW-installaties", "/wtw-installaties")],
        },
        {
            __component: "sections.text-background",
            heading: "Gecertificeerd voor bodemwarmtepompen",
            text: "Bij een bodemwarmtepomp moeten de bron in de grond en de installatie in het gebouw op elkaar aansluiten. Samen Duurzaam is BRL 6000-21-gecertificeerd voor het bovengrondse deel van bodemenergiesystemen. Zo weet u welke specialist u al bij het ontwerp aan tafel kunt halen.",
            backgroundImage: "gecertificeerd",
            button: link("Bekijk onze warmtepompen", "/installaties/warmtepompen"),
        },
        {
            __component: "sections.project-slider",
            heading: "Onze installaties in de praktijk",
            button: link("Bekijk alle projecten", "/projecten"),
            projects: PROJECTS,
        },
    ],
};

const MEDIA_FIELDS = ["image", "logo", "backgroundImage", "ogImage"];

/** Summary shape -> PUT body: media keys to ids, brand names / project slugs to documentIds. */
function toData(value, ids) {
    if (Array.isArray(value)) return value.map((v) => toData(v, ids));
    if (!value || typeof value !== "object") return value;
    const out = {};
    for (const [k, v] of Object.entries(value)) {
        if (MEDIA_FIELDS.includes(k)) out[k] = v == null ? null : ids.media[v].id;
        else if (k === "brands") out[k] = v.map((name) => ids.brands[name]);
        else if (k === "projects") out[k] = v.map((slug) => ids.projects[slug]);
        else if (k === "content") out[k] = v; // rich text JSON, as is
        else out[k] = toData(v, ids);
    }
    return out;
}

/** Media key -> Media Library name, so `expected` compares by name like summarize() does. */
function expectedOf(value) {
    if (Array.isArray(value)) return value.map(expectedOf);
    if (!value || typeof value !== "object") return value;
    const out = {};
    for (const [k, v] of Object.entries(value)) {
        if (MEDIA_FIELDS.includes(k)) out[k] = v == null ? null : media[v].name;
        else if (k === "content") out[k] = v;
        else out[k] = expectedOf(v);
    }
    return out;
}

/** API response -> summary shape (no ids, media by name, brands by name, projects by slug). */
function summarize(e) {
    if (!e) return null;
    const lnk = (l) => (l ? { label: l.label, url: l.url, openInNewTab: l.openInNewTab } : null);
    const img = (m) => m?.name ?? null;
    const block = (b) => {
        switch (b.__component) {
            case "heros.hero-image":
                return { __component: b.__component, heading: b.heading, text: b.text, buttons: b.buttons.map(lnk), image: img(b.image), showReviewScore: b.showReviewScore };
            case "sections.intro":
                return { __component: b.__component, eyebrow: b.eyebrow, intro: b.intro, text: b.text, buttons: b.buttons.map(lnk), image: img(b.image), usps: b.usps.map((u) => ({ text: u.text })) };
            case "sections.accordion-image":
                return { __component: b.__component, heading: b.heading, image: img(b.image), showReviewScore: b.showReviewScore, items: b.items.map((i) => ({ title: i.title, text: i.text, link: lnk(i.link) })) };
            case "sections.text-image-panel":
                return { __component: b.__component, heading: b.heading, content: b.content, image: img(b.image), imagePosition: b.imagePosition, logo: img(b.logo), buttons: b.buttons.map(lnk) };
            case "sections.card-grid":
                return { __component: b.__component, heading: b.heading, cards: b.cards.map((c) => ({ image: img(c.image), title: c.title, text: c.text, url: c.url })) };
            case "sections.brand-slider":
                return { __component: b.__component, heading: b.heading, brands: b.brands.map((x) => x.name), button: lnk(b.button) };
            case "sections.text-background":
                return { __component: b.__component, heading: b.heading, text: b.text, backgroundImage: img(b.backgroundImage), button: lnk(b.button) };
            case "sections.project-slider":
                return { __component: b.__component, heading: b.heading, button: lnk(b.button), projects: b.projects.map((x) => x.slug) };
            default:
                return { __component: b.__component };
        }
    };
    return {
        title: e.title,
        slug: e.slug,
        seo: e.seo ? { metaTitle: e.seo.metaTitle, metaDescription: e.seo.metaDescription, ogImage: img(e.seo.ogImage) } : null,
        hero: (e.hero ?? []).map(block),
        blocks: (e.blocks ?? []).map(block),
    };
}

const on = (component, fields) => fields.map((f) => `populate[blocks][on][${component}][populate][${f}]=true`);
const POPULATE = [
    "populate[seo][populate][ogImage]=true",
    "populate[hero][on][heros.hero-image][populate][buttons]=true",
    "populate[hero][on][heros.hero-image][populate][image]=true",
    ...on("sections.intro", ["buttons", "image", "usps"]),
    "populate[blocks][on][sections.accordion-image][populate][image]=true",
    "populate[blocks][on][sections.accordion-image][populate][items][populate][link]=true",
    ...on("sections.text-image-panel", ["image", "logo", "buttons"]),
    "populate[blocks][on][sections.card-grid][populate][cards][populate][image]=true",
    ...on("sections.brand-slider", ["brands", "button"]),
    ...on("sections.text-background", ["backgroundImage", "button"]),
    ...on("sections.project-slider", ["projects", "button"]),
].join("&");

/** documentIds of the brands (by name) and projects (by slug, published); stops if one is missing. */
async function lookupRelations() {
    const api = createClient(loadConfig());
    const find = async (endpoint, field, values) => {
        const ids = {};
        for (const v of values) {
            const { status, body } = await api(`${endpoint}?status=published&filters[${field}][$eq]=${encodeURIComponent(v)}`);
            if (status !== 200) throw new Error(`GET ${endpoint} (${field}=${v}) -> ${status} ${JSON.stringify(body)}`);
            if (!body.data.length) throw new Error(`Missing ${endpoint} ${field}=${v}: run the brand and project migrations first.`);
            ids[v] = body.data[0].documentId;
        }
        return ids;
    };
    return { brands: await find("/api/brands", "name", BRANDS), projects: await find("/api/projects", "slug", PROJECTS) };
}

run(async () => {
    const relations = await lookupRelations();
    await migrateCollection({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/pages",
        key: "slug",
        populate: POPULATE,
        publish: true,
        items: [
            {
                match: page.slug,
                media,
                data: (files) => toData(page, { media: files, ...relations }),
                expected: expectedOf(page),
            },
        ],
        summarize,
    });
});
