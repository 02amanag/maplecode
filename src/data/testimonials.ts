export interface Testimonial {
  company: string;
  project?: string;
  quote: string;
  name: string;
  role?: string;
  avatar?: string;
  rating?: number;
}

// Add testimonials here only with the client's written permission to publish
// their name, role and quote.
export const testimonials: Testimonial[] = [];
