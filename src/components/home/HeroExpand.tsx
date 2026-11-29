import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, reducedMotion } from '../../lib/smooth';
import { FEATURE } from '../../data/photos';
import { SITE, waLink } from '../../data/site';
import { BudMark, Heart, Star, WhatsAppIcon } from '../Icons';

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Pinned hero: a small arched photo between two giant words grows to fill the
 * whole screen as you scroll, the words drift apart, then a caption appears.
 */
export function HeroExpand({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const m = media.current;
    if (!el || !m) return;

    // Arch size in the resting state
    const arch = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const w = vw < 640 ? vw * 0.62 : Math.min(vw * 0.26, 400);
      const h = vw < 640 ? vh * 0.46 : vh * 0.64;
      return { x: (vw - w) / 2, y: (vh - h) / 2 + (vw < 640 ? vh * 0.03 : vh * 0.04), w, h };
    };
    const paint = (t: number) => {
      const a = arch();
      const top = lerp(a.y, 0, t);
      const side = lerp(a.x, 0, t);
      const bottom = lerp(window.innerHeight - a.y - a.h, 0, t);
      const rTop = lerp(a.w / 2, 0, t);
      const rBot = lerp(28, 0, t);
      m.style.clipPath = `inset(${top}px ${side}px ${bottom}px ${side}px round ${rTop}px ${rTop}px ${rBot}px ${rBot}px)`;
    };
    paint(0);

    if (reducedMotion()) return;

    const state = { t: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: 'top top', end: '+=130%', scrub: 0.8, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
      });
      tl.to(state, { t: 1, ease: 'none', onUpdate: () => paint(state.t) }, 0)
        .to('.hero-img', { scale: 1, ease: 'none' }, 0)
        .to('.hero-left', { xPercent: -60, opacity: 0, ease: 'none' }, 0)
        .to('.hero-right', { xPercent: 60, opacity: 0, ease: 'none' }, 0)
        .to('.hero-fade', { opacity: 0, y: -30, ease: 'none', duration: 0.4 }, 0)
        .fromTo('.hero-caption', { opacity: 0, y: 60 }, { opacity: 1, y: 0, ease: 'power2.out', duration: 0.35 }, 0.65);
    }, el);

    const onResize = () => paint(state.t);
    window.addEventListener('resize', onResize);
    return () => {
      ctx.revert();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Entrance animation once the intro loader has finished
  useLayoutEffect(() => {
    if (!ready || reducedMotion() || !root.current) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .from('.hero-char', { yPercent: 115, rotate: 8, stagger: 0.04, duration: 1.1, ease: 'power4.out' })
        .from('.hero-media-wrap', { opacity: 0, scale: 0.85, duration: 1.2, ease: 'power3.out' }, 0.1)
        .from('.hero-pop', { opacity: 0, y: 20, stagger: 0.08, duration: 0.7, ease: 'power2.out' }, 0.5);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const chars = (w: string) =>
    w.split('').map((c, i) => (
      <span key={i} className="hero-char inline-block">
        {c}
      </span>
    ));

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-cream-100" aria-labelledby="hero-title">
      {/* Background */}
      <div aria-hidden className="hero-fade pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-10 h-[34rem] w-[34rem] animate-blob bg-blush-200/70 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] animate-blob bg-butter-200/70 blur-3xl [animation-delay:-6s]" />
        <Star className="absolute left-[18%] top-[22%] h-7 w-7 animate-float text-butter-300" />
        <Heart className="absolute bottom-[20%] right-[20%] h-6 w-6 animate-float-slow text-blush-300" />
      </div>

      {/* Giant words */}
      <h1 id="hero-title" className="pointer-events-none absolute inset-0 z-10 font-display font-medium text-cocoa-800">
        <span className="sr-only">The Little Bud Photography — newborn and baby photographer in {SITE.city}</span>
        <span aria-hidden className="hero-left line-mask absolute left-[4vw] top-[16svh] text-[clamp(4.2rem,15vw,15rem)] leading-[0.85] tracking-tight sm:top-1/2 sm:-translate-y-1/2">
          {chars('little')}
        </span>
        <span aria-hidden className="hero-right line-mask absolute bottom-[14svh] right-[4vw] text-[clamp(4.2rem,15vw,15rem)] italic leading-[0.85] tracking-tight text-blush-500 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2">
          {chars('bud')}
        </span>
      </h1>

      {/* Expanding photo */}
      <div className="hero-media-wrap absolute inset-0 z-20">
        <div ref={media} className="absolute inset-0 overflow-hidden will-change-[clip-path]" data-cursor="Scroll">
          <img
            src={FEATURE.hero}
            alt="Baby girl in a pink lace romper in a basket of peonies — The Little Bud Photography, Theni"
            fetchPriority="high"
            className="hero-img h-full w-full scale-[1.25] object-cover object-[50%_22%]"
          />
          <div className="hero-caption pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-cocoa-900/75 via-cocoa-900/10 to-transparent opacity-0">
            <div className="container-x pb-16 sm:pb-20">
              <p className="font-hand text-3xl text-butter-100">every tiny moment, forever</p>
              <p className="mt-2 max-w-3xl font-display text-4xl leading-[1.05] text-white sm:text-6xl lg:text-7xl">
                Celebrating childhood <em className="text-blush-200">in photographs.</em>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top / bottom chrome */}
      <div className="hero-fade absolute inset-x-0 bottom-0 z-30 pb-6 sm:pb-8">
        <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <p className="hero-pop hidden max-w-xs text-sm leading-relaxed text-cocoa-500 sm:block">
            <BudMark className="mb-2 h-7 w-7" />
            Baby-safe newborn, milestone, cake smash & family photography by <strong className="text-cocoa-700">{SITE.photographer}</strong>,{' '}
            {SITE.city}.
          </p>
          <div className="hero-pop flex gap-2 sm:gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-primary pointer-events-auto !px-5 !py-3 sm:!px-7">
              <WhatsAppIcon className="h-4 w-4" /> Book a shoot
            </a>
            <Link to="/catalogue" className="btn-ghost pointer-events-auto group !px-5 !py-3 sm:!px-7">
              Catalogue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <span className="hero-pop hidden items-center gap-2 text-xs font-extrabold uppercase tracking-[.25em] text-cocoa-400 sm:flex">
            Scroll <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
        </div>
      </div>
    </section>
  );
}
