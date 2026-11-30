import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap } from '../lib/smooth';
import type { Photo, PhotoCategory } from '../types';
import { SITE, waLink } from '../data/site';
import { BudMark, WhatsAppIcon } from './Icons';

/* ════════════════════════════════════════════════════════════════════════
   Physical photo album. Pages turn right-to-left like a real book:
   - wide screens: an open two-page spread; each leaf turns over the spine
   - phones: a single page that turns over its left edge
   Scrolling (or swiping / arrows) over the album turns one page; scrolling
   anywhere else moves the page as normal.
   ════════════════════════════════════════════════════════════════════════ */

const CHAPTERS: { cat: PhotoCategory; numeral: string; title: string; sub: string }[] = [
  { cat: 'newborn', numeral: 'I', title: 'Newborn', sub: 'the sleepy, curly first days' },
  { cat: 'maternity', numeral: 'II', title: 'Maternity', sub: 'the glow of the waiting' },
  { cat: 'milestone', numeral: 'III', title: 'Milestones', sub: 'sitters, themes & first birthdays' },
  { cat: 'family', numeral: 'IV', title: 'Family', sub: 'all of you, together' },
];
const LABEL: Record<PhotoCategory, string> = { newborn: 'Newborn', maternity: 'Maternity', milestone: 'Milestones', family: 'Family' };

type Page =
  | { k: 'cover' }
  | { k: 'intro' }
  | { k: 'chapter'; numeral: string; title: string; sub: string; count: number }
  | { k: 'photo'; photo: Photo; index: number }
  | { k: 'photos'; header: string; items: { photo: Photo; index: number }[] }
  | { k: 'blank' }
  | { k: 'end' };

