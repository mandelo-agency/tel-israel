import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

function load(path, imports = {}, globals = {}) {
    const module = { exports: {} };
    const source = readFileSync(new URL(`../src/${path}`, import.meta.url), 'utf8');
    const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
    runInNewContext(outputText, { module, exports: module.exports, URL, Response, AbortSignal, require: name => imports[name], ...globals });
    return module.exports;
}

const rules = load('lib/redirect-rules.ts');
const row = (from, to, statusCode = 301, host) => ({ from, to, statusCode, host });
const fixtures = [row('/old/', '/new?fixed=yes', 301), row('/old', '/host-new', 302, 'old.test')];
const match = (rows, path = '/old', host = 'site.test') => rules.findRedirect(rows, path, host);
assert.equal(match(fixtures).to, '/new?fixed=yes');
assert.equal(match(fixtures, '/old/', 'old.test').statusCode, 302);
assert.equal(match(fixtures, '/old/child'), null);
assert.equal(match([row('/fr/café', '/new')], '/fr/caf%c3%a9').to, '/new');
assert.equal(match([row('/old', '/old?again=1')]), null);
assert.equal(match([row('/old', '/new'), row('/new', '/old/')]), null);
assert.equal(match([row('/old', 'https://other.test/b'), row('/b', 'https://site.test/old', 301, 'other.test')]), null);
for (const from of ['/a/../old', '/%2e%2e/old', '/a%2fb', '/a%252fb', '//old', '/old?bad=1', '/old/*']) assert.equal(rules.redirectPath(from), null);
for (const to of ['javascript:alert(1)', '//example.test', 'https://a:b@example.test', '/%5cold']) assert.equal(match([row('/old', to)]), null);
assert.equal(match([row('/old', '/new', 304)]), null);

const env = { STRAPI_REDIRECTS_ENABLED: 'true', REVALIDATE_SECRET: 'test-only', VERCEL_URL: 'deployment.test' };
const loads = [];
const { GET } = load('app/api/redirect-rules/route.ts', {
    '@/lib/redirect-rules': rules,
    '@/lib/strapi': { strapiFetch: async (path, options) => {
        loads.push({ path, options });
        return { data: options.pagination.page === 1 ? [fixtures[0]] : [fixtures[1]], meta: { pagination: { pageCount: 2 } } };
    } },
}, { process: { env } });
const lookup = 'https://deployment.test/api/redirect-rules?path=%2Fold&host=old.test';
assert.equal((await GET(new Request(lookup))).status, 401);
assert.equal(loads.length, 0);
const response = await GET(new Request(lookup, { headers: { secret: env.REVALIDATE_SECRET } }));
assert.deepEqual(await response.json(), { to: '/host-new', statusCode: 302 });
assert.equal(loads.length, 2);
assert.ok(loads.every(({ path, options }) => path === '/redirects' && options.type === 'redirect' && options.status === 'published'));

let requests = 0;
const { cmsRedirectResponse } = load('lib/cms-redirect-response.ts', {
    './redirect-rules': rules,
    'next/server': { NextResponse: { redirect: (url, status) => ({ location: url.toString(), status }) } },
}, { process: { env }, fetch: async (url, options) => {
    requests++;
    assert.equal(url.origin, 'https://deployment.test');
    return GET(new Request(url, options));
} });
const url = 'https://site.test/old/?fixed=ignored&utm=one&utm=two';
const request = { url, nextUrl: new URL(url), method: 'GET', cookies: { has: () => false } };
const redirect = await cmsRedirectResponse(request);
assert.equal(redirect.location, 'https://site.test/new?fixed=yes&utm=one&utm=two');
assert.equal(redirect.status, 301);
assert.equal(await cmsRedirectResponse({ ...request, method: 'POST' }), null);
assert.equal(await cmsRedirectResponse({ ...request, cookies: { has: () => true } }), null);
assert.equal(requests, 1);
console.log('PASS CMS redirects: scope, exact paths, loop protection, published pagination, access, preview and queries');
