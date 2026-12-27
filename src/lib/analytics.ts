// Lightweight, zero-dependency, env-gated PostHog event capture helper.
// Set VITE_POSTHOG_KEY (and optional VITE_POSTHOG_HOST) in Vercel env vars to enable.
// Uses sendBeacon / keepalive fetch so it never blocks paint or adds JS bloat.

type EventProperties = Record<string, string | number | boolean | string[] | undefined>;

const POSTHOG_KEY =
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_POSTHOG_KEY) ||
  '';

const POSTHOG_HOST = (
  (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_POSTHOG_HOST) ||
  'https://us.i.posthog.com'
).replace(/\/+$/, '');

function getAnonId(): string {
  try {
    const storageKey = 'ka_ph_distinct_id';
    const existing = window.localStorage.getItem(storageKey);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `anon_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(storageKey, generated);
    return generated;
  } catch {
    return `anon_${Date.now()}`;
  }
}

export function trackConversionEvent(eventName: string, properties: EventProperties = {}): void {
  if (typeof window === 'undefined' || !POSTHOG_KEY) return;

  const payload = JSON.stringify({
    api_key: POSTHOG_KEY,
    event: eventName,
    distinct_id: getAnonId(),
    properties: {
      pathname: window.location.pathname,
      $current_url: window.location.href,
      ...properties,
    },
    timestamp: new Date().toISOString(),
  });

  const endpoint = `${POSTHOG_HOST}/capture/`;
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const blob = new Blob([payload], { type: 'application/json' });
      if (navigator.sendBeacon(endpoint, blob)) return;
    }
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Analytics must never break user conversion flows
  }
}
