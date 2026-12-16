import { NextResponse, type NextRequest } from "next/server";
import { cmsRedirectResponse } from "@/lib/cms-redirect-response";

export default async function proxy(request: NextRequest) {
    return await cmsRedirectResponse(request) ?? NextResponse.next();
}

export const config = {
    // Match all pathnames except API routes, Next internals, and files with an extension
    matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
