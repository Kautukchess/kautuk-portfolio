# Working on this project

Kautuk Jain's portfolio: a Next.js (App Router) site, statically rendered.

## Structure

- `src/app/` holds routes only. `(site)/` is the main portfolio: `/`, `/about`, `/approach`,
  `/work`, `/blog` and `/contact` each render the same one-page site opened at their section,
  with their own title and description. `board/` is the alternative chessboard design (noindex).
- `src/components/layout/` is the page frame (header, footer, theme toggle, page line).
- `src/components/sections/` has one file per page section, in page order.
- `src/components/ui/` has the reusable pieces the sections are built from.
- `src/components/board-version/` belongs only to `/board`.
- `src/content/portfolio.ts` holds every word and fact on the site. Change copy there.
- `src/hooks/` and `src/lib/` hold browser hooks and plain helpers.
- `src/styles/site.css` styles the main site; `src/styles/board.css` styles `/board`.

## Rules

- Keep each section reachable at its own URL with unique metadata.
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
