import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { CtaBanner } from '../components/sections';
import { Visual } from '../components/Visual';
import { WhatsAppIcon } from '../components/Icons';
import { CATALOGUE, CATALOGUE_URL, catalogueEnquiry } from '../data/catalogue';
import { FEATURE } from '../data/photos';
import { SITE } from '../data/site';
import { gsap, reducedMotion } from '../lib/smooth';

// Bento layout: some tiles span two columns / rows on large screens
const SPAN = ['lg:col-span-2 lg:row-span-2', '', '', 'lg:row-span-2', '', 'lg:col-span-2', '', '', 'lg:col-span-2'];

export function Catalogue() {
  const grid = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reducedMotion() || !grid.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.cat-tile').forEach((t, i) => {
        gsap.from(t, { y: 80, opacity: 0, rotate: i % 2 ? 2 : -2, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 90%' } });
      });
    }, grid);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <Seo
        title="Photoshoot Catalogue — Newborn, 100 Days, Sitter, Cake Smash & More"
        description="Browse The Little Bud Photography catalogue: newborn, 3-month / 100 days milestone, 6-month sitter, cake smash, bean bag, bathtub, portraits, lifestyle and props. Enquire on WhatsApp."
        jsonLd={[
          breadcrumb([{ name: 'Catalogue', path: '/catalogue' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'OfferCatalog',
            name: `${SITE.name} photoshoot catalogue`,
            url: CATALOGUE_URL,
            itemListElement: CATALOGUE.map((c) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: `${c.title} photoshoot`, description: c.note } })),
          },
        ]}
      />

      <PageHero
        crumb="Catalogue"
        eyebrow="Our collections"
        title="The little bud"
        accent="catalogue"
        text="Nine collections, endless little moments. Tap any one to ask for package details and prices on WhatsApp — or open our full catalogue."
      >
        <a href={CATALOGUE_URL} target="_blank" rel="noopener" className="btn-wa">
          <ShoppingBag className="h-4 w-4" /> Open WhatsApp catalogue
        </a>
      </PageHero>

      <section className="container-x pb-24">
        <div ref={grid} className="grid auto-rows-[300px] grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[280px] lg:grid-cols-4">
          {CATALOGUE.map((c, i) => (
            <article key={c.id} className={`cat-tile group relative overflow-hidden rounded-[2rem] shadow-soft ${SPAN[i] ?? ''}`}>
              <div className="absolute inset-0 transition-transform duration-[1.4s] ease-out group-hover:scale-110">
                <Visual src={c.image} alt={`${c.title} photoshoot — The Little Bud Photography, Theni`} emoji={c.art.emoji} from={c.art.from} to={c.art.to} />
              </div>
              <div className={`absolute inset-0 ${c.image ? 'bg-gradient-to-t from-ink-900/80 via-ink-900/10 to-transparent' : 'bg-gradient-to-t from-ink-900/40 to-transparent'}`} />
              <span className="absolute left-5 top-5 rounded-full bg-ink-900/55 ring-1 ring-white/15 text-ivory-50 px-3 py-1 font-display text-sm tabular-nums backdrop-blur">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h2 className="font-display text-3xl font-medium text-white drop-shadow sm:text-4xl">{c.title}</h2>
                <p className="mt-1 text-sm font-semibold text-white/85">{c.note}</p>
                <div className="mt-4 flex translate-y-2 gap-2 opacity-90 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <a href={catalogueEnquiry(c.title)} target="_blank" rel="noopener" className="btn bg-white !px-4 !py-2.5 text-ink-900 hover:bg-ivory-100">
                    <WhatsAppIcon className="h-4 w-4" /> Enquire
                  </a>
                  <a href={CATALOGUE_URL} target="_blank" rel="noopener" aria-label={`See ${c.title} prices in the WhatsApp catalogue`} className="btn border border-white/50 !px-3.5 !py-2.5 text-white hover:bg-white/15">
                    Prices <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How to order */}
      <section className="section border-y border-black/[0.05] bg-cream-50">
        <div className="container-x">
          <SectionHeading eyebrow="How to book from the catalogue" title="Three taps to" accent="your shoot" />
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {[
              ['Open the catalogue', 'Browse every collection with prices inside WhatsApp.'],
              ['Pick a collection', 'Tap “Message business” on the one you love — or ask us to mix and match.'],
              ['Fix your date', 'Share your due date or baby’s age and we’ll lock in the perfect slot.'],
            ].map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 120} className="rounded-4xl bg-cream-50 p-8 ring-1 ring-black/[0.06]">
                <span className="font-display text-6xl italic text-gold-400">{i + 1}</span>
                <h3 className="mt-3 text-2xl font-medium">{t}</h3>
                <p className="mt-2 text-cocoa-500">{d}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 text-center">
            <a href={CATALOGUE_URL} target="_blank" rel="noopener" className="btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> Open catalogue on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBanner image={FEATURE.byId('floral-arch')} />
    </>
  );
}

export default Catalogue;
