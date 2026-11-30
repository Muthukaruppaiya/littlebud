import { useEffect, useRef, useState } from 'react';
import { gsap, lockScroll, reducedMotion } from '../lib/smooth';
import { BudMark } from './Icons';
import { FEATURE } from '../data/photos';

const KEY = 'littlebud-intro-seen';

/** A short branded intro (first visit per session only): counter → curtain lift */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  // Once the curtain has lifted the overlay is removed entirely; left mounted, its
  // invisible full-screen layer would swallow every hover and click on the page
  const [gone, setGone] = useState(false);
  const [show] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY) && !reducedMotion();
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) {
      onDone();
      return;
    }
    sessionStorage.setItem(KEY, '1');
    lockScroll(true);
    // Warm the hero image while the intro plays
    new Image().src = FEATURE.hero;

    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          lockScroll(false);
          setGone(true);
          onDone();
        },
      });
      tl.from('.pl-mark', { scale: 0, rotate: -90, duration: 0.8, ease: 'back.out(1.8)' })
        .from('.pl-word', { yPercent: 110, stagger: 0.08, duration: 0.8, ease: 'power4.out' }, '-=0.4')
        .to(counter, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => setN(Math.round(counter.v)) }, '<')
        .to('.pl-inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .set(root.current, { pointerEvents: 'none' })
        .to('.pl-panel', { yPercent: -100, stagger: 0.07, duration: 0.9, ease: 'power4.inOut' }, '-=0.2');
    }, root);
    return () => {
      ctx.revert();
      lockScroll(false);
    };
  }, [show, onDone]);

  if (!show || gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[200]" aria-hidden>
      <div className="absolute inset-0 flex">
        {['bg-ink-900', 'bg-ink-800', 'bg-ink-900', 'bg-ink-800'].map((c, i) => (
          <div key={i} className={`pl-panel h-full flex-1 ${c}`} />
        ))}
      </div>
      <div className="pl-inner absolute inset-0 grid place-items-center">
        <div className="text-center">
          <BudMark className="pl-mark mx-auto h-20 w-20" />
          <p className="mt-5 overflow-hidden font-display text-4xl font-light tracking-tight text-ivory-50 sm:text-6xl">
            {['the', 'little', 'bud'].map((w) => (
              <span key={w} className="pl-word mr-3 inline-block last:mr-0">
                {w}
              </span>
            ))}
          </p>
          <p className="mt-3 font-hand text-xl text-gold-300">celebrating childhood in photographs</p>
        </div>
        <span className="absolute bottom-8 right-8 font-display text-7xl tabular-nums text-gold-400/15 sm:text-9xl">{n}%</span>
      </div>
    </div>
  );
}
