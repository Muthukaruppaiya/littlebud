import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { gsap, reducedMotion } from '../../lib/smooth';
import { FEATURE, PHOTOS } from '../../data/photos';
import type { Photo } from '../../types';
import { Album } from '../Album';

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
      <p className="fr-cap t-h2 absolute inset-x-0 bottom-[10vh] text-center italic text-ivory-50 opacity-0">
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
                <span className="t-label ml-auto hidden text-cocoa-400 sm:block">{c.note}</span>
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
   Image trail: photos follow the cursor (desktop) or the finger (phones).
   The pointer is eased every frame, so the trail glides along a smooth path
   even when touch events are sparse. While idle, a fan of prints and a
   "touch & drag" hint fill the space; they fade away on the first touch.
   ════════════════════════════════════════════════════════════════════════ */
const TRAIL = PHOTOS.map((p) => p.src);
const POOL = 12;
const FAN = ['golden-carriage', 'maternity-saree', 'cake-smash-bath'];

export function ImageTrail() {
  const root = useRef<HTMLElement>(null);
  const fine = useHoverDesktop();
  const [motion] = useState(() => !reducedMotion());
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (!motion || !root.current) return;
    const el = root.current;
    const items = Array.from(el.querySelectorAll<HTMLImageElement>('.trail-img'));

    // Warm every trail photo just before the section scrolls in, so none flashes in blank
    const pre = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        pre.disconnect();
        TRAIL.forEach((src) => {
          const im = new Image();
          im.decoding = 'async';
          im.src = src;
        });
      },
      { rootMargin: '600px 0px' },
    );
    pre.observe(el);

    let n = 0;
    let z = 1;
    let inside = false;
    let activeNow = false;
    let idle = 0;
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const last = { x: -999, y: -999 };
    const gap = () => (window.innerWidth < 768 ? 85 : 125);

    const spawn = (x: number, y: number, dx: number) => {
      const img = items[n % POOL];
      img.src = TRAIL[n % TRAIL.length];
      n++;
      const r = gsap.utils.clamp(-14, 14, dx * 0.12 + gsap.utils.random(-5, 5));
      gsap.killTweensOf(img);
      gsap.set(img, { x, y, xPercent: -50, yPercent: -50, zIndex: z++, opacity: 0, scale: 0.55, rotation: r * 0.4, force3D: true });
      gsap
        .timeline()
        .to(img, { opacity: 1, scale: 1, rotation: r, duration: 0.65, ease: 'expo.out' })
        .to(img, { opacity: 0, scale: 0.82, y: y + 60, rotation: r * 1.8, duration: 1.1, ease: 'power2.inOut' }, 0.85);
    };

    // Eased follow: the trail point glides toward the pointer every frame
    const tick = () => {
      if (!inside) return;
      const px = cur.x;
      cur.x += (target.x - cur.x) * 0.2;
      cur.y += (target.y - cur.y) * 0.2;
      if (Math.hypot(cur.x - last.x, cur.y - last.y) > gap()) {
        last.x = cur.x;
        last.y = cur.y;
        spawn(cur.x, cur.y, (cur.x - px) * 6);
      }
    };
    gsap.ticker.add(tick);

    const wake = () => {
      if (!activeNow) {
        activeNow = true;
        setActive(true);
      }
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        activeNow = false;
        setActive(false);
      }, 3500);
    };

    const point = (cx: number, cy: number, jump: boolean) => {
      const r = el.getBoundingClientRect();
      const x = cx - r.left;
      const y = cy - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        inside = false;
        return;
      }
      if (!inside || jump) {
        cur.x = x;
        cur.y = y;
      }
      target.x = x;
      target.y = y;
      inside = true;
      wake();
    };

    const mouse = (e: PointerEvent) => e.pointerType !== 'touch' && point(e.clientX, e.clientY, false);
    const leave = (e: PointerEvent) => e.pointerType !== 'touch' && (inside = false);
    const touchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      point(t.clientX, t.clientY, true);
      last.x = cur.x;
      last.y = cur.y;
      spawn(cur.x, cur.y, 0); // a tap drops a photo right under the finger
    };
    const touchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (t) point(t.clientX, t.clientY, false);
    };
    const touchEnd = () => (inside = false);

    el.addEventListener('pointermove', mouse);
    el.addEventListener('pointerleave', leave);
    el.addEventListener('touchstart', touchStart, { passive: true });
    el.addEventListener('touchmove', touchMove, { passive: true });
    el.addEventListener('touchend', touchEnd);
    return () => {
      pre.disconnect();
      gsap.ticker.remove(tick);
      clearTimeout(idle);
      el.removeEventListener('pointermove', mouse);
      el.removeEventListener('pointerleave', leave);
      el.removeEventListener('touchstart', touchStart);
      el.removeEventListener('touchmove', touchMove);
      el.removeEventListener('touchend', touchEnd);
    };
  }, [motion]);

  return (
    <section ref={root} className="relative grid min-h-[78svh] place-items-center overflow-hidden border-y border-black/[0.06] bg-cream-50 md:min-h-[85svh]">
      {/* Idle state: a fanned hand of prints, floating gently */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-[9%] flex justify-center transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)] md:top-[7%] ${
          active ? 'translate-y-6 scale-90 opacity-0' : 'opacity-100'
        }`}
      >
        {FAN.map((id, i) => (
          <span
            key={id}
            className="trail-fan relative -mx-3 block w-24 bg-white p-1.5 pb-4 shadow-lift sm:w-28 md:-mx-4 md:w-36"
            style={{ '--r': `${(i - 1) * 11}deg`, transform: `rotate(${(i - 1) * 11}deg) translateY(${i === 1 ? -10 : 6}px)`, animationDelay: `${-i * 1.6}s`, zIndex: i === 1 ? 2 : 1 } as React.CSSProperties}
          >
            <img src={FEATURE.byId(id)} alt="" className="aspect-[4/5] w-full object-cover" />
          </span>
        ))}
      </div>

      {Array.from({ length: POOL }).map((_, i) => (
        <img
          key={i}
          aria-hidden
          alt=""
          decoding="async"
          className="trail-img pointer-events-none absolute left-0 top-0 h-52 w-40 rounded-md border-[5px] border-white object-cover opacity-0 shadow-lift will-change-transform sm:h-72 sm:w-56 sm:border-[7px]"
        />
      ))}

      {/* No z-index on this wrapper: the heading must blend with the photos behind it */}
      <div className="pointer-events-none relative px-6 text-center">
        <h2 className="t-display relative mt-24 mix-blend-difference !text-white md:mt-28" style={{ zIndex: 100000 }}>
          Every tiny
          <br />
          <em>moment, kept.</em>
        </h2>
        <span
          style={{ zIndex: 100001 }}
          className={`t-label relative mt-8 inline-flex items-center gap-3 rounded-full border border-black/10 bg-white/80 px-5 py-2.5 text-cocoa-600 shadow-soft backdrop-blur transition-all duration-700 ${
            active ? 'translate-y-3 opacity-0' : 'opacity-100'
          }`}
        >
          <span className="trail-hand inline-block text-base leading-none">{fine ? '↔' : '☝'}</span>
          {fine ? 'move your cursor' : 'touch & drag'}
        </span>
      </div>
    </section>
  );
}


/* ════════════════════════════════════════════════════════════════════════
   Album on the home page: the book rises from lying flat on a table as the
   section scrolls in, opens its cover by itself, and loose prints drift
   around it (desktop). Pages turn by scrolling / swiping over the album.
   ════════════════════════════════════════════════════════════════════════ */
const LOOSE = [
  { id: 'silhouette-bw', cls: 'left-[3%] top-[8%] w-44 -rotate-[9deg]', speed: -60 },
  { id: 'twins-peacock', cls: 'right-[4%] top-[18%] w-52 rotate-[7deg]', speed: -110 },
  { id: 'one-crawl', cls: 'bottom-[10%] left-[6%] w-40 rotate-[5deg]', speed: -150 },
];

export function AlbumShowcase({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [motion] = useState(() => !reducedMotion());

  useLayoutEffect(() => {
    if (!motion || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.alb-rise',
        { rotateX: 32, y: 140, scale: 0.9, transformOrigin: '50% 100%' },
        { rotateX: 0, y: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 25%', scrub: 0.8 } },
      );
      gsap.utils.toArray<HTMLElement>('.alb-loose').forEach((el) => {
        gsap.fromTo(el, { y: 0 }, { y: Number(el.dataset.speed), ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, root);
    return () => ctx.revert();
  }, [motion]);

  return (
    <div ref={root} className="relative" style={{ perspective: '1600px' }}>
      {/* Soft spotlight on the "table" */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-[70%] w-[80%] -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(220,195,152,.28),transparent)] blur-2xl" />
      {LOOSE.map((l) => (
        <figure key={l.id} aria-hidden data-speed={l.speed} className={`alb-loose pointer-events-none absolute z-0 hidden bg-white p-2 pb-7 shadow-lift xl:block ${l.cls}`}>
          <img src={FEATURE.byId(l.id)} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        </figure>
      ))}
      <div className="alb-rise relative z-10 will-change-transform">
        <Album photos={photos} chapters={false} onOpen={onOpen} autoOpen className="bg-transparent py-6 md:py-8" />
      </div>
    </div>
  );
}
