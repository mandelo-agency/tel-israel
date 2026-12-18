import { z } from "zod";
import type { LandingPrices } from "@/content/tel-israel-boek";

export const FORMATS = ["hardcover", "softcover"] as const;
export type OrderFormat = (typeof FORMATS)[number];

export const FORMAT_LABEL: Record<OrderFormat, string> = {
    hardcover: "Hardcover",
    softcover: "Softcover",
};

export const MAX_QUANTITY = 1000;

// Validatie is hier de bron van waarheid; de server action draait dezelfde schema's
// opnieuw, want de client is nooit te vertrouwen.
export const orderSchema = z.object({
    format: z.enum(FORMATS, { error: "Kies een editie." }),
    quantity: z.coerce
        .number({ error: "Vul een aantal in." })
        .int("Het aantal moet een heel getal zijn.")
        .min(1, "Bestel minstens 1 exemplaar.")
        .max(MAX_QUANTITY, `Voor meer dan ${MAX_QUANTITY} exemplaren nemen we contact met je op.`),
    first_name: z.string().trim().min(1, "Vul je voornaam in."),
    last_name: z.string().trim().min(1, "Vul je achternaam in."),
    email: z.string().trim().email("Vul een geldig e-mailadres in."),
    phone: z.string().trim().min(6, "Vul je telefoonnummer in."),
    street: z.string().trim().min(1, "Vul je straatnaam in."),
    house_number: z.string().trim().min(1, "Vul je huisnummer in."),
    postal_code: z.string().trim().min(4, "Vul je postcode in."),
    city: z.string().trim().min(1, "Vul je woonplaats in."),
    fax_number: z.string().max(0).optional(), // honeypot: moet leeg blijven
});

export type OrderValues = z.infer<typeof orderSchema>;

/** Totaalbedrag in euro: exemplaren x prijs + één keer verzendkosten. Rekent in centen. */
export function orderTotal(format: OrderFormat, quantity: number, prices: LandingPrices): number {
    const unitCents = Math.round(prices[format] * 100);
    const shippingCents = Math.round(prices.shipping * 100);
    return (unitCents * quantity + shippingCents) / 100;
}

export function formatEuro(amount: number): string {
    return new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" }).format(amount);
}
