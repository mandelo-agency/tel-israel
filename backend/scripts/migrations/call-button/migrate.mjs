#!/usr/bin/env node
/**
 * Fills the "Call button" single type with the design's content (Home.dc.html).
 * Convention and options: ../_lib/README.md
 *
 *   node scripts/migrations/call-button/migrate.mjs --url=<cms url>           # dry run
 *   node scripts/migrations/call-button/migrate.mjs --url=<cms url> --apply   # write + read back
 */
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { migrateSingleType, run } from "../_lib/strapi-migration.mjs";

const CONTENT = {
    enabled: true,
    label: "Meteen even bellen?",
    phoneNumber: "<leeg>",
};
const AVATAR = { file: "avatar.png", name: "call-button-avatar.png", alt: "" };

run(() =>
    migrateSingleType({
        assetsDir: join(dirname(fileURLToPath(import.meta.url)), "assets"),
        endpoint: "/api/call-button",
        populate: "populate=avatar",
        media: { avatar: AVATAR },
        data: (media) => ({ ...CONTENT, avatar: media.avatar.id }),
        summarize: (e) => e && { enabled: e.enabled, label: e.label, phoneNumber: e.phoneNumber, avatar: e.avatar?.name ?? null },
        expected: { ...CONTENT, avatar: AVATAR.name },
    }),
);
