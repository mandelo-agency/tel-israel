import type { StrapiApp } from '@strapi/strapi/admin';
import { RedirectCsvAction } from './RedirectCsvAction';

export default {
  bootstrap(app: StrapiApp) {
    app.getPlugin('content-manager').injectComponent('listView', 'actions', {
      name: 'redirect-csv',
      Component: RedirectCsvAction,
    });
  },
};
