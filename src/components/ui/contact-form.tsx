"use client";

import { useState, type FormEvent } from "react";

import { profile } from "@/content/portfolio";

/** Writes the message into the visitor's own email app: no server, nothing stored. */
export function ContactForm() {
  const [opened, setOpened] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "");
    const email = String(values.get("email") ?? "");
    const message = String(values.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label className="contact-form-wide">
        The role or project
        <textarea name="message" rows={4} required />
      </label>
      <button className="button button-solid" type="submit">
        {opened ? "Open the email again" : "Write the email"}
      </button>
      {opened ? (
        <p className="form-note" role="status">
          Your email app should have opened with this message. If it didn’t, write to{" "}
          {profile.email}.
        </p>
      ) : null}
    </form>
  );
}
