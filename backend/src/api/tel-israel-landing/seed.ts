import type { Core } from "@strapi/strapi";

export const TEL_ISRAEL_LANDING_UID = "api::tel-israel-landing.tel-israel-landing";

/**
 * Eerste inhoud van de landingspagina: de tekst zoals die op de site stond, zonder afbeeldingen.
 * Wordt maar één keer geschreven, als het single type nog leeg is. Daarna is Strapi de bron;
 * deze waarden veranderen niet meer bij een deploy.
 */
export const telIsraelLandingSeed = {
  metaDescription:
    "Een midweek naar Israël. Dat wil elke jongere wel. Julia, Noa, Aron en Frank hebben deze buitenkans gekregen als prijs voor hun schoolproject.",
  title: "Tel Israël",
  subtitle: "Het verhaal van de Joodse staat",
  heroText: "Een stripboek voor jongeren, door Danker Jan Oreel en André Diepenbroek.",
  heroButtonLabel: "Bestel het boek",

  intro:
    "Een midweek naar Israël. Dat wil elke jongere wel. Julia, Noa, Aron en Frank hebben deze buitenkans gekregen als prijs voor hun schoolproject.",
  body:
    "In Israël ontmoeten ze de archeoloog David Horowitz. Hij is hun gids op een bijzondere reis; een tocht door het land en door de tijd. De vier jongeren maken kennis met koningen als David en Hizkia. Ze ontmoeten politieke leiders als Theodor Herzl en David Ben-Goerion, maar vooral ook gewone mensen. De belevenissen tijdens de reis worden verteld aan de hand van prachtige striptekeningen die Danker Jan Oreel maakte. André Diepenbroek schreef een boeiend scenario. Fraai ontworpen tijdlijnen geven een goed historisch overzicht.",
  overviewHeading: { eyebrow: "Over het boek", heading: "Een reis door het land en door de tijd." },
  benefits: [
    { title: "Vier jongeren, één reis", text: "Julia, Noa, Aron en Frank winnen een midweek naar Israël als prijs voor hun schoolproject." },
    { title: "Een gids met verhaal", text: "Archeoloog David Horowitz neemt hen mee door het land en door de tijd." },
    { title: "Striptekeningen die blijven hangen", text: "Danker Jan Oreel tekende de belevenissen; André Diepenbroek schreef het scenario." },
    { title: "Historische tijdlijnen", text: "Van koningen als David en Hizkia tot Herzl en Ben-Goerion, met een helder historisch overzicht." },
  ],

  videosHeading: { eyebrow: "Video's", heading: "Zie het verhaal in beweging" },
  videos: [
    { eyebrow: "Deel 1", headline: "Van idee tot stripboek", caption: "Het begin van het verhaal, in de video.", vimeoId: "312742072" },
    {
      eyebrow: "Deel 2",
      headline: "Het verhaal, deel 2",
      caption: "Bekijk deze video op Facebook.",
      facebookUrl: "https://www.facebook.com/IsraelinNetherlands/videos/1793479184028303/",
    },
    {
      eyebrow: "Deel 3",
      headline: "Het verhaal, deel 3",
      caption: "Bekijk deze video op Facebook.",
      facebookUrl: "https://www.facebook.com/IsraelinNetherlands/videos/1906185566137992/",
    },
  ],

  reviewsHeading: { eyebrow: "Recensies", heading: "Wat anderen ervan vinden" },
  reviews: [
    { quote: "Kun je een stripboek over geschiedenis maken dat boordevol informatie zit maar ook van begin tot eind boeit? “Tel Israel. Het verhaal van de Joodse staat” laat zien dat het mogelijk is.", by: "Reformatorisch Dagblad" },
    { quote: "Uitermate leerzaam. Zou verplichte literatuur op scholen moeten zijn. Spreekt aan. Geschiedenis op zichtbare wijze weergegeven. Top!", by: "Recensie via bol.com" },
    { quote: "Het boek zou daarom goed bruikbaar zijn als lesmateriaal op de Middelbare School. In deze tijd waarin het antisemitisme (helaas) weer opspeelt, kan een geschiedenislesje over Israël geen kwaad.", by: "Recensie via hebban.nl" },
    { quote: "Danker Jan Oreel vangt de geschiedenis van Israël in een stripboek. Van de Dode Zee-rollen tot de dag van vandaag.", by: "PZC / Algemeen Dagblad" },
    { quote: "De Israëlische ambassade ontwikkelde het beeldverhaal, dat op jongeren gericht is om hen beter bekend te maken met de afgelopen zeventig jaar in Israël.", by: "Jonet.nl" },
    { quote: "Dit boek neemt je mee naar het verre verleden van het thuisland van het Joodse volk en vertelt tegelijkertijd het verhaal van het moderne Israël. Heden en verleden van de staat Israël worden verteld aan een groep Nederlandse middelbare scholieren in prachtige kleuren en op zo'n heldere en fascinerende manier, dat je het boek niet zult wegleggen voordat je het uit hebt!", by: "Aviv Shir-On, Ambassadeur van Israël, Den Haag" },
    { quote: "Tel Israel is bedoeld om de jeugd een kapstok te geven.", by: "EO Visie" },
  ],

  examplesHeading: { eyebrow: "Voorbeelden", heading: "Een kijkje in het boek" },
  // Vier lege voorbeelden: de beelden komen uit de repo tot er in Strapi een upload staat.
  examples: [{}, {}, {}, {}],
  specsHeading: { eyebrow: "Alles op een rij", heading: "Wat je moet weten" },
  specs: [
    { label: "Scenario", value: "André Diepenbroek" },
    { label: "Tekeningen", value: "Danker Jan Oreel" },
    { label: "Gids in het verhaal", value: "Archeoloog David Horowitz" },
    { label: "Doelgroep", value: "Middelbare scholieren" },
  ],

  hardcoverPrice: 14.95,
  softcoverPrice: 9.95,
  shippingCost: 2.45,

  orderHeading: { eyebrow: "Bestellen", heading: "Kies je editie" },

  ctaEyebrow: "Bestel nu",
  ctaTitle: "Neem het verhaal",
  ctaTitleHighlight: "mee naar huis.",
  ctaText: "Kies hardcover of softcover, vul je gegevens in en bestel in een paar stappen.",
  ctaButtonLabel: "Bestel het boek",

  travelLabel: "Kijk ook eens op: Tel Israël Travel",
  travelUrl: "https://www.telisraeltravel.nl",

  contactHeading: { eyebrow: "Contact", heading: "Heeft u vragen? Neem contact op." },
};

/** Schrijft de seed één keer, als het single type nog geen entry heeft. Idempotent. */
export async function seedTelIsraelLanding(strapi: Core.Strapi): Promise<void> {
  const existing = await strapi.documents(TEL_ISRAEL_LANDING_UID).findFirst();
  if (existing) return;
  await strapi.documents(TEL_ISRAEL_LANDING_UID).create({ data: telIsraelLandingSeed });
  strapi.log.info("Tel Israël landing: eerste inhoud geschreven (tekst, zonder afbeeldingen).");
}
