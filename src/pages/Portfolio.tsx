import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal } from '../components/ui';
import { CtaBanner, GalleryGrid } from '../components/sections';
import { LightboxModal } from '../components/LightboxModal';
import { Album } from '../components/Album';
import { BookOpen, LayoutGrid } from 'lucide-react';
import { reducedMotion } from '../lib/smooth';
import { InstagramIcon } from '../components/Icons';
import { CATEGORIES, FEATURE, PHOTOS, img } from '../data/photos';
import { SITE } from '../data/site';
import type { PhotoCategory } from '../types';

export function Portfolio() {
  const [params, setParams] = useSearchParams();
  const cat = (params.get('cat') as PhotoCategory | 'all' | null) ?? 'all';
  const [lb, setLb] = useState<number | null>(null);
  // Album (page-turning book) is the default; the grid stays one tap away
  const [canAlbum] = useState(() => !reducedMotion());
  const view = canAlbum && params.get('view') !== 'grid' ? 'album' : 'grid';

  const list = useMemo(() => (cat === 'all' ? PHOTOS : PHOTOS.filter((p) => p.category === cat)), [cat]);
  const count = (id: string) => (id === 'all' ? PHOTOS.length : PHOTOS.filter((p) => p.category === id).length);

  // Sliding gold underline under the active filter
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const el = bar.current?.querySelector<HTMLButtonElement>(`[data-id="${cat}"]`);
      if (!el) return;
      setPill({ left: el.offsetLeft, width: el.offsetWidth });
      // Keep the selected tab visible when the row scrolls sideways on phones
      const sc = bar.current!;
      if (el.offsetLeft < sc.scrollLeft || el.offsetLeft + el.offsetWidth > sc.scrollLeft + sc.clientWidth)
        sc.scrollTo({ left: el.offsetLeft - 16, behavior: 'smooth' });
    };
    measure();
    // Re-measure once the serif font has loaded (it changes the tab widths)
    document.fonts?.ready.then(measure);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [cat]);

  const update = (next: { cat?: string; view?: string }) => {
    const c = next.cat ?? cat;
    const v = next.view ?? view;
    const q: Record<string, string> = {};
    if (c !== 'all') q.cat = c;
    if (v === 'grid') q.view = 'grid';
    setParams(q, { replace: true });
    setLb(null);
  };
  const select = (id: string) => update({ cat: id });

  return (
    <>
      <Seo
        title="Baby Photography Gallery — Newborn, Maternity & Cake Smash"
        description="Browse newborn, maternity, cake smash, baby milestone and family photos by The Little Bud Photography, Theni. Find inspiration for your baby’s photoshoot."
        image={img(FEATURE.hero, 1200)}
        jsonLd={[
          breadcrumb([{ name: 'Gallery', path: '/gallery' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'ImageGallery',
            name: `${SITE.name} gallery`,
            image: PHOTOS.map((p) => ({ '@type': 'ImageObject', contentUrl: img(p.src, 1200), description: p.alt })),
          },
        ]}
      />

      <PageHero
        crumb="Gallery"
        eyebrow="Portfolio"
        title="A gallery of"
        accent="tiny wonders"
        text="Sleepy newborns, glowing mamas, cake-covered birthday babies and families full of love. Tap any photo to view it full-screen."
      />

      <section className="container-x">
        {/* Filters: serif tabs with a sliding gold underline, plus the Album / Grid switch */}
        <Reveal
          className={`${view === 'grid' ? 'sticky top-16 z-30 bg-cream-100/85 backdrop-blur-md' : ''} mb-12 flex flex-col-reverse items-stretch gap-5 py-3 md:flex-row md:items-end md:justify-between md:gap-10`}
        >
          <div className="relative min-w-0 flex-1">
            <div
              ref={bar}
              role="tablist"
              aria-label="Filter photos"
              className="no-scrollbar relative flex gap-7 overflow-x-auto border-b border-black/10 pr-6 pt-3 sm:gap-10 [mask-image:linear-gradient(90deg,#000_calc(100%-2.5rem),transparent)] md:[mask-image:none]"
            >
              {CATEGORIES.filter((c) => count(c.id) > 0).map((c) => {
                const active = cat === c.id;
                return (
                  <button
                    key={c.id}
                    data-id={c.id}
                    role="tab"
                    aria-selected={active}
                    onClick={() => select(c.id)}
                    className={`group relative flex shrink-0 items-start gap-1.5 whitespace-nowrap pb-4 pt-1 font-display text-[1.35rem] font-light leading-none transition-colors duration-500 sm:text-2xl ${
                      active ? 'italic text-cocoa-900' : 'text-cocoa-400 hover:text-cocoa-800'
                    }`}
                  >
                    {c.label}
                    <sup className={`t-label !text-[9px] !tracking-[0.15em] transition-colors duration-500 ${active ? 'text-gold-600' : 'text-cocoa-300 group-hover:text-cocoa-500'}`}>
                      {String(count(c.id)).padStart(2, '0')}
                    </sup>
                  </button>
                );
              })}
              <span
                aria-hidden
                className="absolute bottom-[-1px] h-[2px] rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-gold-400 transition-all duration-700 ease-[cubic-bezier(.2,.8,.2,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            </div>
          </div>

          {canAlbum && (
            <div role="group" aria-label="Choose view" className="flex shrink-0 self-end rounded-full border border-black/10 bg-white/70 p-1 shadow-[0_6px_20px_-14px_rgba(17,17,17,.4)] md:self-auto">
              {([['album', 'Album', BookOpen], ['grid', 'Grid', LayoutGrid]] as const).map(([v, labelText, Icon]) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={view === v}
                  onClick={() => update({ view: v })}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 t-label !text-[10px] transition-all duration-500 ${
                    view === v ? 'bg-ink-900 text-ivory-50 shadow-[0_6px_14px_-6px_rgba(17,17,17,.6)]' : 'text-cocoa-400 hover:text-cocoa-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" /> {labelText}
                </button>
              ))}
            </div>
          )}
        </Reveal>

        {list.length === 0 ? (
          <div className="mx-auto max-w-md rounded-4xl bg-cream-200 p-10 text-center shadow-soft">
            <p className="t-script text-gold-500">fresh photos coming soon!</p>
            <p className="mt-2 text-cocoa-500">Meanwhile, see our latest work on Instagram.</p>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="btn-primary mt-6">
              <InstagramIcon className="h-4 w-4" /> {SITE.instagramHandle}
            </a>
          </div>
        ) : (
          view === 'grid' && (
            <div key={cat}>
              <GalleryGrid photos={list} onOpen={setLb} />
            </div>
          )
        )}
      </section>

      {/* Page-turning photo album */}
      {view === 'album' && list.length > 0 && <Album key={cat} photos={list} chapters={cat === 'all'} onOpen={setLb} />}

      <section className="container-x pb-20 pt-16">
        <Reveal className="text-center">
          <p className="text-cocoa-500">Want to see more? We post new sessions every week.</p>
          <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="btn-ghost mt-4">
            <InstagramIcon className="h-5 w-5" /> More on Instagram
          </a>
        </Reveal>
      </section>

      <LightboxModal photos={list} index={lb} onChange={setLb} />
      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

export default Portfolio;
