import { findRedirect, type RedirectRule } from '@/lib/redirect-rules';
import { strapiFetch } from '@/lib/strapi';

export async function GET(request: Request) {
    const secret = process.env.REVALIDATE_SECRET;
    if (!secret || request.headers.get('secret') !== secret) return new Response(null, { status: 401 });

    const { searchParams } = new URL(request.url);
    const path = searchParams.get('path');
    const host = searchParams.get('host');
    if (!path || !host || !/^[a-z0-9][a-z0-9.-]*$/i.test(host)) return new Response(null, { status: 400 });

    try {
        const rules: RedirectRule[] = [];
        let pageCount = 1;
        for (let page = 1; page <= pageCount; page++) {
            const result = await strapiFetch<RedirectRule[]>('/redirects', {
                type: 'redirect', status: 'published', fields: ['from', 'to', 'statusCode', 'host'],
                sort: 'id:asc', pagination: { page, pageSize: 100 },
            });
            rules.push(...result.data);
            pageCount = result.meta.pagination?.pageCount ?? 1;
        }
        const match = findRedirect(rules, path, host.toLowerCase());
        return match ? Response.json(match) : new Response(null, { status: 204 });
    } catch {
        return new Response(null, { status: 503 });
    }
}
