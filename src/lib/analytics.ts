type EventParams = Record<string, string | number | boolean>;

export function trackEvent(name: string, params?: EventParams) {
  if (typeof window === "undefined") return;
  if ("gtag" in window) {
    (window as unknown as { gtag: (...args: unknown[]) => void }).gtag(
      "event",
      name,
      params,
    );
  }
  const umami = (
    window as unknown as { umami?: { track: (eventName: string, data?: EventParams) => void } }
  ).umami;
  if (umami && typeof umami.track === "function") {
    umami.track(name, params);
  }
}
