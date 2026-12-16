"use server";

import nodemailer from "nodemailer";
import { makeContactSchema } from "@/lib/contact-schema";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? "http://localhost:1337";
const WRITE_TOKEN = process.env.STRAPI_WRITE_TOKEN;
// `unset` is the placeholder shipped in .env.local.example (keeps Vercel from
// blocking the deploy on a blank var). Treat it as no token — don't send a
// bogus `Authorization: Bearer unset` that Strapi would 401.
const writeToken = WRITE_TOKEN && WRITE_TOKEN !== "unset" ? WRITE_TOKEN : undefined;

// Server-side messages (plain — the client already showed translated errors;
// this validation is the security backstop, never trust the client).
const serverSchema = makeContactSchema({
  nameRequired: "Name is required.",
  emailInvalid: "Invalid email.",
  messageRequired: "Message is required.",
});

export type ContactResult = { ok: true } | { ok: false; error: string };

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function submitContact(values: unknown): Promise<ContactResult> {
  // 1. Re-validate on the server.
  const parsed = serverSchema.safeParse(values);
  if (!parsed.success) return { ok: false, error: "validation" };

  const { name, email, message, fax_number } = parsed.data;

  // 2. Honeypot — a real user never fills this hidden field. Silently drop spam.
  if (fax_number) return { ok: true };

  // 3. Store the lead in Strapi first (so nothing is lost if email fails).
  try {
    const res = await fetch(`${STRAPI_URL}/api/submissions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(writeToken ? { Authorization: `Bearer ${writeToken}` } : {}),
      },
      body: JSON.stringify({ data: { name, email, message } }),
    });
    if (!res.ok) return { ok: false, error: "store" };
  } catch {
    return { ok: false, error: "store" };
  }

  // 4. Send notification email (best-effort — the lead is already saved).
  try {
    await sendNotification({ name, email, message });
  } catch {
    // Email failed but the lead is stored; don't fail the submission.
  }

  return { ok: true };
}

async function sendNotification(data: { name: string; email: string; message: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, SMTP_TO } = process.env;
  // Treat the `unset` placeholder (shipped in .env.local.example so Vercel
  // doesn't block the deploy on a blank var) the same as missing — skip mail.
  const configured = (v?: string) => !!v && v !== "unset";
  if (!configured(SMTP_HOST) || !configured(SMTP_USER) || !configured(SMTP_PASS)) return; // not configured — skip

  const port = Number(SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 = SSL
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br>");

  const html = `<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background-color:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5;padding:32px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;border:1px solid #e4e4e7;">
        <tr><td style="background-color:#0a0a0a;padding:24px 32px;border-radius:12px 12px 0 0;">
          <p style="margin:0;color:#ffffff;font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;">New contact submission</p>
        </td></tr>
        <tr><td style="padding:32px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="padding-bottom:20px;">
              <p style="margin:0 0 4px;color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Name</p>
              <p style="margin:0;color:#18181b;font-size:16px;font-weight:600;">${safeName}</p>
            </td></tr>
            <tr><td style="padding-bottom:20px;">
              <p style="margin:0 0 4px;color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Email</p>
              <p style="margin:0;font-size:16px;"><a href="mailto:${safeEmail}" style="color:#2563eb;text-decoration:none;">${safeEmail}</a></p>
            </td></tr>
            <tr><td>
              <p style="margin:0 0 8px;color:#71717a;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;">Message</p>
              <div style="background-color:#f4f4f5;border-radius:8px;padding:16px;color:#27272a;font-size:15px;line-height:1.6;">${safeMessage}</div>
            </td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:0 32px 28px;">
          <p style="margin:0;color:#a1a1aa;font-size:12px;">Reply directly to this email to respond to ${safeName}.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  await transporter.sendMail({
    from: SMTP_FROM ?? SMTP_USER,
    to: SMTP_TO ?? SMTP_USER,
    replyTo: data.email,
    subject: `New contact form submission from ${data.name}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`,
    html,
  });
}
