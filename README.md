# Kautuk Jain — portfolio

The portfolio site of Kautuk Jain, SDE-2 web developer. Built with Next.js (App Router),
React 19 and Tailwind CSS v4, with chess as the design's quiet inspiration.

## Run it

Needs Node.js 20.9 or later.

```sh
npm install
npm run dev        # http://localhost:3000
```

| Script              | What it does                        |
| ------------------- | ----------------------------------- |
| `npm run dev`       | Development server                  |
| `npm run build`     | Production build (all pages static) |
| `npm start`         | Serve the production build          |
| `npm run lint`      | ESLint (Next.js rules and Prettier) |
| `npm run typecheck` | TypeScript                          |
| `npm test`          | Vitest                              |

## Editing content

All copy, roles, tools, case studies and blog posts live in `src/content/portfolio.ts`.
Items marked `sample: true` show a "Sample" tag until real content replaces them.

## Pages

| URL         | Page                                        |
| ----------- | ------------------------------------------- |
| `/`         | The portfolio, from the top                 |
| `/about`    | Opens at Experience                         |
| `/approach` | Opens at How I work                         |
| `/work`     | Opens at Selected work                      |
| `/blog`     | Opens at the blog                           |
| `/contact`  | Opens at Contact                            |
| `/board`    | Alternative chessboard design (not indexed) |

See `AGENTS.md` for how the code is organised.
