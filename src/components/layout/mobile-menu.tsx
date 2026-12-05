"use client";

import { useEffect, useId, useRef, useState } from "react";

type Link = { href: string; label: string };

/**
 * The header menu on tablets and phones: a button that drops a panel of the section links
 * under the header. Closes on a link tap, Escape, a tap outside, or when the screen widens
 * back to the desktop header.
 */
export function MobileMenu({
  links,
  cta,
}: {
  links: Link[];
  cta: Link & { arrow: string; download: boolean };
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const wide = window.matchMedia("(min-width: 961px)");
    const onWide = () => wide.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <div className="mobile-menu" ref={root}>
      <button
        ref={button}
        type="button"
        className="menu-button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden="true" />
        <span aria-hidden="true" />
      </button>
      <nav
        id={id}
        className="menu-panel"
        aria-label="Main (menu)"
        data-open={open || undefined}
        inert={!open}
      >
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="text-action menu-cta"
          href={cta.href}
          download={cta.download || undefined}
          onClick={() => setOpen(false)}
        >
          {cta.label} <span aria-hidden="true">{cta.arrow}</span>
        </a>
      </nav>
    </div>
  );
}
