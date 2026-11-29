import type { Photo, PhotoCategory } from '../types';

/**
 * ─── STUDIO PHOTOS ────────────────────────────────────────────────────────
 * All images live in /public/photos/. To add more:
 *   1. Drop the file in public/photos/ (JPG/WebP, ~1600px long edge, < 400 KB)
 *   2. Add an entry below with a descriptive `alt` (Google Images reads it)
 * Categories with no photos are hidden from the gallery filters automatically.
 */

const p = (file: string) => `/photos/${file}.jpg`;

/** Kept for compatibility: local images are served as-is */
export const img = (src: string, _w = 1200) => src;
export const srcSet = (_src: string): string | undefined => undefined;

export const CATEGORIES: { id: PhotoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'newborn', label: 'Newborn' },
  { id: 'milestone', label: 'Milestones & Themes' },
  { id: 'maternity', label: 'Maternity' },
  { id: 'family', label: 'Family & Portraits' },
];

export const PHOTOS: Photo[] = [
  { id: 'floral-basket', src: p('baby-floral-basket'), alt: 'Baby girl in a pink lace romper lying in a basket of peonies and roses — 100 days milestone photoshoot in Theni', category: 'milestone', shape: 'portrait', caption: 'In full bloom' },
  { id: 'family-gaze', src: p('family-portrait-gaze'), alt: 'Parents gazing at each other while holding their baby girl against a brown studio backdrop', category: 'family', shape: 'square', caption: 'Our little world' },
  { id: 'sleeping', src: p('newborn-sleeping-flokati'), alt: 'Sleeping baby on a cream flokati rug with a blush knit wrap and aqua flower headband', category: 'newborn', shape: 'portrait', caption: 'Sweet dreams' },
  { id: 'woodland', src: p('baby-woodland-barrel-theme'), alt: 'Baby sitting in a wooden barrel with bunnies and ivy in a woodland themed sitter session', category: 'milestone', shape: 'landscape', caption: 'Woodland wonder' },
  { id: 'family-smile', src: p('family-portrait-smile'), alt: 'Smiling family portrait with baby in a rainbow striped dress on a brown backdrop', category: 'family', shape: 'portrait', caption: 'All smiles' },
  { id: 'yellow-florals', src: p('baby-yellow-dress-florals'), alt: 'Baby in a yellow dress lying on lace among pink and white roses, looking up at the camera', category: 'milestone', shape: 'portrait', caption: 'Sunshine baby' },
  { id: 'silhouette', src: p('family-silhouette-moon'), alt: 'Black and white silhouette of parents and baby inside a glowing moon circle', category: 'family', shape: 'square', caption: 'Under the moon' },
  { id: 'family-laugh', src: p('family-laughing-white-drapes'), alt: 'Laughing parents with their baby on a white fur rug under green and white drapes', category: 'family', shape: 'landscape', caption: 'Giggles & joy' },
  { id: 'mother-baby', src: p('mother-baby-portrait'), alt: 'Mother holding her smiling baby girl in a rainbow dress, studio portrait', category: 'family', shape: 'square', caption: 'Amma’s girl' },
  { id: 'floral-arch', src: p('family-floral-arch'), alt: 'Family standing under a floral arch with green drapes, holding their baby daughter', category: 'family', shape: 'portrait', caption: 'Blooming together' },
  { id: 'family-sit', src: p('family-sitting-white-drapes'), alt: 'Parents sitting on a white rug with their baby on mum’s lap in soft window light', category: 'family', shape: 'portrait', caption: 'Soft mornings' },
];

const byId = (id: string) => PHOTOS.find((x) => x.id === id)!.src;

/** Named images used in specific places across the site */
export const FEATURE = {
  hero: byId('floral-basket'),
  heroAlt: byId('sleeping'),
  heroAlt2: byId('yellow-florals'),
  about: byId('mother-baby'),
  aboutAlt: byId('sleeping'),
  cta: byId('family-laugh'),
  byId,
};
