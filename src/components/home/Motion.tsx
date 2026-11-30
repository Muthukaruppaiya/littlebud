import { Fragment, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { addStepScroll, gsap, reducedMotion } from '../../lib/smooth';
import type { Photo } from '../../types';
import { SESSIONS } from '../../data/sessions';
import { SITE, waLink } from '../../data/site';
import { Visual } from '../Visual';
import { SectionHeading } from '../ui';
import { WhatsAppIcon } from '../Icons';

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
            <span className={`word ${accent ? 'italic text-gold-500' : ''}`}>{accent ? tok.slice(1) : tok}</span>{' '}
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
    <section ref={root} className="relative overflow-hidden bg-cream-50 text-cocoa-700" aria-label="Selected work">
      <div
        ref={track}
        className={`flex h-[100svh] items-center gap-6 px-[6vw] sm:gap-10 ${motion ? 'w-max' : 'no-scrollbar overflow-x-auto'}`}
      >
        {/* Intro panel */}
        <div className="flex w-[82vw] shrink-0 flex-col justify-center sm:w-[38vw]">
          <p className="eyebrow !text-gold-600">
            <span aria-hidden className="h-px w-8 bg-current" /> Selected work
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.95] text-cocoa-900">
            Little stories, <em className="text-gold-600">told softly.</em>
          </h2>
          <p className="mt-6 max-w-md text-lg text-cocoa-500/80">Keep scrolling — every frame is a real session from our {SITE.city} studio.</p>
          <span className="mt-8 hidden items-center gap-3 text-sm font-medium text-cocoa-500 sm:flex">
            <span className="h-px w-16 bg-gold-400/50" /> drag on with your scroll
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
              <span className="font-display text-2xl italic text-cocoa-900">{p.caption}</span>
              <span className="font-display text-sm tabular-nums text-cocoa-500/60">{String(i + 1).padStart(2, '0')}</span>
            </figcaption>
          </figure>
        ))}

        {/* Outro panel */}
        <div className="flex w-[70vw] shrink-0 flex-col items-start justify-center sm:w-[30vw]">
          <p className="font-hand text-3xl text-gold-600">want to see more?</p>
          <Link to="/gallery" className="group mt-4 font-display text-5xl leading-tight text-cocoa-900 sm:text-6xl">
            Full gallery <ArrowUpRight className="inline h-10 w-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:translate-x-2" />
          </Link>
        </div>
      </div>

      {motion && (
        <div className="absolute inset-x-[6vw] bottom-8 h-[2px] bg-black/10">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-gold-500" />
        </div>
      )}
    </section>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   Pinned session stack: each scroll (or swipe) slides the next card up over
   the last one, which shrinks back. 5 sessions = 4 steps, then the page moves on.
   ════════════════════════════════════════════════════════════════════════ */
const PEEK = 14; // px of each earlier card left visible above the next

