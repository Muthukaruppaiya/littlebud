import { FEATURE } from './photos';

/**
 * ─── INSTAGRAM STRIP (home page) ─────────────────────────────────────────
 * Reel-style cards that play on the page; tapping one opens it on Instagram.
 *  - `video`: a local MP4 in /public, autoplays muted while on screen.
 *  - no `video`: the `poster` photo plays as a slow cinematic pan & zoom.
 *  - `instagram`: where the card links to (falls back to the profile).
 *  - `poster` may be '' for a video: its first frame is shown until it plays.
 * To swap a photo card for real footage, drop an MP4 in public/reels/ and set `video`.
 */
export interface Reel {
  id: string;
  poster: string;
  caption: string;
  video?: string;
  instagram?: string;
}

export const REELS: Reel[] = [
  {
    id: 'little-bud-reel',
    video: '/video/little-bud-reel.mp4',
    poster: '',
    caption: 'Our latest reel',
  },
  {
    id: 'studio',
    video: '/video/Photographer_filming_baby_in_studio_ad1023c4_t3.1-6_1080p_gwr_video_mvp.mp4',
    poster: '/hero-frames/m/f001.webp',
    caption: 'Behind the scenes',
  },
  { id: 'reel-1', poster: FEATURE.byId('floral-basket'), caption: 'In full bloom', instagram: 'https://www.instagram.com/reel/DNa7u17yj9J/' },
  { id: 'reel-2', poster: FEATURE.byId('sleeping'), caption: 'Sweet dreams', instagram: 'https://www.instagram.com/reel/DgAPzFxSX9Q/' },
  { id: 'reel-3', poster: FEATURE.byId('woodland'), caption: 'Woodland wonder', instagram: 'https://www.instagram.com/reel/Df2NoHxyNSB/' },
  { id: 'reel-4', poster: FEATURE.byId('yellow-florals'), caption: 'Sunshine baby', instagram: 'https://www.instagram.com/reel/DePVkBAz_tZ/' },
];
