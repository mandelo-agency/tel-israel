import { NextResponse, type NextRequest } from 'next/server';
import { redirectStatus, redirectTarget, type RedirectMatch } from './redirect-rules';

export async function cmsRedirectResponse(request: NextRequest) {
    const secret = process.env.REVALIDATE_SECRET;
    if (process.env.STRAPI_REDIRECTS_ENABLED !== 'true' || !secret || !['GET', 'HEAD'].includes(request.method) || request.cookies.has('__prerender_bypass')) return null;
    const { hostname, pathname, searchParams } = request.nextUrl;
    const vercelHost = process.env.VERCEL_URL;
    const siteOrigin = vercelHost ? `https://${vercelHost}` : `http://127.0.0.1:${process.env.PORT || '3000'}`;

    try {
        const lookup = new URL('/api/redirect-rules', siteOrigin);
        lookup.searchParams.set('path', pathname);
        lookup.searchParams.set('host', hostname);
        const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
        const response = await fetch(lookup, {
            headers: { secret, ...(vercelHost && bypass ? { 'x-vercel-protection-bypass': bypass } : {}) },
            redirect: 'error', signal: AbortSignal.timeout(2000),
        });
        if (response.status !== 200) return null;
        const match = await response.json() as RedirectMatch;
        const target = redirectTarget(match.to, request.url);
        const status = redirectStatus(match.statusCode);
        if (!target || !status) return null;
        const targetKeys = new Set(target.searchParams.keys());
        for (const [key, value] of searchParams) {
            if (!targetKeys.has(key)) target.searchParams.append(key, value);
        }
        return NextResponse.redirect(target, status);
    } catch {
        return null;
    }
}
