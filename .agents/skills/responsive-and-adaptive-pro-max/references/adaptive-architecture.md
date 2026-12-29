# Adaptive Architecture Reference (Next.js App Router + React 19)

Production-ready TypeScript blueprints for the 3-class × 5-sub-tier viewport layer, SSR-safe hydration, and the folder-per-adaptive-component convention.

---

## 1. `src/lib/responsive/breakpoints.ts`

Single source of truth for device classes, sub-tiers, media queries, and pure helpers.

```ts
export type DeviceClass = "mobile" | "tablet" | "desktop";
export type ScaleTier = "sm" | "md" | "lg" | "xl" | "xxl";
export type ViewportKey = `${DeviceClass}:${ScaleTier}`;
export type PointerType = "coarse" | "fine";
export type Orientation = "portrait" | "landscape";

export interface ViewportSnapshot {
  device: DeviceClass;
  tier: ScaleTier;
  key: ViewportKey;
  pointer: PointerType;
  canHover: boolean;
  isTouch: boolean;
  orientation: Orientation;
  reducedMotion: boolean;
}

export const DEVICE_BREAKPOINTS = {
  mobileMax: 767,
  tabletMin: 768,
  tabletMax: 1023,
  desktopMin: 1024,
} as const;

export const VIEWPORT_RANGES: ReadonlyArray<{
  device: DeviceClass;
  tier: ScaleTier;
  min: number;
  max: number;
}> = [
  // Mobile (320 -> 767)
  { device: "mobile", tier: "sm", min: 0, max: 374 },
  { device: "mobile", tier: "md", min: 375, max: 413 }, // iPhone 7 anchor
  { device: "mobile", tier: "lg", min: 414, max: 479 },
  { device: "mobile", tier: "xl", min: 480, max: 639 },
  { device: "mobile", tier: "xxl", min: 640, max: 767 },

  // Tablet (768 -> 1023)
  { device: "tablet", tier: "sm", min: 768, max: 819 },
  { device: "tablet", tier: "md", min: 820, max: 899 },
  { device: "tablet", tier: "lg", min: 900, max: 959 },
  { device: "tablet", tier: "xl", min: 960, max: 999 },
  { device: "tablet", tier: "xxl", min: 1000, max: 1023 },

  // Desktop (1024 -> 3840+)
  { device: "desktop", tier: "sm", min: 1024, max: 1279 },
  { device: "desktop", tier: "md", min: 1280, max: 1439 },
  { device: "desktop", tier: "lg", min: 1440, max: 1919 }, // Primary anchor
  { device: "desktop", tier: "xl", min: 1920, max: 2559 }, // FHD / UW
  { device: "desktop", tier: "xxl", min: 2560, max: Number.POSITIVE_INFINITY }, // QHD / 4K UHD
];

export const TIER_ORDER: Record<ScaleTier, number> = {
  sm: 0,
  md: 1,
  lg: 2,
  xl: 3,
  xxl: 4,
};

export function resolveDeviceAndTier(width: number): {
  device: DeviceClass;
  tier: ScaleTier;
  key: ViewportKey;
} {
  const safeWidth = Number.isFinite(width) ? Math.max(0, width) : 1440;
  const match =
    VIEWPORT_RANGES.find((r) => safeWidth >= r.min && safeWidth <= r.max) ??
    VIEWPORT_RANGES[VIEWPORT_RANGES.length - 1];

  return {
    device: match.device,
    tier: match.tier,
    key: `${match.device}:${match.tier}`,
  };
}

export function tierAtLeast(current: ScaleTier, target: ScaleTier): boolean {
  return TIER_ORDER[current] >= TIER_ORDER[target];
}

/** Deterministic SSR fallback — never reads window */
export const SERVER_VIEWPORT_SNAPSHOT: ViewportSnapshot = {
  device: "desktop",
  tier: "lg",
  key: "desktop:lg",
  pointer: "fine",
  canHover: true,
  isTouch: false,
  orientation: "landscape",
  reducedMotion: false,
};

/** Exact boundary queries used by useViewport (fires only when crossing a boundary) */
export const BOUNDARY_MEDIA_QUERIES: readonly string[] = [
  "(min-width: 375px)",
  "(min-width: 414px)",
  "(min-width: 480px)",
  "(min-width: 640px)",
  "(min-width: 768px)",
  "(min-width: 820px)",
  "(min-width: 900px)",
  "(min-width: 960px)",
  "(min-width: 1000px)",
  "(min-width: 1024px)",
  "(min-width: 1280px)",
  "(min-width: 1440px)",
  "(min-width: 1920px)",
  "(min-width: 2560px)",
  "(hover: hover) and (pointer: fine)",
  "(pointer: coarse)",
  "(orientation: portrait)",
  "(prefers-reduced-motion: reduce)",
];
```

---

## 2. `src/lib/responsive/useViewport.ts`

Uses React 18/19 `useSyncExternalStore` + `window.matchMedia` boundary listeners.
- Zero per-pixel resize re-renders.
- Hydration-safe (`getServerSnapshot` returns deterministic constant).
- Caches snapshot object until a value actually changes (prevents infinite loops in `useSyncExternalStore`).

