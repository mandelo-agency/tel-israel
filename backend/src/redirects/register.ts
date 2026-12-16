import { createHash } from 'node:crypto';
import type { Core } from '@strapi/strapi';
import { exportRedirectCsv, isRedirectAdministrator, MAX_CSV_BYTES, planRedirectImport, REDIRECT_UID } from './csv';

const MAX_SAVED_ROWS = 10000;
const fields = ['from', 'to', 'statusCode', 'host'];

export function registerRedirectTransfer(strapi: Core.Strapi) {
  const uid = REDIRECT_UID as any;
  const records = strapi.db.query(uid);
  const table = strapi.db.metadata.get(uid).tableName;
  const siteUrl = process.env.WORKLIST_SITE_URL ?? '';
  const siteHost = URL.canParse(siteUrl) ? new URL(siteUrl).hostname.replace(/\.$/, '') : undefined;

  const route = (method: 'GET' | 'POST', path: string, handler: (ctx: any) => Promise<unknown>) => ({
    method, path, info: {},
    config: { policies: ['admin::isAuthenticatedAdmin'] },
    async handler(ctx: any) {
      ctx.set('Cache-Control', 'private, no-store');
      const userId = ctx.state.user?.id;
      if (!userId) return ctx.forbidden('Only a Super Admin can import or export redirects.');
      const user = await strapi.db.query('admin::user').findOne({
        where: { id: userId, isActive: true, blocked: false }, populate: ['roles'],
      });
      if (!isRedirectAdministrator(user)) return ctx.forbidden('Only a Super Admin can import or export redirects.');
      ctx.body = { data: await handler(ctx) };
    },
  });

  async function readRows(ctx: any, draftsOnly = false) {
    const rows = await records.findMany({
      select: fields,
      ...(draftsOnly ? { where: { publishedAt: { $null: true } } } : {}),
      orderBy: [{ from: 'asc' }, { host: 'asc' }, { id: 'asc' }],
      limit: MAX_SAVED_ROWS + 1,
    });
    if (rows.length > MAX_SAVED_ROWS) ctx.throw(422, 'There are too many saved redirects for CSV transfer.');
    return rows;
  }

  function inputCsv(ctx: any) {
    const csv = ctx.request.body?.csv;
    if (typeof csv !== 'string' || !csv.trim()) ctx.throw(400, 'Choose a CSV file first.');
    if (Buffer.byteLength(csv) > MAX_CSV_BYTES) ctx.throw(400, 'Use a CSV file under 512 KB.');
    return csv as string;
  }

  async function plan(ctx: any, csv: string) {
    const existing = await readRows(ctx);
    try { return planRedirectImport(csv, existing, siteHost); }
    catch (error) { return ctx.throw(400, (error as Error).message); }
  }

  function preview(result: ReturnType<typeof planRedirectImport>) {
    return {
      ready: result.drafts.length, skipped: result.skipped, issues: result.issues,
      fingerprint: createHash('sha256').update(JSON.stringify(result)).digest('hex'),
    };
  }

  strapi.server.routes({ type: 'admin', prefix: '/redirect-transfer', routes: [
    route('GET', '/export', async ctx => ({ csv: exportRedirectCsv(await readRows(ctx, true)) })),
    route('POST', '/preview', async ctx => preview(await plan(ctx, inputCsv(ctx)))),
    route('POST', '/import', async ctx => {
      const csv = inputCsv(ctx);
      const expected = ctx.request.body?.fingerprint;
      if (typeof expected !== 'string' || !/^[0-9a-f]{64}$/.test(expected)) ctx.throw(400, 'Preview the CSV before importing.');
      return strapi.db.transaction(async ({ trx }) => {
        // Serialize validation plus inserts with native Content Manager writes.
        // The Postgres lock allows readers while preventing concurrent writes.
        const client = strapi.db.connection.client.config.client;
        if (client === 'pg' || client === 'postgres' || client === 'postgresql') {
          await trx.raw('LOCK TABLE ?? IN SHARE ROW EXCLUSIVE MODE', [table]);
        } else if (client === 'sqlite' || client === 'sqlite3' || client === 'better-sqlite3') {
          await trx(table).whereRaw('1 = 0').update({ id: trx.ref('id') });
        } else {
          ctx.throw(501, 'Redirect CSV import requires PostgreSQL or SQLite.');
        }
        const result = await plan(ctx, csv);
        if (preview(result).fingerprint !== expected) ctx.throw(409, 'The redirect list changed. Check the CSV again before importing.');
        for (const rule of result.drafts) await strapi.documents(uid).create({ data: rule, status: 'draft' });
        return { created: result.drafts.length };
      });
    }),
  ] });
}
