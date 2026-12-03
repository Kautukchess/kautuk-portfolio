"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Shown if a section throws while rendering. */
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="not-found">
      <h1>This page didn’t load.</h1>
      <p>Something went wrong on my end. Try again, or head back to the start.</p>
      <p className="not-found-actions">
        <button className="button button-solid" type="button" onClick={reset}>
          Try again
        </button>
        <Link className="text-link" href="/">
          Go home
        </Link>
      </p>
    </main>
  );
}
