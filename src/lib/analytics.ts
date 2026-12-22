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

// Events for Google Ads conversions (create one trigger per event in GTM):
//   generate_lead   — a form was submitted (already existed)
//   phone_click     — someone tapped a call link
//   whatsapp_click  — someone tapped a WhatsApp link
export function trackPhoneClick(place: string) {
  pushDataLayerEvent("phone_click", { place });
}

export function trackWhatsAppClick(place: string) {
  pushDataLayerEvent("whatsapp_click", { place });
}

// Where did this lead come from? Page path + campaign tags, capped in length.
// Stored with the enquiry so you can see which page / ad brought each lead.
export function getLeadSource(): string {
  if (typeof window === "undefined") return "";
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  const tags = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid"]
    .map((k) => (params.get(k) ? `${k}=${params.get(k)}` : ""))
    .filter(Boolean)
    .join("&");
  return (pathname + (tags ? `?${tags}` : "")).slice(0, 300);
}
