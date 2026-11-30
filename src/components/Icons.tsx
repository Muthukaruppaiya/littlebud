import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
  </svg>
);

/** The "little bud" mark — a rosebud with two leaves */
export const BudMark = (p: P) => (
  <svg viewBox="0 0 64 64" aria-hidden {...p}>
    <path d="M32 54 C32 45 32 38 32 31" stroke="#7D6F62" strokeWidth="3.4" strokeLinecap="round" fill="none" />
    <path d="M32 43 C25.5 43 20.5 39.5 18.5 33 C25 32 30 35.5 32 43 Z" fill="#A89A8A" />
    <path d="M32 39 C38.5 39 43.5 35.5 45.5 29 C39 28 34 31.5 32 39 Z" fill="#7D6F62" />
    <path d="M32 32 C24.5 29 22.5 20 26.8 12 C28.8 15.5 31 16.6 32 16.6 C33 16.6 35.2 15.5 37.2 12 C41.5 20 39.5 29 32 32 Z" fill="#A8834C" />
    <path d="M32 32 C28.8 26.5 28.8 21 32 16.6 C35.2 21 35.2 26.5 32 32 Z" fill="#DCC59E" />
  </svg>
);

/* ---------- Decorative doodles ---------- */
export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 2c.6 4.6 2.4 6.9 7 8-4.6 1.1-6.4 3.4-7 8-.6-4.6-2.4-6.9-7-8 4.6-1.1 6.4-3.4 7-8Z" />
  </svg>
);

export const Heart = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.1 5.4 3.1 1.8-2 3.3-3.1 5.4-3.1 3.6 0 5.7 3.7 4.2 7.1C19.5 16.4 12 21 12 21Z" />
  </svg>
);

export const Cloud = (p: P) => (
  <svg viewBox="0 0 64 36" fill="currentColor" aria-hidden {...p}>
    <path d="M14 34C6.3 34 1 29.2 1 23s5-10.6 11.6-11C14.3 5.6 20.3 1 27.4 1c7 0 12.8 4.4 14.6 10.6C43.6 10 46 9.2 48.6 9.2 56 9.2 63 15 63 22.4 63 29 57.6 34 50.6 34H14Z" />
  </svg>
);

export const Squiggle = (p: P) => (
  <svg viewBox="0 0 120 16" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden {...p}>
    <path d="M2 10c10-8 18 8 28 0s18 8 28 0 18 8 28 0 18 8 28 0" />
  </svg>
);
