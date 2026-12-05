"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";

import { profile } from "@/content/portfolio";
import {
  ENQUIRIES,
  HONEYPOT,
  LIMITS,
  type ContactPayload,
  type ContactResult,
} from "@/lib/contact";

type Field = "name" | "email" | "enquiry" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = "Add your name.";
  else if (values.name.length > LIMITS.name) errors.name = "Shorten your name to 100 characters.";
  if (!values.email) errors.email = "Add an email address I can reply to.";
  else if (!EMAIL.test(values.email))
    errors.email = "That email looks incomplete. Check it reads like name@company.com.";
  if (!values.enquiry) errors.enquiry = "Choose what the enquiry is about.";
  if (!values.message) errors.message = "Tell me a little about the role or project.";
  else if (values.message.length > LIMITS.message)
    errors.message = "Shorten the message to 5,000 characters.";
  return errors;
}

/**
 * Sends the message to Kautuk through the site's own API route (app/api/contact/route.ts).
 * Each problem is shown under its own field and the first one takes the focus; while a message
 * is sending, or once it is sent, the button will not send it again until the form is edited.
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState("");
  // When the form was first shown: the route treats near-instant sends as bots.
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const values = {
      name: get("name"),
      email: get("email"),
      enquiry: get("enquiry"),
      message: get("message"),
    };

    const found = check(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const payload: ContactPayload = {
      ...values,
      startedAt: startedAt.current,
      [HONEYPOT]: get(HONEYPOT),
    };

    setStatus("sending");
    setFailure("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await res.json().catch(() => null)) as ContactResult | null;

      if (res.ok && result?.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (result && !result.ok && result.field) {
        setErrors({ [result.field]: result.error });
        form.querySelector<HTMLElement>(`[name="${result.field}"]`)?.focus();
        setStatus("idle");
        return;
      }
      setFailure(
        result && !result.ok
          ? result.error
          : `The message could not be sent. Write to ${profile.email} instead.`,
      );
      setStatus("failed");
    } catch {
      setFailure(`You seem to be offline. Try again, or write to ${profile.email}.`);
      setStatus("failed");
    }
  };

  /** Editing clears that field's error, and lets a sent form send a new message. */
  const edited = (field: Field) => () => {
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (status === "sent" || status === "failed") setStatus("idle");
  };

  const field = (name: Field) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    onInput: edited(name),
  });

  const error = (name: Field) =>
    errors[name] ? (
      <p className="field-error" id={`${id}-${name}-error`}>
        {errors[name]}
      </p>
    ) : null;

  const sending = status === "sending";

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending || undefined}
    >
      <div className="contact-field">
        <label htmlFor={`${id}-name`}>Name</label>
        <input {...field("name")} autoComplete="name" maxLength={LIMITS.name} />
        {error("name")}
      </div>
      <div className="contact-field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={LIMITS.email} />
        {error("email")}
      </div>
      <div className="contact-field contact-form-wide">
        <label htmlFor={`${id}-enquiry`}>What it’s about</label>
        <select {...field("enquiry")} defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          {ENQUIRIES.map((e) => (
            <option key={e.value} value={e.value}>
              {e.label}
            </option>
          ))}
        </select>
        {error("enquiry")}
      </div>
      <div className="contact-field contact-form-wide">
        <label htmlFor={`${id}-message`}>The role or project</label>
        <textarea {...field("message")} rows={4} maxLength={LIMITS.message} />
        {error("message")}
      </div>

      {/* Honeypot: off screen and out of the tab order, so only bots fill it. */}
      <div className="contact-trap" aria-hidden="true">
        <label htmlFor={`${id}-${HONEYPOT}`}>Leave this empty</label>
        <input id={`${id}-${HONEYPOT}`} name={HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact-send">
        <button
          className="button button-solid"
          type="submit"
          aria-disabled={sending || status === "sent" || undefined}
        >
          {sending ? "Sending…" : status === "sent" ? "Sent" : "Send the message"}
        </button>
        {status === "failed" ? (
          <p className="form-note form-note-error" role="alert">
            {failure}
          </p>
        ) : (
          <p className="form-note" role="status">
            {status === "sent"
              ? "Thanks, your message is on its way. I’ll reply to the email you gave."
              : sending
                ? "Sending your message…"
                : "Goes straight to my inbox. I reply from my own email."}
          </p>
        )}
      </div>
    </form>
  );
}
