// Content for the Tel Israël stripboek landing page. Source: telisrael.nl (Webflow, 2022).
// Contact details are placeholders until the client confirms what may be published.

export const boek = {
    title: "Tel Israël",
    subtitle: "Het verhaal van de Joodse staat",
    scholenactie: { label: "Scholenactie", price: "€ 5,65" },

    intro:
        "Een midweek naar Israël. Dat wil elke jongere wel. Julia, Noa, Aron en Frank hebben deze buitenkans gekregen als prijs voor hun schoolproject.",
    body:
        "In Israël ontmoeten ze de archeoloog David Horowitz. Hij is hun gids op een bijzondere reis; een tocht door het land en door de tijd. De vier jongeren maken kennis met koningen als David en Hizkia. Ze ontmoeten politieke leiders als Theodor Herzl en David Ben-Goerion, maar vooral ook gewone mensen. De belevenissen tijdens de reis worden verteld aan de hand van prachtige striptekeningen die Danker Jan Oreel maakte. André Diepenbroek schreef een boeiend scenario. Fraai ontworpen tijdlijnen geven een goed historisch overzicht.",

    benefits: [
        { title: "Vier jongeren, één reis", text: "Julia, Noa, Aron en Frank winnen een midweek naar Israël als prijs voor hun schoolproject." },
        { title: "Een gids met verhaal", text: "Archeoloog David Horowitz neemt hen mee door het land en door de tijd." },
        { title: "Striptekeningen die blijven hangen", text: "Danker Jan Oreel tekende de belevenissen; André Diepenbroek schreef het scenario." },
        { title: "Historische tijdlijnen", text: "Van koningen als David en Hizkia tot Herzl en Ben-Goerion, met een helder historisch overzicht." },
    ],

    specs: [
        { label: "Scenario", value: "André Diepenbroek" },
        { label: "Tekeningen", value: "Danker Jan Oreel" },
        { label: "Gids in het verhaal", value: "Archeoloog David Horowitz" },
        { label: "Doelgroep", value: "Middelbare scholieren" },
        { label: "Hardcover", value: "€ 14,95" },
        { label: "Softcover", value: "€ 9,95" },
        { label: "Verzendkosten", value: "€ 2,45" },
        { label: "Scholenactie", value: "€ 5,65" },
    ],

    video: {
        vimeoId: "312742072",
        caption: "Van idee tot stripboek — deel 1",
    },
    parts: [
        { label: "Bekijk deel 2", href: "https://www.facebook.com/IsraelinNetherlands/videos/1793479184028303/", image: "/tel-israel/deel2.jpg" },
        { label: "Bekijk deel 3", href: "https://www.facebook.com/IsraelinNetherlands/videos/1906185566137992/", image: "/tel-israel/deel3.jpg" },
    ],

    reviews: [
        { quote: "Kun je een stripboek over geschiedenis maken dat boordevol informatie zit maar ook van begin tot eind boeit? “Tel Israel. Het verhaal van de Joodse staat” laat zien dat het mogelijk is.", by: "Reformatorisch Dagblad" },
        { quote: "Uitermate leerzaam. Zou verplichte literatuur op scholen moeten zijn. Spreekt aan. Geschiedenis op zichtbare wijze weergegeven. Top!", by: "Recensie via bol.com" },
        { quote: "Het boek zou daarom goed bruikbaar zijn als lesmateriaal op de Middelbare School. In deze tijd waarin het antisemitisme (helaas) weer opspeelt, kan een geschiedenislesje over Israël geen kwaad.", by: "Recensie via hebban.nl" },
        { quote: "Danker Jan Oreel vangt de geschiedenis van Israël in een stripboek. Van de Dode Zee-rollen tot de dag van vandaag.", by: "PZC / Algemeen Dagblad" },
        { quote: "De Israëlische ambassade ontwikkelde het beeldverhaal, dat op jongeren gericht is om hen beter bekend te maken met de afgelopen zeventig jaar in Israël.", by: "Jonet.nl" },
        { quote: "Dit boek neemt je mee naar het verre verleden van het thuisland van het Joodse volk en vertelt tegelijkertijd het verhaal van het moderne Israël. Heden en verleden van de staat Israël worden verteld aan een groep Nederlandse middelbare scholieren in prachtige kleuren en op zo'n heldere en fascinerende manier, dat je het boek niet zult wegleggen voordat je het uit hebt!", by: "Aviv Shir-On, Ambassadeur van Israël, Den Haag" },
        { quote: "Tel Israel is bedoeld om de jeugd een kapstok te geven.", by: "EO Visie" },
    ],

    examples: [
        { thumb: "/tel-israel/thumbnail_1.jpg", full: "/tel-israel/f_js1z6b3o0.jpeg" },
        { thumb: "/tel-israel/thumbnail_2.jpg", full: "/tel-israel/thumbnail_2.jpg" },
        { thumb: "/tel-israel/thumbnail_3.jpg", full: "/tel-israel/f_js1z9tbo3.jpeg" },
        { thumb: "/tel-israel/thumbnail_4.jpg", full: "/tel-israel/f_js1z78py1.jpeg" },
    ],

    prices: {
        hardcover: "€ 14,95",
        softcover: "€ 9,95",
        shipping: "+ € 2,45 verzendkosten",
    },
    orderChannels: {
        bol: "https://www.bol.com/nl/p/tel-israel-brochure/9200000095619593/",
    },

    // Leave email/phone empty to hide those buttons on the page.
    contact: {
        email: "",
        phone: "",
        phoneHref: "",
        mailSubject: "Tel Israel Stripboek",
    },
    travel: {
        name: "Tel Israël Travel",
        href: "https://www.telisraeltravel.nl",
    },
} as const;
