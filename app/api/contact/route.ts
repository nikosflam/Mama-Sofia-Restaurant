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

    // TODO: send the email (needs a new dependency, so ask first).
    return Response.json({ ok: true });
}
