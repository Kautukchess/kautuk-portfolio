# Portfolio redesign plan — "The page is the board"

Status: **draft for approval**. Nothing in `src/` changes until this is approved and the mockup is signed off.

## 1. The idea in one line
The single scrolling page is a chessboard read from rank 1 (top) to rank 8 (bottom). Eight horizontal bands = eight ranks. One knight starts big behind the hero, then shrinks to a piece and hops a legal L-move into each section as you scroll, ending on rank 8 at Contact ("Your move.").

## 2. Fixed decisions (from your answers)
| Topic | Decision |
|---|---|
| Fonts / palette | Keep IBM Plex Sans + Mono, Newsreader; paper / ink / forest / cobalt |
| Theme strength | Bold |
| Background | Board grid **lines** + a–h / 1–8 coordinates, no filled squares |
| Hero visual | One large custom-drawn SVG knight (line + hatching, original art) |
| Motion | Scroll-driven knight hops; instant placement with reduced motion |
| Modes | Light ("white pieces") + dark ("black pieces"), default = system, choice remembered |
| Layout | Single page; `/work`, `/approach`, `/about`, `/contact` kept as routes that open the same page at that section with their own titles (AGENTS.md rule kept) |
| Audience | Recruiters and freelance clients equally: two doors from the first screen |
| Case studies | Chess-game format with clearly labelled SAMPLE content until real projects arrive |
| Not in scope now | Chess rating, mate-in-one contact puzzle, 404 board, hover square highlights |

## 3. Final section list (one band per rank)
| Rank | Knight square | Notation label | Section | Content |
|---|---|---|---|---|
| 1 | g1 (start) | `Start position` | **Hero** | Name, SDE-2 · Web · 5+ yrs, headline naming the stack (Next.js, React, WordPress, Shopify, WooCommerce), two doors: **Hiring? → experience + résumé** / **Need a site or store? → services + contact**. Large knight on files f–h. |
| 2 | e2 | `1. Ne2` | **Two openings** (services) | For engineering teams (product engineering, performance, handoff) vs for clients (eCommerce builds, WordPress/WooCommerce, Shopify, headless Next.js). Each ends in its own call to action. |
| 3 | — | `quiet rank` | **Proof strip** | Years, role, stack chips, platforms shipped on. A quiet band; the knight passes through it. |
| 4 | f4 | `2. Nf4` | **Work** (`/work`) | 2–3 case studies as annotated games: metadata row (Client · Role · Stack · Year), **Opening** (context), **Middlegame** (key decision; `!!` chosen move, `?!` alternative rejected and why), **Endgame** (result), vertical **eval bar** for one before/after number. Every sample carries a visible SAMPLE tag. |
| 5 | d5 | `3. Nd5` | **Approach** (`/approach`) | The three principles you already have: Strong openings / Calculated trade-offs / Clean endgames, with the decision-path drawing. |
| 6 | — | `quiet rank` | **Off the board** | A short personal band: you play chess and how it shapes planning. One quote in Newsreader. No rating. |
| 7 | c7 | `4. Nc7` | **About + game record** (`/about`) | Short bio, then career as a chess move list: `1. 2019 · Company · Role` rows (employer names you'll supply), résumé PDF link. |
| 8 | e8 | `5. Ne8` | **Contact** (`/contact`) — "Your move." | Email, short form (mailto), LinkedIn, GitHub, résumé. |
| — | — | — | Footer | © 2026, email, "Game in progress". |

Header (sticky): KJ mark · Work · Approach · About · Contact · ♘/♞ theme toggle · "Let's talk".
The knight's path g1 → e2 → f4 → d5 → c7 → e8 is all legal knight moves.

## 4. Board system
- Eight file lines run the full page height; a–h letters sit at the top and bottom edges in Plex Mono.
- Each rank band has a rank number (1–8) in the left margin and a hairline at its top edge. Bands are as tall as their content needs: the board is "stretched", not square.
- The current section's file and rank labels are emphasised (forest in light, cobalt in dark) so the visitor always knows the square they are on.
- Text columns sit on file boundaries (e.g. copy spans c–f), so layout and board share one grid.
- Mobile: four file lines (every other file) to keep the grid readable; knight shrinks and moves along the right edge.
- Decorative layers are `aria-hidden` and never sit on top of text.

## 5. Light and dark
- White pieces: current paper ground, ink lines, forest accent.
- Black pieces: deep ink ground, paper-toned text, board lines at low contrast, cobalt accent; knight drawn in paper tone.
- Toggle shows ♘ / ♞, stored in `localStorage`, applied before first paint (no flash).

## 6. Phases and skills
| Phase | Skill | Output | Your checkpoint |
|---|---|---|---|
| 1. Plan | impeccable (shape) | This plan, `PRODUCT.md`, surface brief | Approve plan |
| 2. Mockup | impeccable + taste-skill | Standalone HTML: hero + Work band, light and dark, static knight + grid. Local only | Approve look |
| 3. Build | taste-skill | Single-page sections as components, board layer, knight SVG, theme toggle, routes scroll to their section with own metadata, case-study format with SAMPLE content | Review on dev server |
| 4. Motion | Emil's skills: `animate`, `choreograph`, `emil-design-eng`, `animation-performance` | Hero-to-piece knight shrink, hop per section, active square label, reduced-motion fallback; fix reveal so content is never hidden | Review motion |
| 5. Verify | impeccable (first-viewport, detect, finish review) + existing route tests | Desktop/mobile captures, a11y/contrast in both modes, `DESIGN.md` written | Final sign-off |

Everything stays local; nothing is committed or pushed until you say so.

## 7. What I need from you (can arrive during phase 3)
1. Employer names, roles and years for the game record.
2. Résumé PDF, LinkedIn URL, GitHub URL.
3. Later: 2–3 real projects to replace the SAMPLE case studies.

## 8. Risks and guards
- **Theme over content:** grid lines stay low-contrast and the knight never crosses text; readability wins every conflict.
- **Performance:** SVG + CSS only, no WebGL, no loader; motion is transform/opacity only.
- **Honesty:** sample case studies are visibly labelled; no invented employers, numbers or ratings.
