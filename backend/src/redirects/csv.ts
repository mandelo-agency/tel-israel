export const REDIRECT_UID = 'api::redirect.redirect' as const;
export const MAX_CSV_BYTES = 512 * 1024;
const MAX_ROWS = 1000;
const COLUMNS = ['from', 'to', 'statusCode', 'host'] as const;
const CODES = new Set([301, 302, 303, 307, 308]);

export type Redirect = { from: string; to: string; statusCode: number; host: string | null };
type Issue = { line: number; message: string };
type Input = Record<string, unknown>;

export function isRedirectAdministrator(user?: { roles?: Array<{ code?: string }> }) {
  return user?.roles?.some(role => role.code === 'strapi-super-admin') === true;
}

// CSV fields may be quoted, contain escaped quotes, and span physical lines.
function readCsv(input: string) {
  const csv = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const rows: { line: number; fields: string[] }[] = [];
  let fields: string[] = [];
  let value = '';
  let state: 'plain' | 'quoted' | 'closed' = 'plain';
  let line = 1;
  let start = line;
  for (let index = 0; index <= csv.length; index++) {
    const char = csv[index] ?? '\n';
    if (state === 'quoted') {
      if (index === csv.length) throw new Error(`Line ${start} has an unclosed quote.`);
      if (char === '"' && csv[index + 1] === '"') { value += char; index++; }
      else if (char === '"') state = 'closed';
      else value += char;
    } else if (char === ',' || char === '\n') {
      fields.push(value);
      value = '';
      state = 'plain';
      if (char === '\n') {
        if (fields.some(field => field.trim())) rows.push({ line: start, fields });
        if (rows.length > MAX_ROWS + 1) throw new Error(`Use up to ${MAX_ROWS} redirects per file.`);
        fields = [];
        start = line + 1;
      }
    } else if (char === '"' && state === 'plain' && !value) state = 'quoted';
    else if (char === '"' || state === 'closed') throw new Error(`Line ${line} has an invalid quote.`);
    else value += char;
    if (char === '\n') line++;
  }
  const header = rows.shift()?.fields.map(field => field.trim().toLowerCase()) ?? [];
  const allowed = new Set<string>(COLUMNS.map(column => column.toLowerCase()));
  if (!header.includes('from') || !header.includes('to') || new Set(header).size !== header.length || header.some(field => !allowed.has(field))) {
    throw new Error('Use the columns from, to, statusCode and host. Only from and to are required.');
  }
  return { header, rows };
}

