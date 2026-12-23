"use client";

import { useEffect, useRef, useState } from "react";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { MoleculeModal } from "@/components/molecules/Modal/MoleculeModal";
import { prefersReducedMotion } from "@/lib/motion";
import type { OrganismPagesTrackProps } from "./propTypes";

/**
 * "Bladeren door het boek": de sectie blijft vast staan en de pagina's schuiven horizontaal voorbij terwijl je scrolt.
 * Elke pagina houdt zijn eigen verhouding (staand of liggend). Klik op een pagina opent hem groot in een lightbox.
 * Met `prefers-reduced-motion` is er geen pin en kun je de track zelf horizontaal scrollen.
 */
export function OrganismPagesTrack({ pages, header }: OrganismPagesTrackProps) {
    const wrapRef = useRef<HTMLDivElement>(null);
    const stickyRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const count = pages.length;

    useEffect(() => {
        const wrap = wrapRef.current;
        const sticky = stickyRef.current;
        const track = trackRef.current;
        if (!wrap || !sticky || !track || prefersReducedMotion()) return;

        // Vaste stage zonder ScrollTrigger-pin: de sectie krijgt de hoogte van de scroll-afstand (vensterhoogte + de
        // breedte die de strip buiten beeld heeft), de stage blijft met CSS `sticky` vast staan. Bij elke scroll wordt
        // de voortgang uit de positie van de sectie gelezen. De strip begint links uitgeschoven en eindigt op 0, dus
        // de pagina's schuiven van links naar rechts.
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        let frame = 0;
        const update = () => {
            const travel = distance();
            wrap.style.height = `${window.innerHeight + travel}px`;
            const top = wrap.getBoundingClientRect().top;
            const progress = travel === 0 ? 1 : Math.min(1, Math.max(0, -top / travel));
            track.style.transform = `translate3d(${-travel * (1 - progress)}px, 0, 0)`;
        };
        const schedule = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        // Beelden laden lui en lettertypen wisselen van hoogte: na elk van die momenten opnieuw meten.
        document.addEventListener("load", schedule, true);
        void document.fonts?.ready.then(schedule);
        return () => {
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
            document.removeEventListener("load", schedule, true);
            cancelAnimationFrame(frame);
            wrap.style.height = "";
            track.style.transform = "";
        };
    }, []);

    // Pijltjestoetsen bladeren door de lightbox heen.
    useEffect(() => {
        if (openIndex === null) return;
        const onKey = (event: KeyboardEvent) => {
            if (event.key === "ArrowRight") setOpenIndex((i) => (i === null ? i : (i + 1) % count));
            if (event.key === "ArrowLeft") setOpenIndex((i) => (i === null ? i : (i - 1 + count) % count));
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [openIndex, count]);

    const current = openIndex !== null ? pages[openIndex] : null;

    return (
        <div ref={wrapRef} className="tel-pages relative">
            <div ref={stickyRef} className="tel-pages__sticky sticky top-0 flex min-h-svh flex-col justify-center gap-10 overflow-hidden py-20">
                {header}

                <div className="tel-pages__scroller overflow-x-auto md:overflow-visible">
                    <div ref={trackRef} className="tel-pages__track flex w-max gap-6 px-[clamp(24px,4vw,160px)]">
                        {pages.map((page, i) => (
                            <button
                                key={page.image}
                                type="button"
                                onClick={() => setOpenIndex(i)}
                                aria-label={`Bekijk pagina ${i + 1} groot`}
                                className="tel-panel group relative shrink-0 cursor-zoom-in overflow-hidden bg-tel-grey"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={page.image}
                                    alt={page.alt}
                                    loading="lazy"
                                    draggable={false}
                                    className="h-[min(62svh,560px)] w-auto max-w-none select-none transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                                />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <MoleculeModal open={openIndex !== null} onClose={() => setOpenIndex(null)} label="Pagina uit het boek">
                {current && openIndex !== null && (
                    <div className="flex max-h-[92vh] flex-col items-center gap-5 p-4 md:p-8">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={current.image} alt={current.alt} className="max-h-[78vh] w-auto max-w-full rounded-2xl bg-white object-contain" />
                        <div className="flex items-center gap-5 text-white">
                            <AtomIconButton icon="chevron-left" label="Vorige pagina" variant="light" size="md" onClick={() => setOpenIndex((openIndex - 1 + count) % count)} />
                            <span className="font-mono text-sm">
                                {openIndex + 1} / {count}
                            </span>
                            <AtomIconButton icon="chevron-right" label="Volgende pagina" variant="light" size="md" onClick={() => setOpenIndex((openIndex + 1) % count)} />
                        </div>
                    </div>
                )}
            </MoleculeModal>
        </div>
    );
}
