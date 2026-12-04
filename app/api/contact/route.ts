import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "invalid_json" }, { status: 400 });
    }

    const result = contactSchema.safeParse(body);

    if (!result.success) {
        // A bot filled the hidden field: pretend it worked.
        if (result.error.issues.some((issue) => issue.path[0] === "website")) {
            return Response.json({ ok: true });
        }

        const errors: Record<string, string> = {};
        for (const issue of result.error.issues) {
            const field = String(issue.path[0]);
            if (!(field in errors)) {
                errors[field] = issue.message;
            }
        }
        return Response.json({ errors }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
        console.error("Contact email is not configured");
        return Response.json({ ok: false }, { status: 500 });
    }

    const { firstname, lastname, email, phone, subject, message } = result.data;
    const text = [
        `Name: ${firstname} ${lastname}`,
        `Email: ${email}`,
        ...(phone ? [`Phone: ${phone}`] : []),
        "",
        message,
    ].join("\n");

    try {
        // Created here, not at import time: the constructor throws without a key.
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
            from: "onboarding@resend.dev",
            to,
            replyTo: email,
            subject: subject ?? "New contact form message",
            text,
        });
        if (error) {
            console.error("Resend rejected the contact email:", error.name);
            return Response.json({ ok: false }, { status: 500 });
        }
    } catch {
        console.error("Sending the contact email failed");
        return Response.json({ ok: false }, { status: 500 });
    }

    return Response.json({ ok: true });
}
