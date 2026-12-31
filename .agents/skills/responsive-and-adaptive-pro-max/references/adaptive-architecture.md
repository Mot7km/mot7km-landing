# Adaptive Architecture Reference (Next.js App Router + React 19 — v2.0)

Production-ready TypeScript blueprints for the 3-class × 5-sub-tier viewport layer, short-height detection, SSR-safe hydration, folder-per-adaptive-component patterns, and the Interactive Dual-Pane Workbench pattern.

---

## 1. `src/lib/responsive/breakpoints.ts`

Single source of truth for device classes, sub-tiers, media queries (including `3440px` 4K and `max-height: 760px`), and pure helpers.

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
  isShortViewport: boolean;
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
  { device: "desktop", tier: "xl", min: 1920, max: 2559 }, // FHD / Entry UW
  { device: "desktop", tier: "xxl", min: 2560, max: Number.POSITIVE_INFINITY }, // 2K / 4K UHD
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
  isShortViewport: false,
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
  "(min-width: 3440px)",
  "(max-height: 760px)",
  "(hover: hover) and (pointer: fine)",
  "(pointer: coarse)",
  "(orientation: portrait)",
  "(prefers-reduced-motion: reduce)",
];
```

---

## 2. `src/lib/responsive/useViewport.ts`

Uses React 18/19 `useSyncExternalStore` + `window.matchMedia` boundary listeners:
- Zero per-pixel resize re-renders.
- Hydration-safe (`getServerSnapshot` returns deterministic constant).
- Tracks `isShortViewport` (`max-height: 760px`) for laptop & short-phone vertical tuning.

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
  const isShortViewport = window.matchMedia("(max-height: 760px)").matches;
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
    cachedSnapshot.isShortViewport === isShortViewport &&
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
    isShortViewport,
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

- **`CssAdaptiveSlot` (Tier 2 — Above-the-fold lightweight):** Full SSR HTML, zero CLS flash. Never wrap stateful `<iframe>` or heavy `<canvas>` loops inside it.
- **`DynamicAdaptiveSwitch` (Tier 3 — Below-the-fold / Stateful Embeds / Heavy Motion):** Mounts strictly ONE active device tree; reserve `minHeightClass` to maintain `CLS === 0`.

---

## 4. Interactive Dual-Pane Workbench Pattern (Controls + Live Preview)

Use this architecture for any live sandbox, theme builder, or embedded iframe preview:

1. **Single-Mount Guarantee:** Orchestrate `Mobile.tsx`, `Tablet.tsx`, and `Desktop.tsx` via `DynamicAdaptiveSwitch` + `next/dynamic` so strictly **one** live `<iframe>` loads.
2. **State Persistence on Mobile Mode Switch:** Inside `Mobile.tsx`, when switching between `"Preview"` and `"Edit"` tabs, hide the preview wrapper with CSS (`hidden`) instead of unmounting it so the `<iframe>` preserves scroll position and cart state with zero reload.
3. **Viewport-Clamped Sticky Preview:** Anchor desktop & tablet sticky preview columns at `sticky top-[var(--navbar-clearance)]` and clamp frame height to `h-[clamp(440px,calc(100dvh-var(--navbar-clearance)-7.5rem),620px)]` so the toolbar, bezel, and frame fit simultaneously on `1366×768`, `1440×900`, `2560×1080`, and `3840×2160`.
4. **Graceful Connection Fallback:** Track `loading | connected | blocked` via `postMessage` handshake (do not blindly clear loading on `iframe.onLoad`) so blocked/offline embeds display a branded recovery UI rather than a browser error icon.
