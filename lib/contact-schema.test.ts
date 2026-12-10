import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact-schema";

const valid = {
  firstname: "Nikos",
  lastname: "Papadopoulos",
  email: "nikos@example.com",
  subject: "Table for four",
  message: "Do you have a table on Friday at 21:00?",
  phone: "+30 694 000 0000",
  website: "",
};

// Same rule as app/api/contact/route.ts: first error code per field.
// Testing this shape checks what the form actually shows.
function errorsFor(input: Record<string, unknown>) {
  const result = contactSchema.safeParse(input);
  if (result.success) {
    return {};
  }
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const field = String(issue.path[0]);
    if (!(field in errors)) {
      errors[field] = issue.message;
    }
  }
  return errors;
}

describe("contactSchema", () => {
  describe("valid input", () => {
    it("accepts a complete message", () => {
      expect(contactSchema.safeParse(valid).success).toBe(true);
    });

    it("trims surrounding spaces", () => {
      const result = contactSchema.parse({
        ...valid,
        firstname: "  Nikos  ",
        email: " nikos@example.com ",
      });
      expect(result.firstname).toBe("Nikos");
      expect(result.email).toBe("nikos@example.com");
    });

    it("turns an empty subject and phone into undefined", () => {
      const result = contactSchema.parse({
        ...valid,
        subject: "",
        phone: "  ",
      });
      expect(result.subject).toBeUndefined();
      expect(result.phone).toBeUndefined();
    });

    it("accepts a missing subject, phone and honeypot", () => {
      const required = {
        firstname: valid.firstname,
        lastname: valid.lastname,
        email: valid.email,
        message: valid.message,
      };
      expect(contactSchema.safeParse(required).success).toBe(true);
    });

    it("allows line breaks in the message (it is the email body, not a header)", () => {
      const message = "First line\nSecond line";
      expect(contactSchema.parse({ ...valid, message }).message).toBe(message);
    });
  });

  describe("required fields", () => {
    it("reports every missing required field", () => {
      expect(errorsFor({})).toEqual({
        firstname: "required",
        lastname: "required",
        email: "required",
        message: "required",
      });
    });

    it("treats spaces only as empty", () => {
      expect(errorsFor({ ...valid, firstname: "   " })).toEqual({
        firstname: "required",
      });
    });

    it("reports a non-string value as required", () => {
      expect(errorsFor({ ...valid, lastname: 42 })).toEqual({
        lastname: "required",
      });
    });
  });

  describe("length limits", () => {
    it.each([
      ["firstname", 50],
      ["lastname", 50],
      ["email", 254],
      ["subject", 120],
      ["message", 2000],
      ["phone", 30],
    ])("rejects %s longer than %i characters", (field, max) => {
      expect(errorsFor({ ...valid, [field]: "a".repeat(max + 1) })).toEqual({
        [field]: "too_long",
      });
    });

    it("rejects a message shorter than 10 characters", () => {
      expect(errorsFor({ ...valid, message: "Hi there" })).toEqual({
        message: "too_short",
      });
    });

    it("accepts a message of exactly 10 characters", () => {
      expect(errorsFor({ ...valid, message: "a".repeat(10) })).toEqual({});
    });
  });

  describe("email", () => {
    it.each(["not-an-email", "nikos@", "@example.com"])(
      "rejects %s",
      (email) => {
        expect(errorsFor({ ...valid, email })).toEqual({
          email: "invalid_email",
        });
      },
    );
  });

  describe("header injection", () => {
    it.each(["firstname", "lastname", "subject"])(
      "rejects a line break in %s",
      (field) => {
        expect(
          errorsFor({ ...valid, [field]: "Hello\r\nBcc: victim@example.com" }),
        ).toEqual({ [field]: "invalid_chars" });
      },
    );
  });

  describe("honeypot", () => {
    it("rejects a filled-in website field", () => {
      expect(errorsFor({ ...valid, website: "https://spam.example" })).toEqual({
        website: "must_be_empty",
      });
    });
  });
});
