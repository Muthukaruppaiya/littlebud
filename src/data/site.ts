/**
 * Business details — edit everything about the studio here.
 * Sourced from Instagram @thelittlebudphotography and the WhatsApp catalogue.
 */
const WA_NUMBER = '918248638762';

export const SITE = {
  /** Change to the real domain before launch (also update index.html, robots.txt, sitemap.xml) */
  url: 'https://thelittlebudphotography.in',
  name: 'The Little Bud Photography',
  shortName: 'The Little Bud',
  photographer: 'Chandini Ramesh',
  role: 'Newborn & Baby Photographer',
  city: 'Theni',
  state: 'Tamil Nadu',
  /** Fill in the studio's street address when available */
  address: 'Theni, Tamil Nadu',
  areas: ['Theni', 'Bodinayakanur', 'Periyakulam', 'Cumbum', 'Andipatti', 'Madurai', 'Dindigul'],
  hours: 'By appointment only',
  phoneDisplay: '+91 82486 38762',
  phoneHref: 'tel:+918248638762',
  whatsappNumber: WA_NUMBER,
  catalogueUrl: `https://wa.me/c/${WA_NUMBER}`,
  instagramUrl: 'https://www.instagram.com/thelittlebudphotography/',
  instagramHandle: '@thelittlebudphotography',
  instagramFollowers: '13.4K',
  trainedBy: { name: 'Mommy Shots by Amrita', url: 'https://www.instagram.com/mommyshotsbyamrita/' },
  mapEmbed: 'https://www.google.com/maps?q=Theni,+Tamil+Nadu&output=embed',
  mapLink: 'https://maps.google.com/?q=Theni,+Tamil+Nadu',
} as const;

/** Opens a WhatsApp chat with a pre-filled message */
export const waLink = (message = "Hi Chandini! I'd love to know more about your photoshoots 🌸") =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/sessions', label: 'Sessions' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/planner', label: 'Baby Planner' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;