export function StackedSessions() {
  const root = useRef<HTMLElement>(null);
  const [motion] = useState(() => !reducedMotion());
  const n = SESSIONS.length;

  useLayoutEffect(() => {
    if (!motion || !root.current) return;
    let removeStep = () => {};
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.stack-card');
      const inners = cards.map((c) => c.querySelector('.stack-inner'));
      const shades = cards.map((c) => c.querySelector('.stack-shade'));
      // force3D keeps every card on its own GPU layer; dimming uses an overlay's opacity,
      // not a CSS filter, which Chrome re-rasterises (black flash) after each move
      gsap.set(cards.slice(1), { yPercent: 120, force3D: true });
      gsap.set(inners, { force3D: true });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${(n - 1) * window.innerHeight * 0.75}`,
          pin: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });
      cards.forEach((card, i) => {
        if (!i) return;
        tl.to(card, { yPercent: 0, force3D: true, duration: 1 }, i - 1);
        for (let k = 0; k < i; k++) {
          const depth = i - k;
          tl.to(inners[k], { scale: 1 - depth * 0.045, force3D: true, duration: 1 }, i - 1);
          tl.to(shades[k], { opacity: Math.min(depth * 0.08, 0.3), duration: 1 }, i - 1);
        }
      });
      removeStep = addStepScroll(
        tl.scrollTrigger!,
        cards.map((_, i) => i / (n - 1)),
        { glide: 0.95, touch: true },
      );
    }, root);
    return () => {
      removeStep();
      ctx.revert();
    };
  }, [motion, n]);

  return (
    <section
      ref={root}
      aria-label="Sessions"
      className={`lux-ambient relative bg-cream-100 ${
        motion ? 'flex h-[100svh] flex-col overflow-hidden pb-5 pt-20 sm:pb-8 sm:pt-24' : 'section'
      }`}
    >
      <div className="container-x">
        <SectionHeading eyebrow="Sessions" title="Made for" accent="every little stage" />
      </div>
      <div className={`container-x relative ${motion ? 'mt-6 min-h-0 flex-1 sm:mt-10' : 'mt-12'}`}>
        <div className={`relative mx-auto max-w-6xl ${motion ? 'h-full max-h-[42rem]' : 'space-y-6'}`}>
          {SESSIONS.map((s, i) => (
            <div
              key={s.id}
              className={`stack-card ${motion ? 'absolute inset-x-0 will-change-transform' : 'h-[80svh] max-h-[42rem]'}`}
              style={motion ? { top: i * PEEK, height: `calc(100% - ${(n - 1) * PEEK}px)`, zIndex: i } : undefined}
            >
              <article className="stack-inner relative grid h-full origin-top [backface-visibility:hidden] grid-rows-[36%_1fr] lux-frame overflow-hidden rounded-[2rem] bg-gradient-to-br from-white to-cream-200 shadow-lift md:grid-cols-2 md:grid-rows-1 md:rounded-[2.25rem]">
                <div className="group relative min-h-0 overflow-hidden">
                  <Visual eager src={s.image} alt={`${s.short} — The Little Bud Photography`} emoji={s.emoji} label={s.image ? undefined : 'photos coming soon'} className="transition-transform duration-[1.2s] group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-ink-900/55 ring-1 ring-white/15 text-ivory-50 px-3.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur">{s.idealAge}</span>
                  <span className="absolute bottom-3 right-4 font-display text-5xl text-white/85 drop-shadow md:hidden">0{i + 1}</span>
                </div>
                <div className="flex min-h-0 flex-col justify-center p-5 sm:p-10 lg:p-14">
                  <span className="text-outline hidden font-display text-8xl font-light italic md:block">0{i + 1}</span>
                  <h3 className="font-display text-3xl font-medium leading-tight sm:text-5xl md:mt-2">{s.short}</h3>
                  <p className="mt-1 font-hand text-xl text-gold-600 sm:mt-2 sm:text-2xl">{s.tagline}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-cocoa-500 sm:mt-4 sm:line-clamp-none sm:text-base [@media(max-height:700px)]:hidden">{s.description}</p>
                  <div className="mt-4 flex flex-wrap gap-3 sm:mt-7">
                    <a href={waLink(`Hi Chandini! I'd like to book a ${s.short}. Could you share packages and dates?`)} target="_blank" rel="noopener" className="btn-primary !py-2.5 sm:!py-3">
                      <WhatsAppIcon className="h-4 w-4" /> Book
                    </a>
                    <Link to={`/sessions#${s.slug}`} className="btn-ghost !py-2.5 sm:!py-3">
                      Details
                    </Link>
                  </div>
                </div>
                <div aria-hidden className="stack-shade pointer-events-none absolute inset-0 z-10 bg-ink-900 opacity-0" />
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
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
      gsap.fromTo(
        wrap.current,
        { clipPath: 'inset(100% 0% 0% 0% round 2rem)' },
        { clipPath: 'inset(0% 0% 0% 0% round 2rem)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: wrap.current, start: 'top 85%' } },
      );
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
