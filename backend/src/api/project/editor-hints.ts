import type { EditorHints } from "../../utils/editor-hints";

/** Dutch hints for "Project" (project collection). */
export const projectHints: EditorHints = {
    "api::project.project": {
        title: "Titel op de projectkaart, bv. \"Aquathermie installatie Zeewolde\". Max. 2 regels.",
        slug: "Deel van de URL van het project, wordt uit de titel gemaakt.",
        year: "Jaar van oplevering, staat als label linksboven op de foto, bv. 2026.",
        image: "Vierkante foto van de installatie, ca. 832×832 px.",
    },
};
