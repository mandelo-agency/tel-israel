import type { Metadata } from "next";

/**
 * Setup guide — never indexed. Developer-facing deploy instructions;
 * a live client site must not rank for them. See also robots.ts.
 */
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function SetupLayout({ children }: { children: React.ReactNode }) {
    return children;
}
