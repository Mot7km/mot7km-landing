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
