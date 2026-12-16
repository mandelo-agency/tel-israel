import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints for the review score on "Global". */
export const globalHints: EditorHints = {
    "api::global.global": {
        reviewScore: "Reviewscore die op de site staat, bv. in de hero en bij de uitklaplijst. Eén plek voor de hele site.",
    },
    "shared.review-score": {
        score: "Gemiddeld cijfer, bv. 9.6.",
        count: "Aantal reviews, bv. 64.",
        link: "Optionele link naar de reviews, bv. op Google of Klantenvertellen.",
    },
};
