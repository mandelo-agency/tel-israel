const STATUSES = [301, 302, 303, 307, 308] as const;
type RedirectStatus = (typeof STATUSES)[number];

export type RedirectRule = { from: string; to: string; statusCode: number; host?: string | null };
export type RedirectMatch = { to: string; statusCode: RedirectStatus };

export function redirectPath(value: string): string | null {
    const path = value.trim();
    if (!path.startsWith('/') || /\/\/|[?#*\\\s\u0000-\u001f\u007f]|%(?:2f|5c|00|25)|%(?![\da-f]{2})|(?:^|\/)(?:\.|%2e){1,2}(?=\/|$)/i.test(path)) return null;
    return new URL(path, 'https://redirect.invalid').pathname.replace(/%[\da-f]{2}/gi, byte => byte.toUpperCase()).replace(/\/$/, '') || '/';
}

export function redirectTarget(value: string, origin: string): URL | null {
    const to = value.trim();
    if (/[\\\s\u0000-\u001f\u007f]/.test(to)) return null;
    if (to.startsWith('/')) {
        if (!redirectPath(to.split(/[?#]/, 1)[0])) return null;
    } else if (!/^https?:\/\/[^/]/i.test(to)) return null;
    try {
        const url = new URL(to, origin);
        return url.username || url.password ? null : url;
    } catch {
        return null;
    }
}

export function redirectStatus(value: number): RedirectStatus | null {
    return STATUSES.find(status => status === value) ?? null;
}

export function findRedirect(rules: RedirectRule[], path: string, host: string): RedirectMatch | null {
    const source = redirectPath(path);
    if (!source) return null;
    const scoped = new Map<string, Map<string, RedirectMatch>>();
    const defaults = new Map<string, RedirectMatch>();
    const origin = `https://${host}`;
    for (const rule of rules) {
        const from = redirectPath(rule.from);
        const to = redirectTarget(rule.to, origin);
        const statusCode = redirectStatus(rule.statusCode);
        if (!from || !to || !statusCode) continue;
        const scope = rule.host?.trim().toLowerCase();
        const map = scope ? scoped.get(scope) ?? new Map<string, RedirectMatch>() : defaults;
        if (scope) scoped.set(scope, map);
        if (!map.has(from)) map.set(from, { to: rule.to.trim(), statusCode });
    }

    const lookup = (from: string, hostname: string) => scoped.get(hostname)?.get(from) ?? defaults.get(from);
    const first = lookup(source, host);
    if (!first) return null;
    const visited = new Set([`${host}${source}`]);
    let currentHost = host;
    for (let rule: RedirectMatch | undefined = first; rule;) {
        const target = redirectTarget(rule.to, `https://${currentHost}`);
        if (!target || (target.hostname !== host && !scoped.has(target.hostname))) break;
        const next = redirectPath(target.pathname);
        if (!next) break;
        currentHost = target.hostname;
        const key = `${currentHost}${next}`;
        if (visited.has(key)) return null;
        visited.add(key);
        rule = lookup(next, currentHost);
    }
    return first;
}
