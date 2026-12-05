"use client";

import { useId, useState, type FormEvent } from "react";

import { profile } from "@/content/portfolio";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(values: Record<Field, string>): Errors {
  const errors: Errors = {};
  if (!values.name) errors.name = "Add your name.";
  if (!values.email) errors.email = "Add an email address I can reply to.";
  else if (!EMAIL.test(values.email))
    errors.email = "That email looks incomplete. Check it reads like name@company.com.";
  if (!values.message) errors.message = "Tell me a little about the role or project.";
  return errors;
}

/**
 * Writes the message into the visitor's own email app: no server, nothing stored. Each problem
 * is shown under its own field, and the first one takes the focus.
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const values = { name: get("name"), email: get("email"), message: get("message") };

    const found = check(values);
    setErrors(found);
    const first = (Object.keys(found) as Field[])[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`);
    const body = encodeURIComponent(
      `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  /** Clears a field's error as soon as it is edited. */
  const clear = (field: Field) => () =>
    errors[field] && setErrors((e) => ({ ...e, [field]: undefined }));

  const field = (name: Field) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    onInput: clear(name),
  });

  const error = (name: Field) =>
    errors[name] ? (
      <p className="field-error" id={`${id}-${name}-error`}>
        {errors[name]}
      </p>
    ) : null;

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-field">
        <label htmlFor={`${id}-name`}>Name</label>
        <input {...field("name")} autoComplete="name" />
        {error("name")}
      </div>
      <div className="contact-field">
        <label htmlFor={`${id}-email`}>Email</label>
        <input {...field("email")} type="email" autoComplete="email" />
        {error("email")}
      </div>
      <div className="contact-field contact-form-wide">
        <label htmlFor={`${id}-message`}>The role or project</label>
        <textarea {...field("message")} rows={4} />
        {error("message")}
      </div>

      <div className="contact-send">
        <button className="button button-solid" type="submit">
          {opened ? "Open the email again" : "Write the email"}
        </button>
        <p className="form-note" role="status">
          {opened
            ? `Your email app should have opened with this message. If it didn’t, write to ${profile.email}.`
            : "Opens your email app with the message filled in. Nothing is stored here."}
        </p>
      </div>
    </form>
  );
}
