"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Subtle scroll-in enhancement. Content is visible by default (see the
 * `.reveal { opacity: 1 }` rule in globals.css) — this only animates FROM
 * a hidden state TO the already-visible one, and only once GSAP has
 * mounted client-side. If JS never runs, nothing is ever hidden.
 */
export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ gsap }, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          delay,
          ease: "expo.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        });
      });
    })();

    return () => ctx?.revert();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
