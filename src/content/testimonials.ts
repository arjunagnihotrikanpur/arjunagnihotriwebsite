// Add REAL client reviews here. Only use words your client actually said or wrote,
// and ask for their permission first. While this list is empty, the section stays hidden.
//
// Example (remove the // to use):
// {
//   name: "Dr. R. Sharma",
//   role: "Clinic owner, Kanpur",
//   quote: "Arjun built our website in two weeks and explained everything in simple words.",
//   source: "Google review", // or "WhatsApp", "Phone call", "LinkedIn"
// },

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  source?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Garima Malhotra",
    role: "Owner - Ace Furnishings",
    quote:
      "Working with Arjun was a great experience! He understood my requirements and delivered a professional, modern, and well-designed website. His dedication, technical skills, and attention to detail were impressive. Would definitely recommend him to anyone looking for quality website development services!",
    source: "Google review",
  },
  {
    name: "",
    role: "CEO - Prime Times News",
    quote:
      "Had a great experience working with Arjun on our website! He understood our requirements perfectly and delivered a modern, professional, and user-friendly website. His technical expertise, responsiveness, and dedication to quality make him highly recommended for anyone looking for a reliable web developer.",
    source: "Website review",
  },
  {
    name: "Asif Khan",
    role: "Owner - Medopsys",
    quote:
      "Arjun did an excellent job building our website within just two weeks. He understood our requirements, kept the entire process smooth, and explained every detail in simple, easy-to-understand language. His professionalism, timely delivery, and willingness to help made the whole experience great. Highly recommended!",
    source: "Google review",
  },
];
