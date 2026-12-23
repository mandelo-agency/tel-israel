"use client";

import { useEffect, useLayoutEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { submitOrder, type OrderResult } from "@/actions/order";
import { AtomButton } from "@/components/atoms/Button/AtomButton";
import { AtomIconButton } from "@/components/atoms/IconButton/AtomIconButton";
import { OrganismThankYouCard } from "@/components/organisms/ThankYouCard/OrganismThankYouCard";
import { gsap } from "@/lib/gsap-config";
import { SELECT_FORMAT_EVENT } from "@/lib/order-events";
import { DURATION, EASE, prefersReducedMotion } from "@/lib/motion";
import { FORMAT_LABEL, FORMATS, MAX_QUANTITY, formatEuro, orderTotal, type OrderFormat } from "@/lib/order-schema";
import { cn } from "@/lib/utils";
import type { OrganismOrderFormProps } from "./propTypes";

const labelClass = "flex flex-col gap-2 text-sm font-semibold text-tel-night";
// Focus: een blauwe ring die in dezelfde tijd groeit als de knoppen. Velden hebben geen eigen kleuren.
const inputClass =
    "w-full rounded-none border-[3px] border-tel-night bg-white px-4 py-3 text-base font-normal text-tel-night shadow-[4px_4px_0_0_var(--color-tel-night)] outline-none transition-[border-color,box-shadow] duration-300 ease-[var(--ease-signature)] focus:border-tel-blue focus:shadow-[4px_4px_0_0_var(--color-tel-blue)] aria-invalid:border-tel-red";

const errorText: Record<"validation" | "store", string> = {
    validation: "Controleer de velden hierboven en probeer het opnieuw.",
    store: "Er ging iets mis bij het versturen. Probeer het over een paar minuten nog eens.",
};

const EDITION_COPY: Record<OrderFormat, string> = {
    hardcover: "Stevige kaft, voor in de kast.",
    softcover: "Lichter en voordeliger.",
};

/**
 * Bestelformulier in twee kolommen. Links de editie, het aantal en het totaal (sticky op desktop); rechts de gegevens.
 * De cover wisselt met een clip-reveal als je van editie wisselt. Het totaal telt op in plaats van te springen.
 * Verzenden gaat via dezelfde server action als voorheen; de bevestiging is nu een ThankYouCard.
 */
export function OrganismOrderForm({ prices, coverImage, coverAlt }: OrganismOrderFormProps) {
    const [format, setFormat] = useState<OrderFormat>("hardcover");
    const [quantity, setQuantity] = useState(1);
    const [result, setResult] = useState<OrderResult | null>(null);
    const [pending, startTransition] = useTransition();
    const totalRef = useRef<HTMLSpanElement>(null);
    const totalValue = useRef(0);
    const previewRef = useRef<HTMLDivElement>(null);
    const firstPreview = useRef(true);

    const safeQuantity = Number.isFinite(quantity) && quantity >= 1 ? Math.min(quantity, MAX_QUANTITY) : 1;
    const total = orderTotal(format, safeQuantity, prices);
    const [initialTotal] = useState(total);

    // Vanuit de specificaties: de knop "Bestel hardcover" kiest die editie hier.
    useEffect(() => {
        const onSelect = (event: Event) => {
            const next = (event as CustomEvent<OrderFormat>).detail;
            if (FORMATS.includes(next)) setFormat(next);
        };
        window.addEventListener(SELECT_FORMAT_EVENT, onSelect);
        return () => window.removeEventListener(SELECT_FORMAT_EVENT, onSelect);
    }, []);

    // Totaal telt op naar het nieuwe bedrag. React rendert alleen het eerste bedrag; daarna schrijft de tween de tekst.
    useEffect(() => {
        const el = totalRef.current;
        if (!el) return;
        if (prefersReducedMotion()) {
            el.textContent = formatEuro(total);
            totalValue.current = total;
            return;
        }
        const obj = { v: totalValue.current };
        const tween = gsap.to(obj, {
            v: total,
            duration: DURATION.button,
            ease: EASE.move,
            onUpdate: () => {
                totalValue.current = obj.v;
                el.textContent = formatEuro(Math.round(obj.v * 100) / 100);
            },
        });
        return () => {
            tween.kill();
        };
    }, [total]);

    // Cover wisselt bij elke editie met een clip-reveal (de eerste keer zonder animatie).
    useLayoutEffect(() => {
        const el = previewRef.current;
        if (!el || prefersReducedMotion()) return;
        if (firstPreview.current) {
            firstPreview.current = false;
            return;
        }
        const tween = gsap.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: DURATION.reveal, ease: EASE.reveal });
        return () => {
            tween.kill();
        };
    }, [format]);

    function onSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = Object.fromEntries(new FormData(form).entries());
        startTransition(async () => {
            const res = await submitOrder({ ...data, format, quantity: Number(data.quantity) });
            setResult(res);
            if (res.ok) {
                form.reset();
                setFormat("hardcover");
                setQuantity(1);
            }
        });
    }

    if (result?.ok) {
        return <OrganismThankYouCard total={result.total} onReset={() => setResult(null)} />;
    }

    return (
        <form onSubmit={onSubmit} className="tel-panel tel-panel--orange grid gap-10 bg-white p-6 md:grid-cols-12 md:p-12">
            {/* Editie, aantal en totaal: blijven in beeld terwijl je de gegevens invult. */}
            <aside className="flex flex-col gap-8 md:sticky md:top-28 md:col-span-5 md:self-start">
                <div
                    key={format}
                    ref={previewRef}
                    className={cn("relative mx-auto aspect-[3/4] w-full max-w-56 overflow-hidden rounded-none md:mx-0", format === "hardcover" ? "bg-tel-deep" : "bg-tel-grey")}
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={coverImage} alt={coverAlt} className="h-full w-full object-cover" />
                </div>

                <fieldset className="flex flex-col gap-3">
                    <legend className="mb-2 font-heading text-2xl font-semibold text-tel-night">Kies je editie</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                        {FORMATS.map((value) => {
                            const active = format === value;
                            return (
                                <label
                                    key={value}
                                    className={cn(
                                        "flex cursor-pointer flex-col gap-1 rounded-none border-[3px] p-4 transition-[border-color,background-color] duration-500 ease-[var(--ease-signature)]",
                                        active ? "border-tel-orange bg-tel-orange/5" : "border-tel-night/20 hover:border-tel-night",
                                    )}
                                >
                                    <input type="radio" name="format" value={value} checked={active} onChange={() => setFormat(value)} className="sr-only" />
                                    <span className="font-heading text-xl text-tel-night">{FORMAT_LABEL[value]}</span>
                                    <span className="text-sm text-tel-grey-700">{EDITION_COPY[value]}</span>
                                    <span className="mt-1 font-semibold text-tel-night">{formatEuro(prices[value])}</span>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                <div className="flex flex-col gap-2">
                    <span className="text-sm font-semibold text-tel-night">Aantal exemplaren</span>
                    <div className="flex items-center gap-3">
                        <AtomIconButton icon="minus" label="Een exemplaar minder" variant="grey" size="md" onClick={() => setQuantity((q) => Math.max(1, q - 1))} />
                        <input
                            name="quantity"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={MAX_QUANTITY}
                            required
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            className={cn(inputClass, "h-[52px] w-24 text-center")}
                        />
                        <AtomIconButton icon="plus" label="Een exemplaar meer" variant="grey" size="md" onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))} />
                    </div>
                </div>

                <div className="flex items-end justify-between gap-4 border-t border-tel-night/10 pt-6">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm text-tel-grey-700">Totaal incl. verzendkosten van {formatEuro(prices.shipping)}</span>
                        <span className="font-heading text-4xl font-semibold text-tel-night tabular-nums">
                            <span ref={totalRef}>{formatEuro(initialTotal)}</span>
                        </span>
                    </div>
                </div>
            </aside>

            {/* Gegevens */}
            <div className="grid gap-5 sm:grid-cols-2 md:col-span-7">
                <label className={labelClass}>
                    Voornaam
                    <input name="first_name" autoComplete="given-name" required className={inputClass} />
                </label>
                <label className={labelClass}>
                    Achternaam
                    <input name="last_name" autoComplete="family-name" required className={inputClass} />
                </label>
                <label className={cn(labelClass, "sm:col-span-2")}>
                    E-mail
                    <input name="email" type="email" autoComplete="email" required className={inputClass} />
                </label>
                <label className={cn(labelClass, "sm:col-span-2")}>
                    Telefoonnummer
                    <input name="phone" type="tel" autoComplete="tel" required className={inputClass} />
                </label>
                <label className={cn(labelClass, "sm:col-span-2")}>
                    Straatnaam
                    <input name="street" autoComplete="address-line1" required className={inputClass} />
                </label>
                <label className={labelClass}>
                    Huisnummer
                    <input name="house_number" autoComplete="address-line2" required className={inputClass} />
                </label>
                <label className={labelClass}>
                    Postcode
                    <input name="postal_code" autoComplete="postal-code" required className={inputClass} />
                </label>
                <label className={cn(labelClass, "sm:col-span-2")}>
                    Woonplaats
                    <input name="city" autoComplete="address-level2" required className={inputClass} />
                </label>

                {/* Honeypot: voor mensen onzichtbaar, voor bots een verleiding. */}
                <input name="fax_number" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

                <div className="flex flex-col gap-4 sm:col-span-2">
                    {result && !result.ok && (
                        <p role="alert" className="text-sm font-semibold text-tel-red">
                            {errorText[result.error]}
                        </p>
                    )}
                    <AtomButton type="submit" variant="primary" size="lg" disabled={pending} className="w-fit">
                        {pending ? "Bezig met versturen…" : "Plaats bestelling"}
                    </AtomButton>
                </div>
            </div>
        </form>
    );
}
