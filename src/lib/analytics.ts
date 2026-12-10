type GtagFn = (command: "event", name: string, params?: Record<string, string | number | boolean>) => void;

// Sends a GA4 event when analytics is loaded. No-op otherwise (no ID set, or blocked by the visitor).
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === "undefined") return;
  const gtag = (window as Window & { gtag?: GtagFn }).gtag;
  gtag?.("event", name, params);
}
