"use server";

import nodemailer from "nodemailer";
import { landingFallback } from "@/content/tel-israel-boek";
import { getLanding } from "@/lib/tel-israel-landing";
import { FORMAT_LABEL, formatEuro, orderSchema, orderTotal, type OrderValues } from "@/lib/order-schema";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const WRITE_TOKEN = process.env.STRAPI_WRITE_TOKEN;
// Zelfde regel als het contactformulier: de placeholder "unset" telt als geen token.
const writeToken = WRITE_TOKEN && WRITE_TOKEN !== "unset" ? WRITE_TOKEN : undefined;

export type OrderResult = { ok: true; total: string } | { ok: false; error: "validation" | "store" };

function escapeHtml(s: string): string {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export async function submitOrder(values: unknown): Promise<OrderResult> {
    // 1. Opnieuw valideren op de server.
    const parsed = orderSchema.safeParse(values);
    if (!parsed.success) return { ok: false, error: "validation" };
    const data = parsed.data;
    // De prijs komt uit Strapi, dezelfde bron als op de pagina. Bij een storing de repo-prijs.
    const prices = (await getLanding())?.prices ?? landingFallback.prices;
    const total = orderTotal(data.format, data.quantity, prices);

    // 2. Honeypot: een echte klant vult dit verborgen veld niet in. Stil negeren.
    if (data.fax_number) return { ok: true, total: formatEuro(total) };

    // 3. Eerst opslaan in Strapi, zodat niets verloren gaat als de mail faalt.
    try {
        const res = await fetch(`${STRAPI_URL}/api/submissions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                ...(writeToken ? { Authorization: `Bearer ${writeToken}` } : {}),
            },
            body: JSON.stringify({ data: toSubmission(data, total) }),
        });
        if (!res.ok) return { ok: false, error: "store" };
    } catch {
        return { ok: false, error: "store" };
    }

    // 4. Notificatie-mail (best effort; de bestelling staat al opgeslagen).
    try {
        await sendNotification(data, total);
    } catch {
        // Mail mislukt, bestelling is wel opgeslagen.
    }

    return { ok: true, total: formatEuro(total) };
}

// Bestellingen gaan in de bestaande submission-collectie (naam, e-mail, bericht),
// zodat het schrijftoken van het contactformulier ook bestellingen kan opslaan.
function toSubmission(data: OrderValues, total: number) {
    return {
        name: `${data.first_name} ${data.last_name}`,
        email: data.email,
        message: [
            `Bestelling Tel Israël`,
            `Editie: ${FORMAT_LABEL[data.format]}`,
            `Aantal: ${data.quantity}`,
            `Totaal: ${formatEuro(total)} (incl. verzendkosten)`,
            `Telefoon: ${data.phone}`,
            `Adres: ${data.street} ${data.house_number}, ${data.postal_code} ${data.city}`,
        ].join("\n"),
    };
}

async function sendNotification(data: OrderValues, total: number) {
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO } = process.env;
    const configured = (v?: string) => !!v && v !== "unset";
    if (!configured(SMTP_HOST) || !configured(SMTP_USER) || !configured(SMTP_PASS)) return;

    const port = Number(SMTP_PORT ?? 465);
    const transporter = nodemailer.createTransport({
        host: SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const rows: [string, string][] = [
        ["Editie", `${FORMAT_LABEL[data.format]} × ${data.quantity}`],
        ["Totaal", formatEuro(total)],
        ["Naam", `${data.first_name} ${data.last_name}`],
        ["E-mail", data.email],
        ["Telefoon", data.phone],
        ["Adres", `${data.street} ${data.house_number}, ${data.postal_code} ${data.city}`],
    ];

    const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:24px;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e4e4e7;">
    <tr><td style="background:#152541;padding:20px 28px;border-radius:12px 12px 0 0;">
      <p style="margin:0;color:#fff;font-size:14px;font-weight:600;">Nieuwe bestelling: Tel Israël</p>
    </td></tr>
    <tr><td style="padding:24px 28px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${rows
            .map(
                ([k, v]) =>
                    `<tr><td style="padding:8px 0;color:#71717a;font-size:12px;text-transform:uppercase;letter-spacing:0.06em;width:110px;vertical-align:top;">${k}</td><td style="padding:8px 0;color:#18181b;font-size:15px;">${escapeHtml(v)}</td></tr>`,
            )
            .join("")}
      </table>
    </td></tr>
  </table>
</body>
</html>`;

    const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

    await transporter.sendMail({
        from: SMTP_FROM ?? SMTP_USER,
        to: SMTP_TO ?? SMTP_USER,
        replyTo: data.email,
        subject: `Nieuwe bestelling Tel Israël van ${data.first_name} ${data.last_name}`,
        text,
        html,
    });
}
