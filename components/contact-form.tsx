"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

const contactFieldClasses =
  "w-full rounded-sm border border-ink/30 bg-surface-alt px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt";
const fieldErrorClasses = "mt-1 text-sm font-medium text-accent";

type ContactFormProps = {
  dictionary: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    optional: string;
    contactFormSubmit: string;
    contactFormSuccess: string;
    contactPrivacyNotice: string;
    contactPrivacyLink: string;
    contactErrors: Record<string, string>;
  };
  // Not dictionary text: a URL built from the locale in page.tsx.
  privacyHref: string;
};

// The shape returned by app/api/contact/route.ts.
type ContactResult = { ok: boolean; errors?: Record<string, string> };

type Status = "idle" | "sending" | "success" | "error";

// Form order, so focus goes to the first invalid field a user would reach.
const fieldNames = [
  "firstname",
  "lastname",
  "email",
  "phone",
  "subject",
  "message",
];

export default function ContactForm({
  dictionary,
  privacyHref,
}: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const resultRef = useRef<HTMLDivElement>(null);

  // Runs after React has rendered the errors, so aria-invalid and the
  // error text already exist when the field receives focus.
  useEffect(() => {
    if (status === "success") {
      resultRef.current?.focus();
    } else if (status === "error") {
      const firstInvalid = fieldNames.find((name) => errors[name]);
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      } else {
        resultRef.current?.focus();
      }
    }
  }, [status, errors]);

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
          {dictionary.phone}{" "}
          <span className="font-normal text-ink-muted">
            {dictionary.optional}
          </span>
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
          {dictionary.subject}{" "}
          <span className="font-normal text-ink-muted">
            {dictionary.optional}
          </span>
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
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-sm bg-accent px-5 py-3 font-semibold text-surface-alt hover:bg-accent/90 transition motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt"
        >
          {dictionary.contactFormSubmit}
        </button>
        {/* Always rendered: screen readers only announce changes inside a
            live region that already exists. tabIndex -1 lets us focus it. */}
        <div
          ref={resultRef}
          role="status"
          tabIndex={-1}
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt"
        >
          {status === "success" && (
            <p className="mt-4 font-medium text-brand">
              {dictionary.contactFormSuccess}
            </p>
          )}
          {errors.form && (
            <p className={`mt-4 ${fieldErrorClasses}`}>
              {messageFor(errors.form)}
            </p>
          )}
        </div>
        <p className="mt-4 text-sm">
          {dictionary.contactPrivacyNotice}{" "}
          <Link
            href={privacyHref}
            className="rounded-sm underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface-alt"
          >
            {dictionary.contactPrivacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
