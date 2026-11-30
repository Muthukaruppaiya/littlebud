import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Baby, Cake, ChevronLeft, ChevronRight, Clock, HeartHandshake, Maximize2, Plus, Quote, ShoppingBag, Sparkles, Users } from 'lucide-react';
import type { Photo, Session } from '../types';
import type { Reel } from '../data/reels';
import { img, srcSet } from '../data/photos';
import { FAQS, TESTIMONIALS } from '../data/content';
import { SITE, waLink } from '../data/site';
import { BudMark, InstagramIcon, WhatsAppIcon, Star } from './Icons';
import { Reveal } from './ui';
import { Visual } from './Visual';
import { useCountUp, useTilt } from '../hooks/useMotion';

/* ---------- Session icon ---------- */
const ICONS = { baby: Baby, heart: HeartHandshake, cake: Cake, users: Users, sparkles: Sparkles };
export function SessionIcon({ name, className }: { name: Session['icon']; className?: string }) {
  const I = ICONS[name];
  return <I className={className} />;
}

/* ---------- Session card (tilts toward the pointer) ---------- */
export function SessionCard({ s, i }: { s: Session; i: number }) {
  const ref = useTilt<HTMLAnchorElement>(6);
  return (
    <Reveal delay={i * 90} className="h-full">
      <Link
        ref={ref}
        to={`/sessions#${s.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-cream-200 p-3 shadow-soft ring-1 ring-black/[0.06] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-lift"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
          <Visual
            src={s.image}
            alt={`${s.short} at ${SITE.name}, ${SITE.city}`}
            emoji={s.emoji}
            className="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-transparent to-transparent" />
          <span className={`absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-full ${s.tint.bg} ${s.tint.text} shadow-md`}>
            <SessionIcon name={s.icon} className="h-5 w-5" />
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-ink-900/55 ring-1 ring-white/15 text-ivory-50 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur">
            {s.idealAge}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <h3 className="text-2xl font-medium">{s.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cocoa-500">{s.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-gold-600">
            Explore session
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

/* ---------- Masonry gallery ---------- */
export function GalleryGrid({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
      {photos.map((p, i) => (
        <figure
          key={p.id}
          className="img-curtain group relative break-inside-avoid overflow-hidden rounded-4xl bg-cream-200"
          style={{ '--d': `${(i % 3) * 120}ms` } as CSSProperties}
        >
          <button type="button" onClick={() => onOpen(i)} className="block w-full text-left" aria-label={`Open photo: ${p.alt}`}>
            <img
              src={img(p.src, 900)}
              srcSet={srcSet(p.src)}
              sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
              alt={p.alt}
              loading="lazy"
              decoding="async"
              className={`w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06] ${
                p.shape === 'portrait' ? 'aspect-[4/5]' : p.shape === 'landscape' ? 'aspect-[4/3]' : 'aspect-square'
              }`}
            />
            <figcaption className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink-900/70 via-ink-900/0 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                <span className="block font-display text-2xl italic text-white">{p.caption}</span>
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-900/55 text-ivory-50 ring-1 ring-white/20 backdrop-blur">
                <Maximize2 className="h-4 w-4" />
              </span>
            </figcaption>
          </button>
        </figure>
      ))}
    </div>
  );
}

/* ---------- Animated stat ---------- */
export function Stat({ end, suffix = '', decimals = 0, label }: { end: number; suffix?: string; decimals?: number; label: string }) {
  const { ref, val } = useCountUp(end);
  return (
    <div className="text-center">
      <p className="font-display text-5xl font-medium text-cocoa-800 md:text-6xl">
        <span ref={ref}>{val.toFixed(decimals)}</span>
        <span className="text-gold-500">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium uppercase tracking-[.16em] text-cocoa-400">{label}</p>
    </div>
  );
}

/* ---------- Testimonials slider ---------- */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = TESTIMONIALS.length;

  useEffect(() => {
    if (paused || n < 2) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 6500);
    return () => clearInterval(t);
  }, [paused, n]);

  if (!n) return null;
  return (
    <div
      className="relative mx-auto max-w-4xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Quote className="absolute -left-2 -top-8 h-20 w-20 text-gold-400/20 sm:-left-10" aria-hidden />
      <div className="relative grid" aria-live="polite">
        {TESTIMONIALS.map((t, k) => (
          <figure
            key={t.id}
            aria-hidden={k !== i}
            className={`col-start-1 row-start-1 text-center transition-all duration-700 ${
              k === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
            }`}
          >
            <div className="mb-6 flex justify-center gap-1 text-gold-400">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-5 w-5" />
              ))}
            </div>
            <blockquote className="font-display text-2xl font-light leading-snug text-cocoa-700 sm:text-3xl md:text-[2.15rem]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <span className="font-medium text-cocoa-700">{t.name}</span>
              <span className="text-cocoa-400"> · {t.session}</span>
              {t.sample && (
                <span className="ml-2 rounded-full bg-gold-100 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wider text-gold-500">
                  sample — replace
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous review"
          onClick={() => setI((i - 1 + n) % n)}
          className="grid h-11 w-11 place-items-center rounded-full bg-cream-200 text-cocoa-600 shadow-soft transition hover:-translate-x-0.5 hover:text-gold-500"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((t, k) => (
            <button
              key={t.id}
              type="button"
              aria-label={`Show review ${k + 1}`}
              onClick={() => setI(k)}
              className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-gold-400' : 'w-2.5 bg-cocoa-300/40 hover:bg-cocoa-300'}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => setI((i + 1) % n)}
          className="grid h-11 w-11 place-items-center rounded-full bg-cream-200 text-cocoa-600 shadow-soft transition hover:translate-x-0.5 hover:text-gold-500"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

/* ---------- FAQ accordion (smooth height via grid rows) ---------- */
export function FaqList({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  const list = limit ? FAQS.slice(0, limit) : FAQS;
  return (
    <div className="space-y-3">
      {list.map((f, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={f.q} delay={i * 60} className={`overflow-hidden rounded-3xl bg-cream-200 ring-1 transition-all duration-300 ${isOpen ? 'shadow-soft ring-gold-200' : 'ring-black/[0.06]'}`}>
            <h3 className="font-sans">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-medium text-cocoa-700 transition hover:text-gold-600"
              >
                {f.q}
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-gold-500 text-ink-900' : 'bg-gold-100 text-gold-600'
                  }`}
                >
                  <Plus className="h-5 w-5" />
                </span>
              </button>
            </h3>
            <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-6 pb-6 leading-relaxed text-cocoa-500">{f.a}</p>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

export const faqJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

/* ---------- Closing call-to-action banner ---------- */
export function CtaBanner({ image }: { image: string }) {
  return (
    <section className="container-x section">
      <Reveal dir="zoom" className="lux-border relative overflow-hidden rounded-[2rem] bg-ink-900 px-6 py-20 text-center sm:px-12 md:py-28">
        <img src={img(image, 1600)} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/60 to-ink-900/90" />
        <div aria-hidden className="absolute inset-4 rounded-[1.5rem] border border-gold-400/30 sm:inset-6" />
        <div className="relative mx-auto max-w-2xl">
          <p className="font-hand text-2xl text-gold-300">they grow up so fast…</p>
          <h2 className="mt-3 text-4xl font-light leading-tight text-ivory-50 sm:text-5xl md:text-6xl">
            Book your little one’s <em className="text-gold-300">session today</em>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-lg font-light text-ivory-200/85">
            Newborn dates fill up months ahead. Message us with your due date or baby’s age and we’ll hold a spot for you.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-primary">
              <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
            </a>
            <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn border border-white/25 text-ivory-50 hover:border-gold-300 hover:text-gold-300">
              <ShoppingBag className="h-4 w-4" /> View packages & prices
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Instagram feed: Instagram-gradient card, follow button, reel strip ---------- */
const IG_GRADIENT = 'linear-gradient(160deg, #4F5BD5 0%, #7B3FD0 28%, #962FBF 45%, #D62976 72%, #FA7E1E 100%)';

/** Muted looping video that only plays while it is on screen */
function ReelVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster || undefined}
      muted
      loop
      playsInline
      preload={poster ? 'none' : 'metadata'}
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
    />
  );
}

