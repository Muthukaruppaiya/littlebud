import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, reducedMotion } from '../lib/smooth';

/**
 * Camera-shutter page transition: on every route change two espresso blades
 * cover the screen before the new page paints, a gold hairline flashes, then
 * the shutter opens on the new page. Skipped on first load and for reduced motion.
 */
export function Shutter() {
  const { pathname } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .set('.shutter-blade', { scaleY: 1 })
        .set('.shutter-line', { scaleX: 0, opacity: 1 })
        .to('.shutter-line', { scaleX: 1, duration: 0.35, ease: 'power3.out' })
        .to('.shutter-line', { opacity: 0, duration: 0.25 }, '+=0.05')
        .to('.shutter-blade', { scaleY: 0, duration: 0.85, ease: 'expo.inOut' }, '<');
    }, root);
    return () => ctx.revert();
  }, [pathname]);

  return (
    <div ref={root} aria-hidden className="shutter">
      <div className="shutter-blade top" style={{ transform: 'scaleY(0)' }} />
      <div className="shutter-blade bottom" style={{ transform: 'scaleY(0)' }} />
      <div className="shutter-line" style={{ opacity: 0 }} />
    </div>
  );
}
