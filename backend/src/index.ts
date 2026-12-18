import type { Core } from '@strapi/strapi';
import { registerRedirectTransfer } from './redirects/register';
import { setEditorHints } from './utils/editor-hints';
import { callButtonHints } from './api/call-button/editor-hints';
import { navigationHints } from './api/navigation/editor-hints';
import { footerHints } from './api/footer/editor-hints';
import { pageHints } from './api/page/editor-hints';
import { globalHints } from './api/global/editor-hints';
import { brandHints } from './api/brand/editor-hints';
import { projectHints } from './api/project/editor-hints';
import { telIsraelLandingHints } from './api/tel-israel-landing/editor-hints';
import { seedTelIsraelLanding } from './api/tel-israel-landing/seed';

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    registerRedirectTransfer(strapi);
    await setEditorHints(strapi, callButtonHints);
    await setEditorHints(strapi, navigationHints);
    await setEditorHints(strapi, footerHints);
    await setEditorHints(strapi, pageHints);
    await setEditorHints(strapi, globalHints);
    await setEditorHints(strapi, brandHints);
    await setEditorHints(strapi, projectHints);
    await setEditorHints(strapi, telIsraelLandingHints);
    await seedTelIsraelLanding(strapi);
  },
};
