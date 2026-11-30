import type { Testimonial } from "./types";

// Intentionally empty at scaffold time. PRD Section 29.2 / anti-fabrication
// policy: testimonials must be real, sourced, and permissioned (OQ-11) —
// never invented. The Testimonials section renders a graceful fallback
// (see TestimonialsSection) until real, permissioned quotes are supplied.
export const testimonials: Testimonial[] = [];
