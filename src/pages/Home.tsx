import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { Reveal, SectionHeading } from '../components/ui';
import { CtaBanner, Testimonials } from '../components/sections';
import { LightboxModal } from '../components/LightboxModal';
import { InstagramIcon } from '../components/Icons';
import { HeroVideo } from '../components/home/HeroVideo';
import { HorizontalGallery, ParallaxImage, ScrollText, StackedSessions } from '../components/home/Motion';
import { FEATURE, PHOTOS } from '../data/photos';
import { SITE } from '../data/site';
import { useIntroDone } from '../lib/intro';

export function Home() {
  const ready = useIntroDone();
  const [lb, setLb] = useState<number | null>(null);

  return (
    <>
      <Seo
        title="The Little Bud Photography | Newborn & Baby Photographer in Theni"
        description="Baby-safe newborn, 100-days milestone, sitter, cake smash & family photography in Theni by Chandini Ramesh. Props & outfits provided. Browse the catalogue and book on WhatsApp."
        jsonLd={[breadcrumb([])]}
      />

      <HeroVideo ready={ready} />

      {/* Scroll-lit intro */}
      <section className="section relative">
        <div className="container-x">
          <p className="eyebrow">
            <span aria-hidden className="h-px w-8 bg-current" /> Hello from {SITE.city}
          </p>
          <ScrollText
            className="mt-8 max-w-6xl font-display text-[clamp(2rem,4.6vw,4.4rem)] font-light leading-[1.12] text-cocoa-800"
            text={`We photograph the {img:${FEATURE.byId('sleeping')}} sleepy yawns, *tiny toes and first {img:${FEATURE.byId('yellow-florals')}} smiles of Theni's littlest people — gently, safely and at *baby's *own *pace — so you can hold on to these {img:${FEATURE.byId('family-laugh')}} fleeting days *forever.`}
          />
        </div>
      </section>

      {/* Side-scrolling gallery */}
      <div>
        <HorizontalGallery photos={PHOTOS} onOpen={setLb} />
      </div>
      <LightboxModal photos={PHOTOS} index={lb} onChange={setLb} />

      {/* Pinned session stack: one scroll = one card */}
      <StackedSessions />

      {/* Meet Chandini */}
      <section className="section">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-md">
            <ParallaxImage src={FEATURE.about} alt="Mother holding her smiling baby girl — studio portrait by Chandini Ramesh" className="aspect-[4/5] rounded-[2rem] shadow-lift" />
            <Reveal dir="right" delay={300} className="absolute -bottom-10 -right-4 w-40 rotate-3 rounded-3xl bg-white p-2.5 shadow-lift sm:-right-12 sm:w-52">
              <img src={FEATURE.byId('silhouette')} alt="Family silhouette in a moon circle" loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
              <p className="py-2 text-center font-hand text-xl text-cocoa-600">under the moon ♡</p>
            </Reveal>
            <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-taupe-200" aria-hidden />
          </div>

          <div>
            <SectionHeading center={false} eyebrow="Hello, I’m Chandini" title="Your baby is safe, warm &" accent="adored here" />
            <Reveal delay={200} as="p" className="mt-6 text-lg leading-relaxed text-cocoa-500">
              I’m {SITE.photographer}, a newborn and baby photographer based in {SITE.city}, trained by{' '}
              <a href={SITE.trainedBy.url} target="_blank" rel="noopener" className="link-underline font-bold text-cocoa-700">
                {SITE.trainedBy.name}
              </a>
              . Every session moves at your baby’s pace — with plenty of cuddles, feeds and patience.
            </Reveal>
            <Reveal delay={300} className="mt-9">
              <Link to="/about" className="btn-ghost group">
                More about the studio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section relative overflow-hidden bg-gold-100/60">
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

      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

export default Home;
