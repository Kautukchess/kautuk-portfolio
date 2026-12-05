import { createHash } from "node:crypto";

import { Resend } from "resend";
import { z } from "zod";

import { profile } from "@/content/portfolio";
import { ENQUIRIES, HONEYPOT, LIMITS, type ContactResult } from "@/lib/contact";
import { rateLimit } from "@/lib/rate-limit";

/*
 * POST /api/contact: sends a contact-form message to Kautuk through Resend.
 *
 * Checks, in order: same-origin request, JSON body under 10 KB, schema (Zod), honeypot and fill
 * time (bots get a quiet "sent"), a per-IP rate limit, then the send. Secrets come only from
 * environment variables read here, on the server; none reaches the browser.
 */

const MAX_BODY_BYTES = 10_000;
/** Sends allowed per visitor IP per window. */
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 60 * 10;

/** Trims, removes control characters (line breaks stay where `keepLines`), then checks length. */
const text = (max: number, keepLines = false) =>
  z
    .string()
    .transform((s) => s.replace(keepLines ? /[^\P{Cc}\n\t]/gu : /\p{Cc}/gu, "").trim())
    .pipe(z.string().min(1).max(max));

const schema = z.object({
  name: text(LIMITS.name),
  email: z.string().trim().max(LIMITS.email).pipe(z.email()),
  enquiry: z.enum(ENQUIRIES.map((e) => e.value) as [string, ...string[]]),
  message: text(LIMITS.message, true),
  startedAt: z.number().int().positive(),
  [HONEYPOT]: z.string().max(200).optional(),
});

/** Plain words for each field the visitor can fix. */
const FIELD_ERRORS = {
  name: "Add your name (up to 100 characters).",
  email: "Check the email address: it should read like name@company.com.",
  enquiry: "Choose what the enquiry is about.",
  message: "Add a message (up to 5,000 characters).",
} as const;

const reply = (body: ContactResult, status = 200) => Response.json(body, { status });

/** The visitor's IP as Vercel reports it; hashed before use, so no raw IP is stored. */
function clientKey(request: Request): string {
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  return `contact:${createHash("sha256").update(ip).digest("hex").slice(0, 32)}`;
}

/** Accepts only posts from this site's own pages. */
function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return reply({ ok: false, error: "Request not allowed." }, 403);

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply({ ok: false, error: "Send the form as JSON." }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return reply({ ok: false, error: "That message is too long." }, 413);
  }

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return reply({ ok: false, error: "The form data could not be read." }, 400);
  }

  const parsed = schema.safeParse(json);
  if (!parsed.success) {
    const field = parsed.error.issues[0]?.path[0];
    if (typeof field === "string" && field in FIELD_ERRORS) {
      const name = field as keyof typeof FIELD_ERRORS;
      return reply({ ok: false, error: FIELD_ERRORS[name], field: name }, 400);
    }
    return reply({ ok: false, error: "The form data could not be read." }, 400);
  }
  const data = parsed.data;

  // Bots fill the hidden field or post faster than a person can type: answer "sent" and drop it,
  // so they learn nothing.
  if (data[HONEYPOT] || Date.now() - data.startedAt < LIMITS.minFillMs) {
    return reply({ ok: true });
  }

  const { allowed } = await rateLimit(clientKey(request), RATE_LIMIT, RATE_WINDOW_SECONDS);
  if (!allowed) {
    return reply(
      { ok: false, error: "Too many messages from here. Try again in a few minutes." },
      429,
    );
  }

  const apiKey = process.env["RESEND_API_KEY"];
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set");
    return reply(
      { ok: false, error: `Sending is not set up yet. Write to ${profile.email} instead.` },
      503,
    );
  }

  const to = process.env["CONTACT_TO_EMAIL"] ?? profile.email;
  const from = process.env["CONTACT_FROM_EMAIL"] ?? "Portfolio contact <onboarding@resend.dev>";
  const enquiry = ENQUIRIES.find((e) => e.value === data.enquiry)?.label ?? data.enquiry;

  // The same message sent twice (a double click, a retry) has the same key, so Resend sends it
  // once.
  const idempotencyKey = createHash("sha256")
    .update(`${data.email}\n${data.enquiry}\n${data.message}`)
    .digest("hex");

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from,
        to,
        replyTo: data.email,
        subject: `Portfolio: ${enquiry} from ${data.name}`,
        text: [
          `Name: ${data.name}`,
          `Email: ${data.email}`,
          `Enquiry: ${enquiry}`,
          "",
          data.message,
        ].join("\n"),
      },
      { idempotencyKey: `contact-${idempotencyKey}` },
    );
    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return reply(
        { ok: false, error: `The message could not be sent. Write to ${profile.email} instead.` },
        502,
      );
    }
  } catch (error) {
    console.error("[contact] Resend request failed:", error);
    return reply(
      { ok: false, error: `The message could not be sent. Write to ${profile.email} instead.` },
      502,
    );
  }

  return reply({ ok: true });
}
