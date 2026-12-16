import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints for the Page hero, its blocks and their shared parts. */
export const pageHints: EditorHints = {
    "api::page.page": {
        hero: "Bovenste deel van de pagina. Kies precies één hero.",
        blocks: "Secties onder de hero, van boven naar beneden. Sleep om de volgorde te wijzigen.",
    },
    "heros.hero-image": {
        heading: "Grote kop over de foto, bv. \"Van begroting tot besparing.\" Enter voor een nieuwe regel.",
        text: "Korte zin onder de kop, max. 1 à 2 regels.",
        buttons: "Max. 2 knoppen onder de tekst, bv. \"Vraag een offerte aan\" en \"Onze installaties\". De eerste is groen, de tweede heeft een rand.",
        image: "Foto over de volle breedte achter de tekst. Liggend, min. 2880×1600 px.",
        showReviewScore: "Toont de reviewscore rechtsonder. Het cijfer en aantal pas je aan in Global.",
    },
    "sections.intro": {
        eyebrow: "Kleine kop boven de tekst, bv. \"Maak kennis met Samen Duurzaam\".",
        intro: "Grote introtekst, 2 à 4 zinnen.",
        text: "Kleinere tekst onder de intro.",
        buttons: "Max. 2 knoppen onder de tekst. De eerste is groen, de tweede heeft een rand.",
        image: "Foto naast de USP's.",
        usps: "Korte pluspunten met een vinkje, bv. \"Eerlijk over de keuzes en kosten\". Houd het bij ca. 3.",
    },
    "sections.accordion-image": {
        heading: "Kop boven de sectie, bv. \"Voor ieder een eigen aanpak\".",
        image: "Grote foto links van de uitklaplijst. Liggend, ca. 4:3.",
        showReviewScore: "Toont de reviewscore linksonder op de foto. Het cijfer en aantal pas je aan in Global.",
        items: "De uitklapbare regels. De eerste staat open. Houd het bij ca. 4.",
    },
    "shared.accordion-item": {
        title: "Titel van de regel, bv. \"Woningcorporaties en VvE's\".",
        text: "Tekst die verschijnt als de regel openklapt, 2 à 3 zinnen.",
        link: "Optionele link onder de tekst, bv. \"Lees meer\".",
    },
    "sections.text-image-panel": {
        heading: "Kop in het donkere vlak, bv. \"NIBE dealer in Leusden\".",
        content: "Tekst onder de kop: alinea's, vet en cursief. Zet USP's in een opsomming (lijst met bolletjes): die krijgen een vinkje.",
        image: "Foto naast de tekst. Een uitgesneden product (PNG) staat ook goed in het donkere vlak.",
        imagePosition: "left: foto links, tekstvlak rechts. right: foto rechts in het donkere vlak.",
        logo: "Optioneel merklogo rechtsboven, bv. NIBE. Liefst SVG.",
        buttons: "Max. 2 knoppen of links onder de tekst. Hoe ze eruitzien bepaalt het ontwerp van dit blok.",
    },
    "sections.text-background": {
        heading: "Kop in het witte vlak, bv. \"Gecertificeerd voor bodemwarmtepompen\".",
        text: "Tekst onder de kop.",
        backgroundImage: "Foto over de volle breedte. Het witte tekstvlak staat links, houd het onderwerp rechts.",
        button: "Optionele link onder de tekst, getoond als onderstreepte tekstlink met pijl.",
    },
    "shared.usp": {
        text: "Eén korte zin, past op één regel.",
    },
    "sections.card-grid": {
        heading: "Kop boven de kaarten, bv. \"Onze installaties\".",
        cards: "Kaarten naast elkaar, 4 per rij op desktop.",
    },
    "shared.card": {
        image: "Productfoto zonder achtergrond (PNG), vierkant, ca. 440×440 px.",
        title: "Korte titel, bv. \"Warmtepompen\".",
        text: "Eén zin onder de titel.",
        url: "Optioneel. Waar de hele kaart heen gaat: pad zoals /installaties/warmtepompen of een volledige URL.",
    },
    "sections.brand-slider": {
        heading: "Kop boven de slider, bv. \"Merken waarmee we werken\".",
        brands: "Kies de merken in de volgorde van de slider. Merken vul je in onder Merk.",
        button: "Knop onder de slider, bv. \"Bekijk onze merken en certificeringen\" naar /merken. Leeg = geen knop.",
    },
    "sections.project-slider": {
        heading: "Kop boven de projecten, bv. \"Onze installaties in de praktijk\".",
        button: "Knop rechts naast de kop, bv. \"Bekijk alle projecten\" naar /projecten. Leeg = geen knop.",
        projects: "Kies de projecten in de volgorde van de slider. Projecten vul je in onder Project.",
    },
};
