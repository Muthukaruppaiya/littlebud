import { useEffect, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Watches the whole document for `.reveal` / `.img-curtain` elements (including ones
 * added later by lazy routes) and adds `.is-in` when they scroll into view.
 */
export function useGlobalReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    const scan = () =>
      document.querySelectorAll('.reveal:not(.is-in), .img-curtain:not(.is-in)').forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}

/**
 * A value derived from the scroll position (e.g. "past 320px?"). The component only
 * re-renders when the derived value actually changes, not on every scroll frame.
 * `derive` must return a primitive (boolean / number / string).
 */
export function useScrollDerived<T extends string | number | boolean>(derive: (y: number) => T): T {
  const fn = useRef(derive);
  fn.current = derive;
  const [v, setV] = useState<T>(() => derive(typeof window === 'undefined' ? 0 : window.scrollY));
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setV(fn.current(window.scrollY)));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  return v;
}

/** Calls `cb(progress 0..1, y)` once per frame while scrolling, for direct style writes (no re-render) */
export function useScrollFrame(cb: (progress: number, y: number) => void) {
  const fn = useRef(cb);
  fn.current = cb;
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        fn.current(max > 0 ? Math.min(1, window.scrollY / max) : 0, window.scrollY);
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
}

/** Current scroll position, throttled to animation frames */
export function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
    };
  }, []);
  return y;
}

/**
 * Lazy photos anywhere on the site fade in once they have loaded, instead of
 * popping in half-drawn. Images that are already loaded are left alone.
 */
export function useImageFade() {
  useEffect(() => {
    const ready = (img: HTMLImageElement) => img.classList.add('img-ready');
    const prep = (img: HTMLImageElement) => {
      img.dataset.fade = '1';
      if (img.complete && img.naturalWidth) return;
      img.classList.add('img-fade');
      img.addEventListener('load', () => ready(img), { once: true });
      img.addEventListener('error', () => ready(img), { once: true });
    };
    const scan = () => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]:not([data-fade])').forEach(prep);
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, []);
}

/** Counts up from 0 to `end` when the element first becomes visible */
export function useCountUp(end: number, duration = 1600) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setVal(end);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        setVal(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [end, duration]);
  return { ref, val };
}

/** Gentle 3D tilt that follows the pointer (desktop only) */
export function useTilt<T extends HTMLElement>(max = 7) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg) translateY(-4px)`;
    };
    const leave = () => {
      el.style.transform = '';
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [max]);
  return ref;
}

/** Pointer position relative to the viewport centre, in -1…1 (for parallax) */
export function usePointerParallax() {
  const [p, setP] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
    let raf = 0;
    const on = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() =>
        setP({ x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 }),
      );
    };
    window.addEventListener('pointermove', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', on);
    };
  }, []);
  return p;
}
