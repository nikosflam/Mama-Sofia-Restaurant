import { z } from "zod";

// Line breaks in a header value (the email subject) are how header injection works.
const noNewlines = /^[^\r\n]*$/;

export const contactSchema = z.object({
    firstname: z
        .string("required")
        .trim()
        .min(1, "required")
        .max(50, "too_long")
        .regex(noNewlines, "invalid_chars"),
    lastname: z
        .string("required")
        .trim()
        .min(1, "required")
        .max(50, "too_long")
        .regex(noNewlines, "invalid_chars"),
    email: z
        .string("required")
        .trim()
        .min(1, "required")
        .max(254, "too_long")
        .pipe(z.email("invalid_email")),
    subject: z
        .string()
        .trim()
        .max(120, "too_long")
        .regex(noNewlines, "invalid_chars")
        .optional()
        .transform((subject) => subject || undefined),
    message: z.string("required").trim().min(10, "too_short").max(2000, "too_long"),
    phone: z
        .string()
        .trim()
        .max(30, "too_long")
        .optional()
        .transform((phone) => phone || undefined),
    website: z.string().max(0, "must_be_empty").optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
