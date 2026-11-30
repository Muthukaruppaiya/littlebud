import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, reducedMotion } from '../../lib/smooth';
import { FEATURE, PHOTOS } from '../../data/photos';

/** True on a desktop-sized screen with a mouse. Re-evaluated live, so a phone,
 *  a tablet or a resized window always gets the touch-friendly version. */
const HOVER_QUERY = '(hover: hover) and (pointer: fine) and (min-width: 768px)';
function useHoverDesktop() {
  const [on, setOn] = useState(() => typeof window !== 'undefined' && window.matchMedia(HOVER_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(HOVER_QUERY);
    const update = () => setOn(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return on;
}

/* ════════════════════════════════════════════════════════════════════════
   Frame reveal: a small framed photo opens up to fill the whole screen while
   the two words beside it part like curtains. Pinned and scrubbed by scroll.
   ════════════════════════════════════════════════════════════════════════ */
export function FrameReveal({
  src,
  alt,
  left,
  right,
  caption,
}: {
  src: string;
  alt: string;
  left: string;
  right: string;
  caption: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [motion] = useState(() => !reducedMotion());

  useLayoutEffect(() => {
    if (!motion || !root.current) return;
    const ctx = gsap.context(() => {
      // Start size is a function so it is recalculated when the screen is resized
      const start = () =>
        window.innerWidth < 768 ? 'inset(24% 16% 24% 16% round 22px)' : 'inset(22% 37% 22% 37% round 28px)';
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=140%', pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(
        '.fr-frame',
        { clipPath: start },
        // Opens fully, edge to edge, then holds while the caption appears
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.8 },
        0,
      )
        .fromTo('.fr-img', { scale: 1.35 }, { scale: 1, duration: 0.8 }, 0)
        .to('.fr-left', { xPercent: -120, opacity: 0, duration: 0.8 }, 0)
        .to('.fr-right', { xPercent: 120, opacity: 0, duration: 0.8 }, 0)
        .fromTo('.fr-shade', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.65)
        .fromTo('.fr-cap', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.7)
        .to({}, { duration: 0.2 });
    }, root);
    return () => ctx.revert();
  }, [motion]);

  if (!motion)
    return (
      <section className="container-x section">
        <figure className="relative overflow-hidden rounded-[2rem]">
          <img src={src} alt={alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/70 to-transparent p-8 font-display text-3xl italic text-ivory-50">{caption}</figcaption>
        </figure>
      </section>
    );

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-cream-100" aria-label={caption}>
      <div className="fr-frame absolute inset-0 will-change-[clip-path]">
        <img src={src} alt={alt} loading="lazy" className="fr-img h-full w-full object-cover" />
        <div className="fr-shade absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/10 to-transparent" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-between px-[4vw] font-display text-[clamp(3rem,11vw,11rem)] font-light italic leading-none tracking-[-0.04em] text-cocoa-900">
        <span className="fr-left">{left}</span>
        <span className="fr-right">{right}</span>
      </div>
      <p className="fr-cap absolute inset-x-0 bottom-[10vh] text-center font-display text-[clamp(2rem,4.5vw,4rem)] font-light italic text-ivory-50 opacity-0">
        {caption}
      </p>
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Collections index: big serif rows. On desktop a photo preview floats after
   the cursor and swaps with a soft wipe; on touch each row shows a thumbnail.
   ════════════════════════════════════════════════════════════════════════ */
const COLLECTIONS = [
  { title: 'Newborn', note: '5 – 15 days', photo: 'golden-carriage' },
  { title: 'Maternity', note: 'the waiting', photo: 'maternity-saree' },
  { title: 'Milestones', note: '3 – 9 months', photo: 'mermaid' },
  { title: 'Cake smash', note: 'turning one', photo: 'cake-smash-bath' },
  { title: 'Traditional', note: 'silk & tradition', photo: 'krishna' },
  { title: 'Family', note: 'all of you', photo: 'parents-kiss' },
].map((c) => ({ ...c, src: FEATURE.byId(c.photo) }));

export function CollectionIndex() {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const fine = useHoverDesktop();

  // Touch / small screens: the row passing through the middle of the screen lights up
  useEffect(() => {
    if (fine || !root.current) return;
    const rows = Array.from(root.current.querySelectorAll<HTMLElement>('[data-row]'));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.row))),
      { rootMargin: '-45% 0px -45% 0px' },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, [fine]);

  useEffect(() => {
    if (!fine || !root.current || !preview.current) return;
    const xTo = gsap.quickTo(preview.current, 'x', { duration: 0.7, ease: 'power3' });
    const yTo = gsap.quickTo(preview.current, 'y', { duration: 0.7, ease: 'power3' });
    const rTo = gsap.quickTo(preview.current, 'rotation', { duration: 0.9, ease: 'power3' });
    let lastX = 0;
    const move = (e: PointerEvent) => {
      const r = root.current!.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
      rTo(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
    };
    const el = root.current;
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, [fine]);

  return (
    <section ref={root} className="section relative" onPointerLeave={() => fine && setActive(null)}>
      <div className="container-x">
        <p className="eyebrow">
          <span aria-hidden className="h-px w-8 bg-current" /> The collections
        </p>
        <ul className="mt-10 border-t border-black/10">
          {COLLECTIONS.map((c, i) => (
            <li key={c.title} data-row={i} className="border-b border-black/10">
              <Link
                to="/gallery"
                onPointerEnter={() => fine && setActive(i)}
                onFocus={() => setActive(i)}
                className="group relative flex items-center gap-4 py-5 sm:gap-6 md:py-8"
              >
                <span className="w-7 shrink-0 font-display text-sm tabular-nums text-cocoa-400 sm:w-10">0{i + 1}</span>
                <span
                  className={`min-w-0 font-display text-[clamp(2.1rem,7vw,6.5rem)] font-light leading-none tracking-[-0.035em] transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] ${
                    active === i ? 'translate-x-2 italic text-gold-600 sm:translate-x-4' : active === null ? 'text-cocoa-900' : 'text-cocoa-300'
                  }`}
                >
                  {c.title}
                </span>
                <span className="ml-auto hidden text-[11px] uppercase tracking-[0.28em] text-cocoa-400 sm:block">{c.note}</span>
                {!fine && (
                  <span
                    className={`ml-auto shrink-0 overflow-hidden rounded-2xl shadow-soft transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] sm:ml-0 ${
                      active === i ? 'h-24 w-20 rotate-[-4deg] opacity-100' : 'h-14 w-12 opacity-60'
                    }`}
                  >
                    <img src={c.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </span>
                )}
                <ArrowUpRight className="hidden h-6 w-6 shrink-0 sm:block text-cocoa-400 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-gold-600" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {fine && (
        <div ref={preview} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 -ml-[9rem] -mt-[11rem] h-[22rem] w-[18rem]">
          <div
            className={`relative h-full w-full overflow-hidden rounded-[1.5rem] shadow-lift transition-[transform,opacity] duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
              active === null ? 'scale-75 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            {COLLECTIONS.map((c, i) => (
              <img
                key={c.title}
                src={c.src}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-[clip-path,transform] duration-700 ease-[cubic-bezier(.7,0,.2,1)]"
                style={{
                  clipPath: active === i ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                  transform: active === i ? 'scale(1)' : 'scale(1.2)',
                  zIndex: active === i ? 2 : 1,
                }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Image trail: moving the cursor leaves a trail of studio photos that pop in
   and drift away. On touch screens they appear on their own while in view.
   ════════════════════════════════════════════════════════════════════════ */
const TRAIL = PHOTOS.map((p) => p.src);
const POOL = 10;

export function ImageTrail() {
  const root = useRef<HTMLElement>(null);
  const fine = useHoverDesktop();
  const [motion] = useState(() => !reducedMotion());

  useEffect(() => {
    if (!motion || !root.current) return;
    const el = root.current;
    const items = Array.from(el.querySelectorAll<HTMLImageElement>('.trail-img'));
    let n = 0;
    let z = 1;
    let last = { x: -999, y: -999 };

    const spawn = (x: number, y: number) => {
      const img = items[n % POOL];
      img.src = TRAIL[n % TRAIL.length];
      n++;
      gsap.killTweensOf(img);
      gsap.set(img, { x, y, xPercent: -50, yPercent: -50, zIndex: z++, opacity: 1, scale: 0.4, rotation: gsap.utils.random(-12, 12) });
      gsap
        .timeline()
        .to(img, { scale: 1, duration: 0.5, ease: 'expo.out' })
        .to(img, { opacity: 0, scale: 0.85, y: y + 60, duration: 0.9, ease: 'power2.in' }, 0.75);
    };

    // Photos appear only where the pointer is: the mouse on a computer, the finger on
    // a phone (a tap drops one; dragging or scrolling over the section leaves a trail)
    const at = (clientX: number, clientY: number, gap: number) => {
      const r = el.getBoundingClientRect();
      const x = clientX - r.left;
      const y = clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      if (Math.hypot(x - last.x, y - last.y) < gap) return;
      last = { x, y };
      spawn(x, y);
    };
    const mouse = (e: PointerEvent) => e.pointerType !== 'touch' && at(e.clientX, e.clientY, 110);
    const touch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) at(t.clientX, t.clientY, 70);
    };
    const touchStart = (e: TouchEvent) => {
      last = { x: -999, y: -999 };
      touch(e);
    };
    el.addEventListener('pointermove', mouse);
    el.addEventListener('touchstart', touchStart, { passive: true });
    el.addEventListener('touchmove', touch, { passive: true });
    return () => {
      el.removeEventListener('pointermove', mouse);
      el.removeEventListener('touchstart', touchStart);
      el.removeEventListener('touchmove', touch);
    };
  }, [motion]);

  return (
    <section ref={root} className="relative grid min-h-[85svh] place-items-center overflow-hidden border-y border-black/[0.06] bg-cream-50">
      {Array.from({ length: POOL }).map((_, i) => (
        <img key={i} aria-hidden alt="" className="trail-img pointer-events-none absolute left-0 top-0 h-56 w-44 rounded-2xl object-cover opacity-0 shadow-lift sm:h-72 sm:w-56" />
      ))}
      <div className="pointer-events-none relative px-6 text-center mix-blend-difference" style={{ zIndex: 100000 }}>
        <p className="text-[11px] uppercase tracking-[0.34em] text-white/80">{fine ? 'move your cursor' : 'touch & drag'}</p>
        <h2 className="mt-5 font-display text-[clamp(3rem,9vw,9rem)] font-light leading-[0.92] tracking-[-0.04em] !text-white">
          Every tiny
          <br />
          <em>moment, kept.</em>
        </h2>
      </div>
    </section>
  );
}
