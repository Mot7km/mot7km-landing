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

/** Tracks hydration completion safely without flash bugs on Tier 3 dynamic switches */
export function useHasMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}
