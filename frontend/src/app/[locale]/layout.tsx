import type { Metadata } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { mori, fraktionMono, publicSans } from "@/fonts/fonts";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Preloader } from "@/components/Preloader";
import { ScrollRestorationGuard } from "@/components/ScrollRestorationGuard";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { ScrollAnimationsProvider } from "@/components/providers/ScrollAnimationsProvider";
import { PointerMotionProvider } from "@/components/providers/PointerMotionProvider";
import { ScrollLockWatcher } from "@/components/providers/ScrollLockWatcher";
import { Toaster } from "@/components/ui/sonner";
import { PageTransition } from "@/components/transitions/PageTransition";
import { routing } from "@/i18n/routing";
import "../globals.css";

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

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const { locale } = await params;

    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    setRequestLocale(locale);

    return (
        <html lang={locale} className={`${mori.variable} ${fraktionMono.variable} ${publicSans.variable} h-full antialiased`}>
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
                    component and re-warn on every layout re-render (e.g. locale
                    switch). See ScrollRestorationGuard.tsx. */}
                <ScrollRestorationGuard />
                <NextIntlClientProvider>
                    <Preloader />
                    <LenisProvider>
                        <ScrollLockWatcher />
                    <PageTransition>
                        <ScrollAnimationsProvider>
                            <PointerMotionProvider>
                                <Header />
                                <div className="flex-1">{children}</div>
                                <Footer />
                            </PointerMotionProvider>
                        </ScrollAnimationsProvider>
                    </PageTransition>
                    </LenisProvider>
                    <Toaster />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