const WIDE = '(min-width: 768px)';
function useWide() {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const update = () => setWide(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return wide;
}

interface AlbumProps {
  photos: Photo[];
  chapters: boolean;
  onOpen: (i: number) => void;
  /** Open the cover by itself the first time the album is fully on screen */
  autoOpen?: boolean;
  /** Replaces the default background / padding of the album section */
  className?: string;
}

export function Album(props: AlbumProps) {
  const wide = useWide();
  // Remount on layout change so the page layout is rebuilt from scratch
  return <AlbumBook key={wide ? 'spread' : 'single'} spread={wide} {...props} />;
}

function AlbumBook({ spread, photos, chapters, onOpen, autoOpen = false, className }: AlbumProps & { spread: boolean }) {
  const root = useRef<HTMLElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const underLeft = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  // Every page holds two photos, so an open spread shows four
  const { pages, endOnBase } = useMemo(() => {
    const all = photos.map((photo, index) => ({ photo, index }));
    const ordered = chapters ? CHAPTERS.flatMap((c) => all.filter((x) => x.photo.category === c.cat)) : all;
    const list: Page[] = [{ k: 'cover' }];
    for (let i = 0; i < ordered.length; i += 2) {
      const items = ordered.slice(i, i + 2);
      const c = CHAPTERS.find((x) => x.cat === items[0].photo.category)!;
      const names = [...new Set(items.map((x) => LABEL[x.photo.category]))].join(' · ');
      list.push({ k: 'photos', header: chapters ? `Chapter ${c.numeral} · ${c.title}` : names, items });
    }
    // Spread: the closing page sits on the inside back cover when the leaves come out even
    if (spread && list.length % 2 === 0) return { pages: list, endOnBase: true };
    list.push({ k: 'end' });
    return { pages: list, endOnBase: false };
  }, [photos, chapters, spread]);

  // Leaves: spread = two pages per leaf; single = one page per leaf (the last page stays put)
  const leaves = useMemo(() => {
    if (spread) return Array.from({ length: pages.length / 2 }, (_, i) => [pages[2 * i], pages[2 * i + 1]] as const);
    return pages.slice(0, -1).map((p) => [p, null] as const);
  }, [pages, spread]);

  const N = leaves.length;
  const [at, setAt] = useState(0); // leaves turned so far (0 = closed / first page)
  const pos = useRef({ v: 0 }); // animated position in leaves
  const busy = useRef(false);

  // Draw every leaf for a (fractional) position: leaf i turns while pos goes i -> i+1
  const render = useCallback(() => {
    if (!root.current || !book.current) return;
    const p = pos.current.v;
    const clamp = gsap.utils.clamp(0, 1);
    root.current.querySelectorAll<HTMLElement>('.alb-leaf').forEach((leaf, i) => {
      const t = clamp(p - i);
      leaf.style.zIndex = String(t > 0.5 ? N + i : N - i);
      // Both layouts turn right-to-left around the left edge, like a real book
      leaf.style.transform = `rotateY(${-180 * t}deg)`;
      if (!spread) leaf.style.opacity = String(1 - clamp((t - 0.6) / 0.4));
      const s = String(Math.sin(t * Math.PI) * 0.5);
      leaf.querySelectorAll<HTMLElement>('.alb-shade').forEach((el) => (el.style.opacity = s));
      if (i === 0 && spread) {
        book.current!.style.transform = `translateX(${-25 * (1 - t)}%)`;
        if (underLeft.current) underLeft.current.style.opacity = String(clamp((t - 0.45) * 4));
      }
    });
    if (bar.current) bar.current.style.transform = `scaleX(${N ? p / N : 0})`;
  }, [N, spread]);

  useLayoutEffect(render, [render]);

  const turn = useCallback(
    (dir: 1 | -1) => {
      const next = Math.max(0, Math.min(N, Math.round(pos.current.v) + dir));
      if (next === Math.round(pos.current.v)) return false;
      busy.current = true;
      setAt(next);
      gsap.to(pos.current, {
        v: next,
        duration: 1.05,
        ease: 'power2.inOut',
        overwrite: true,
        onUpdate: render,
        onComplete: () => (busy.current = false),
      });
      return true;
    },
    [N, render],
  );

  // Wheel / trackpad over the album turns pages; anywhere else the page scrolls.
  // At the first or last page the wheel is handed back to the page.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let acc = 0;
    let lastTurn = 0;
    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const dir: 1 | -1 = d > 0 ? 1 : -1;
      const cur = Math.round(pos.current.v);
      const canTurn = dir === 1 ? cur < N : cur > 0;
      if (!canTurn && !busy.current) return; // let the page scroll
      e.preventDefault();
      if (busy.current || performance.now() - lastTurn < 650) return;
      acc += d;
      if (Math.abs(acc) < 24) return;
      acc = 0;
      if (turn(dir)) lastTurn = performance.now();
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [N, turn]);

  // Optionally open the cover once, when the album first comes fully into view
  useEffect(() => {
    if (!autoOpen || !stage.current) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        t = window.setTimeout(() => Math.round(pos.current.v) === 0 && turn(1), 500);
      },
      { threshold: 0.75 },
    );
    io.observe(stage.current);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [autoOpen, turn]);

  // Swipe / drag sideways over the album
  const drag = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: RPointerEvent) => (drag.current = { x: e.clientX, y: e.clientY });
  const onPointerUp = (e: RPointerEvent) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - d.y)) turn(dx < 0 ? 1 : -1);
  };

  const total = pages.length + (endOnBase ? 1 : 0);
  const shown = spread ? (at === 0 ? 1 : Math.min(total, at * 2)) : at + 1;

  const face = (pg: Page | null, side: 'right' | 'left' | 'single') => {
    if (!pg) return <Paper side="single" back />;
    const tilt = pg.k === 'photo' ? ((pg.index % 3) - 1) * 0.9 : 0;
    return <AlbumPage page={pg} side={side} no={pages.indexOf(pg) + 1} tilt={tilt} onOpen={onOpen} />;
  };

  const arrow =
    'grid h-12 w-12 place-items-center rounded-full border border-black/10 bg-white text-cocoa-700 shadow-soft transition hover:border-gold-500 hover:text-gold-600 disabled:pointer-events-none disabled:opacity-30';

  return (
    <section
      ref={root}
      aria-label="Photo album"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') turn(1);
        if (e.key === 'ArrowLeft') turn(-1);
      }}
      className={`alb relative flex flex-col items-center overflow-hidden outline-none ${className ?? 'bg-cream-50 py-16 md:py-20'}`}
    >
      <div
        ref={stage}
        data-lenis-prevent
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (drag.current = null)}
        className={`alb-stage relative touch-pan-y select-none ${spread ? 'alb-stage-spread' : 'alb-stage-single'}`}
      >
        <div ref={book} className="alb-book relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}>
          {spread ? (
            <>
              <div aria-hidden className="alb-under alb-under-r" />
              <div ref={underLeft} aria-hidden className="alb-under alb-under-l opacity-0" />
            </>
          ) : (
            <div aria-hidden className="alb-under alb-under-s" />
          )}
          {spread ? (
            // Inside back cover, revealed once every leaf has turned
            <div className="absolute inset-y-0 right-0 w-1/2">
              {endOnBase ? (
                <AlbumPage page={{ k: 'end' }} side="right" no={pages.length + 1} tilt={0} onOpen={onOpen} />
              ) : (
                <Paper side="right">
                  <div className="grid h-full place-items-center opacity-40">
                    <BudMark className="h-[16cqw] w-[16cqw]" />
                  </div>
                </Paper>
              )}
            </div>
          ) : (
            <div className="absolute inset-0">{face(pages[pages.length - 1], 'single')}</div>
          )}

          {leaves.map(([front, back], i) => (
            <div
              key={i}
              className={`alb-leaf absolute top-0 h-full origin-left ${spread ? 'left-1/2 w-1/2' : 'inset-x-0'}`}
              style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
            >
              <div className="alb-face absolute inset-0">{face(front, spread ? 'right' : 'single')}</div>
              <div className="alb-face absolute inset-0" style={{ transform: 'rotateY(180deg)' }}>
                {spread ? face(back, 'left') : <Paper side="single" back />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-5">
        <button type="button" aria-label="Previous page" disabled={at === 0} onClick={() => turn(-1)} className={arrow}>
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex w-[min(14rem,46vw)] flex-col items-center gap-2">
          <span className="t-label tabular-nums text-cocoa-500">
            {String(shown).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <span className="relative h-px w-full bg-black/10">
            <span ref={bar} className="absolute inset-0 origin-left scale-x-0 bg-gold-500" />
          </span>
        </div>
        <button type="button" aria-label="Next page" disabled={at === N} onClick={() => turn(1)} className={arrow}>
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <p className="t-label mt-4 text-cocoa-400">{spread ? 'scroll over the album to turn' : 'swipe the album to turn'}</p>
    </section>
  );
}

/* ---------- Paper & pages ---------- */
function Paper({ side, back = false, dark = false, children }: { side: 'right' | 'left' | 'single'; back?: boolean; dark?: boolean; children?: ReactNode }) {
  return (
    <div className={`alb-paper alb-${side} ${dark ? 'alb-cover' : ''} ${back ? 'alb-backside' : ''} relative h-full w-full overflow-hidden`} style={{ containerType: 'size' }}>
      {children}
      <div className="alb-shade pointer-events-none absolute inset-0 opacity-0" />
    </div>
  );
}

function AlbumPage({ page, side, no, tilt, onOpen }: { page: Page; side: 'right' | 'left' | 'single'; no: number; tilt: number; onOpen: (i: number) => void }) {
  if (page.k === 'cover')
    return (
      <Paper side={side} dark>
        <div className="absolute inset-[6%] rounded-[2px] border border-gold-400/40" />
        <div className="absolute inset-[7.5%] rounded-[2px] border border-gold-400/15" />
        <div className="relative flex h-full flex-col items-center justify-center px-[12%] text-center">
          <BudMark className="h-[17cqw] w-[17cqw]" />
          <p className="mt-[5cqw] text-[2.6cqw] uppercase tracking-[0.3em] text-gold-300/80">the album</p>
          <p className="text-shimmer mt-[2cqw] font-display text-[13cqw] font-light italic leading-[1]">the little bud</p>
          <span className="mt-[5cqw] h-px w-[22cqw] bg-gold-400/50" />
          <p className="mt-[4cqw] text-[2.8cqw] uppercase tracking-[0.3em] text-ivory-200/70">photographs by {SITE.photographer}</p>
          <p className="mt-[1.5cqw] text-[2.6cqw] uppercase tracking-[0.3em] text-ivory-200/50">{SITE.city}</p>
        </div>
      </Paper>
    );

  if (page.k === 'intro')
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col items-center justify-center px-[14%] text-center">
          <p className="font-hand text-[7.5cqw] leading-tight text-gold-600">for every little bud</p>
          <p className="mt-[5cqw] font-display text-[4.4cqw] font-light leading-relaxed text-cocoa-700">
            who grew a little too fast — these are the tiny moments we were lucky enough to keep.
          </p>
          <span className="mt-[7cqw] h-px w-[14cqw] bg-gold-400/60" />
          <p className="mt-[4cqw] font-hand text-[5.5cqw] text-cocoa-600">— {SITE.photographer.split(' ')[0]}</p>
        </div>
        <PageNo no={no} />
      </Paper>
    );

  if (page.k === 'chapter')
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col items-center justify-center px-[12%] text-center">
          <p className="text-[2.8cqw] uppercase tracking-[0.3em] text-gold-600">chapter</p>
          <p className="text-outline mt-[2cqw] font-display text-[30cqw] font-light italic leading-none">{page.numeral}</p>
          <p className="mt-[3cqw] font-display text-[11cqw] font-light italic leading-none text-cocoa-900">{page.title}</p>
          <p className="mt-[4cqw] font-hand text-[5cqw] text-cocoa-500">{page.sub}</p>
          <p className="mt-[8cqw] text-[2.6cqw] uppercase tracking-[0.3em] text-cocoa-400">{page.count} photographs</p>
        </div>
        <PageNo no={no} />
      </Paper>
    );

  if (page.k === 'photos') {
    // Two upright photos sit side by side; otherwise they stack
    const row = page.items.length === 2 && page.items.every((x) => x.photo.shape === 'portrait');
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col px-[8%] pb-[10%] pt-[7%]">
          <p className="text-center text-[2.4cqw] uppercase tracking-[0.3em] text-gold-600">{page.header}</p>
          <div className={`mt-[5%] flex min-h-0 flex-1 ${row ? 'flex-row gap-[7%]' : 'flex-col gap-[5%]'}`}>
            {page.items.map(({ photo, index }, k) => (
              <figure key={photo.id} className={`flex min-h-0 min-w-0 flex-1 flex-col items-center ${row ? 'h-[72%] self-center' : ''}`}>
                {/* The print rests on its caption, so the caption always sits right under the photo */}
                <div className="grid min-h-0 w-full flex-1 place-items-end justify-items-center" style={{ containerType: 'size' }}>
                  <button
                    type="button"
                    data-cursor="View"
                    onClick={() => onOpen(index)}
                    aria-label={`Open photo: ${photo.alt}`}
                    className="relative bg-white p-[2.2cqmin] shadow-[0_12px_26px_-12px_rgba(40,28,15,.45),0_2px_6px_-2px_rgba(40,28,15,.2)] transition-transform duration-500 hover:z-10 hover:scale-[1.03]"
                    style={{ transform: `rotate(${(((index + k) % 3) - 1) * 1.1}deg)` }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="block h-auto w-auto"
                      style={{ maxWidth: 'calc(100cqw - 6cqmin)', maxHeight: 'calc(100cqh - 6cqmin)' }}
                    />
                    <span className="alb-corner alb-corner-sm left-[-2px] top-[-2px] [clip-path:polygon(0_0,100%_0,0_100%)]" />
                    <span className="alb-corner alb-corner-sm right-[-2px] top-[-2px] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
                    <span className="alb-corner alb-corner-sm bottom-[-2px] left-[-2px] [clip-path:polygon(0_0,0_100%,100%_100%)]" />
                    <span className="alb-corner alb-corner-sm bottom-[-2px] right-[-2px] [clip-path:polygon(100%_0,0_100%,100%_100%)]" />
                  </button>
                </div>
                <figcaption className="mt-[2.5cqh] text-center font-hand text-[4.4cqw] leading-none text-cocoa-800">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <PageNo no={no} />
      </Paper>
    );
  }

  if (page.k === 'photo')
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col px-[10%] pb-[13%] pt-[9%]">
          <p className="text-center text-[2.5cqw] uppercase tracking-[0.3em] text-gold-600">{LABEL[page.photo.category]}</p>
          <div className="mt-[5%] grid min-h-0 flex-1 place-items-center" style={{ containerType: 'size' }}>
            <button
              type="button"
              data-cursor="View"
              onClick={() => onOpen(page.index)}
              aria-label={`Open photo: ${page.photo.alt}`}
              className="relative bg-white p-[1.6cqw] shadow-[0_14px_30px_-14px_rgba(40,28,15,.45),0_2px_6px_-2px_rgba(40,28,15,.2)] transition-transform duration-500 hover:scale-[1.02]"
              style={{ transform: `rotate(${tilt}deg)` }}
            >
              <img
                src={page.photo.src}
                alt={page.photo.alt}
                loading="lazy"
                className="block h-auto w-auto"
                style={{ maxWidth: 'calc(100cqw - 4cqw)', maxHeight: 'calc(100cqh - 4cqw)' }}
              />
              {/* Gold photo corners */}
              <span className="alb-corner left-[-2px] top-[-2px] [clip-path:polygon(0_0,100%_0,0_100%)]" />
              <span className="alb-corner right-[-2px] top-[-2px] [clip-path:polygon(0_0,100%_0,100%_100%)]" />
              <span className="alb-corner bottom-[-2px] left-[-2px] [clip-path:polygon(0_0,0_100%,100%_100%)]" />
              <span className="alb-corner bottom-[-2px] right-[-2px] [clip-path:polygon(100%_0,0_100%,100%_100%)]" />
            </button>
          </div>
          <p className="mt-[5%] text-center font-hand text-[6cqw] leading-none text-cocoa-800">{page.photo.caption}</p>
        </div>
        <PageNo no={no} />
      </Paper>
    );

  if (page.k === 'end')
    return (
      <Paper side={side}>
        <div className="flex h-full flex-col items-center justify-center px-[12%] text-center">
          <p className="font-hand text-[8cqw] text-gold-600">to be continued…</p>
          <p className="mt-[4cqw] font-display text-[5cqw] font-light leading-snug text-cocoa-800">Your little one’s chapter could be next.</p>
          <a href={waLink()} target="_blank" rel="noopener" className="btn-primary mt-[8cqw] !px-[5cqw] !py-[2.6cqw] !text-[2.8cqw]">
            <WhatsAppIcon className="h-[3.4cqw] w-[3.4cqw]" /> Book a session
          </a>
        </div>
        <PageNo no={no} />
      </Paper>
    );

  return <Paper side={side} />;
}

const PageNo = ({ no }: { no: number }) => (
  <span className="absolute bottom-[3.5%] left-0 right-0 text-center font-display text-[2.8cqw] italic tabular-nums text-cocoa-400">{no}</span>
);
