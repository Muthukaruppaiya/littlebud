import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Baby, Cake, ChevronLeft, ChevronRight, Clock, HeartHandshake, Maximize2, Plus, Quote, ShoppingBag, Sparkles, Users } from 'lucide-react';
import type { Photo, Session } from '../types';
import { img, srcSet } from '../data/photos';
import { FAQS, TESTIMONIALS } from '../data/content';
import { SITE, waLink } from '../data/site';
import { InstagramIcon, WhatsAppIcon, Star, Heart } from './Icons';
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
        className="group relative flex h-full flex-col overflow-hidden rounded-4xl bg-white p-3 shadow-soft ring-1 ring-cocoa-700/5 transition-[transform,box-shadow] duration-300 ease-out hover:shadow-lift"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem]">
          <Visual
            src={s.image}
            alt={`${s.short} at ${SITE.name}, ${SITE.city}`}
            emoji={s.emoji}
            className="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/60 via-transparent to-transparent" />
          <span className={`absolute left-3 top-3 grid h-11 w-11 place-items-center rounded-full ${s.tint.bg} ${s.tint.text} shadow-md`}>
            <SessionIcon name={s.icon} className="h-5 w-5" />
          </span>
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold text-cocoa-700 backdrop-blur">
            {s.idealAge}
          </span>
        </div>
        <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
          <h3 className="text-2xl font-medium">{s.name}</h3>
          <p className="mt-2 flex-1 text-[15px] leading-relaxed text-cocoa-500">{s.tagline}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-extrabold text-blush-500">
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
            <figcaption className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-cocoa-900/70 via-cocoa-900/0 to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <span className="translate-y-3 transition-transform duration-500 group-hover:translate-y-0">
                <span className="block font-display text-2xl italic text-white">{p.caption}</span>
              </span>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-cocoa-700">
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
        <span className="text-blush-500">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-bold uppercase tracking-[.16em] text-cocoa-400">{label}</p>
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
      <Quote className="absolute -left-2 -top-8 h-20 w-20 text-blush-200 sm:-left-10" aria-hidden />
      <div className="relative grid" aria-live="polite">
        {TESTIMONIALS.map((t, k) => (
          <figure
            key={t.id}
            aria-hidden={k !== i}
            className={`col-start-1 row-start-1 text-center transition-all duration-700 ${
              k === i ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
            }`}
          >
            <div className="mb-6 flex justify-center gap-1 text-butter-300">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="h-5 w-5" />
              ))}
            </div>
            <blockquote className="font-display text-2xl font-light leading-snug text-cocoa-700 sm:text-3xl md:text-[2.15rem]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <span className="font-extrabold text-cocoa-700">{t.name}</span>
              <span className="text-cocoa-400"> · {t.session}</span>
              {t.sample && (
                <span className="ml-2 rounded-full bg-butter-100 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#9a7414]">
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
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-cocoa-600 shadow-soft transition hover:-translate-x-0.5 hover:text-blush-500"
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
              className={`h-2.5 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-blush-400' : 'w-2.5 bg-cocoa-300/40 hover:bg-cocoa-300'}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next review"
          onClick={() => setI((i + 1) % n)}
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-cocoa-600 shadow-soft transition hover:translate-x-0.5 hover:text-blush-500"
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
          <Reveal key={f.q} delay={i * 60} className={`overflow-hidden rounded-3xl bg-white ring-1 transition-all duration-300 ${isOpen ? 'shadow-soft ring-blush-200' : 'ring-cocoa-700/5'}`}>
            <h3 className="font-sans">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-bold text-cocoa-700 transition hover:text-blush-600"
              >
                {f.q}
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-blush-500 text-white' : 'bg-blush-100 text-blush-600'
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
      <Reveal dir="zoom" className="relative overflow-hidden rounded-5xl bg-blush-500 px-6 py-16 text-center sm:px-12 md:py-24">
        <img src={img(image, 1600)} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-br from-blush-500/70 via-blush-400/60 to-blush-600/80" />
        <Heart className="absolute left-[8%] top-10 h-8 w-8 animate-float text-white/40" />
        <Star className="absolute bottom-12 right-[10%] h-10 w-10 animate-float-slow text-butter-200/70" />
        <div className="relative mx-auto max-w-2xl">
          <p className="font-hand text-3xl text-butter-100">they grow up so fast…</p>
          <h2 className="mt-3 text-4xl font-medium leading-tight text-white sm:text-5xl md:text-6xl">
            Book your little one’s session today
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-lg text-white/90">
            Newborn dates fill up months ahead. Message us with your due date or baby’s age and we’ll hold a spot for you.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={waLink()} target="_blank" rel="noopener" className="btn bg-white text-blush-600 shadow-lg hover:-translate-y-0.5 hover:bg-cream-50">
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Chat on WhatsApp
            </a>
            <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn border-2 border-white/60 text-white hover:-translate-y-0.5 hover:bg-white/10">
              <ShoppingBag className="h-4 w-4" /> View packages & prices
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Instagram strip ---------- */
export function InstagramStrip({ photos }: { photos: Photo[] }) {
  return (
    <section className="section overflow-hidden">
      <div className="container-x flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <Reveal>
          <p className="eyebrow">
            <InstagramIcon className="h-4 w-4" /> Follow the little moments
          </p>
          <h2 className="mt-3 text-4xl font-medium sm:text-5xl">
            Join <span className="italic text-blush-500">{SITE.instagramFollowers}</span> parents on Instagram
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="btn-ghost">
            <InstagramIcon className="h-5 w-5" /> {SITE.instagramHandle}
          </a>
        </Reveal>
      </div>
      <div className="no-scrollbar mt-12 flex snap-x gap-4 overflow-x-auto px-5 pb-4 sm:px-8">
        {photos.map((p, i) => (
          <Reveal key={p.id} delay={i * 70} className="shrink-0 snap-start">
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener"
              className="group relative block h-56 w-56 overflow-hidden rounded-4xl sm:h-64 sm:w-64"
              style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
              aria-label={`See more on Instagram: ${p.alt}`}
            >
              <img src={img(p.src, 520)} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-blush-500/0 text-white opacity-0 transition-all duration-500 group-hover:bg-blush-500/40 group-hover:opacity-100">
                <InstagramIcon className="h-9 w-9" />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Small meta pill ---------- */
export function Meta({ icon: I = Clock, children }: { icon?: typeof Clock; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-cocoa-600 ring-1 ring-cocoa-700/5">
      <I className="h-4 w-4 text-blush-500" />
      {children}
    </span>
  );
}
