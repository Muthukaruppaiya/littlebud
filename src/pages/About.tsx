import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Hand, Thermometer, Timer, Shirt, Baby } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { CtaBanner, Stat } from '../components/sections';
import { InstagramIcon, Star } from '../components/Icons';
import { FEATURE, PHOTOS, img, srcSet } from '../data/photos';
import { SITE } from '../data/site';

const SAFETY = [
  { I: Hand, title: 'Gentle hands', text: 'Baby is always supported. A parent or spotter stays within arm’s reach throughout.' },
  { I: Thermometer, title: 'Warm & cosy', text: 'The studio is kept warm so little ones stay comfortable and sleepy.' },
  { I: Droplets, title: 'Clean & sanitised', text: 'Wraps, outfits and props are washed and sanitised between sessions.' },
  { I: Timer, title: 'Baby-led pace', text: 'We pause for every feed, cuddle and nappy change — no rush, ever.' },
  { I: Baby, title: 'Natural poses only', text: 'We never force a pose. Tricky-looking shots are made safely as composites.' },
  { I: Shirt, title: 'All provided', text: 'Wraps, bonnets, outfits and maternity gowns — you just bring baby.' },
];

export function About() {
  return (
    <>
      <Seo
        title={`About ${SITE.photographer} — Newborn Photographer in Theni`}
        description={`Meet ${SITE.photographer}, the newborn & baby photographer behind The Little Bud Photography in Theni. Trained by ${SITE.trainedBy.name}, focused on baby safety and timeless portraits.`}
        jsonLd={[
          breadcrumb([{ name: 'About', path: '/about' }]),
          {
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: SITE.photographer,
            jobTitle: SITE.role,
            worksFor: { '@id': `${SITE.url}/#business` },
            address: { '@type': 'PostalAddress', addressLocality: SITE.city, addressRegion: SITE.state, addressCountry: 'IN' },
            sameAs: [SITE.instagramUrl],
          },
        ]}
      />

      <PageHero
        crumb="About"
        eyebrow="Meet the photographer"
        title="Hi, I’m"
        accent={`${SITE.photographer.split(' ')[0]} ♡`}
        text={`The heart and hands behind The Little Bud — a newborn and baby photography studio in ${SITE.city}, celebrating childhood in photographs.`}
      />

      {/* Story */}
      <section className="container-x pb-20 md:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto grid w-full max-w-lg grid-cols-2 gap-4">
            <div className="img-curtain row-span-2 aspect-[3/5] overflow-hidden rounded-[2rem] shadow-lift">
              {/* Replace with a portrait of Chandini */}
              <img src={img(FEATURE.about, 800)} srcSet={srcSet(FEATURE.about)} sizes="(min-width:1024px) 260px, 45vw" alt={`${SITE.photographer}, newborn photographer in ${SITE.city}`} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="img-curtain aspect-square overflow-hidden rounded-[2rem] shadow-soft" style={{ '--d': '200ms' } as CSSProperties}>
              <img src={img(PHOTOS[2].src, 500)} alt={PHOTOS[2].alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="img-curtain aspect-square overflow-hidden rounded-[2rem] shadow-soft" style={{ '--d': '350ms' } as CSSProperties}>
              <img src={img(PHOTOS[7].src, 500)} alt={PHOTOS[7].alt} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <Star className="absolute -right-4 -top-4 h-10 w-10 animate-float text-gold-300" />
          </div>

          <div className="space-y-5 text-lg leading-relaxed text-cocoa-500">
            <Reveal as="h2" className="text-4xl font-medium leading-tight sm:text-5xl">
              Little buds bloom <span className="italic text-gold-500">so fast</span>
            </Reveal>
            <Reveal as="p" delay={100}>
              The first curled-up days, the wobbly first sit, the joyful mess of a first birthday — they pass in the blink of an eye. The Little Bud
              was created to hold on to those moments, softly and beautifully, for families in {SITE.city} and nearby.
            </Reveal>
            <Reveal as="p" delay={180}>
              I trained in newborn posing and safety with{' '}
              <a href={SITE.trainedBy.url} target="_blank" rel="noopener" className="link-underline font-medium text-cocoa-700">
                {SITE.trainedBy.name}
              </a>
              , and every session I do is built around one simple rule: <strong className="text-cocoa-700">baby comes first</strong>. Comfort, warmth
              and safety always matter more than any single photo.
            </Reveal>
            <Reveal as="p" delay={260}>
              My style is soft, warm and timeless — gentle colours, natural expressions and lots of tiny details, so your photos look just as lovely
              on your wall in twenty years as they do today.
            </Reveal>
            <Reveal delay={340} as="p" className="font-hand text-3xl text-gold-500">
              — {SITE.photographer}
            </Reveal>
            <Reveal delay={400} className="flex flex-wrap gap-3 pt-2">
              <Link to="/contact" className="btn-primary group">
                Let’s plan your shoot <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="btn-ghost">
                <InstagramIcon className="h-4 w-4" /> Follow along
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Safety */}
      <section className="section border-y border-black/[0.05] bg-cream-50">
        <div className="container-x">
          <SectionHeading eyebrow="Safety first, always" title="How we care for" accent="your newborn" text="Newborn photography is all about trust. Here’s what you can expect at every session." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SAFETY.map(({ I, title, text }, i) => (
              <Reveal key={title} delay={i * 80} className="group rounded-4xl bg-cream-50 p-7 ring-1 ring-black/[0.06] transition-all duration-500 hover:-translate-y-1.5 hover:bg-cream-200 hover:shadow-lift">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-100 text-gold-600 transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <I className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-medium">{title}</h3>
                <p className="mt-2 leading-relaxed text-cocoa-500">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="container-x section">
        <Reveal className="grid grid-cols-2 gap-y-10 rounded-5xl bg-gold-100 px-6 py-14 md:grid-cols-4">
          <Stat end={13.4} decimals={1} suffix="K" label="Instagram followers" />
          <Stat end={5} label="Session types" />
          <Stat end={SITE.areas.length} label="Towns served" />
          <Stat end={1} label="Promise: baby first" />
        </Reveal>
      </section>

      {/* Service area — local SEO */}
      <section className="container-x pb-10">
        <Reveal className="rounded-5xl bg-cream-200 p-8 text-center shadow-soft ring-1 ring-black/[0.06] md:p-12">
          <h2 className="text-3xl font-medium">Newborn & baby photography across Theni district</h2>
          <p className="mx-auto mt-3 max-w-2xl text-cocoa-500">
            Families visit us from all around — and outdoor sessions can be planned at your favourite spot.
          </p>
          <ul className="mt-7 flex flex-wrap justify-center gap-2">
            {SITE.areas.map((a) => (
              <li key={a} className="rounded-full bg-taupe-100 px-4 py-2 text-sm font-medium text-taupe-600">
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

export default About;
