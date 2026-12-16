/**
 * Projects from the homepage design ("Onze installaties in de praktijk"), published.
 * Dry run unless --apply. See ../_lib/README.md.
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateCollection, run } from "../_lib/strapi-migration.mjs";

const projects = [
    {
        title: "WTW, warmtepomp en serverkoeling voor databank in Amersfoort",
        slug: "wtw-warmtepomp-en-serverkoeling-databank-amersfoort",
        year: 2026,
        image: { file: "project-databank-amersfoort.jpg", name: "project-databank-amersfoort.jpg", alt: "" },
    },
    {
        title: "Aquathermie installatie Zeewolde",
        slug: "aquathermie-installatie-zeewolde",
        year: 2026,
        image: { file: "project-aquathermie-zeewolde.jpg", name: "project-aquathermie-zeewolde.jpg", alt: "" },
    },
    {
        title: "W-installaties voor 38 duurzame nieuwbouw appartementen in Apeldoorn",
        slug: "w-installaties-38-nieuwbouw-appartementen-apeldoorn",
        year: 2026,
        image: { file: "project-nieuwbouw-apeldoorn.jpg", name: "project-nieuwbouw-apeldoorn.jpg", alt: "" },
    },
];

run(() =>
    migrateCollection({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/projects",
        key: "slug",
        populate: "populate=image",
        publish: true,
        items: projects.map((p) => ({
            match: p.slug,
            media: { image: p.image },
            data: (media) => ({ title: p.title, slug: p.slug, year: p.year, image: media.image.id }),
            expected: { title: p.title, slug: p.slug, year: p.year, image: p.image.name },
        })),
        summarize: (e) => e && { title: e.title, slug: e.slug, year: e.year, image: e.image?.name ?? null },
    }),
);
