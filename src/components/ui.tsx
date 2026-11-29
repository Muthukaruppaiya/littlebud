import type { CSSProperties, ElementType, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Squiggle, Star, Heart, Cloud } from './Icons';

/* ---------- Reveal-on-scroll wrapper ---------- */
interface RevealProps {
  as?: ElementType;
  delay?: number;
  dir?: 'up' | 'left' | 'right' | 'zoom';
  className?: string;
  children: ReactNode;
  [key: string]: unknown;
}
export function Reveal({ as: Tag = 'div', delay = 0, dir = 'up', className = '', children, ...rest }: RevealProps) {
  return (
    <Tag className={`reveal ${className}`} data-dir={dir} style={{ '--d': `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  center = true,
  className = '',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
      <Reveal as="p" className="eyebrow">
        <Star className="h-3.5 w-3.5" /> {eyebrow}
      </Reveal>
      <Reveal as="h2" delay={80} className="mt-4 text-4xl font-medium leading-[1.08] sm:text-5xl">
        {title}{' '}
        {accent && (
          <span className="relative inline-block italic text-blush-500">
            {accent}
            <Squiggle className="absolute -bottom-2 left-0 h-3 w-full text-butter-300" />
          </span>
        )}
      </Reveal>
      {text && (
        <Reveal as="p" delay={160} className="mt-6 text-lg leading-relaxed text-cocoa-500">
          {text}
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Inner page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  accent,
  text,
  crumb,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text: string;
  crumb: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
      <Blobs />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1 text-sm font-semibold text-cocoa-400 animate-fade-in">
          <Link to="/" className="hover:text-blush-500">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-cocoa-600" aria-current="page">
            {crumb}
          </span>
        </nav>
        <p className="eyebrow animate-fade-in">
          <Star className="h-3.5 w-3.5" /> {eyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl text-5xl font-medium leading-[1.03] animate-fade-in [animation-delay:.1s] sm:text-6xl lg:text-7xl">
          {title}{' '}
          {accent && <span className="italic text-blush-500">{accent}</span>}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cocoa-500 animate-fade-in [animation-delay:.2s] md:text-xl">
          {text}
        </p>
        {children && <div className="mt-8 animate-fade-in [animation-delay:.3s]">{children}</div>}
      </div>
    </section>
  );
}

/* ---------- Soft animated background blobs + doodles ---------- */
export function Blobs({ variant = 'default' }: { variant?: 'default' | 'warm' }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
      <div className="absolute -right-24 -top-24 h-[28rem] w-[28rem] animate-blob bg-blush-200/60 blur-3xl" />
      <div className="absolute -left-32 top-40 h-[22rem] w-[22rem] animate-blob bg-butter-200/60 blur-3xl [animation-delay:-4s]" />
      {variant === 'default' && (
        <div className="absolute bottom-0 right-1/3 h-72 w-72 animate-blob bg-sage-200/60 blur-3xl [animation-delay:-8s]" />
      )}
      <Star className="absolute left-[8%] top-[30%] h-5 w-5 animate-float text-butter-300" />
      <Heart className="absolute right-[12%] top-[38%] h-5 w-5 animate-float-slow text-blush-300 [--r:-12deg]" />
      <Cloud className="absolute right-[24%] top-[18%] h-8 w-14 animate-float-slow text-white" />
    </div>
  );
}

/* ---------- Infinite marquee ---------- */
export function Marquee({ items, className = '' }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`group relative flex overflow-hidden ${className}`} aria-hidden>
      <div className="flex w-max shrink-0 animate-marquee items-center gap-10 pr-10 group-hover:[animation-play-state:paused]">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl italic md:text-5xl">
            {t}
            <Star className="h-6 w-6 not-italic text-butter-300" />
          </span>
        ))}
      </div>
    </div>
  );
}
