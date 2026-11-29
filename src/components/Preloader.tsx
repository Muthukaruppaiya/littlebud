import { useEffect, useRef, useState } from 'react';
import { gsap, reducedMotion } from '../lib/smooth';
import { BudMark } from './Icons';
import { FEATURE } from '../data/photos';

const KEY = 'littlebud-intro-seen';

/** A short branded intro (first visit per session only): counter → curtain lift */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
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
    document.documentElement.style.overflow = 'hidden';
    // Warm the hero image while the intro plays
    new Image().src = FEATURE.hero;

    const counter = { v: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.documentElement.style.overflow = '';
          onDone();
        },
      });
      tl.from('.pl-mark', { scale: 0, rotate: -90, duration: 0.8, ease: 'back.out(1.8)' })
        .from('.pl-word', { yPercent: 110, stagger: 0.08, duration: 0.8, ease: 'power4.out' }, '-=0.4')
        .to(counter, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => setN(Math.round(counter.v)) }, '<')
        .to('.pl-inner', { y: -40, opacity: 0, duration: 0.5, ease: 'power2.in' })
        .to('.pl-panel', { yPercent: -100, stagger: 0.07, duration: 0.9, ease: 'power4.inOut' }, '-=0.2');
    }, root);
    return () => {
      ctx.revert();
      document.documentElement.style.overflow = '';
    };
  }, [show, onDone]);

  if (!show) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[200]" aria-hidden>
      <div className="absolute inset-0 flex">
        {['bg-cream-100', 'bg-blush-100', 'bg-cream-200', 'bg-blush-200'].map((c, i) => (
          <div key={i} className={`pl-panel h-full flex-1 ${c}`} />
        ))}
      </div>
      <div className="pl-inner absolute inset-0 grid place-items-center">
        <div className="text-center">
          <BudMark className="pl-mark mx-auto h-20 w-20" />
          <p className="mt-5 overflow-hidden font-display text-4xl text-cocoa-800 sm:text-6xl">
            {['the', 'little', 'bud'].map((w) => (
              <span key={w} className="pl-word mr-3 inline-block last:mr-0">
                {w}
              </span>
            ))}
          </p>
          <p className="mt-3 font-hand text-2xl text-blush-500">celebrating childhood in photographs</p>
        </div>
        <span className="absolute bottom-8 right-8 font-display text-7xl tabular-nums text-cocoa-800/15 sm:text-9xl">{n}%</span>
      </div>
    </div>
  );
}
