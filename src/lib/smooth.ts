import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Phones: the address bar showing/hiding resizes the viewport; don't recalculate every
// scroll animation for that (it causes a visible jump mid-scroll)
ScrollTrigger.config({ ignoreMobileResize: true });
gsap.config({ force3D: true });

export { gsap, ScrollTrigger };

export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;

/** Hooks that can take over wheel/touch input (return false to swallow the event) */
type Interceptor = (data: { deltaX: number; deltaY: number; event: WheelEvent | TouchEvent }) => boolean;
const interceptors = new Set<Interceptor>();
export const addScrollInterceptor = (fn: Interceptor) => {
  interceptors.add(fn);
  return () => {
    interceptors.delete(fn);
  };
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
    virtualScroll: (data) => {
      for (const fn of interceptors) if (fn(data) === false) return false;
      return true;
    },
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

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Stepped scrolling over a pinned ScrollTrigger: inside its range, one wheel gesture
 * (and, with `touch`, one swipe) glides smoothly to the next stop (stops are 0…1 progress).
 * Returns a cleanup function.
 */
export function addStepScroll(st: ScrollTrigger, stops: number[], { glide = 1.2, touch = false } = {}) {
  let gliding = false;
  let cooldownUntil = 0;
  let swipeUsed = false;
  return addScrollInterceptor(({ deltaY, event }) => {
    const isTouch = event.type.startsWith('touch');
    if (isTouch && !touch) return true; // touch keeps native momentum
    if (event.type === 'touchstart') {
      swipeUsed = false;
      return true;
    }
    if (event.type === 'touchend') return true;
    const l = lenis;
    if (!l || l.isStopped || Math.abs(deltaY) < 1) return true;
    const y = l.targetScroll;
    const len = st.end - st.start;
    const down = deltaY > 0;
    // Only take over inside this trigger's range
    if (down ? y >= st.end - 2 || y < st.start - 2 : y <= st.start + 2 || y > st.end + 2) return true;
    if (event.cancelable) event.preventDefault();
    if (gliding || swipeUsed || performance.now() < cooldownUntil) return false;
    if (isTouch && Math.abs(deltaY) < 4) return false; // ignore tiny finger jitter
    const p = (y - st.start) / len;
    const stop = down ? stops.find((s) => s > p + 0.02) : [...stops].reverse().find((s) => s < p - 0.02);
    if (stop === undefined) return true;
    gliding = true;
    if (isTouch) swipeUsed = true; // one swipe = one step
    l.scrollTo(st.start + stop * len, {
      duration: glide,
      easing: easeInOut,
      lock: true,
      force: true,
      onComplete: () => {
        gliding = false;
        cooldownUntil = performance.now() + (isTouch ? 120 : 420); // swallow trackpad inertia tail
      },
    });
    return false;
  });
}
