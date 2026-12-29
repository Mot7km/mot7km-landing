"use client";

import type { ReactNode } from "react";
import { useHasMounted, useViewport } from "@/lib/responsive/useViewport";

interface AdaptiveSlotProps {
  mobile: ReactNode;
  tablet?: ReactNode;
  desktop: ReactNode;
  className?: string;
}

/**
 * TIER 2 — CSS-Slot Adaptive (Recommended for Navbar, Hero, above-the-fold).
 * - Renders full SSR HTML with zero hydration mismatch and zero CLS flash.
 * - Falls back `tablet` to `desktop` if not provided.
 */
export function CssAdaptiveSlot({
  mobile,
  tablet,
  desktop,
  className = "",
}: AdaptiveSlotProps) {
  return (
    <div className={className || undefined}>
      <div className="block md:hidden">{mobile}</div>
      {tablet ? (
        <>
          <div className="hidden md:block lg:hidden">{tablet}</div>
          <div className="hidden lg:block">{desktop}</div>
        </>
      ) : (
        <div className="hidden md:block">{desktop}</div>
      )}
    </div>
  );
}

interface DynamicAdaptiveSwitchProps extends AdaptiveSlotProps {
  /** Reserve vertical height during hydration to guarantee CLS = 0 */
  fallback?: ReactNode;
  minHeightClass?: string;
}

/**
 * TIER 3 — Dynamic Runtime Adaptive (Recommended for below-the-fold heavy sections).
 * - Mounts ONLY the active device tree (mobile never executes desktop scroll/3D logic).
 * - Pair with `next/dynamic` imports in the parent folder's `index.tsx` for bundle splitting.
 */
export function DynamicAdaptiveSwitch({
  mobile,
  tablet,
  desktop,
  fallback = null,
  minHeightClass = "min-h-[420px]",
}: DynamicAdaptiveSwitchProps) {
  const hasMounted = useHasMounted();
  const { device } = useViewport();

  if (!hasMounted) {
    return (
      <div className={minHeightClass} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  if (device === "mobile") return <>{mobile}</>;
  if (device === "tablet") return <>{tablet ?? desktop}</>;
  return <>{desktop}</>;
}
