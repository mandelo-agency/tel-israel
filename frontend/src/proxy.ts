import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";
import type { NextRequest } from "next/server";
import { cmsRedirectResponse } from "@/lib/cms-redirect-response";

const intl = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
    return await cmsRedirectResponse(request) ?? intl(request);
}

export const config = {
    // Match all pathnames except API routes, Next internals, and files with an extension
    matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
