import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarHeart, GraduationCap, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { Reveal, SectionHeading } from '../components/ui';
import { CtaBanner, FaqList, InstagramStrip, Stat, Testimonials, faqJsonLd } from '../components/sections';
import { LightboxModal } from '../components/LightboxModal';
import { Visual } from '../components/Visual';
import { Heart, InstagramIcon, Star, WhatsAppIcon } from '../components/Icons';
import { HeroVideo } from '../components/home/HeroVideo';
import { CatalogueList, HorizontalGallery, ParallaxImage, ScrollText, StackedSessions, VelocityMarquee } from '../components/home/Motion';
import { FEATURE, PHOTOS } from '../data/photos';
import { SESSIONS } from '../data/sessions';
import { PROCESS, PROMISES } from '../data/content';
import { SITE, waLink } from '../data/site';
import { useIntroDone } from '../lib/intro';

/** Interactive "baby's first year" journey */
function Journey() {
  const steps = [
    { label: 'The bump', when: '28–34 weeks', session: SESSIONS[1] },
    { label: 'Newborn', when: '5–15 days', session: SESSIONS[0] },
    { label: 'Milestones', when: '3 · 6 · 9 months', session: SESSIONS[2] },
    { label: 'First birthday', when: '11–13 months', session: SESSIONS[3] },
    { label: 'Every year', when: 'Any age', session: SESSIONS[4] },
  ];
  const [a, setA] = useState(1);
  const cur = steps[a];

  return (
    <section className="section relative overflow-hidden">
      <div className="container-x">
        <SectionHeading
          eyebrow="Your baby’s first year"
          title="Every stage deserves"
          accent="its own story"
          text="Babies change so fast. Tap through the journey to see the right session for each sweet stage."
        />

        <Reveal className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute left-0 right-0 top-6 h-1 rounded-full bg-cream-300" aria-hidden />
          <div
            className="absolute left-0 top-6 h-1 rounded-full bg-gradient-to-r from-blush-300 to-blush-500 transition-all duration-700"
            style={{ width: `${(a / (steps.length - 1)) * 100}%` }}
            aria-hidden
          />
          <div role="tablist" aria-label="Baby journey stages" className="relative flex justify-between">
            {steps.map((s, i) => (
              <button
                key={s.label}
                role="tab"
                aria-selected={i === a}
                aria-controls="journey-panel"
                onClick={() => setA(i)}
                className="group flex w-16 flex-col items-center text-center sm:w-28"
              >
                <span
                  className={`grid h-12 w-12 place-items-center rounded-full border-4 transition-all duration-500 ${
                    i <= a ? 'border-blush-400 bg-blush-500 text-white' : 'border-cream-300 bg-white text-cocoa-400 group-hover:border-blush-200'
                  } ${i === a ? 'scale-125 shadow-glow' : ''}`}
                >
                  <span className="text-sm font-extrabold">{i + 1}</span>
                </span>
                <span className={`mt-4 text-xs font-extrabold sm:text-sm ${i === a ? 'text-blush-600' : 'text-cocoa-500'}`}>{s.label}</span>
                <span className="mt-0.5 hidden text-xs text-cocoa-400 sm:block">{s.when}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div id="journey-panel" role="tabpanel" className="mx-auto mt-14 max-w-5xl">
          <div key={a} className="grid items-center gap-8 overflow-hidden rounded-5xl bg-white p-4 shadow-soft ring-1 ring-cocoa-700/5 animate-fade-in md:grid-cols-2 md:p-5">
            <div className="group aspect-[4/3] overflow-hidden rounded-4xl md:aspect-square">
              <Visual src={cur.session.image} alt={`${cur.session.short} example`} emoji={cur.session.emoji} label={cur.session.image ? undefined : 'photos coming soon'} className="animate-zoom-in" />
            </div>
            <div className="px-3 pb-4 md:px-6">
              <p className="font-hand text-2xl text-blush-500">{cur.when}</p>
              <h3 className="mt-1 text-4xl font-medium">{cur.session.short}</h3>
              <p className="mt-4 leading-relaxed text-cocoa-500">{cur.session.description}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waLink(`Hi Chandini! I'd like to book a ${cur.session.short}. Could you share available dates and packages?`)}
                  target="_blank"
                  rel="noopener"
                  className="btn-primary !py-3"
                >
                  <WhatsAppIcon className="h-4 w-4" /> Enquire
                </a>
                <Link to="/planner" className="btn-ghost !py-3">
                  <CalendarHeart className="h-4 w-4" /> Plan my dates
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  const ready = useIntroDone();
  const [lb, setLb] = useState<number | null>(null);
  const promiseIcons = [ShieldCheck, GraduationCap, ShoppingBag, Heart];

  return (
    <>
      <Seo
        title="The Little Bud Photography | Newborn & Baby Photographer in Theni"
        description="Baby-safe newborn, 100-days milestone, sitter, cake smash & family photography in Theni by Chandini Ramesh. Props & outfits provided. Browse the catalogue and book on WhatsApp."
        jsonLd={[faqJsonLd(), breadcrumb([])]}
      />

      <HeroVideo ready={ready} />

      {/* Scroll-lit intro */}
      <section className="section relative">
        <div className="container-x">
          <p className="eyebrow">
            <Star className="h-3.5 w-3.5" /> Hello from {SITE.city}
          </p>
          <ScrollText
            className="mt-8 max-w-6xl font-display text-[clamp(2rem,4.6vw,4.4rem)] font-light leading-[1.12] text-cocoa-800"
            text={`We photograph the {img:${FEATURE.byId('sleeping')}} sleepy yawns, *tiny toes and first {img:${FEATURE.byId('yellow-florals')}} smiles of Theni's littlest people — gently, safely and at *baby's *own *pace — so you can hold on to these {img:${FEATURE.byId('family-laugh')}} fleeting days *forever.`}
          />
          <div className="mt-14 grid grid-cols-2 gap-y-10 border-t border-cocoa-700/10 pt-12 md:grid-cols-4">
            <Stat end={13.4} decimals={1} suffix="K" label="Instagram family" />
            <Stat end={9} label="Catalogue collections" />
            <Stat end={100} suffix="%" label="Baby-led pace" />
            <Stat end={SITE.areas.length} label="Towns served" />
          </div>
        </div>
      </section>

      {/* Velocity marquee */}
      <div className="space-y-3 border-y border-cocoa-700/10 py-8 text-cocoa-800">
        <VelocityMarquee items={['Newborn', '100 Days', 'Sitter', 'Cake Smash']} />
        <VelocityMarquee items={['Family', 'Portraits', 'Bathtub', 'Lifestyle']} reverse />
      </div>

      {/* Side-scrolling gallery */}
      <div className="mt-20 md:mt-28">
        <HorizontalGallery photos={PHOTOS} onOpen={setLb} />
      </div>
      <LightboxModal photos={PHOTOS} index={lb} onChange={setLb} />

      {/* Catalogue */}
      <section className="section">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading center={false} eyebrow="Our catalogue" title="Pick your" accent="little story" />
            <Reveal as="p" className="max-w-sm text-cocoa-500">
              Every collection from our WhatsApp catalogue — tap one to ask about packages and prices instantly.
            </Reveal>
          </div>
          <CatalogueList />
        </div>
      </section>

      {/* Stacked sessions */}
      <section className="section relative bg-gradient-to-b from-blush-100/70 via-cream-100 to-cream-100">
        <div className="container-x">
          <SectionHeading eyebrow="Sessions" title="Made for" accent="every little stage" text="From the bump to the first birthday cake — styled, safe and full of love." />
          <div className="mx-auto mt-14 max-w-6xl">
            <StackedSessions />
          </div>
        </div>
      </section>

      {/* Meet Chandini */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <ParallaxImage src={FEATURE.about} alt="Mother holding her smiling baby girl — studio portrait by Chandini Ramesh" className="aspect-[4/5] rounded-[2rem] shadow-lift" />
            <Reveal dir="right" delay={300} className="absolute -bottom-10 -right-4 w-40 rotate-3 rounded-3xl bg-white p-2.5 shadow-lift sm:-right-12 sm:w-52">
              <img src={FEATURE.byId('silhouette')} alt="Family silhouette in a moon circle" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              <p className="py-2 text-center font-hand text-xl text-cocoa-600">under the moon ♡</p>
            </Reveal>
            <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-sage-200" aria-hidden />
          </div>

          <div>
            <SectionHeading center={false} eyebrow="Hello, I’m Chandini" title="Your baby is safe, warm &" accent="adored here" />
            <Reveal delay={200} as="p" className="mt-6 text-lg leading-relaxed text-cocoa-500">
              I’m {SITE.photographer}, a newborn and baby photographer based in {SITE.city}, trained by{' '}
              <a href={SITE.trainedBy.url} target="_blank" rel="noopener" className="link-underline font-bold text-cocoa-700">
                {SITE.trainedBy.name}
              </a>
              . Every session moves at your baby’s pace — with plenty of cuddles, feeds and patience — so you can relax and enjoy these fleeting days.
            </Reveal>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {PROMISES.map((pr, i) => {
                const I = promiseIcons[i];
                return (
                  <Reveal key={pr.title} delay={250 + i * 80} className="rounded-3xl bg-white p-5 ring-1 ring-cocoa-700/5 transition hover:-translate-y-1 hover:shadow-soft">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-blush-100 text-blush-600">
                      <I className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-sans text-base font-extrabold">{pr.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cocoa-500">{pr.text}</p>
                  </Reveal>
                );
              })}
            </div>
            <Reveal delay={500} className="mt-9">
              <Link to="/about" className="btn-ghost group">
                More about the studio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Journey />

      {/* Process */}
      <section className="section bg-white/60">
        <div className="container-x">
          <SectionHeading eyebrow="How it works" title="Booking is" accent="easy-peasy" />
          <ol className="relative mt-16 grid gap-8 md:grid-cols-4">
            <div className="absolute left-0 right-0 top-9 hidden border-t-2 border-dashed border-blush-200 md:block" aria-hidden />
            {PROCESS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 120} className="relative text-center">
                <span className="relative mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full bg-white font-display text-3xl italic text-blush-500 shadow-soft ring-8 ring-cream-100 transition-transform duration-500 hover:rotate-12 hover:scale-110">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-medium">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs leading-relaxed text-cocoa-500">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section relative overflow-hidden bg-blush-100/60">
        <div className="container-x">
          <SectionHeading eyebrow="Love notes" title="Words from" accent="happy parents" />
          <div className="mt-16">
            <Testimonials />
          </div>
          <Reveal className="mt-10 text-center">
            <a href={SITE.instagramUrl} target="_blank" rel="noopener" className="link-underline inline-flex items-center gap-2 font-bold text-cocoa-600">
              <InstagramIcon className="h-4 w-4" /> Read more reviews on Instagram
            </a>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading center={false} eyebrow="Good to know" title="Questions" accent="parents ask" text="Everything you might wonder before your baby’s first photoshoot." />
            <Reveal delay={200} className="mt-8">
              <Link to="/sessions#faq" className="btn-ghost group">
                All FAQs <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <FaqList limit={4} />
        </div>
      </section>

      <InstagramStrip photos={PHOTOS.slice(2, 10)} />
      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

export default Home;
