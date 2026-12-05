# Working on this project

Kautuk Jain's portfolio: a Next.js (App Router) site, statically rendered.

## Structure

- `src/app/` holds routes only: `(site)/` is the main portfolio, one page at `/` (sections are
  reached by their `#id` anchors); `not-found.tsx` is the 404 page. `board/` is the alternative chessboard design (noindex).
- `src/components/layout/` is the page frame (header, footer, theme toggle, page line).
- `src/components/sections/` has one file per page section, in page order.
- `src/components/ui/` has the reusable pieces the sections are built from.
- `src/components/board-version/` belongs only to `/board`.
- `src/content/portfolio.ts` holds every word and fact on the site. Change copy there.
- `src/hooks/` and `src/lib/` hold browser hooks and plain helpers.
- `src/styles/site.css` styles the main site; `src/styles/board.css` styles `/board`.

## Rules

- Motion is scroll- or pointer-driven, eases rather than jumps, and respects
  `prefers-reduced-motion`. Pointer effects run only on devices with a fine pointer.
- Never invent facts: content marked `sample` stays labelled until real content replaces it.
- Don't commit or push unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Contact form email

The contact form (`src/components/ui/contact-form.tsx`) posts JSON to the Route Handler
`src/app/api/contact/route.ts`, which sends the message through Resend. Shared limits and the
enquiry types live in `src/lib/contact.ts`; the rate limiter is `src/lib/rate-limit.ts`.

- **Checks in the route:** same-origin request, body under 10 KB, Zod schema, honeypot field and
  minimum fill time (bots get a quiet success), 5 sends per IP per 10 minutes, then the send with
  `replyTo` set to the visitor and an idempotency key so a repeated message sends once.
- **Secrets:** only in environment variables, read on the server. See `.env.example`.
- **Setup:**
  1. Create a Resend account and an API key with sending access.
  2. Add `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) in Vercel →
     Project → Settings → Environment Variables, for Production and Preview; locally in
     `.env.local`.
  3. With the default `onboarding@resend.dev` sender, Resend delivers only to the Resend account's
     own email, so sign up with the inbox that should receive messages, or verify a domain and set
     `CONTACT_FROM_EMAIL`.
  4. For rate limiting shared across instances, add an Upstash Redis database (Vercel → Storage)
     so `KV_REST_API_URL` / `KV_REST_API_TOKEN` (or `UPSTASH_REDIS_REST_URL` / `_TOKEN`) are set.
  5. Redeploy after changing environment variables.
