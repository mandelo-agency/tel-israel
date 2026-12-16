import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints for "Merk" (brand collection). */
export const brandHints: EditorHints = {
    "api::brand.brand": {
        name: "Naam van het merk, bv. Weheat. Staat op de kaart als er geen logo is.",
        logo: "Optioneel. Wit logo (liefst SVG) midden op de foto. Leeg = de naam in witte letters.",
        photo: "Foto achter het logo, ook bovenaan de popup. Ca. 720×720 px, onderwerp in het midden.",
        title: "Kop in de popup, meestal gelijk aan de naam.",
        text: "Tekst in de popup: wat het merk doet en wanneer het past. Ca. 60 woorden.",
    },
};
