"use client";

import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { MoleculeModal } from "@/components/molecules/Modal/MoleculeModal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap-config";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { OrganismVideoFeatureProps } from "./propTypes";

/**
 * Eén uitgelichte video tegelijk. Vimeo speelt in een modal af (met Lenis die de pagina stilzet).
 * De delen eronder zijn pillen: die wisselen de uitgelichte video met een clip-reveal. Facebook-delen openen op hun
 * ingevulde link in een nieuw tabblad en krijgen geen ingebed frame.
 * Boven de video volgt een "Speel af"-label de muis, alleen op apparaten met een muis.
 */
export function OrganismVideoFeature({ videos }: OrganismVideoFeatureProps) {
    const [active, setActive] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [overControl, setOverControl] = useState(false);
    // Het "Speel af"-label past alleen bij een muis; op touch is het overbodig.
    const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
    const stageRef = useRef<HTMLDivElement>(null);
    const layerRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);

    const video = videos[active];
    const isVimeo = Boolean(video.vimeoId);

    // Nieuwe uitgelichte video: het beeld schuift naar binnen via een clip-path.
    useLayoutEffect(() => {
        const el = layerRef.current;
        if (!el || prefersReducedMotion()) return;
        const tween = gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.reveal, ease: EASE.reveal });
        return () => {
            tween.kill();
        };
    }, [active]);

    // Het label volgt de muis zonder vertraging: de positie wordt direct gezet, niet uitgesmeerd.
    // Boven een knop of link op het beeld verdwijnt het: die knop heeft zijn eigen actie.
    function moveCursor(event: PointerEvent<HTMLDivElement>) {
        const stage = stageRef.current;
        const label = cursorRef.current;
        if (!stage || !label) return;
        const rect = stage.getBoundingClientRect();
        label.style.transform = `translate(${event.clientX - rect.left}px, ${event.clientY - rect.top}px)`;
        const onControl = Boolean((event.target as HTMLElement).closest("a, button"));
        if (onControl !== overControl) setOverControl(onControl);
    }

    const showCursor = hovering && canHover && !overControl && !modalOpen;

    return (
        <div className="flex flex-col items-center gap-8">
            <div
                ref={stageRef}
                onPointerEnter={() => setHovering(true)}
                onPointerLeave={() => {
                    setHovering(false);
                    setOverControl(false);
                }}
                onPointerMove={moveCursor}
                onClick={(event) => {
                    // Klik op het beeld speelt de video af: Vimeo in de modal, Facebook op de ingevulde link.
                    // Knoppen en links daarbinnen doen hun eigen ding.
                    const onControl = (event.target as HTMLElement).closest("a, button");
                    if (onControl) return;
                    if (isVimeo) setModalOpen(true);
                    else if (video.facebookUrl) window.open(video.facebookUrl, "_blank", "noopener,noreferrer");
                }}
                className="tel-panel tel-panel--orange relative aspect-video w-full cursor-pointer overflow-hidden bg-tel-night text-white"
            >
                <div key={active} ref={layerRef} className="absolute inset-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={video.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-tel-night via-tel-night/50 to-tel-night/10" />
                    <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 pb-8 md:p-10">
                        <span className="inline-flex w-fit items-center rounded-full bg-tel-orange px-3 py-1 text-sm font-semibold text-white">{video.eyebrow}</span>
                        <h3 className="font-heading text-3xl leading-[1.05] md:text-5xl">{video.headline}</h3>
                        <p className="max-w-md text-sm leading-relaxed text-white/80 md:text-base">{video.caption}</p>
                    </div>
                </div>

                <div className="absolute right-5 top-5 z-10 md:right-8 md:top-8">
                    {isVimeo ? (
                        <AtomButton
                            variant="primary"
                            size="md"
                            onClick={() => setModalOpen(true)}
                            aria-label={`Speel ${video.headline} af`}
                            end={<PlayCircle />}
                        >
                            Speel video af
                        </AtomButton>
                    ) : (
                        <AtomButton
                            href={video.facebookUrl ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="primary"
                            size="md"
                            aria-label={`${video.headline} bekijken op Facebook`}
                        >
                            Bekijk op Facebook
                        </AtomButton>
                    )}
                </div>

                {/* Volgt de muis: pas zichtbaar boven een Vimeo-video op apparaten met een muis. */}
                <div ref={cursorRef} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20">
                    <div
                        className={cn(
                            "-translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white px-5 py-3 text-sm font-semibold text-tel-night transition-[scale] duration-150 ease-out",
                            showCursor && "scale-100",
                        )}
                    >
                        Speel af
                    </div>
                </div>
            </div>

            <div role="group" aria-label="Kies een video" className="flex flex-wrap justify-center gap-3">
                {videos.map((item, i) => {
                    const selected = i === active;
                    return (
                        <AtomButton
                            key={item.headline}
                            variant={selected ? "primary" : "secondary"}
                            size="md"
                            aria-pressed={selected}
                            aria-label={`Video ${i + 1}: ${item.headline}`}
                            onClick={() => setActive(i)}
                            className="tel-pill min-w-14 justify-center"
                        >
                            {i + 1}
                        </AtomButton>
                    );
                })}
            </div>

            <MoleculeModal open={modalOpen} onClose={() => setModalOpen(false)} label={video.headline}>
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                    {/* Facade: het Vimeo-frame bestaat pas als de modal open is, zodat de pagina niets van Vimeo laadt. */}
                    {modalOpen && video.vimeoId && (
                        <iframe
                            className="h-full w-full"
                            src={`https://player.vimeo.com/video/${video.vimeoId}?autoplay=1`}
                            title={video.headline}
                            allow="autoplay; fullscreen; picture-in-picture"
                            allowFullScreen
                        />
                    )}
                </div>
            </MoleculeModal>
        </div>
    );
}

function PlayCircle() {
    return (
        <span className="flex size-7 items-center justify-center rounded-full bg-white text-tel-orange">
            <svg viewBox="0 0 24 24" className="ml-0.5 h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
            </svg>
        </span>
    );
}
