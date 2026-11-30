import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal } from '../components/ui';
import { CtaBanner, GalleryGrid } from '../components/sections';
import { LightboxModal } from '../components/LightboxModal';
import { InstagramIcon } from '../components/Icons';
import { CATEGORIES, FEATURE, PHOTOS, img } from '../data/photos';
import { SITE } from '../data/site';
import type { PhotoCategory } from '../types';

export function Portfolio() {
  const [params, setParams] = useSearchParams();
  const cat = (params.get('cat') as PhotoCategory | 'all' | null) ?? 'all';
  const [lb, setLb] = useState<number | null>(null);

  const list = useMemo(() => (cat === 'all' ? PHOTOS : PHOTOS.filter((p) => p.category === cat)), [cat]);
  const count = (id: string) => (id === 'all' ? PHOTOS.length : PHOTOS.filter((p) => p.category === id).length);

  // Sliding pill behind the active filter
  const bar = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  useLayoutEffect(() => {
    const measure = () => {
      const el = bar.current?.querySelector<HTMLButtonElement>(`[data-id="${cat}"]`);
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [cat]);

  const select = (id: string) => {
    setParams(id === 'all' ? {} : { cat: id }, { replace: true });
    setLb(null);
  };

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

      <section className="container-x pb-20">
        {/* Filters */}
        <Reveal className="sticky top-20 z-30 -mx-5 mb-10 overflow-x-auto px-5 py-2 no-scrollbar sm:mx-0 sm:px-0">
          <div ref={bar} role="tablist" aria-label="Filter photos" className="relative mx-auto flex w-max gap-1 rounded-full bg-cream-200/80 p-1.5 shadow-soft ring-1 ring-white/10 backdrop-blur">
            <span
              aria-hidden
              className="absolute top-1.5 h-[calc(100%-12px)] rounded-full bg-gold-500 shadow-md transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
              style={{ left: pill.left, width: pill.width }}
            />
            {CATEGORIES.filter((c) => count(c.id) > 0).map((c) => (
              <button
                key={c.id}
                data-id={c.id}
                role="tab"
                aria-selected={cat === c.id}
                onClick={() => select(c.id)}
                className={`relative z-10 flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 sm:px-5 ${
                  cat === c.id ? 'text-ink-900' : 'text-cocoa-600 hover:text-gold-600'
                }`}
              >
                {c.label}
                <span className={`rounded-full px-2 py-0.5 text-[11px] ${cat === c.id ? 'bg-ink-900/15' : 'bg-cream-200'}`}>{count(c.id)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        {list.length ? (
          <div key={cat}>
            <GalleryGrid photos={list} onOpen={setLb} />
          </div>
        ) : (
          <div className="mx-auto max-w-md rounded-4xl bg-cream-200 p-10 text-center shadow-soft">
            <p className="font-hand text-3xl text-gold-500">fresh photos coming soon!</p>
            <p className="mt-2 text-cocoa-500">Meanwhile, see our latest work on Instagram.</p>
            <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="btn-primary mt-6">
              <InstagramIcon className="h-4 w-4" /> {SITE.instagramHandle}
            </a>
          </div>
        )}

        <Reveal className="mt-16 text-center">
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