export function InstagramFeed({ reels }: { reels: Reel[] }) {
  const handle = SITE.instagramHandle.replace('@', '');
  const strip = useRef<HTMLDivElement>(null);
  const nudge = (dir: 1 | -1) => strip.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  const arrow = 'grid h-11 w-11 place-items-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur transition hover:bg-white hover:text-[#962FBF]';

  return (
    <section className="container-x section">
      <Reveal
        dir="zoom"
        className="relative overflow-hidden rounded-[2rem] px-5 py-10 shadow-lift sm:px-10 sm:py-14 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-12 lg:p-16"
        style={{ background: IG_GRADIENT }}
      >
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#FEDA75]/20 blur-3xl" />

        <div className="relative">
          {/* Profile row, Instagram-style */}
          <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="group inline-flex items-center gap-3">
            <span className="grid h-14 w-14 place-items-center rounded-full p-[2.5px]" style={{ background: 'linear-gradient(45deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)' }}>
              <span className="grid h-full w-full place-items-center rounded-full bg-cream-50">
                <BudMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-12" />
              </span>
            </span>
            <span className="text-left leading-tight">
              <span className="block text-sm font-semibold text-white">{handle}</span>
              <span className="block text-xs text-white/80">{SITE.instagramFollowers} followers · {SITE.city}</span>
            </span>
          </a>

          <h2 className="mt-7 text-[2.5rem] font-light leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            Join our <em className="text-[#FFD9A8]">Instagram</em> family.
          </h2>
          <p className="mt-4 max-w-sm text-white/90">Little moments, every week. Tap a reel to watch it.</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener"
              className="btn bg-white !px-7 !font-semibold text-ink-900 shadow-[0_18px_40px_-16px_rgba(0,0,0,.5)] hover:bg-ivory-100"
            >
              <InstagramIcon className="h-4 w-4 text-[#D62976]" /> Follow us <ArrowUpRight className="h-4 w-4" />
            </a>
            <div className="hidden gap-2 lg:flex">
              <button type="button" aria-label="Previous reels" onClick={() => nudge(-1)} className={arrow}>
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button type="button" aria-label="Next reels" onClick={() => nudge(1)} className={arrow}>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div ref={strip} className="no-scrollbar relative -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-10 sm:px-10 lg:mx-0 lg:mt-0 lg:px-0">
          {reels.map((r, i) => {
            return (
              <a
                key={r.id}
                href={r.instagram ?? SITE.instagramUrl}
                target="_blank"
                rel="noopener"
                data-cursor="Watch"
                aria-label={`${r.caption} on Instagram`}
                className="group relative aspect-[9/16] w-[62vw] max-w-[15rem] shrink-0 snap-start overflow-hidden rounded-[1.6rem] bg-black/20 ring-2 ring-white/60 transition-transform duration-500 hover:-translate-y-1 sm:w-60"
              >
                {r.video ? (
                  <ReelVideo src={r.video} poster={r.poster} />
                ) : (
                  <img
                    src={img(r.poster, 600)}
                    alt=""
                    loading="lazy"
                    className="reel-pan absolute inset-0 h-full w-full object-cover"
                    style={{ animationDelay: `${-i * 2.3}s`, animationDirection: i % 2 ? 'alternate-reverse' : 'alternate' }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/65" />
                <span aria-hidden className="absolute inset-x-3 top-2 h-[2px] overflow-hidden rounded-full bg-white/30">
                  <span className="reel-progress block h-full origin-left bg-white" style={{ animationDelay: `${-i * 1.7}s` }} />
                </span>
                <div className="absolute left-3 right-3 top-5 flex items-center gap-2">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full p-[2px]" style={{ background: IG_GRADIENT }}>
                    <span className="grid h-full w-full place-items-center rounded-full bg-black/70">
                      <InstagramIcon className="h-3.5 w-3.5 text-white" />
                    </span>
                  </span>
                  <span className="truncate text-xs font-semibold text-white">{handle}</span>
                </div>
                <span className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur" aria-hidden>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FA7E1E]" /> Playing
                </span>
                <p className="absolute bottom-4 left-4 right-24 font-hand text-2xl leading-tight text-white">{r.caption}</p>
              </a>
            );
          })}
          {/* End card */}
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener"
            className="group grid aspect-[9/16] w-[62vw] max-w-[15rem] shrink-0 snap-start place-items-center rounded-[1.6rem] border-2 border-dashed border-white/50 bg-white/10 text-center text-white backdrop-blur transition hover:bg-white/20 sm:w-60"
          >
            <span>
              <InstagramIcon className="mx-auto h-10 w-10 transition-transform duration-500 group-hover:scale-110" />
              <span className="mt-4 block font-hand text-2xl">See all reels</span>
              <span className="mt-1 block text-xs text-white/80">{SITE.instagramHandle}</span>
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Small meta pill ---------- */
export function Meta({ icon: I = Clock, children }: { icon?: typeof Clock; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-cream-200 px-4 py-2 text-sm font-medium text-cocoa-600 ring-1 ring-black/[0.06]">
      <I className="h-4 w-4 text-gold-500" />
      {children}
    </span>
  );
}
