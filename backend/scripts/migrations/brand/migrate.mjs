/**
 * Brands from the homepage design ("Merken waarmee we werken"). Dry run unless --apply.
 * See ../_lib/README.md.
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateCollection, run } from "../_lib/strapi-migration.mjs";

const brands = [
    {
        name: "Mark AIRSTREAM",
        photo: { file: "brand-mark-airstream.jpg", name: "brand-mark-airstream.jpg", alt: "Ventilatie-unit van Mark AIRSTREAM" },
        text: "De Mark AIRSTREAM zorgt voor verse lucht in gebouwen waar veel mensen samenkomen, zoals scholen, kantoren en kleedruimtes. De unit gebruikt de warmte uit de afgevoerde lucht om de verse buitenlucht voor te verwarmen. Daardoor hoeft de verwarming minder bij te springen. Afhankelijk van de ruimte in uw gebouw kunt u kiezen voor een uitvoering die binnen of buiten staat.",
    },
    {
        name: "Weheat",
        logo: { file: "brand-weheat-logo.svg", name: "brand-weheat-logo.svg", alt: "Weheat" },
        photo: { file: "brand-weheat.jpg", name: "brand-weheat.jpg", alt: "Warmtepomp van Weheat" },
        text: "Bij de Nederlandse warmtepompen van Weheat speelt ook de plek van de buitenunit een rol. De Blackbird heeft bijvoorbeeld een laag, horizontaal ontwerp voor een plat dak. Daardoor steekt de unit minder ver boven de dakrand uit. Wilt u voorlopig uw cv-ketel behouden? De warmtepompen van Weheat kunnen zowel met een cv-ketel als volledig elektrisch werken.",
    },
    {
        name: "M-TEC",
        photo: { file: "brand-m-tec.webp", name: "brand-m-tec.webp", alt: "Warmtepomp van M-TEC" },
        text: "M-TEC maakt warmtepompen die warmte uit de bodem of uit de buitenlucht halen. Welke bron bij uw gebouw past, hangt onder meer af van de beschikbare ruimte en de hoeveelheid warmte die u nodig heeft. Vraagt een appartementencomplex meer vermogen dan één toestel kan leveren? Dan kunnen we meerdere M-TEC-warmtepompen koppelen, zodat ze samen het gebouw verwarmen.",
    },
    {
        name: "Mitsubishi Electric",
        photo: { file: "brand-mitsubishi-electric.jpg", name: "brand-mitsubishi-electric.jpg", alt: "Airconditioning van Mitsubishi Electric" },
        text: "Met airconditioning van Mitsubishi Electric kunt u een slaapkamer koel houden of juist een werkkamer verwarmen. Wilt u in meerdere ruimtes de temperatuur regelen? Dan kunnen we verschillende binnenunits aansluiten op één buitenunit. Zo kunt u bijvoorbeeld beide slaapkamers koelen, terwijl u voor elke kamer een eigen temperatuur instelt en er buiten maar één unit nodig is.",
    },
];

run(() =>
    migrateCollection({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/brands",
        key: "name",
        populate: "populate[0]=logo&populate[1]=photo",
        items: brands.map((b) => ({
            match: b.name,
            media: { photo: b.photo, ...(b.logo ? { logo: b.logo } : {}) },
            data: (media) => ({ name: b.name, title: b.name, text: b.text, photo: media.photo.id, logo: media.logo?.id ?? null }),
            expected: { name: b.name, title: b.name, text: b.text, photo: b.photo.name, logo: b.logo?.name ?? null },
        })),
        summarize: (e) => e && { name: e.name, title: e.title, text: e.text, photo: e.photo?.name ?? null, logo: e.logo?.name ?? null },
    }),
);
