export type PhotoCategory = 'newborn' | 'maternity' | 'milestone' | 'family';

export interface Photo {
  id: string;
  /** Either a full URL or a path inside /public, e.g. "/photos/newborn-01.jpg" */
  src: string;
  alt: string;
  category: PhotoCategory;
  /** Drives the masonry tile shape */
  shape?: 'portrait' | 'landscape' | 'square';
  caption?: string;
}

export interface Session {
  id: string;
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  idealAge: string;
  duration: string;
  includes: string[];
  goodToKnow: string[];
  /** Optional — sessions without a photo show an illustrated tile */
  image?: string;
  emoji: string;
  icon: 'baby' | 'heart' | 'cake' | 'users' | 'sparkles';
  /** Tailwind classes for the session's accent colour */
  tint: { bg: string; text: string; ring: string; soft: string };
}

export interface Testimonial {
  id: string;
  name: string;
  session: string;
  quote: string;
  /** Sample reviews show a "replace me" chip so they never go live by accident */
  sample?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}
