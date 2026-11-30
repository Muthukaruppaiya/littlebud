import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/smooth';

/**
 * A champagne-gold cursor that trails the pointer, grows over links/buttons, and
 * shows a label over anything with [data-cursor="View"] etc. Desktop only.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-cursor');
    return () => document.documentElement.classList.remove('has-cursor');
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current || !ring.current) return;
    const xDot = gsap.quickTo(dot.current, 'x', { duration: 0.12, ease: 'power3' });
    const yDot = gsap.quickTo(dot.current, 'y', { duration: 0.12, ease: 'power3' });
    const xRing = gsap.quickTo(ring.current, 'x', { duration: 0.5, ease: 'power3' });
    const yRing = gsap.quickTo(ring.current, 'y', { duration: 0.5, ease: 'power3' });
    // Soft champagne spotlight that drifts after the pointer across the dark page
    const xGlow = gsap.quickTo(glow.current, 'x', { duration: 1.4, ease: 'power3' });
    const yGlow = gsap.quickTo(glow.current, 'y', { duration: 1.4, ease: 'power3' });

    // Magnetic buttons: the button leans toward the pointer, then springs back
    let magnet: HTMLElement | null = null;
    const release = () => {
      if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' });
      magnet = null;
    };
    const move = (e: PointerEvent) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
      xGlow(e.clientX);
      yGlow(e.clientY);
      const el = (e.target as HTMLElement).closest<HTMLElement>('.btn, [data-magnetic]');
      if (el !== magnet) release();
      if (el) {
        magnet = el;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        gsap.to(el, { x: dx * 0.28, y: dy * 0.4, duration: 0.6, ease: 'power3.out' });
      }
    };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const labelled = t.closest<HTMLElement>('[data-cursor]');
      const interactive = t.closest('a, button, input, select, textarea, label');
      setLabel(labelled?.dataset.cursor ?? '');
      ring.current!.dataset.state = labelled ? 'label' : interactive ? 'hover' : '';
    };
    const leave = () => {
      release();
      gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.3 });
    };
    const enter = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.3 });

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    document.addEventListener('pointerenter', enter);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('pointerenter', enter);
      release();
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <>
      <div ref={glow} aria-hidden className="cursor-glow pointer-events-none fixed left-0 top-0" />
      <div ref={dot} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold-500" />
      <div
        ref={ring}
        aria-hidden
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[99] grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold-500/60 text-[10px] font-medium uppercase tracking-[0.25em] text-ink-900 transition-[width,height,background-color,border-color] duration-300"
      >
        <span className="cursor-label opacity-0 transition-opacity duration-300">{label}</span>
      </div>
    </>
  );
}
