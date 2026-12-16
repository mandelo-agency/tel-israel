#!/usr/bin/env node
/**
 * Fills the review score on the "Global" single type with the design's numbers (Home.dc.html):
 * 9.6 from 64 reviews. Hero and "Uitklaplijst met afbeelding" both read it from here.
 * Only `reviewScore` is sent, so the other Global fields stay as they are.
 * Convention and options: ../_lib/README.md
 *
 *   node scripts/migrations/review-score/migrate.mjs --url=<cms url>           # dry run
 *   node scripts/migrations/review-score/migrate.mjs --url=<cms url> --apply   # write + read back
 */
import { migrateSingleType, run } from "../_lib/strapi-migration.mjs";

const REVIEW_SCORE = { score: 9.6, count: 64 };

run(() =>
    migrateSingleType({
        endpoint: "/api/global",
        populate: "populate[reviewScore][populate]=link",
        data: () => ({ reviewScore: REVIEW_SCORE }),
        summarize: (e) =>
            e && {
                reviewScore: e.reviewScore
                    ? { score: Number(e.reviewScore.score), count: e.reviewScore.count }
                    : null,
            },
        expected: { reviewScore: REVIEW_SCORE },
    }),
);