```ts
"use client";

import { useSyncExternalStore } from "react";
import {
  BOUNDARY_MEDIA_QUERIES,
  SERVER_VIEWPORT_SNAPSHOT,
  resolveDeviceAndTier,
  type ViewportSnapshot,
} from "./breakpoints";

let cachedSnapshot: ViewportSnapshot = SERVER_VIEWPORT_SNAPSHOT;

function computeSnapshot(): ViewportSnapshot {
  if (typeof window === "undefined") {
    return SERVER_VIEWPORT_SNAPSHOT;
  }

  const { device, tier, key } = resolveDeviceAndTier(window.innerWidth);
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  const orientation = window.matchMedia("(orientation: portrait)").matches
    ? "portrait"
    : "landscape";
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const pointer = isTouch ? "coarse" : "fine";

  if (
    cachedSnapshot.key === key &&
    cachedSnapshot.pointer === pointer &&
    cachedSnapshot.canHover === canHover &&
    cachedSnapshot.isTouch === isTouch &&
    cachedSnapshot.orientation === orientation &&
    cachedSnapshot.reducedMotion === reducedMotion
  ) {
    return cachedSnapshot;
  }

  cachedSnapshot = {
    device,
    tier,
    key,
    pointer,
    canHover,
    isTouch,
    orientation,
    reducedMotion,
  };
  return cachedSnapshot;
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const mqls = BOUNDARY_MEDIA_QUERIES.map((q) => window.matchMedia(q));
  const onChange = () => {
    computeSnapshot();
    callback();
  };

  for (const mql of mqls) {
    mql.addEventListener("change", onChange);
  }

  return () => {
    for (const mql of mqls) {
      mql.removeEventListener("change", onChange);
    }
  };
}

export function useViewport(): ViewportSnapshot {
  return useSyncExternalStore(
    subscribe,
    computeSnapshot,
    () => SERVER_VIEWPORT_SNAPSHOT
  );
}

/** Tracks hydration completion safely without flash bugs on Tier 3 dynamic switches */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
```

---

## 3. `src/components/responsive/AdaptiveSwitch.tsx`

Two distinct primitives matching **Tier 2 (above-the-fold CSS-slot)** and **Tier 3 (below-the-fold dynamic code-split)**.

```tsx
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
 * - Keep slots lightweight (avoid double-mounting heavy canvas/scroll trees).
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
```

---

## 4. `src/components/responsive/ResponsiveContainer.tsx`

Bounded `rem` container ladder that stays airy on `375px`, crisp on `1440px`, and optically scaled on `4K` (`3840px`).

```tsx
import type { HTMLAttributes } from "react";

export type ContainerSize = "narrow" | "default" | "wide" | "stage" | "full";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-[60rem]",                  // Legal, blog prose, focused forms
  default: "max-w-[var(--container-max)]",  // Unified rail: 1248px -> 2052px (2K) -> 2478px (4K)
  wide: "max-w-[var(--container-max)]",     // Unified editorial rail
  stage: "max-w-[var(--container-max)]",    // Unified editorial rail
  full: "max-w-full",                       // Full-bleed bands
};

export interface ResponsiveContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
  padded?: boolean;
}

export function ResponsiveContainer({
  size = "default",
  padded = true,
  className = "",
  children,
  ...props
}: ResponsiveContainerProps) {
  const paddingClass = padded
    ? "px-4 mob-lg:px-5 sm:px-6 md:px-7 lg:px-8 xl:px-10"
    : "";

  return (
    <div
      className={`mx-auto w-full ${SIZE_CLASSES[size]} ${paddingClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}
```

---

## 5. Adaptive Folder Template (Tier 3 Example)

```text
src/components/sections/TemplatesShowcase/
├── index.tsx      # Orchestrator using next/dynamic + DynamicAdaptiveSwitch
├── shared.ts      # Template metadata, color tokens, URL builders (zero UI duplication)
├── Mobile.tsx     # Snap-scroll cards + direct "Open Live Menu" tap CTA (no QR scan!)
├── Tablet.tsx     # Balanced 2-phone preview + category pills
└── Desktop.tsx    # 3-phone 3D depth gallery + scannable QR pass
```

```tsx
// src/components/sections/TemplatesShowcase/index.tsx
"use client";

import dynamic from "next/dynamic";
import { DynamicAdaptiveSwitch } from "@/components/responsive/AdaptiveSwitch";

const Mobile = dynamic(() => import("./Mobile"));
const Tablet = dynamic(() => import("./Tablet"));
const Desktop = dynamic(() => import("./Desktop"));

export default function TemplatesShowcase() {
  return (
    <DynamicAdaptiveSwitch
      minHeightClass="min-h-[560px] md:min-h-[640px] lg:min-h-[760px]"
      mobile={<Mobile />}
      tablet={<Tablet />}
      desktop={<Desktop />}
    />
  );
}
```

---

## 6. `next/image` Responsive `sizes` Guide

Always pass accurate `sizes` on `next/image` with `fill` or responsive layouts so mobile devices do not download 4K assets:

| Usage | Recommended `sizes` attribute |
| :--- | :--- |
| Full-bleed Hero background | `100vw` |
| Hero Split Mockup (`5/7` desktop, full mobile) | `(max-width: 767px) 100vw, (max-width: 1023px) 90vw, 58vw` |
| 3-Column Card Grid (`1 → 2 → 3`) | `(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw` |
| Phone Mockup Preview | `(max-width: 767px) 82vw, (max-width: 1023px) 44vw, 340px` |
| Blog Article Cover | `(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 400px` |
