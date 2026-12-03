import Link from "next/link";

import "@/styles/site.css";

export const metadata = { title: "Page not found — Kautuk Jain" };

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1>Illegal move.</h1>
      <p>That square isn’t on this board. The page may have moved or never existed.</p>
      <Link className="button button-solid" href="/">
        Back to the start position
      </Link>
    </main>
  );
}
