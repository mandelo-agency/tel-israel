import type { Metadata } from "next";

/** Framework page — never indexed (developer-facing styleguide). */
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function StyleguideLayout({ children }: { children: React.ReactNode }) {
    return children;
}
