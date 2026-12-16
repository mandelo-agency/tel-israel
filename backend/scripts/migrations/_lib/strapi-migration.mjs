/**
 * Shared helpers for content migrations: `scripts/migrations/<feature>/migrate.mjs`.
 * See README.md next to this file for the convention.
 */
import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, extname, join } from "node:path";

const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".gif": "image/gif" };

/** Reads KEY=value lines from the main checkout's frontend/.env.local (works from a worktree too). */
function mainCheckoutEnv() {
    try {
        const gitDir = execSync("git rev-parse --path-format=absolute --git-common-dir", { encoding: "utf8" }).trim();
        const file = join(dirname(gitDir), "frontend", ".env.local");
        if (!existsSync(file)) return { file: null, vars: {} };
        const vars = {};
        for (const line of readFileSync(file, "utf8").split("\n")) {
            const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
            if (m) vars[m[1]] = m[2].replace(/^["']|["']$/g, "");
        }
        return { file, vars };
    } catch {
        return { file: null, vars: {} };
    }
}

/**
 * CMS URL:  --url=<url>  >  STRAPI_URL  >  NEXT_PUBLIC_STRAPI_URL in main frontend/.env.local
 * Token:    STRAPI_TOKEN  >  STRAPI_MIGRATION_TOKEN in main frontend/.env.local (full access)
 * Mode:     dry run unless --apply
 */
export function loadConfig(argv = process.argv.slice(2)) {
    const arg = argv.find((a) => a.startsWith("--url="));
    const { file, vars } = mainCheckoutEnv();
    const url = (arg?.slice(6) || process.env.STRAPI_URL || vars.NEXT_PUBLIC_STRAPI_URL || "").replace(/\/+$/, "");
    const token = process.env.STRAPI_TOKEN || vars.STRAPI_MIGRATION_TOKEN;
    const urlFrom = arg ? "--url" : process.env.STRAPI_URL ? "STRAPI_URL" : vars.NEXT_PUBLIC_STRAPI_URL ? file : null;
    const tokenFrom = process.env.STRAPI_TOKEN ? "STRAPI_TOKEN" : vars.STRAPI_MIGRATION_TOKEN ? file : null;
    if (!url || !token) {
        console.error("Need a CMS URL (--url=… or STRAPI_URL) and a full-access token (STRAPI_TOKEN or STRAPI_MIGRATION_TOKEN in the main frontend/.env.local).");
        process.exit(1);
    }
    return { url, token, apply: argv.includes("--apply"), urlFrom, tokenFrom };
}

export function createClient({ url, token }) {
    return async function api(path, init = {}) {
        const res = await fetch(`${url}${path}`, { ...init, headers: { Authorization: `Bearer ${token}`, ...(init.headers || {}) } });
        const text = await res.text();
        let body = null;
        try {
            body = text ? JSON.parse(text) : null;
        } catch {
            body = text;
        }
        return { status: res.status, body };
    };
}

async function findMedia(api, name) {
    const { status, body } = await api(`/api/upload/files?filters[name][$eq]=${encodeURIComponent(name)}`);
    if (status !== 200) throw new Error(`GET upload files (${name}) -> ${status} ${JSON.stringify(body)}`);
    return body;
}

async function uploadMedia(api, assetsDir, spec) {
    const bytes = await readFile(join(assetsDir, spec.file));
    const form = new FormData();
    form.append("files", new Blob([bytes], { type: MIME[extname(spec.file).toLowerCase()] || "application/octet-stream" }), spec.name);
    form.append("fileInfo", JSON.stringify({ name: spec.name, alternativeText: spec.alt ?? "" }));
    const { status, body } = await api("/api/upload", { method: "POST", body: form });
    if (status !== 200 && status !== 201) throw new Error(`POST upload (${spec.name}) -> ${status} ${JSON.stringify(body)}`);
    return body[0];
}

/**
 * Fills one single type, idempotently.
 *
 * @param {object} o
 * @param {string} o.assetsDir   absolute path to `<feature>/assets`
 * @param {string} o.endpoint    REST path, e.g. "/api/call-button"
 * @param {string} o.populate    query string for the read-back, e.g. "populate=avatar"
 * @param {Record<string, {file: string, name: string, alt?: string}>} o.media
 *        media keyed by your own key: `file` in assetsDir, `name` is the unique file name in the
 *        Media Library (found again by it, so it's uploaded once)
 * @param {(media: Record<string, {id: number}>) => object} o.data  body for PUT, gets the media files
 * @param {(entry: object|null) => unknown} o.summarize  entry from the API -> plain value to compare
 * @param {unknown} o.expected   what summarize() must return after the write
 */
export async function migrateSingleType({ assetsDir, endpoint, populate = "", media = {}, data, summarize, expected }) {
    const cfg = loadConfig();
    const api = createClient(cfg);
    const read = async () => {
        const { status, body } = await api(`${endpoint}${populate ? `?${populate}` : ""}`);
        if (status === 404) return null;
        if (status !== 200) throw new Error(`GET ${endpoint} -> ${status} ${JSON.stringify(body)}`);
        return body.data ?? null;
    };
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

    console.log(`${cfg.apply ? "APPLY" : "DRY RUN"} ${endpoint} on ${cfg.url} (url from ${cfg.urlFrom}, token from ${cfg.tokenFrom})`);

    // Before
    const before = summarize(await read());
    const mediaBefore = {};
    for (const [key, spec] of Object.entries(media)) mediaBefore[key] = await findMedia(api, spec.name);
    const mediaCount = (m) => Object.values(m).reduce((n, files) => n + files.length, 0);
    console.log("Before:", JSON.stringify(before));

    // Plan
    console.log(`Entry: ${before == null ? "create" : same(before, expected) ? "unchanged" : "update"} -> ${JSON.stringify(expected)}`);
    for (const [key, spec] of Object.entries(media)) {
        const found = mediaBefore[key];
        if (found.length > 1) console.warn(`Warning: ${found.length} files named ${spec.name}, using the first.`);
        console.log(`Media ${key}: ${found.length ? `reuse ${spec.name} #${found[0].id}` : `upload ${spec.file} as ${spec.name}`}`);
    }
    if (!cfg.apply) {
        console.log("Dry run: nothing written. Re-run with --apply.");
        return;
    }

    // Write
    const files = {};
    for (const [key, spec] of Object.entries(media)) files[key] = mediaBefore[key][0] ?? (await uploadMedia(api, assetsDir, spec));
    const { status, body } = await api(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: data(files) }),
    });
    if (status !== 200) throw new Error(`PUT ${endpoint} -> ${status} ${JSON.stringify(body)}`);

    // Read back
    const after = summarize(await read());
    const mediaAfter = {};
    for (const [key, spec] of Object.entries(media)) mediaAfter[key] = await findMedia(api, spec.name);
    console.log("After:", JSON.stringify(after));
    console.log(`Counts: entries ${before == null ? 0 : 1} -> ${after == null ? 0 : 1}; media files ${mediaCount(mediaBefore)} -> ${mediaCount(mediaAfter)}`);
    if (!same(after, expected)) {
        console.error("Read-back mismatch. Expected:", JSON.stringify(expected));
        process.exitCode = 1;
        return;
    }
    console.log("Read-back OK.");
}

