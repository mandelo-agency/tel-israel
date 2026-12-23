import type { Metadata } from "next";
import { acme, ubuntu } from "@/fonts/fonts";
import { OrganismFooter } from "@/components/organisms/Footer/OrganismFooter";
import { OrganismNavigation } from "@/components/organisms/Navigation/OrganismNavigation";
import { Preloader } from "@/components/Preloader";
import { ScrollRestorationGuard } from "@/components/ScrollRestorationGuard";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ScrollAnimationsProvider } from "@/components/providers/ScrollAnimationsProvider";
import { PointerMotionProvider } from "@/components/providers/PointerMotionProvider";
import { ScrollLockWatcher } from "@/components/providers/ScrollLockWatcher";
import { Toaster } from "@/components/ui/sonner";
import { PageTransition } from "@/components/transitions/PageTransition";
import { OrganismCallButton } from "@/components/organisms/CallButton/OrganismCallButton";
import "./globals.css";

export const metadata: Metadata = {
    title: {
        default: "strapi-web-boilerplate", // rebrand per project (CLONE.md §6)
        template: "%s | strapi-web-boilerplate", // child page titles append the brand
    },
    description: "Starter boilerplate — replace this title and description per project.",
    icons: {
        icon: [
            { url: "/favicon/favicon.ico", sizes: "any" },
            { url: "/favicon/icon.svg", type: "image/svg+xml" },
        ],
        apple: "/favicon/apple-touch-icon.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="nl" className={`${ubuntu.variable} ${acme.variable} h-full antialiased`}>
            <head>
                <noscript>
                    {/* No-JS fallback: data-scroll-animate elements that ship with
                        opacity-0 / translate-y / etc. for FOUC prevention would stay
                        invisible without JS. Force them to a visible, untransformed
                        state. Crude but accessibility-correct — covers the opacity +
                        transform majority. Clip/mask/etc. start states fall back to
                        whatever the markup naturally renders (acceptable trade-off
                        vs. invisible content). */}
                    <style>{`
                        [data-scroll-animate] {
                            opacity: 1 !important;
                            transform: none !important;
                            filter: none !important;
                            clip-path: none !important;
                            -webkit-clip-path: none !important;
                            mask-image: none !important;
                            -webkit-mask-image: none !important;
                        }
                    `}</style>
                </noscript>
            </head>
            <body className="min-h-full flex flex-col">
                {/* Scroll-restoration guard — disables the browser's auto scroll
                    restoration and pins the first paint to the top. A client
                    component (runs in a layout effect), NOT an inline <script>:
                    React 19 / Next 16.2 warn about any <script> rendered inside a
                    component and re-warn on every layout re-render. See ScrollRestorationGuard.tsx. */}
                <ScrollRestorationGuard />
                    <Preloader label="Tel Israël" className="bg-tel-night text-white" textClassName="block font-heading text-5xl" />
                    <LenisProvider>
                        <ScrollLockWatcher />
                    <PageTransition>
                        <ScrollAnimationsProvider>
                            <PointerMotionProvider>
                                <OrganismNavigation />
                                <div className="flex-1">{children}</div>
                                <OrganismFooter />
                            </PointerMotionProvider>
                        </ScrollAnimationsProvider>
                    </PageTransition>
                    </LenisProvider>
                    <OrganismCallButton />
                    <Toaster />
            </body>
        </html>
    );
}
