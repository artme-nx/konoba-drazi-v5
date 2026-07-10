"use client";

import { useEffect, useRef, useState } from "react";
import { SECTIONS } from "@/lib/sections";

const PHONE = "+385 98 336 050";
const PHONE_TEL = "+38598336050";

/**
 * Slim vertical rail (desktop) that replaces the usual horizontal top bar.
 * On mobile it collapses into a thin top strip + a full-screen overlay menu.
 *
 * IMPORTANT: the rail, the mobile strip and the mobile overlay are rendered
 * as siblings (via a fragment) at the root of <body>, not nested inside one
 * another. A fixed-position overlay trapped inside a blurred/transformed
 * parent stops behaving like `fixed` — keeping them siblings avoids that bug.
 */
export function SiteNav() {
  const [active, setActive] = useState(SECTIONS[0].id);
  const [open, setOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Desktop vertical rail */}
      <aside
        aria-label="Glavna navigacija"
        className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[var(--rail-width)] flex-col items-center justify-between border-r border-border bg-rail-bg py-8"
      >
        <a
          href="#pocetak"
          className="font-mono text-[0.65rem] tracking-[0.22em] text-rail-fg [writing-mode:vertical-rl] rotate-180 whitespace-nowrap hover:text-rail-fg-active transition-colors"
        >
          KONOBA DRAŽI · VODICE
        </a>

        <nav className="flex flex-col items-center gap-6">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex flex-col items-center gap-2"
              aria-current={active === s.id ? "true" : undefined}
            >
              <span
                className={`h-2 w-2 rounded-full border transition-colors ${
                  active === s.id
                    ? "bg-accent border-accent"
                    : "bg-transparent border-rail-fg group-hover:border-rail-fg-active"
                }`}
              />
              <span
                className={`font-mono text-[0.6rem] tracking-[0.18em] [writing-mode:vertical-rl] rotate-180 transition-colors ${
                  active === s.id ? "text-rail-fg-active" : "text-rail-fg group-hover:text-rail-fg-active"
                }`}
              >
                {s.number}
              </span>
            </a>
          ))}
        </nav>

        <a
          href={`tel:${PHONE_TEL}`}
          className="font-mono text-[0.6rem] tracking-[0.18em] text-rail-fg [writing-mode:vertical-rl] rotate-180 whitespace-nowrap hover:text-rail-fg-active transition-colors"
        >
          {PHONE}
        </a>
      </aside>

      {/* Mobile top strip */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 flex items-center justify-between border-b border-border bg-rail-bg/95 backdrop-blur px-5 py-3">
        <a href="#pocetak" className="font-display text-sm tracking-wide text-foreground">
          Konoba Draži
        </a>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-label="Otvori navigaciju"
          className="flex flex-col gap-1.5 p-2"
        >
          <span className="block h-px w-6 bg-foreground" />
          <span className="block h-px w-6 bg-foreground" />
        </button>
      </div>

      {/* Mobile overlay menu — sibling of the strip above, not nested inside it */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col bg-background">
          <div className="flex items-center justify-between px-5 py-3 border-b border-border">
            <span className="font-display text-sm tracking-wide text-foreground">Konoba Draži</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Zatvori navigaciju"
              className="p-2 text-foreground text-2xl leading-none"
            >
              &times;
            </button>
          </div>
          <nav className="flex flex-1 flex-col items-start justify-center gap-6 px-8">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="font-display text-4xl text-foreground hover:text-accent transition-colors"
              >
                <span className="font-mono text-sm align-top mr-3 text-muted-foreground">{s.number}</span>
                {s.label}
              </a>
            ))}
          </nav>
          <a
            href={`tel:${PHONE_TEL}`}
            className="border-t border-border px-8 py-6 font-mono text-sm tracking-[0.18em] text-accent"
          >
            {PHONE}
          </a>
        </div>
      )}
    </>
  );
}