function normalizePath(path: string) {
  if (!path.startsWith('/') || path.includes('//') || /[\\\s?#*\u0000-\u001f\u007f]|%(?:00|2f|5c|25)/i.test(path)
    || /(?:^|\/)(?:\.|%2e){1,2}(?=\/|$)/i.test(path) || /%(?![\da-f]{2})/i.test(path)) return null;
  return new URL(path, 'https://redirect.invalid').pathname.replace(/%[\da-f]{2}/gi, value => value.toUpperCase()).replace(/\/$/, '') || '/';
}

function normalizeHost(host: string) {
  const normalized = host.toLowerCase();
  return normalized.length <= 253 && normalized.split('.').every(label => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(label)) ? normalized : null;
}

function targetAddress(value: string, host: string) {
  if (/[\\\s\u0000-\u001f\u007f]/.test(value)) return null;
  if (value.startsWith('/')) {
    const path = normalizePath(value.split(/[?#]/, 1)[0]);
    return path ? { path, host } : null;
  }
  const match = /^https?:\/\/([^/?#]+)(\/[^?#]*)?(?:[?#].*)?$/i.exec(value);
  if (!match || match[1].includes('@')) return null;
  try {
    const url = new URL(value);
    const path = normalizePath(match[2] || '/');
    return path && !url.username && !url.password ? { path, host: url.hostname.replace(/\.$/, '') } : null;
  } catch { return null; }
}

function text(value: unknown) { return typeof value === 'string' ? value.trim() : ''; }
const keyFor = (host: string, from: string) => `${host}\t${from}`;
const sameRule = (left: Redirect, right: Redirect) => left.to === right.to && left.statusCode === right.statusCode;

function readRule(raw: Input): Redirect {
  const from = normalizePath(text(raw.from));
  const to = text(raw.to);
  const hostname = text(raw.host);
  const host = hostname ? normalizeHost(hostname) : null;
  const statusCode = raw.statusCode == null || raw.statusCode === '' ? 301 : Number(raw.statusCode);
  if (!from || from.length > 255) throw new Error('Use an exact source path beginning with /, up to 255 characters.');
  if (!to || to.length > 255 || !targetAddress(to, host ?? '')) throw new Error('Use a destination path beginning with / or a full HTTP(S) URL, up to 255 characters.');
  if (hostname && !host) throw new Error('Enter a host name without a protocol, port or path.');
  if (!CODES.has(statusCode)) throw new Error('Use status 301, 302, 303, 307 or 308.');
  return { from, to, statusCode, host };
}

export function planRedirectImport(csv: string, existing: Input[], siteHost?: string) {
  if (Buffer.byteLength(csv) > MAX_CSV_BYTES) throw new Error('Use a CSV file under 512 KB.');
  const { header, rows } = readCsv(csv);
  const issues: Issue[] = [];
  const saved = new Map<string, Redirect[]>();
  for (const row of existing) {
    const from = normalizePath(text(row.from));
    const host = text(row.host) ? normalizeHost(text(row.host)) : '';
    if (!from || host === null) continue;
    const key = keyFor(host, from);
    const entries = saved.get(key) ?? [];
    entries.push({ from, host: host || null, to: text(row.to), statusCode: Number(row.statusCode ?? 301) });
    saved.set(key, entries);
  }
  const proposed = new Map<string, { rule: Redirect; line: number }>();
  const conflicting = new Set<string>();
  let skipped = 0;
  for (const { line, fields } of rows) {
    try {
      if (fields.length !== header.length) throw new Error('This row has the wrong number of columns.');
      const raw = Object.fromEntries(header.map((column, index) => [column === 'statuscode' ? 'statusCode' : column, fields[index].trim()]));
      const rule = readRule(raw);
      const key = keyFor(rule.host ?? '', rule.from);
      const previous = saved.get(key);
      if (previous) {
        if (!previous.every(entry => sameRule(entry, rule))) throw new Error('A different redirect already uses this source and host.');
        skipped++;
        continue;
      }
      const inFile = proposed.get(key);
      if (conflicting.has(key)) throw new Error('The CSV has different redirects for this source and host.');
      if (inFile) {
        if (sameRule(inFile.rule, rule)) { skipped++; continue; }
        conflicting.add(key);
        proposed.delete(key);
        issues.push({ line: inFile.line, message: 'The CSV has different redirects for this source and host.' });
        throw new Error('The CSV has different redirects for this source and host.');
      }
      proposed.set(key, { line, rule });
    } catch (error) { issues.push({ line, message: (error as Error).message }); }
  }

  const rules = new Map([...saved].map(([key, variants]) => [key, [...new Map(variants.map(rule => [rule.to, rule])).values()]]));
  for (const [key, { rule }] of proposed) rules.set(key, [rule]);
  const explicitHosts = new Set(['']);
  if (siteHost) explicitHosts.add(siteHost);
  for (const variants of rules.values()) if (variants[0].host) explicitHosts.add(variants[0].host);

  // Match the site's host-specific rule first, then the rule for every host.
  // Check all target variants so an existing unpublished edit cannot hide a loop.
  let visitedRules = 0;
  function hasLoop(host: string, from: string, visiting: Set<string>, checked: Set<string>): boolean {
    const key = keyFor(host, from);
    if (checked.has(key)) return false;
    const matches = rules.get(key) ?? rules.get(keyFor('', from));
    if (!matches) return false;
    if (visiting.has(key) || visiting.size >= 100) return true;
    if (++visitedRules > 100000) throw new Error('There are too many redirect paths to check. Try a smaller CSV.');
    visiting.add(key);
    const found = matches.some(rule => {
      const target = targetAddress(rule.to, host);
      return target !== null && explicitHosts.has(target.host) && hasLoop(target.host, target.path, visiting, checked);
    });
    visiting.delete(key);
    if (!found) checked.add(key);
    return found;
  }

  const drafts: Redirect[] = [];
  for (const { rule, line } of proposed.values()) {
    const hosts = rule.host ? [rule.host] : explicitHosts;
    const loops = [...hosts].some(host => {
      // A host-specific rule shadows the candidate on that host.
      if (!rule.host && host && rules.has(keyFor(host, rule.from))) return false;
      return hasLoop(host, rule.from, new Set(), new Set());
    });
    if (loops) issues.push({ line, message: 'This redirect leads to a loop or a chain of 100 redirects.' });
    else drafts.push(rule);
  }
  return { drafts, skipped, issues: issues.sort((a, b) => a.line - b.line) };
}

export function exportRedirectCsv(rows: Input[]) {
  function cell(value: unknown) {
    const raw = String(value ?? '');
    const safe = /^\s*[=+\-@]|^[\t\r\n]/.test(raw) ? `'${raw}` : raw;
    return /[",\r\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
  }
  return '\uFEFF' + [COLUMNS.join(','), ...rows.map(row => COLUMNS.map(column => cell(row[column])).join(','))].join('\r\n') + '\r\n';
}
