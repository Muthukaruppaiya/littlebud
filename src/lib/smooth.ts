import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** Optional hook that can take over wheel/touch input (return false to swallow the event) */
type Interceptor = (data: { deltaX: number; deltaY: number; event: WheelEvent | TouchEvent }) => boolean;
let interceptor: Interceptor | null = null;
export const setScrollInterceptor = (fn: Interceptor | null) => {
  interceptor = fn;
};

/** Starts buttery smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync */
export function startSmoothScroll() {
  if (lenis || reducedMotion()) return lenis;
  // lerp-based easing feels the most fluid with wheels and trackpads; touch stays native
  lenis = new Lenis({
    lerp: 0.08,
    wheelMultiplier: 0.9,
    smoothWheel: true,
    anchors: { offset: -100 },
    virtualScroll: (data) => (interceptor ? interceptor(data) : true),
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export const getLenis = () => lenis;

/** Pause/resume page scrolling (used by the lightbox and the mobile menu) */
export function lockScroll(locked: boolean) {
  document.documentElement.style.overflow = locked ? 'hidden' : '';
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo(0, 0);
}

export function scrollToEl(el: HTMLElement | null, offset = -120) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: 'smooth' });
}
