import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints shown under each field of "Call button" in the admin. */
export const callButtonHints: EditorHints = {
    "api::call-button.call-button": {
        enabled: "Zet uit om de belknop rechtsonder op alle pagina's te verbergen.",
        label: "Tekst op de knop. Kort houden, max. 40 tekens. Bijv. \"Meteen even bellen?\"",
        phoneNumber: "Nummer waarnaar de knop belt. Internationaal, zonder spaties of streepjes. Bijv. <leeg>",
        avatar: "Foto van een medewerker in de ronde knop ernaast. Vierkant of staand, vrijstaand op transparante achtergrond, min. 112 × 112 px.",
    },
};
