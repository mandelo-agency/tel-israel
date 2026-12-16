import type { Core } from "@strapi/strapi";

/**
 * Hints for editors: the grey text under a field in the admin edit view.
 *
 * Strapi 5 keeps these in the content-manager configuration in the database, not in
 * schema.json. Setting them from code on every boot makes them land on every
 * environment (local and Railway).
 *
 * One map per feature, in `src/api/<feature>/editor-hints.ts`, keyed by model uid:
 * a content type (`api::footer.footer`) or a component (`footer.link`). Fields inside
 * a component get their hint on the component's own uid, which is where the admin
 * reads it for every place that component is used.
 *
 *   export const hints: EditorHints = {
 *     "api::footer.footer": { title: "Kop boven de kolommen." },
 *     "footer.link": { label: "Tekst van de link.", url: "Pad of volledige URL." },
 *   };
 *
 * Register it in `src/index.ts` bootstrap with one line:
 *   await setEditorHints(strapi, footerHints);
 *
 * Only `description` is written. Labels, placeholders, field order and other admin
 * settings stay as editors set them. A hint changed in the admin is reset on boot:
 * code is the source.
 */
export type EditorHints = Record<string, Record<string, string>>;

type ModelService = {
    findConfiguration: (model: unknown) => Promise<{
        settings: unknown;
        metadatas: Record<string, { edit?: { description?: string } }>;
        layouts: unknown;
    }>;
    updateConfiguration: (model: unknown, config: unknown) => Promise<unknown>;
};

export async function setEditorHints(strapi: Core.Strapi, hints: EditorHints): Promise<void> {
    const cm = strapi.plugin("content-manager");
    const contentTypes = cm.service("content-types");
    const components = cm.service("components");

    for (const [uid, fields] of Object.entries(hints)) {
        const isContentType = uid.includes("::");
        const service = (isContentType ? contentTypes : components) as unknown as ModelService;
        const model = isContentType ? contentTypes.findContentType(uid) : components.findComponent(uid);
        if (!model) {
            strapi.log.warn(`[editor-hints] unknown model ${uid}, skipped`);
            continue;
        }

        const config = await service.findConfiguration(model);
        let changed = false;
        for (const [field, description] of Object.entries(fields)) {
            const edit = config.metadatas?.[field]?.edit;
            if (!edit) {
                strapi.log.warn(`[editor-hints] unknown field ${uid}.${field}, skipped`);
                continue;
            }
            if (edit.description === description) continue;
            edit.description = description;
            changed = true;
        }
        if (!changed) continue;

        const { settings, metadatas, layouts } = config;
        await service.updateConfiguration(model, { settings, metadatas, layouts });
    }
}
