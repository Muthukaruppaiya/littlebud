import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { gsap, ScrollTrigger, reducedMotion } from '../../lib/smooth';
import type { Photo } from '../../types';
import { CATALOGUE, CATALOGUE_URL, catalogueEnquiry } from '../../data/catalogue';
import { SESSIONS } from '../../data/sessions';
import { waLink } from '../../data/site';
import { Visual } from '../Visual';
import { Star, WhatsAppIcon } from '../Icons';

/* ════════════════════════════════════════════════════════════════════════
   Scroll-lit paragraph: words go from faint to full as you scroll past.
   Tokens like {img:src} drop a small rounded photo into the sentence.
   ════════════════════════════════════════════════════════════════════════ */
export function ScrollText({ text, className = '' }: { text: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.word',
        { opacity: 0.12 },
        { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 80%', end: 'bottom 45%', scrub: true } },
      );
      gsap.from('.inline-pic', { scale: 0, rotate: -20, stagger: 0.2, ease: 'back.out(2)', scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom 60%', scrub: true } });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <p ref={root} className={className}>
      {text.split(' ').map((tok, i) => {
        const m = tok.match(/^\{img:(.+)\}$/);
        if (m)
          return (
            <Fragment key={i}>
              <span className="inline-pic mx-1 inline-block h-[0.8em] w-[1.6em] overflow-hidden rounded-full align-[-0.05em] shadow-soft">
                <img src={m[1]} alt="" className="h-full w-full object-cover" />
              </span>{' '}
            </Fragment>
          );
        const accent = tok.startsWith('*');
        return (
          <Fragment key={i}>
            <span className={`word ${accent ? 'italic text-blush-500' : ''}`}>{accent ? tok.slice(1) : tok}</span>{' '}
          </Fragment>
        );
      })}
    </p>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Pinned horizontal gallery: vertical scroll moves the photo track sideways.
   ════════════════════════════════════════════════════════════════════════ */
export function HorizontalGallery({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [motion] = useState(() => !reducedMotion());

  useLayoutEffect(() => {
    if (!motion || !root.current || !track.current) return;
    const ctx = gsap.context(() => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (st) => bar.current && (bar.current.style.transform = `scaleX(${st.progress})`),
        },
      });
      // Inner parallax on every photo while the track moves
      gsap.utils.toArray<HTMLElement>('.hg-img').forEach((img) => {
        gsap.fromTo(img, { xPercent: -10 }, { xPercent: 10, ease: 'none', scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>('.hg-cap').forEach((cap) => {
        gsap.from(cap, { y: 40, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: cap, containerAnimation: tween, start: 'left 85%', toggleActions: 'play none none reverse' } });
      });
    }, root);
    return () => ctx.revert();
  }, [motion]);

  const sizes = ['h-[62svh] w-[78vw] sm:w-[34vw]', 'h-[48svh] w-[70vw] sm:w-[40vw] self-end', 'h-[56svh] w-[72vw] sm:w-[28vw]', 'h-[66svh] w-[80vw] sm:w-[44vw] self-start'];

  return (
    <section ref={root} className="relative overflow-hidden bg-cocoa-800 text-cream-100" aria-label="Selected work">
      <div
        ref={track}
        className={`flex h-[100svh] items-center gap-6 px-[6vw] sm:gap-10 ${motion ? 'w-max' : 'no-scrollbar overflow-x-auto'}`}
      >
        {/* Intro panel */}
        <div className="flex w-[82vw] shrink-0 flex-col justify-center sm:w-[38vw]">
          <p className="eyebrow !text-blush-300">
            <Star className="h-3.5 w-3.5" /> Selected work
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.95] text-cream-50">
            Little stories, <em className="text-blush-300">told softly.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg text-cream-300/80">Keep scrolling — every frame is a real session from our {`Theni`} studio.</p>
          <span className="mt-8 hidden items-center gap-3 text-sm font-bold text-cream-300 sm:flex">
            <span className="h-px w-16 bg-cream-300/50" /> drag on with your scroll
          </span>
        </div>

        {photos.map((p, i) => (
          <figure key={p.id} className={`relative flex shrink-0 flex-col ${sizes[i % sizes.length]}`}>
            <button
              type="button"
              onClick={() => onOpen(i)}
              data-cursor="View"
              aria-label={`Open photo: ${p.alt}`}
              className="group relative min-h-0 flex-1 overflow-hidden rounded-[2rem]"
            >
              <img src={p.src} alt={p.alt} loading="lazy" className="hg-img absolute inset-0 h-full w-[120%] max-w-none object-cover transition-[filter] duration-700 -left-[10%] group-hover:brightness-110" />
            </button>
            <figcaption className="hg-cap mt-4 flex items-baseline justify-between gap-4">
              <span className="font-display text-2xl italic text-cream-50">{p.caption}</span>
              <span className="font-display text-sm tabular-nums text-cream-300/60">{String(i + 1).padStart(2, '0')}</span>
            </figcaption>
          </figure>
        ))}

        {/* Outro panel */}
        <div className="flex w-[70vw] shrink-0 flex-col items-start justify-center sm:w-[30vw]">
          <p className="font-hand text-3xl text-blush-300">want to see more?</p>
          <Link to="/gallery" className="group mt-4 font-display text-5xl leading-tight text-cream-50 sm:text-6xl">
            Full gallery <ArrowUpRight className="inline h-10 w-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

      {motion && (
        <div className="absolute inset-x-[6vw] bottom-8 h-[2px] bg-cream-100/15">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-blush-300" />
        </div>
      )}
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Catalogue list: giant rows, a photo follows the cursor on hover (desktop).
   ════════════════════════════════════════════════════════════════════════ */
export function CatalogueList() {
  const root = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const pv = preview.current;
    if (!el || !pv || !window.matchMedia('(hover: hover)').matches) return;
    const xTo = gsap.quickTo(pv, 'x', { duration: 0.6, ease: 'power3' });
    const yTo = gsap.quickTo(pv, 'y', { duration: 0.6, ease: 'power3' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      xTo(e.clientX - r.left);
      yTo(e.clientY - r.top);
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);

  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.cat-row', { y: 60, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  const cur = active !== null ? CATALOGUE[active] : null;

  return (
    <div ref={root} className="relative" onPointerLeave={() => setActive(null)}>
      {/* floating preview */}
      <div
        ref={preview}
        aria-hidden
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden h-72 w-56 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.75rem] shadow-lift transition-[opacity,transform] duration-500 md:block ${
          cur ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
        style={{ rotate: '-4deg' }}
      >
        {cur && <Visual key={cur.id} src={cur.image} alt="" emoji={cur.art.emoji} from={cur.art.from} to={cur.art.to} className="animate-zoom-in" />}
      </div>

      <ul className="border-t border-cocoa-700/10">
        {CATALOGUE.map((c, i) => (
          <li key={c.id} className="cat-row">
            <a
              href={catalogueEnquiry(c.title)}
              target="_blank"
              rel="noopener"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              data-cursor="Enquire"
              className="group relative flex items-center gap-4 overflow-hidden border-b border-cocoa-700/10 py-5 sm:gap-8 sm:py-7"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-blush-100 transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:scale-y-100" />
              <span className="relative w-8 font-display text-sm tabular-nums text-cocoa-400 sm:w-12">{String(i + 1).padStart(2, '0')}</span>
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl md:hidden">
                <Visual src={c.image} alt="" emoji={c.art.emoji} from={c.art.from} to={c.art.to} className="[&_span]:!text-3xl" />
              </span>
              <span className="relative flex-1">
                <span className="block font-display text-3xl leading-none text-cocoa-800 transition-transform duration-500 group-hover:translate-x-3 sm:text-5xl lg:text-6xl">
                  {c.title}
                </span>
                <span className="mt-2 block text-sm text-cocoa-500 sm:text-base">{c.note}</span>
              </span>
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cocoa-700/15 text-cocoa-600 transition-all duration-500 group-hover:rotate-45 group-hover:border-blush-500 group-hover:bg-blush-500 group-hover:text-white sm:h-14 sm:w-14">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={CATALOGUE_URL} target="_blank" rel="noopener" className="btn-wa">
          <ShoppingBag className="h-4 w-4" /> Open WhatsApp catalogue
        </a>
        <Link to="/catalogue" className="btn-ghost group">
          Browse collections <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Stacking session cards: each card sticks, the one beneath shrinks back.
   ════════════════════════════════════════════════════════════════════════ */
export function StackedSessions() {
  const root = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        gsap.to(card.querySelector('.stack-inner'), {
          scale: 0.9 + i * 0.015,
          filter: 'brightness(0.86)',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 18%', scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      {SESSIONS.map((s, i) => (
        <div key={s.id} className="stack-card sticky pb-6" style={{ top: `calc(12vh + ${i * 18}px)` }}>
          <article className="stack-inner grid origin-top overflow-hidden rounded-[2.25rem] bg-white shadow-lift ring-1 ring-cocoa-700/5 md:min-h-[64vh] md:grid-cols-2">
            <div className="group relative h-64 overflow-hidden sm:h-80 md:h-auto">
              <Visual src={s.image} alt={`${s.short} — The Little Bud Photography`} emoji={s.emoji} label={s.image ? undefined : 'photos coming soon'} className="transition-transform duration-[1.2s] group-hover:scale-105" />
              <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold text-cocoa-700 backdrop-blur">{s.idealAge}</span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <span className="font-display text-6xl text-blush-200 sm:text-8xl">0{i + 1}</span>
              <h3 className="mt-2 font-display text-4xl font-medium sm:text-5xl">{s.short}</h3>
              <p className="mt-2 font-hand text-2xl text-blush-500">{s.tagline}</p>
              <p className="mt-4 leading-relaxed text-cocoa-500">{s.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.includes.slice(0, 3).map((x) => (
                  <li key={x} className="rounded-full bg-cream-200 px-3 py-1.5 text-xs font-bold text-cocoa-600">
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={waLink(`Hi Chandini! I'd like to book a ${s.short}. Could you share packages and dates?`)} target="_blank" rel="noopener" className="btn-primary !py-3">
                  <WhatsAppIcon className="h-4 w-4" /> Book
                </a>
                <Link to={`/sessions#${s.slug}`} className="btn-ghost !py-3">
                  Details
                </Link>
              </div>
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Marquee that speeds up / reverses with your scroll velocity.
   ════════════════════════════════════════════════════════════════════════ */
export function VelocityMarquee({ items, reverse = false, className = '' }: { items: string[]; reverse?: boolean; className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = track.current;
    if (!el || reducedMotion()) return;
    let x = 0;
    let boost = 0;
    let dir = reverse ? 1 : -1;
    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        boost = Math.min(Math.abs(self.getVelocity()) / 120, 18);
        dir = (self.direction === 1 ? -1 : 1) * (reverse ? -1 : 1);
      },
    });
    const tick = () => {
      const half = el.scrollWidth / 2;
      x += dir * (0.6 + boost);
      boost *= 0.92;
      if (x <= -half) x += half;
      if (x >= 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, [reverse]);

  const row = [...items, ...items, ...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <div ref={track} className="flex w-max items-center gap-8 will-change-transform">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-[clamp(3rem,8vw,8rem)] leading-none">
            <span className={i % 2 ? 'text-outline' : ''}>{t}</span>
            <Star className="h-8 w-8 text-blush-400 sm:h-12 sm:w-12" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Image that zooms/pans gently as it moves through the viewport.
   ════════════════════════════════════════════════════════════════════════ */
export function ParallaxImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion() || !wrap.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo('img', { yPercent: -12, scale: 1.2 }, { yPercent: 12, scale: 1.05, ease: 'none', scrollTrigger: { trigger: wrap.current, start: 'top bottom', end: 'bottom top', scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
    </div>
  );
}
