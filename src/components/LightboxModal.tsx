import { useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Photo } from '../types';
import { img, srcSet } from '../data/photos';
import { waLink } from '../data/site';
import { WhatsAppIcon } from './Icons';
import { lockScroll } from '../lib/smooth';

interface Props {
  photos: Photo[];
  index: number | null;
  onChange: (i: number | null) => void;
}

/** Fullscreen viewer: keyboard arrows, swipe on touch, thumbnail strip */
export function LightboxModal({ photos, index, onChange }: Props) {
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && photos[index];

  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + photos.length) % photos.length),
    [index, photos.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
      prevFocus?.focus();
    };
  }, [open, go, onChange]);

  if (!open || index === null) return null;
  const photo = photos[index];

  // Portal to <body> so page transitions / stacking contexts can't trap the overlay
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      data-lenis-prevent
      className="fixed inset-0 z-[80] flex flex-col bg-cocoa-900/95 backdrop-blur-md animate-fade-in"
      onClick={() => onChange(null)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-4 text-cream-100 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm font-bold tabular-nums tracking-widest">
          {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={() => onChange(null)}
          aria-label="Close"
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition hover:rotate-90 hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <img
          key={photo.id}
          src={img(photo.src, 1600)}
          srcSet={srcSet(photo.src)}
          sizes="90vw"
          alt={photo.alt}
          className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl animate-zoom-in"
          onClick={(e) => e.stopPropagation()}
        />
        {photos.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                go(-1);
              }}
              className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:-translate-x-1 hover:bg-white/20 sm:grid"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                go(1);
              }}
              className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:translate-x-1 hover:bg-white/20 sm:grid"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <div className="p-4 sm:p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="text-center sm:text-left">
            {photo.caption && <p className="font-display text-2xl italic text-cream-50">{photo.caption}</p>}
            <p className="text-sm text-cream-300/80">{photo.alt}</p>
          </div>
          <a
            href={waLink(`Hi Chandini! I loved the "${photo.caption ?? 'photo'}" shot on your website. Can you share details for a similar session?`)}
            target="_blank"
            rel="noopener"
            className="btn-wa shrink-0 !py-3"
          >
            <WhatsAppIcon className="h-4 w-4" /> I want this look
          </a>
        </div>
        <div className="no-scrollbar mx-auto mt-4 flex max-w-4xl gap-2 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(i)}
              aria-label={`View photo ${i + 1}`}
              className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl transition-all ${
                i === index ? 'ring-2 ring-blush-300 ring-offset-2 ring-offset-cocoa-900' : 'opacity-50 hover:opacity-100'
              }`}
            >
              <img src={img(p.src, 120)} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export default LightboxModal;
