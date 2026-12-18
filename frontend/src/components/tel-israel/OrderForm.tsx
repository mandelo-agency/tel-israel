"use client";

import { useState, useTransition, type FormEvent } from "react";
import { submitOrder, type OrderResult } from "@/actions/order";
import { boek } from "@/content/tel-israel-boek";
import { FORMAT_LABEL, FORMATS, MAX_QUANTITY, formatEuro, orderTotal, type OrderFormat } from "@/lib/order-schema";
import { cn } from "@/lib/utils";

const labelClass = "flex flex-col gap-2 text-sm font-semibold text-tel-night";
const inputClass =
    "w-full rounded-xl border border-tel-night/15 bg-white px-4 py-3 text-base font-normal text-tel-night outline-none transition focus:border-tel-blue focus:ring-4 focus:ring-tel-blue/15";

const errorText: Record<"validation" | "store", string> = {
    validation: "Controleer de velden hierboven en probeer het opnieuw.",
    store: "Er ging iets mis bij het versturen. Probeer het over een paar minuten nog eens.",
};

const prices: Record<OrderFormat, string> = {
    hardcover: boek.prices.hardcover,
    softcover: boek.prices.softcover,
};

export function OrderForm() {
    const [format, setFormat] = useState<OrderFormat>("hardcover");
    const [quantity, setQuantity] = useState(1);
    const [result, setResult] = useState<OrderResult | null>(null);
    const [pending, startTransition] = useTransition();

    const safeQuantity = Number.isFinite(quantity) && quantity >= 1 ? Math.min(quantity, MAX_QUANTITY) : 1;
    const total = orderTotal(format, safeQuantity);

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
        return (
            <div className="flex flex-col gap-4 rounded-3xl bg-white p-10 md:p-14">
                <p className="font-heading text-4xl font-semibold text-tel-night">Bedankt voor je bestelling!</p>
                <p className="max-w-xl text-lg text-tel-grey-700">
                    We hebben je bestelling ontvangen. Het totaalbedrag is {result.total}. We nemen contact met je op via het e-mailadres dat je hebt opgegeven.
                </p>
                <button type="button" onClick={() => setResult(null)} className="w-fit cursor-pointer font-semibold text-tel-blue underline-offset-4 hover:underline">
                    Nog een bestelling plaatsen
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={onSubmit} className="grid gap-10 rounded-3xl bg-white p-6 md:grid-cols-12 md:p-12">
            {/* Editie + aantal + totaal */}
            <div className="flex flex-col gap-8 md:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/tel-israel/omslag.jpg" alt="Omslag van Tel Israël, Het verhaal van de Joodse staat" loading="lazy" className="w-44 self-start" />

                <fieldset className="flex flex-col gap-3">
                    <legend className="mb-2 font-heading text-2xl font-semibold text-tel-night">Kies je editie</legend>
                    <div className="inline-flex w-fit rounded-full bg-tel-night/5 p-1">
                        {FORMATS.map((value) => {
                            const active = format === value;
                            return (
                                <label
                                    key={value}
                                    className={cn(
                                        "cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                                        active ? "bg-white text-tel-night ring-1 ring-tel-night/10" : "text-tel-grey-700 hover:text-tel-night",
                                    )}
                                >
                                    <input
                                        type="radio"
                                        name="format"
                                        value={value}
                                        checked={active}
                                        onChange={() => setFormat(value)}
                                        className="sr-only"
                                    />
                                    {FORMAT_LABEL[value]}
                                    <span className="ml-2 font-normal text-tel-grey-700">{prices[value]}</span>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>

                <label className={labelClass}>
                    Aantal exemplaren
                    <input
                        name="quantity"
                        type="number"
                        min={1}
                        max={MAX_QUANTITY}
                        required
                        value={quantity}
                        onChange={(e) => setQuantity(Number(e.target.value))}
                        className={inputClass}
                    />
                </label>

                <div className="flex items-end justify-between gap-4 border-t border-tel-night/10 pt-6">
                    <div className="flex flex-col gap-1">
                        <span className="text-sm text-tel-grey-700">Totaal incl. {boek.prices.shipping.replace("+ ", "")}</span>
                        <span className="font-heading text-4xl font-semibold text-tel-night">{formatEuro(total)}</span>
                    </div>
                </div>
            </div>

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
                    {result && !result.ok && <p role="alert" className="text-sm font-semibold text-tel-red">{errorText[result.error]}</p>}
                    <button
                        type="submit"
                        disabled={pending}
                        className="w-fit cursor-pointer rounded-full bg-tel-orange px-8 py-4 text-base font-semibold text-white transition hover:bg-tel-orange-700 disabled:cursor-wait disabled:opacity-70"
                    >
                        {pending ? "Bezig met versturen…" : "Plaats bestelling"}
                    </button>
                </div>
            </div>
        </form>
    );
}
