// NOTE: Placeholder testimonials per Arjun's request, to be swapped with real
// client reviews later. Keep the same shape so the Testimonials section and
// any Review schema markup don't need structural changes.

export type Testimonial = {
  name: string;
  role: string;
  business: string;
  city: string;
  quote: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: "Vikram Saxena",
    role: "Owner",
    business: "Saxena Leather Exports",
    city: "Kanpur",
    quote:
      "We went from tracking orders on three different WhatsApp groups to one dashboard everyone actually uses. Arjun also explained every decision in plain language, which made the whole process easy to sign off on.",
    rating: 5,
  },
  {
    name: "Pooja Malhotra",
    role: "Director",
    business: "Glow Salon & Spa",
    city: "Lucknow",
    quote:
      "Our booking app paid for itself within two months just from reduced no-shows. Support after launch has been fast — usually same-day.",
    rating: 5,
  },
  {
    name: "Rajesh Tiwari",
    role: "Operations Head",
    business: "Tiwari Freight Carriers",
    city: "Kanpur",
    quote:
      "The dispatch dashboard cut down our phone calls dramatically. It was built around how our team actually works, not the other way around.",
    rating: 5,
  },
  {
    name: "Ananya Sharma",
    role: "Founder",
    business: "Sharma Skincare Studio",
    city: "Delhi",
    quote:
      "Honest timelines, no upselling, and the site ranks above competitors who've been online for years longer than us.",
    rating: 5,
  },
];
