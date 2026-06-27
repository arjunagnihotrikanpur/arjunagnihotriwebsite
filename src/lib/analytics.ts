declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// Pushes a custom event to the GTM dataLayer. Set up a Custom Event trigger
// in GTM listening for `event === eventName` to fire Google Ads conversion
// tags or the Meta Pixel "Lead" tag off of this. See README.md.
//
// Deliberately takes only non-identifying category data (service, city,
// budget tier) — never push name, email, or phone into the dataLayer.
export function pushDataLayerEvent(eventName: string, data: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...data });
}
