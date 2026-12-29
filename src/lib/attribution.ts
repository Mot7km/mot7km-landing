export interface AttributionData {
  ref?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landedAt: string;
}

const STORAGE_KEY = "mot7km_attribution";
const COOKIE_NAME = "mot7km_ref";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export function captureAttributionFromUrl(): AttributionData | null {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);
  const ref = params.get("ref")?.trim() || undefined;
  const utm_source = params.get("utm_source")?.trim() || undefined;
  const utm_medium = params.get("utm_medium")?.trim() || undefined;
  const utm_campaign = params.get("utm_campaign")?.trim() || undefined;

  if (!ref && !utm_source && !utm_medium && !utm_campaign) {
    return readStoredAttribution();
  }

  const data: AttributionData = {
    ref,
    utm_source,
    utm_medium,
    utm_campaign,
    landedAt: new Date().toISOString(),
  };

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (ref) {
      document.cookie = `${COOKIE_NAME}=${encodeURIComponent(
        ref
      )}; path=/; max-age=${MAX_AGE_SECONDS}; SameSite=Lax`;
    }
  } catch {
    // Ignore storage errors in restricted browsing modes
  }

  return data;
}

export function readStoredAttribution(): AttributionData | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AttributionData;
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
    }

    const cookieMatch = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`)
    );
    if (cookieMatch?.[1]) {
      return {
        ref: decodeURIComponent(cookieMatch[1]),
        landedAt: new Date().toISOString(),
      };
    }
  } catch {
    return null;
  }

  return null;
}

export function getActiveRefCode(): string | null {
  return readStoredAttribution()?.ref ?? null;
}
