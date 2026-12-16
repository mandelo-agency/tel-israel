import { z } from "zod";

export type ContactMessages = {
  nameRequired: string;
  emailInvalid: string;
  messageRequired: string;
};

/**
 * Schema factory — pass translated messages from the client (next-intl) or
 * plain messages from the server. One shape, no duplication.
 */
export function makeContactSchema(m: ContactMessages) {
  return z.object({
    name: z.string().min(1, m.nameRequired),
    email: z.string().email(m.emailInvalid),
    message: z.string().min(1, m.messageRequired),
    fax_number: z.string().max(0).optional(), // spam trap — must stay empty (max 0)
  });
}

export type ContactValues = z.infer<ReturnType<typeof makeContactSchema>>;
