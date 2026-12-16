import type { Metadata } from "next";

/** Framework page — never indexed (see robots.ts + the (tour) group layout). */
export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function TourLandingLayout({ children }: { children: React.ReactNode }) {
    return children;
}
