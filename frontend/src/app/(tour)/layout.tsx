import type { Metadata } from "next";

/**
 * Framework pages — never indexed. The tour is a developer-facing walkthrough
 * of the boilerplate; a live client site must not rank for it. robots.ts
 * additionally disallows crawling these paths; this metadata is the
 * belt-and-braces noindex on the pages themselves.
 */
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function TourGroupLayout({ children }: { children: React.ReactNode }) {
    return children;
}
