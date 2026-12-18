"use client";

import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { useLenis } from "@/components/providers/LenisProvider";
import { MoleculeScrollProgress } from "@/components/molecules/ScrollProgress/MoleculeScrollProgress";
import { getAnchorScroll } from "@/lib/anchor-scroll";
import { cn } from "@/lib/utils";
import type { OrganismTelNavProps } from "./propTypes";

/**
 * Vaste navigatie van de Tel Israël-pagina. Anchorlinks lopen via Lenis, met de hoogte van de balk als offset.
 * De link van de sectie die in beeld is krijgt een actieve staat, en de balk onderaan toont de scrollvoortgang.
 */
export function OrganismTelNav({ brand, links, ctaLabel, ctaHref }: OrganismTelNavProps) {
    const lenis = useLenis();
    const navRef = useRef<HTMLElement>(null);
    const [active, setActive] = useState<string | null>(null);
    const ids = useMemo(() => links.map((link) => link.href.slice(1)), [links]);

    // De sectie die zich rond het midden van het scherm bevindt, is de actieve.
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const id = entry.target.id;
                    if (entry.isIntersecting) setActive(id);
                    else setActive((current) => (current === id ? null : current));
                });
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, [ids]);

    function goTo(event: MouseEvent<HTMLAnchorElement>, href: string) {
        if (!href.startsWith("#")) return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        // Doelpositie zelf berekenen: de bovenkant van de sectie komt precies onder de balk te staan.
        const navHeight = navRef.current?.offsetHeight ?? 64;
        const y = target.getBoundingClientRect().top + window.scrollY - navHeight;
        if (lenis) lenis.scrollTo(y, { ...getAnchorScroll(), offset: 0 });
        else window.scrollTo({ top: y, behavior: "smooth" });
        window.history.replaceState(null, "", href);
    }

    return (
        <nav ref={navRef} className="fixed inset-x-0 top-0 z-[60] h-16 border-b border-white/10 bg-tel-night text-white">
            <div className="tel-wrap flex h-full items-center justify-between gap-6">
                <a href="#" className="font-heading text-2xl leading-none tracking-tight">
                    {brand}
                </a>
                <div className="hidden items-center gap-7 text-sm md:flex">
                    {links.map((link) => {
                        const isActive = active === link.href.slice(1);
                        return (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={(event) => goTo(event, link.href)}
                                aria-current={isActive ? "location" : undefined}
                                className={cn("group relative py-2 transition-colors hover:text-white", isActive ? "text-white" : "text-white/75")}
                            >
                                {link.label}
                                <span
                                    aria-hidden
                                    className={cn(
                                        "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-tel-orange transition-transform duration-500 ease-[var(--ease-signature)]",
                                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                                    )}
                                />
                            </a>
                        );
                    })}
                </div>
                <a
                    href={ctaHref}
                    onClick={(event) => goTo(event, ctaHref)}
                    className="rounded-full bg-tel-orange px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-tel-orange-700"
                >
                    {ctaLabel}
                </a>
            </div>
            <MoleculeScrollProgress />
        </nav>
    );
}
