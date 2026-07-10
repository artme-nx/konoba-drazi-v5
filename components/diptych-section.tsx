import type { ReactNode } from "react";

type DiptychSectionProps = {
  id: string;
  number: string;
  imageSide: "left" | "right";
  imageSrc: string;
  imageAlt: string;
  caption?: string;
  tone?: "background" | "panel";
  children: ReactNode;
};

/**
 * The core structural unit of the site: two columns that behave
 * independently on desktop — the image column stays pinned (`sticky`)
 * for the full height of its section while the text column scrolls
 * past it at its own pace. Sides alternate section to section via
 * `imageSide`, which flips the visual order using flex `order`
 * while keeping the image first in the DOM (so mobile always stacks
 * image-band-above-text, per the archetype brief).
 */
export function DiptychSection({
  id,
  number,
  imageSide,
  imageSrc,
  imageAlt,
  caption,
  tone = "background",
  children,
}: DiptychSectionProps) {
  const imageOrder = imageSide === "right" ? "lg:order-2" : "lg:order-1";
  const textOrder = imageSide === "right" ? "lg:order-1" : "lg:order-2";

  return (
    <section
      id={id}
      className={`relative flex flex-col lg:flex-row lg:items-start border-b border-border ${
        tone === "panel" ? "bg-panel" : "bg-background"
      }`}
    >
      <div className={`relative h-[52vh] w-full shrink-0 overflow-hidden lg:sticky lg:top-0 lg:h-screen lg:w-1/2 ${imageOrder}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={imageSrc} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0" style={{ background: "var(--panel-image-overlay-strong)" }} />
        <div className="absolute left-6 top-6 flex items-center gap-3 lg:left-10 lg:top-10">
          <span className="font-mono text-xs tracking-[0.22em] text-stone-100/80" style={{ color: "var(--foreground)" }}>
            {number}
          </span>
        </div>
        {caption && (
          <p className="absolute bottom-6 left-6 right-6 font-mono text-[0.65rem] tracking-[0.14em] text-foreground/80 lg:bottom-10 lg:left-10 lg:right-10">
            {caption}
          </p>
        )}
      </div>

      <div className={`w-full lg:w-1/2 px-6 py-16 sm:px-10 lg:px-16 lg:py-28 flex flex-col justify-center gap-7 ${textOrder}`}>
        <div className="mx-auto w-full max-w-xl">{children}</div>
      </div>
    </section>
  );
}
