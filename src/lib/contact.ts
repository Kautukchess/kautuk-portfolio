/**
 * What the contact form and its API route (app/api/contact/route.ts) agree on. Plain values, no
 * validation library, so the browser bundle stays small; the route validates with Zod.
 */

/** The enquiry types offered in the form, as value and label. */
export const ENQUIRIES = [
  { value: "hiring", label: "Hiring for a role" },
  { value: "project", label: "A site or store project" },
  { value: "other", label: "Something else" },
] as const;

export type Enquiry = (typeof ENQUIRIES)[number]["value"];

export const LIMITS = {
  name: 100,
  email: 254,
  message: 5000,
  /** The least time, in ms, a person takes to fill the form; faster sends are treated as bots. */
  minFillMs: 3000,
} as const;

/** The honeypot field: hidden from people, so only bots fill it. */
export const HONEYPOT = "website";

/** What the form posts to the route. */
export type ContactPayload = {
  name: string;
  email: string;
  enquiry: string;
  message: string;
  /** When the form was first shown, in ms since the epoch. */
  startedAt: number;
  [HONEYPOT]?: string;
};

/** What the route answers. `field` names the input to fix when the request is invalid. */
export type ContactResult =
  { ok: true } | { ok: false; error: string; field?: "name" | "email" | "enquiry" | "message" };
