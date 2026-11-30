import { useEffect, useRef, useState } from 'react';
import { ArrowUp, X } from 'lucide-react';
import { SITE, waLink } from '../data/site';
import { WhatsAppIcon } from './Icons';
import { useScrollDerived, useScrollFrame } from '../hooks/useMotion';
import { scrollToTop } from '../lib/smooth';

/** Floating WhatsApp chat bubble + back-to-top button with a progress ring */
export function FloatingWhatsApp() {
  // 0 = top, 1 = past 320px, 2 = past 600px, 3 = deep in the page (re-renders only on change)
  const stage = useScrollDerived((y) => (y > window.innerHeight * 4.4 ? 3 : y > 600 ? 2 : y > 320 ? 1 : 0));
  const ring = useRef<SVGCircleElement>(null);
  const [bubble, setBubble] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (dismissed) return;
    // Say hello once, then tidy itself away so it never blocks content
    const show = setTimeout(() => setBubble(true), 12000);
    const hide = setTimeout(() => setDismissed(true), 21000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [dismissed]);

  const visible = stage >= 1;
  const C = 2 * Math.PI * 22;
  useScrollFrame((p) => ring.current?.setAttribute('stroke-dashoffset', String(C * (1 - p))));

  return (
    <div
      className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-all duration-500 sm:bottom-7 sm:right-7 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      {/* Greeting bubble */}
      <div
        className={`relative w-56 origin-bottom-right rounded-3xl rounded-br-md bg-cream-200 p-4 pr-8 shadow-lift ring-1 ring-black/[0.06] transition-all duration-500 sm:w-64 ${
          bubble && !dismissed && visible && stage === 3 ? 'scale-100 opacity-100' : 'pointer-events-none scale-75 opacity-0'
        }`}
        role="status"
      >
        <button
          type="button"
          aria-label="Dismiss message"
          onClick={() => setDismissed(true)}
          className="absolute right-2.5 top-2.5 rounded-full p-1 text-cocoa-300 hover:bg-cream-200 hover:text-cocoa-600"
        >
          <X className="h-4 w-4" />
        </button>
        <p className="t-script leading-tight text-gold-600">Hi there! 👋</p>
        <p className="mt-1 text-sm text-cocoa-500">
          Expecting or have a little one? Ask {SITE.photographer.split(' ')[0]} about dates & packages.
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Back to top with progress ring */}
        <button
          type="button"
          onClick={() => scrollToTop(false)}
          aria-label="Back to top"
          className={`relative grid h-12 w-12 place-items-center rounded-full bg-cream-200 text-cocoa-600 shadow-soft transition-all duration-500 hover:-translate-y-1 ${
            stage >= 2 ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden>
            <circle cx="24" cy="24" r="22" fill="none" stroke="#EEEBE5" strokeWidth="3" />
            <circle
              ref={ring}
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#B08D52"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C}
            />
          </svg>
          <ArrowUp className="h-5 w-5" />
        </button>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener"
          aria-label="Chat with us on WhatsApp"
          className="group relative grid h-16 w-16 place-items-center rounded-full bg-ink-900 text-gold-300 ring-1 ring-gold-400/40 shadow-[0_18px_40px_-14px_rgba(26,21,18,.8)] transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold-400/50" aria-hidden />
          <WhatsAppIcon className="relative h-8 w-8 transition-transform duration-300 group-hover:rotate-12" />
        </a>
      </div>
    </div>
  );
}

export default FloatingWhatsApp;
