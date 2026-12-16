const assert = require('node:assert/strict');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { rmSync } = require('node:fs');
const { exportRedirectCsv, isRedirectAdministrator, planRedirectImport, REDIRECT_UID } = require('../src/redirects/csv.ts');

const plan = (body, saved = []) => planRedirectImport(`from,to,statusCode,host\r\n${body}`, saved);
const rule = (from, to, host = null, statusCode = 301) => ({ from, to, statusCode, host });

const valid = [rule('/old', '/new?next=abc,def'), rule('/en/page', 'https://example.invalid/new', 'example.com', 308)];
assert.deepEqual(planRedirectImport(exportRedirectCsv(valid), []).drafts, valid, 'CSV round trips with BOM and quoted commas');
assert.deepEqual(planRedirectImport('to,from\n/new,/old', []).drafts, [rule('/old', '/new')]);
assert.deepEqual(plan('/old/,/new,,').drafts, [rule('/old', '/new')]);
assert.deepEqual(plan('/old,/new,,EXAMPLE.COM').drafts, [rule('/old', '/new', 'example.com')]);
assert.deepEqual(plan('/café,/new,,', [rule('/caf%c3%a9', '/new')]), { drafts: [], skipped: 1, issues: [] });
assert.equal(plan('/café,/new,,').drafts[0].from, '/caf%C3%A9');
assert.throws(() => plan('/a,"/new'), /unclosed quote/);
assert.throws(() => plan('/a,"/new"junk,,'), /invalid quote/);
assert.throws(() => planRedirectImport('from,to,to\n/a,/b,/c', []), /columns/);
assert.equal(plan('/a,"/new\nline",,\n/old,/new,,').issues[0].line, 2);

for (const badSource of ['/a?b', '/a#b', '//example.com', '/a//b', '/a/*', '/a%00', '/a%2Fb', '/a%5cb', '/a%252fb', '/a/%2e%2e/b', '/a/../b']) {
  assert.equal(plan(`${badSource},/new,,`).issues.length, 1, badSource);
}
for (const badTarget of ['javascript:alert(1)', '//example.com', 'https://person:pass@example.com', '/a/%2e/b', 'https://example.com/a/../b']) {
  assert.equal(plan(`/old,${badTarget},,`).issues.length, 1, badTarget);
}
assert.equal(plan('/a,/b,304,').issues.length, 1);
assert.equal(plan('/a,/b,301,https://example.com').issues.length, 1);
assert.equal(plan('/a,/b,301,example.com:443').issues.length, 1);

