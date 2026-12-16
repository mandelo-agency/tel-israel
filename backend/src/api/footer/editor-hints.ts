import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints shown under each field of "Footer" and its components in the admin. */
export const footerHints: EditorHints = {
    "api::footer.footer": {
        logo: "Beeldmerk linksboven in de footer. SVG of PNG, vierkant, ca. 48×48 px.",
        address: "Bezoekadres. Enter voor een nieuwe regel, bv. \"Plantageweg 8,\" en \"3833 AZ Leusden\".",
        phone: "Telefoonnummer zoals het op de site staat, bv. <leeg>. De bellink wordt automatisch gemaakt.",
        email: "E-mailadres onder het telefoonnummer, bv. <leeg>.",
        socialLinks: "Ronde iconen onder de contactgegevens. Kies per regel een platform en vul de profiel-URL in.",
        linkColumns: "Linkkolommen in het midden van de footer, max. 2. Bv. \"Ontdek\" en \"Installaties\".",
        vacancyCard: "Witte kaart rechts: foto, korte titel en een link, bv. naar de vacatures.",
        certificationLogos:
            "Keurmerk- of branchelogo's linksonder, bv. Techniek Nederland en InstallQ. Liefst SVG, ca. 56 px hoog. Vul de alt-tekst in bij de afbeelding in de mediabibliotheek.",
        copyrightName: "Naam achter het ©-teken onderaan, bv. Samen Duurzaam BV. Het jaartal komt er automatisch voor.",
        legalLinks: "Kleine links rechtsonder, bv. Algemene voorwaarden, Privacy Statement en Cookiesbeleid.",
    },
    "footer.link-column": {
        heading: "Kop boven de kolom, bv. \"Ontdek\".",
        links: "Links in deze kolom, in volgorde. Houd het bij ca. 6 links.",
    },
    "footer.social-link": {
        platform: "Welk netwerk. Bepaalt het icoon dat getoond wordt.",
        url: "Volledige profiel-URL, bv. https://www.linkedin.com/company/…",
    },
    "footer.vacancy-card": {
        image: "Foto bovenaan de kaart. Liggend, ca. 560×320 px (verhouding 7:4).",
        title: "Korte vraag of kop, max. 2 regels. Enter voor een nieuwe regel.",
        link: "Groene link onderaan de kaart: tekst en waar hij heen gaat, bv. \"Bekijk onze vacatures\" naar /werken-bij.",
    },
};
