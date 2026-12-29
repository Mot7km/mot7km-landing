"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export type SpotlightVariant = "default" | "sky" | "gold";

interface SpotlightCardProps {
  children: ReactNode;
  variant?: SpotlightVariant;
  radiusClass?: string;
  innerRadiusClass?: string;
  className?: string;
  innerClassName?: string;
  topGlowGradient?: string;
}

const VARIANT_CONFIG: Record<
  SpotlightVariant,
  {
    bezelClass: string;
    borderSpot: string;
    surfaceSpot: string;
    catchlightClass: string;
  }
> = {
  default: {
    bezelClass: "glass-bezel",
    borderSpot:
      "radial-gradient(320px circle at var(--mx, -400px) var(--my, -400px), rgba(255, 255, 255, 0.55), transparent 72%)",
    surfaceSpot:
      "radial-gradient(420px circle at var(--mx, -400px) var(--my, -400px), rgba(255, 255, 255, 0.065), transparent 68%)",
    catchlightClass: "w-2/5 via-white/30",
  },
  sky: {
    bezelClass: "glass-bezel-sky",
    borderSpot:
      "radial-gradient(340px circle at var(--mx, -400px) var(--my, -400px), rgba(125, 211, 252, 0.95), rgba(56, 189, 248, 0.35) 45%, transparent 72%)",
    surfaceSpot:
      "radial-gradient(440px circle at var(--mx, -400px) var(--my, -400px), rgba(56, 189, 248, 0.11), transparent 68%)",
    catchlightClass: "w-3/5 via-[#7DD3FC]/90",
  },
  gold: {
    bezelClass: "glass-bezel-gold",
    borderSpot:
      "radial-gradient(340px circle at var(--mx, -400px) var(--my, -400px), rgba(255, 240, 190, 0.98), rgba(243, 217, 139, 0.42) 45%, transparent 72%)",
    surfaceSpot:
      "radial-gradient(440px circle at var(--mx, -400px) var(--my, -400px), rgba(243, 217, 139, 0.11), transparent 68%)",
    catchlightClass: "w-3/5 via-[#F3D98B]/95",
  },
};

/**
 * Zero-re-render 60fps cursor-tracking specular glass container (Linear / Raycast style).
 * Updates CSS custom properties directly on the DOM node on mouse pointer move.
 */
export default function SpotlightCard({
  children,
  variant = "default",
  radiusClass = "rounded-[24px]",
  innerRadiusClass = "rounded-[22.5px]",
  className = "",
  innerClassName = "",
  topGlowGradient,
}: SpotlightCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cfg = VARIANT_CONFIG[variant];

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const el = outerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div
      ref={outerRef}
      onPointerMove={handlePointerMove}
      className={`group/spot relative overflow-hidden ${cfg.bezelClass} ${radiusClass} ${className}`}
    >
      {/* Layer A: Mouse-reactive luminous border rim highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
        style={{ background: cfg.borderSpot }}
      />

      {/* Inner Frosted Obsidian Glass Body */}
      <div
        className={`relative z-10 w-full h-full glass-obsidian overflow-hidden ${innerRadiusClass} ${innerClassName}`}
      >
        {/* Optional static top volumetric studio tint */}
        {topGlowGradient && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: topGlowGradient }}
          />
        )}

        {/* Top Specular Catchlight Beam */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent to-transparent z-20 ${cfg.catchlightClass}`}
        />

        {/* Layer B: Mouse-reactive subtle surface reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300 z-0"
          style={{ background: cfg.surfaceSpot }}
        />

        {children}
      </div>
    </div>
  );
}
