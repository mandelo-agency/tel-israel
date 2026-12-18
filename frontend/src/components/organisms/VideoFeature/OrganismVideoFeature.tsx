"use client";

import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIcon } from "@/components/atoms/Icon/AtomIcon";
import { MoleculeModal } from "@/components/molecules/Modal/MoleculeModal";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { gsap } from "@/lib/gsap-config";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { OrganismVideoFeatureProps } from "./propTypes";

/**
 * Eén uitgelichte video tegelijk. Vimeo speelt in een modal af (met Lenis die de pagina stilzet).
 * De delen eronder zijn pillen: die wisselen de uitgelichte video met een clip-reveal. Facebook-delen blijven een
 * pil met een externe-link-icoon; ze openen op Facebook en krijgen geen ingebed frame.
 * Boven de video volgt een "Speel af"-label de muis, alleen op apparaten met een muis.
 */
export function OrganismVideoFeature({ videos }: OrganismVideoFeatureProps) {
    const [active, setActive] = useState(0);
    const [modalOpen, setModalOpen] = useState(false);
    const [hovering, setHovering] = useState(false);
    // Het "Speel af"-label past alleen bij een muis; op touch is het overbodig.
    const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
    const stageRef = useRef<HTMLDivElement>(null);
    const layerRef = useRef<HTMLDivElement>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const quick = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);

    const video = videos[active];
    const isVimeo = Boolean(video.vimeoId);

    useEffect(() => {
        const el = cursorRef.current;
        if (!el || prefersReducedMotion()) return;
        quick.current = {
            x: gsap.quickTo(el, "x", { duration: DURATION.button, ease: EASE.move }),
            y: gsap.quickTo(el, "y", { duration: DURATION.button, ease: EASE.move }),
        };
    }, []);

    // Nieuwe uitgelichte video: het beeld schuift naar binnen via een clip-path.
    useLayoutEffect(() => {
        const el = layerRef.current;
        if (!el || prefersReducedMotion()) return;
        const tween = gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.reveal, ease: EASE.reveal });
        return () => {
            tween.kill();
        };
    }, [active]);

    function moveCursor(event: PointerEvent<HTMLDivElement>) {
        const stage = stageRef.current;
        if (!stage || !quick.current) return;
        const rect = stage.getBoundingClientRect();
        quick.current.x(event.clientX - rect.left);
        quick.current.y(event.clientY - rect.top);
    }

    const showCursor = hovering && canHover && isVimeo;

    return (
        <div className="flex flex-col gap-8">
            <div
                ref={stageRef}
                onPointerEnter={() => setHovering(true)}
                onPointerLeave={() => setHovering(false)}
                onPointerMove={moveCursor}
                onClick={(event) => {
                    // Klik op het beeld speelt Vimeo af; knoppen en links daarbinnen doen hun eigen ding.
                    const onControl = (event.target as HTMLElement).closest("a, button");
                    if (isVimeo && !onControl) setModalOpen(true);
                }}
                className={cn("relative aspect-video overflow-hidden rounded-3xl bg-tel-night text-white", isVimeo && "cursor-pointer")}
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
                            end={<AtomIcon name="external" size={12} />}
                        >
                            Bekijk op Facebook
                        </AtomButton>
                    )}
                </div>

                {/* Volgt de muis: pas zichtbaar boven een Vimeo-video op apparaten met een muis. */}
                <div ref={cursorRef} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20">
                    <div
                        className={cn(
                            "-translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white px-5 py-3 text-sm font-semibold text-tel-night transition-[scale] duration-500 ease-[var(--ease-action)]",
                            showCursor && "scale-100",
                        )}
                    >
                        Speel af
                    </div>
                </div>
            </div>

            <div role="group" aria-label="Kies een deel" className="flex flex-wrap gap-3">
                {videos.map((item, i) => {
                    const selected = i === active;
                    const external = !item.vimeoId;
                    return (
                        <AtomButton
                            key={item.headline}
                            variant={selected ? "primary" : "secondary"}
                            size="md"
                            aria-pressed={selected}
                            onClick={() => setActive(i)}
                            end={external ? <AtomIcon name="external" size={12} /> : undefined}
                            className="pr-4"
                        >
                            {/* Het thumbnail is inline en niet hoger dan de tekstregel, anders knipt de knop hem af. */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.poster} alt="" loading="lazy" className="mr-2 inline-block size-4 rounded-full object-cover align-[-3px]" />
                            {item.eyebrow}
                        </AtomButton>
                    );
                })}
            </div>

            <MoleculeModal open={modalOpen} onClose={() => setModalOpen(false)} label={video.headline}>
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-black">
                    {video.vimeoId && (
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
