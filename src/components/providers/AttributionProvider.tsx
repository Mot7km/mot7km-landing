"use client";

import { useEffect, useSyncExternalStore } from "react";
import {
  captureAttributionFromUrl,
  getActiveRefCode,
} from "@/lib/attribution";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

export function useReferralCode(): string | null {
  return useSyncExternalStore(subscribe, getActiveRefCode, () => null);
}

export default function AttributionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    captureAttributionFromUrl();
    emitChange();
  }, []);

  return <>{children}</>;
}