assert.deepEqual(plan('/old,/new,,', [rule('/old', '/new')]), { drafts: [], skipped: 1, issues: [] });
assert.equal(plan('/old,/other,,', [rule('/old', '/new')]).issues.length, 1);
assert.equal(plan('/old,/new,,\n/old,/other,,').issues.length, 2);
assert.equal(plan('/old,/new,,\n/old,/new,,').skipped, 1);
assert.equal(plan('/same,/same?query=1,,').issues.length, 1);
assert.equal(plan('/a,/b,,\n/b,/a,,\n/c,/unrelated,,').issues.length, 2);
assert.deepEqual(plan('/a,/b,,\n/b,/a,,\n/c,/unrelated,,').drafts, [rule('/c', '/unrelated')]);
assert.equal(plan('/a,/b,,', [rule('/b', '/a', 'example.com')]).issues.length, 1);
assert.equal(plan('/a,/b,,example.com', [rule('/b', '/c', 'example.com'), rule('/b', '/a')]).issues.length, 0);
assert.equal(plan('/a,https://other.example/b,,example.com', [rule('/b', 'https://example.com/a', 'other.example')]).issues.length, 1);
assert.equal(plan('/a,https://external.example/a,,').drafts.length, 1);
assert.equal(planRedirectImport('from,to\n/a,https://site.example/a', [], 'site.example').issues.length, 1);
const duplicatedChain = Array.from({ length: 65 }, (_, index) => rule(`/${index}`, `/${index + 1}`)).flatMap(entry => [entry, entry]);
assert.equal(plan('/start,/0,,', duplicatedChain).drafts.length, 1, 'Draft and published copies do not duplicate graph traversal');
assert.match(exportRedirectCsv([rule('=1+1', '/new')]), /'=1\+1/);
assert.equal(isRedirectAdministrator({ roles: [{ code: 'strapi-editor' }] }), false);
assert.equal(isRedirectAdministrator({ roles: [{ code: 'strapi-super-admin' }] }), true);

console.log('PASS redirect CSV: escaping, source and target validation, duplicate/conflict handling, host precedence, loop detection and roles');

async function verifyAdminRoutes() {
  const appDir = path.resolve(__dirname, '..');
  const database = `.tmp/redirect-csv-test-${randomUUID()}.db`;
  Object.assign(process.env, {
    ENV_PATH: path.resolve(appDir, '.tmp/no-redirect-csv-test.env'), NODE_ENV: 'test', STRAPI_TELEMETRY_DISABLED: 'true',
    DATABASE_CLIENT: 'sqlite', DATABASE_URL: '', DATABASE_FILENAME: database, WORKLIST_ENABLED: 'false', EVENT_SYNC_CRON: 'off',
    APP_KEYS: `${randomUUID()},${randomUUID()}`,
  });
  for (const key of ['JWT_SECRET', 'ADMIN_JWT_SECRET', 'API_TOKEN_SALT', 'TRANSFER_TOKEN_SALT', 'ENCRYPTION_KEY']) process.env[key] = randomUUID();
  const { createStrapi } = require('@strapi/strapi');
  const app = createStrapi({ appDir, distDir: path.resolve(appDir, 'dist') });
  try {
    await app.load();
    app.cron.stop();
    await new Promise(resolve => app.server.listen(0, '127.0.0.1', resolve));
    const origin = `http://127.0.0.1:${app.server.httpServer.address().port}`;
    const request = (route, body, token) => fetch(`${origin}${route}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(15000),
    });
    async function login(roleCode) {
      const role = await app.db.query('admin::role').findOne({ where: { code: roleCode } });
      const email = `${roleCode}@example.test`;
      const password = `Test+${randomUUID()}`;
      await app.admin.services.user.create({ email, password, firstname: 'Redirect test', roles: [role.id], isActive: true });
      const response = await request('/admin/login', { email, password });
      assert.equal(response.status, 200);
      return (await response.json()).data.token;
    }
    const endpoint = '/redirect-transfer';
    assert.equal((await request(`${endpoint}/export`)).status, 401);
    const editor = await login('strapi-editor');
    const csv = 'from,to\n/first,/second';
    assert.equal((await request(`${endpoint}/export`, undefined, editor)).status, 403);
    assert.equal((await request(`${endpoint}/preview`, { csv }, editor)).status, 403);
    assert.equal((await request(`${endpoint}/import`, { csv }, editor)).status, 403);
    const admin = await login('strapi-super-admin');
    const check = await request(`${endpoint}/preview`, { csv }, admin);
    assert.equal(check.status, 200);
    const preview = (await check.json()).data;
    assert.equal(preview.ready, 1);
    assert.equal((await app.documents(REDIRECT_UID).findMany({ status: 'draft' })).length, 0);
    assert.equal((await request(`${endpoint}/import`, { csv, fingerprint: 'a'.repeat(64) }, admin)).status, 409);
    const imported = await request(`${endpoint}/import`, { csv, fingerprint: preview.fingerprint }, admin);
    assert.equal(imported.status, 200, await imported.clone().text());
    assert.equal((await imported.json()).data.created, 1);
    assert.equal((await app.documents(REDIRECT_UID).findMany({ status: 'draft' })).length, 1);
    assert.equal((await app.documents(REDIRECT_UID).findMany({ status: 'published' })).length, 0);
    assert.equal((await request(`${endpoint}/import`, { csv, fingerprint: preview.fingerprint }, admin)).status, 409);
    const downloaded = await request(`${endpoint}/export`, undefined, admin);
    assert.equal(downloaded.status, 200);
    assert.match((await downloaded.json()).data.csv, /\/first,\/second,301,/);
    console.log('PASS redirect CSV admin API: signed-in role checks, preview, stale import, draft-only write and export');
  } finally {
    await app.destroy();
    for (const suffix of ['', '-wal', '-shm']) rmSync(path.resolve(appDir, database + suffix), { force: true });
  }
}

verifyAdminRoutes().catch(error => { console.error(error); process.exitCode = 1; });
