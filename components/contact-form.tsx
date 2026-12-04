"use client";

import { useState } from "react";
import type { FormEvent } from "react";

const contactFieldClasses =
  "w-full rounded-sm border border-charcoal/30 bg-white px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-white";
const fieldErrorClasses = "mt-1 text-sm font-medium text-terracotta";

type ContactFormProps = {
  dictionary: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    contactFormSubmit: string;
    contactFormSuccess: string;
    contactPrivacyNotice: string;
    contactErrors: Record<string, string>;
  };
};

// The shape returned by app/api/contact/route.ts.
type ContactResult = { ok: boolean; errors?: Record<string, string> };

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({ dictionary }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  // An unknown code from the server falls back to the generic message.
  const messageFor = (code: string) =>
    dictionary.contactErrors[code] ?? dictionary.contactErrors.server_error;

  // Links an invalid input to its error text for screen readers.
  const errorProps = (name: string) =>
    errors[name]
      ? { "aria-invalid": true, "aria-describedby": `contact-${name}-error` }
      : {};

  const fieldError = (name: string) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className={fieldErrorClasses}>
        {messageFor(errors[name])}
      </p>
    ) : null;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Read it before the await: it is not reliable afterwards.
    const form = event.currentTarget;
    setStatus("sending");
    setErrors({});

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      // fetch does not throw on 400/500, so check the body's ok flag.
      const result = (await response.json()) as ContactResult;

      if (result.ok) {
        form.reset();
        setStatus("success");
        return;
      }
      setErrors(result.errors ?? { form: "server_error" });
    } catch {
      // Network failure, or a response that was not JSON.
      setErrors({ form: "server_error" });
    }
    setStatus("error");
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-firstname" className="mb-1 block font-medium">
          {dictionary.firstName}
        </label>
        <input
          id="contact-firstname"
          name="firstname"
          type="text"
          autoComplete="given-name"
          maxLength={50}
          required
          className={contactFieldClasses}
          {...errorProps("firstname")}
        />
        {fieldError("firstname")}
      </div>
      <div>
        <label htmlFor="contact-lastname" className="mb-1 block font-medium">
          {dictionary.lastName}
        </label>
        <input
          id="contact-lastname"
          name="lastname"
          type="text"
          autoComplete="family-name"
          maxLength={50}
          required
          className={contactFieldClasses}
          {...errorProps("lastname")}
        />
        {fieldError("lastname")}
      </div>
      <div>
        <label htmlFor="contact-email" className="mb-1 block font-medium">
          {dictionary.email}
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          className={contactFieldClasses}
          {...errorProps("email")}
        />
        {fieldError("email")}
      </div>
      <div>
        <label htmlFor="contact-phone" className="mb-1 block font-medium">
          {dictionary.phone}
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={contactFieldClasses}
          {...errorProps("phone")}
        />
        {fieldError("phone")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-subject" className="mb-1 block font-medium">
          {dictionary.subject}
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          maxLength={120}
          className={contactFieldClasses}
          {...errorProps("subject")}
        />
        {fieldError("subject")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className="mb-1 block font-medium">
          {dictionary.message}
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          maxLength={2000}
          required
          className={contactFieldClasses}
          {...errorProps("message")}
        />
        {fieldError("message")}
      </div>
      {/* Honeypot: humans never see or reach it; bots fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-sm bg-terracotta px-5 py-3 font-semibold text-white hover:bg-terracotta/90 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        >
          {dictionary.contactFormSubmit}
        </button>
        <div role="status">
          {status === "success" && (
            <p className="mt-4 font-medium text-olive">
              {dictionary.contactFormSuccess}
            </p>
          )}
        </div>
        {errors.form && (
          <p role="alert" className={`mt-4 ${fieldErrorClasses}`}>
            {messageFor(errors.form)}
          </p>
        )}
        <p className="mt-4 text-sm">{dictionary.contactPrivacyNotice}</p>
      </div>
    </form>
  );
}