/** Runs a migration's main() and exits 1 with the message on error. */
export function run(main) {
    main().catch((err) => {
        console.error(err.message);
        process.exit(1);
    });
}

/**
 * Fills a collection type, idempotently: one entry per item, found again by a unique key field
 * (e.g. `name` or `slug`). Missing entries are created, changed ones updated, others left alone.
 * Entries in the CMS that are not in `items` are never touched.
 *
 * @param {object} o
 * @param {string} o.assetsDir   absolute path to `<feature>/assets`
 * @param {string} o.endpoint    REST path of the collection, e.g. "/api/brands"
 * @param {string} o.key         unique field to match on, e.g. "name"
 * @param {string} o.populate    query string for reads, e.g. "populate=photo"
 * @param {boolean} [o.publish]  draft & publish types: write with status=published
 * @param {Array<{match: string, media?: Record<string, {file: string, name: string, alt?: string}>, data: (media: Record<string, {id: number}>) => object, expected: unknown}>} o.items
 *        per entry: the value of `key` it is found by, its media (as in migrateSingleType), the POST/PUT body
 *        and what summarize() must return
 * @param {(entry: object|null) => unknown} o.summarize  entry from the API -> plain value to compare
 */
export async function migrateCollection({ assetsDir, endpoint, key, populate = "", publish = false, items, summarize }) {
    const cfg = loadConfig();
    const api = createClient(cfg);
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const status = publish ? "status=published&" : "";
    const findEntry = async (value) => {
        const q = `${status}filters[${key}][$eq]=${encodeURIComponent(value)}${populate ? `&${populate}` : ""}`;
        const { status: code, body } = await api(`${endpoint}?${q}`);
        if (code !== 200) throw new Error(`GET ${endpoint} (${key}=${value}) -> ${code} ${JSON.stringify(body)}`);
        if (body.data.length > 1) console.warn(`Warning: ${body.data.length} entries with ${key}=${value}, using the first.`);
        return body.data[0] ?? null;
    };
    const total = async () => {
        const { status: code, body } = await api(`${endpoint}?${status}pagination[pageSize]=1`);
        if (code !== 200) throw new Error(`GET ${endpoint} -> ${code} ${JSON.stringify(body)}`);
        return body.meta.pagination.total;
    };
    const allMedia = items.flatMap((item) => Object.values(item.media ?? {}));
    const mediaCount = async () => {
        let n = 0;
        for (const spec of allMedia) n += (await findMedia(api, spec.name)).length;
        return n;
    };

    console.log(`${cfg.apply ? "APPLY" : "DRY RUN"} ${endpoint} on ${cfg.url} (url from ${cfg.urlFrom}, token from ${cfg.tokenFrom})`);

    // Before + plan
    const entriesBefore = await total();
    const mediaBefore = await mediaCount();
    const plan = [];
    for (const item of items) {
        const value = item.match;
        const entry = await findEntry(value);
        const before = entry && summarize(entry);
        const action = entry == null ? "create" : same(before, item.expected) ? "unchanged" : "update";
        console.log(`Entry ${key}=${value}: ${action}${action === "update" ? ` (was ${JSON.stringify(before)})` : ""}`);
        const media = {};
        for (const [mkey, spec] of Object.entries(item.media ?? {})) {
            const found = await findMedia(api, spec.name);
            if (found.length > 1) console.warn(`Warning: ${found.length} files named ${spec.name}, using the first.`);
            console.log(`  Media ${mkey}: ${found.length ? `reuse ${spec.name} #${found[0].id}` : `upload ${spec.file} as ${spec.name}`}`);
            media[mkey] = found[0] ?? null;
        }
        plan.push({ item, value, entry, action, media });
    }
    console.log(`Before: entries ${entriesBefore}, media files ${mediaBefore}`);
    if (!cfg.apply) {
        console.log("Dry run: nothing written. Re-run with --apply.");
        return;
    }

    // Write
    for (const { item, entry, action, media } of plan) {
        if (action === "unchanged") continue;
        for (const [mkey, spec] of Object.entries(item.media ?? {})) media[mkey] ??= await uploadMedia(api, assetsDir, spec);
        const path = entry ? `${endpoint}/${entry.documentId}` : endpoint;
        const { status: code, body } = await api(`${path}${publish ? "?status=published" : ""}`, {
            method: entry ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: item.data(media) }),
        });
        if (code !== 200 && code !== 201) throw new Error(`${entry ? "PUT" : "POST"} ${path} -> ${code} ${JSON.stringify(body)}`);
    }

    // Read back
    let mismatches = 0;
    for (const { item, value } of plan) {
        const after = summarize(await findEntry(value));
        if (!same(after, item.expected)) {
            mismatches++;
            console.error(`Read-back mismatch for ${key}=${value}. Got ${JSON.stringify(after)}, expected ${JSON.stringify(item.expected)}`);
        }
    }
    console.log(`Counts: entries ${entriesBefore} -> ${await total()}; media files ${mediaBefore} -> ${await mediaCount()}`);
    if (mismatches) {
        process.exitCode = 1;
        return;
    }
    console.log(`Read-back OK (${plan.length} entries).`);
}
