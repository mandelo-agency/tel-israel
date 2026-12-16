"use client";

import { AtomImage } from "@/components/atoms/Image/AtomImage";
import { NavigationMenu } from "radix-ui";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIcon } from "@/components/atoms/Icon/AtomIcon";
import { AtomLink } from "@/components/atoms/Link/AtomLink";
import { MoleculeNavCard } from "@/components/molecules/NavCard/MoleculeNavCard";
import { OrganismMobileMenu } from "@/components/organisms/MobileMenu/OrganismMobileMenu";
import { useLockScroll } from "@/hooks/useLockScroll";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { sharedLinkProps } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import "@/styles/navigation.css";
import { NAV_COPY } from "./copy";
import type { OrganismNavigationClientProps } from "./propTypes";

/** Design (Home.dc.html navMount): border shows after 4px, the bar folds to a pill after 160px. */
const SCROLLED_AT = 4;
const COMPACT_AT = 160;
/** A bar unfolded with "Menu" folds back after scrolling this far. */
const REFOLD_DISTANCE = 80;
/** Full bar from xl (1280px); below that the "Menu" pill opens the mobile menu. */
const DESKTOP_QUERY = "(min-width: 1280px)";

export function OrganismNavigationClient({ data }: OrganismNavigationClientProps) {
    const pathname = usePathname();
    const [openMenu, setOpenMenu] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [pastFold, setPastFold] = useState(false);
    const [unfolded, setUnfolded] = useState(false);
    const unfoldedAt = useRef(0);
    const pastFoldRef = useRef(false);
    const menuPillRef = useRef<HTMLButtonElement>(null);

    // Close everything after navigating (state reset during render, no effect needed).
    const [lastPath, setLastPath] = useState(pathname);
    if (lastPath !== pathname) {
        setLastPath(pathname);
        setOpenMenu("");
        setMobileOpen(false);
    }

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > SCROLLED_AT);
            const past = y > COMPACT_AT;
            if (past !== pastFoldRef.current) {
                pastFoldRef.current = past;
                setPastFold(past);
                setUnfolded(false);
            } else if (Math.abs(y - unfoldedAt.current) > REFOLD_DISTANCE) {
                setUnfolded(false);
            }
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // An open dropdown or mobile menu holds the page still, like companial (also stops Lenis).
    useLockScroll(Boolean(openMenu) || mobileOpen);

    const compact = pastFold && !unfolded && !openMenu;

    const onMenuPill = () => {
        if (window.matchMedia(DESKTOP_QUERY).matches) {
            unfoldedAt.current = window.scrollY;
            setUnfolded(true);
        } else {
            setMobileOpen(true);
        }
    };

    const logo = data.logo && (
        <AtomImage media={data.logo} alt="" priority className="h-11 w-[139px] max-w-none" />
    );

    return (
        <>
            {/* Dimmed, blurred page behind an open dropdown. Click closes (as does Escape and leaving with the mouse). */}
            <div
                aria-hidden="true"
                onClick={() => setOpenMenu("")}
                className={cn(
                    "fixed inset-0 z-40 cursor-pointer bg-black/32 backdrop-blur-[6px] transition-[opacity,visibility] duration-[var(--duration-fast)] ease-out-expo motion-reduce:transition-none",
                    openMenu ? "visible opacity-100" : "invisible opacity-0",
                )}
            />

            <header className="pointer-events-none fixed inset-x-0 top-4 z-50 xl:top-6">
                <div className="container">
                    <NavigationMenu.Root
                        value={openMenu}
                        onValueChange={setOpenMenu}
                        delayDuration={0}
                        aria-label={NAV_COPY.nav}
                        className="pointer-events-auto relative"
                    >
                        <div
                            className={cn(
                                "relative mx-auto flex h-[72px] items-center overflow-hidden rounded-full border bg-white",
                                "transition-[width,border-color] duration-[var(--duration-button)] ease-out-expo motion-reduce:transition-none",
                                compact ? "w-[300px]" : "w-full",
                                scrolled ? "border-line" : "border-transparent",
                            )}
                        >
                            {logo && (
                                <Link
                                    href="/"
                                    aria-label={NAV_COPY.home}
                                    className={cn(
                                        "ml-4 block shrink-0 overflow-hidden rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-4 focus-visible:outline-green",
                                        "transition-[width] duration-[var(--duration-button)] ease-out-expo motion-reduce:transition-none",
                                        compact ? "w-[45px]" : "w-[139px]",
                                    )}
                                >
                                    {logo}
                                </Link>
                            )}

                            {/* Full bar (xl and up). Fades out while folded. */}
                            <div
                                className={cn(
                                    "ml-auto hidden items-center gap-6 pr-3 xl:flex",
                                    "transition-[opacity,visibility] duration-[var(--duration-fast)] ease-out-expo motion-reduce:transition-none",
                                    compact ? "invisible opacity-0" : "visible opacity-100",
                                )}
                            >
                                <NavigationMenu.List className="flex items-center">
                                    {data.items.map((item) =>
                                        item.__component === "navigation.dropdown" ? (
                                            <NavigationMenu.Item key={`dd-${item.id}`} value={`dd-${item.id}`}>
                                                <NavigationMenu.Trigger className="link link--pill">
                                                    {item.label}
                                                    <AtomIcon name="chevron-down" size={5} />
                                                </NavigationMenu.Trigger>
                                                <NavigationMenu.Content
                                                    className={cn(
                                                        "nav-panel__content grid grid-cols-4 gap-4 p-8",
                                                        item.cardStyle === "Photo" ? "auto-rows-[300px]" : "auto-rows-[360px]",
                                                    )}
                                                >
                                                    {item.cards.map((card, index) => (
                                                        <NavigationMenu.Link key={card.id} asChild>
                                                            <MoleculeNavCard
                                                                card={card}
                                                                cardStyle={item.cardStyle}
                                                                className="nav-panel__card h-full"
                                                                style={{ "--i": index } as CSSProperties}
                                                            />
                                                        </NavigationMenu.Link>
                                                    ))}
                                                </NavigationMenu.Content>
                                            </NavigationMenu.Item>
                                        ) : (
                                            <NavigationMenu.Item key={`link-${item.id}`}>
                                                <NavigationMenu.Link asChild active={pathname === item.url}>
                                                    <AtomLink variant="pill" {...sharedLinkProps(item)}>
                                                        {item.label}
                                                    </AtomLink>
                                                </NavigationMenu.Link>
                                            </NavigationMenu.Item>
                                        ),
                                    )}
                                </NavigationMenu.List>

                                <div className="flex items-center gap-1">
                                    {data.secondaryButton && (
                                        <AtomButton variant="secondary" {...sharedLinkProps(data.secondaryButton)}>
                                            {data.secondaryButton.label}
                                        </AtomButton>
                                    )}
                                    {data.primaryButton && (
                                        <AtomButton {...sharedLinkProps(data.primaryButton)}>{data.primaryButton.label}</AtomButton>
                                    )}
                                </div>
                            </div>

                            {/* "Menu" pill: always below xl (opens the mobile menu); on xl only while folded (unfolds the bar). */}
                            <AtomButton
                                ref={menuPillRef}
                                variant="forest"
                                aria-label={NAV_COPY.openMenu}
                                aria-haspopup="dialog"
                                aria-expanded={mobileOpen}
                                onClick={onMenuPill}
                                end={
                                    <span className="flex size-10 items-center justify-center rounded-full bg-white text-navy">
                                        <AtomIcon name="menu" size={12} />
                                    </span>
                                }
                                className={cn(
                                    "absolute top-3 right-3 pr-1! pl-6",
                                    "transition-[opacity,visibility,color] motion-reduce:transition-none",
                                    compact ? "xl:visible xl:opacity-100" : "xl:invisible xl:opacity-0",
                                )}
                            >
                                {NAV_COPY.menu}
                            </AtomButton>
                        </div>

                        {/* The dropdown panel: one white card under the bar that resizes between menus. */}
                        <div className="absolute inset-x-0 top-full mt-3.5 hidden xl:block">
                            <NavigationMenu.Viewport className="nav-panel" />
                        </div>
                    </NavigationMenu.Root>
                </div>
            </header>

            <OrganismMobileMenu data={data} open={mobileOpen} onOpenChange={setMobileOpen} returnFocusRef={menuPillRef} />
        </>
    );
}
