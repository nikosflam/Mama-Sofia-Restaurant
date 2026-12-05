import { Resend } from "resend";
import { contactSchema } from "@/lib/contact-schema";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

// Kept in memory, so each server instance has its own counts and a restart
// clears them. This stops one client flooding the form; it does not stop a
// distributed attack, which would need a shared store such as Redis.
const requestsByIp = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string) {
    const now = Date.now();
    // Drop expired entries so the map cannot grow without limit.
    if (requestsByIp.size > 1000) {
        for (const [key, entry] of requestsByIp) {
            if (now >= entry.resetAt) {
                requestsByIp.delete(key);
            }
        }
    }

    const entry = requestsByIp.get(ip);
    if (!entry || now >= entry.resetAt) {
        requestsByIp.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
        return false;
    }
    entry.count += 1;
    return entry.count > RATE_LIMIT;
}

// Failures that don't belong to one field go under the "form" key.
function formError(code: string, status: number) {
    return Response.json({ ok: false, errors: { form: code } }, { status });
}

export async function POST(request: Request) {
    // Vercel sets this header itself; the first entry is the client's IP.
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    if (isRateLimited(ip)) {
        return formError("rate_limited", 429);
    }

    // The header is client-declared: a cheap first filter, not a guarantee.
    const length = Number(request.headers.get("content-length"));
    if (length > MAX_BODY_BYTES) {
        return formError("too_large", 413);
    }

    // The real check: count the bytes that actually arrived.
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) {
        return formError("too_large", 413);
    }

    let body: unknown;
    try {
        body = JSON.parse(raw);
    } catch {
        return formError("invalid_json", 400);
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
        return Response.json({ ok: false, errors }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !to) {
        console.error("Contact email is not configured");
        return formError("server_error", 500);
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
            return formError("server_error", 500);
        }
    } catch {
        console.error("Sending the contact email failed");
        return formError("server_error", 500);
    }

    return Response.json({ ok: true });
}
