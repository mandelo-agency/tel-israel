"use client";

import { useLayoutEffect, useRef } from "react";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { gsap } from "@/lib/gsap-config";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { SELECT_FORMAT_EVENT } from "@/lib/order-events";
import { FORMAT_LABEL, formatEuro, type OrderFormat } from "@/lib/order-schema";
import { cn } from "@/lib/utils";
import type { OrganismSpecTableProps } from "./propTypes";

const EDITIONS: { format: OrderFormat; description: string }[] = [
    { format: "hardcover", description: "Stevige kaft, voor in de kast." },
    { format: "softcover", description: "Lichter en voordeliger." },
];

/**
 * Specificaties als tabel: elke regel tekent zichzelf in, de waarden schuiven naar binnen, en de prijzen tellen op.
 * Naast de tabel staan de twee edities; de kaart die je aanwijst groeit, en de knop kiest die editie in het formulier.
 */
export function OrganismSpecTable({ header, specs, prices, coverImage, coverAlt, orderHref }: OrganismSpecTableProps) {
    const root = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const el = root.current;
        if (!el || prefersReducedMotion()) return;
        const lines = el.querySelectorAll<HTMLElement>(".tel-spec-line");
        const values = el.querySelectorAll<HTMLElement>(".tel-spec-value");
        const priceNodes = el.querySelectorAll<HTMLElement>(".tel-price");
        const timeline = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 80%", once: true } });
        timeline
            .fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: DURATION.line, stagger: 0.1, ease: EASE.move })
            .fromTo(
                values,
                { xPercent: 35, clipPath: "inset(0% 100% 0% 0%)" },
                { xPercent: 0, clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.reveal, stagger: 0.1, ease: EASE.reveal },
                "<0.15",
            );
        priceNodes.forEach((node) => {
            const target = Number(node.dataset.amount ?? 0);
            const obj = { v: 0 };
            timeline.fromTo(
                obj,
                { v: 0 },
                {
                    v: target,
                    duration: 1.2,
                    ease: EASE.reveal,
                    onUpdate: () => {
                        node.textContent = formatEuro(Math.round(obj.v * 100) / 100);
                    },
                },
                "<",
            );
        });
        return () => {
            timeline.scrollTrigger?.kill();
            timeline.kill();
        };
    }, []);

    const priceRows = [
        { label: "Hardcover", amount: prices.hardcover },
        { label: "Softcover", amount: prices.softcover },
        { label: "Verzendkosten", amount: prices.shipping },
    ];

    return (
        <div ref={root} className="tel-wrap grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">{header}</div>

            <div className="flex flex-col gap-10 md:col-span-8">
                {/* overflow-x-clip: waarden staan voor hun reveal nog ver rechts; dat mag de pagina niet verbreden. */}
                <dl className="overflow-x-clip">
                    {[...specs.map((s) => ({ label: s.label, text: s.value, amount: null as number | null })), ...priceRows.map((p) => ({ label: p.label, text: formatEuro(p.amount), amount: p.amount }))].map(
                        (row) => (
                            <div key={row.label} className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                                <span aria-hidden className="tel-spec-line absolute inset-x-0 top-0 h-px origin-left bg-white/20" />
                                <dt className="text-white/70">{row.label}</dt>
                                <dd className={cn("tel-spec-value min-w-0 text-right font-semibold", row.amount !== null && "text-tel-orange")}>
                                    {row.amount === null ? (
                                        row.text
                                    ) : (
                                        <span className="tel-price tabular-nums" data-amount={row.amount}>
                                            {row.text}
                                        </span>
                                    )}
                                </dd>
                            </div>
                        ),
                    )}
                </dl>

                <div className="flex flex-col gap-4 sm:flex-row">
                    {EDITIONS.map((edition) => (
                        <article
                            key={edition.format}
                            className={cn(
                                "group flex flex-col gap-5 sm:flex-1 sm:basis-0 overflow-hidden rounded-none border-[3px] border-white p-5 shadow-[8px_8px_0_0_var(--color-tel-orange)] transition-[flex-grow] duration-500 ease-[var(--ease-signature)] hover:grow-[1.5]",
                                edition.format === "hardcover" ? "bg-tel-deep" : "bg-white text-tel-night",
                            )}
                        >
                            <div className="relative aspect-[3/4] overflow-hidden rounded-none">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={coverImage} alt={coverAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-signature)] group-hover:scale-105" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <span className="font-heading text-2xl">{FORMAT_LABEL[edition.format]}</span>
                                <span className="text-sm opacity-80">{edition.description}</span>
                                <span className="tel-price-row mt-2 font-heading text-3xl tabular-nums">{formatEuro(prices[edition.format])}</span>
                            </div>
                            <AtomButton
                                href={orderHref}
                                variant="primary"
                                size="md"
                                onClick={() => window.dispatchEvent(new CustomEvent(SELECT_FORMAT_EVENT, { detail: edition.format }))}
                                className="w-fit"
                            >
                                Bestel {FORMAT_LABEL[edition.format].toLowerCase()}
                            </AtomButton>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
}
