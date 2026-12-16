# Dutch only: no localization

Status: backend **built** (schema). Removing the `en` language on Railway: **built** (done by the editor before this deploy: `nl` is the only and default language). Frontend (drop next-intl and locale routes): **planned**.

## Model

The site is Dutch only. `global` (single type) and `page` (collection) are no longer localized: no i18n `pluginOptions` on the type or its fields. All newer single types (navigation, footer, call-button) were never localized.

## Migration: no code step, done by the editor in the admin

On Railway this is already done: `en` was removed and `nl` is the only and default language, so no remote step is left. The steps below are for any other environment (for example a local copy).

Strapi removes data when localization is turned off on a type. On the first boot with the new schema, it deletes every `global` and `page` row that is not in the **default** language and keeps only the default one. So `nl` must already be the default in that environment **before** this change is deployed, or the Dutch content is deleted.

1. Before deploying: Settings → Internationalization → make sure `nl` (Dutch) is the default language.
2. Deploy the backend.
3. After deploying: check that the Dutch pages and Global are still there, then delete `en` (English) in Settings → Internationalization.

Pages that only exist in English are deleted in step 2.

The current frontend still sends `locale=nl`. Strapi ignores that parameter for non-localized types, so it keeps getting the same Dutch data until the frontend change drops it.
