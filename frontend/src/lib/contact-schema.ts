import { z } from "zod";

export type ContactMessages = {
  nameRequired: string;
  emailInvalid: string;
  messageRequired: string;
};

/**
 * Schema factory — pass the Dutch messages from the client form or the
 * server action. One shape, no duplication.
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
