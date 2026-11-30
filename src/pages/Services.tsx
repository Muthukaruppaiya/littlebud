import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Check, Clock, Baby, Lightbulb, ShoppingBag, CalendarHeart } from 'lucide-react';
import { Seo, breadcrumb } from '../components/Seo';
import { PageHero, Reveal, SectionHeading } from '../components/ui';
import { CtaBanner, FaqList, Meta, SessionIcon, faqJsonLd } from '../components/sections';
import { WhatsAppIcon } from '../components/Icons';
import { SESSIONS } from '../data/sessions';
import { FEATURE } from '../data/photos';
import { Visual } from '../components/Visual';
import { scrollToEl } from '../lib/smooth';
import { SITE, waLink } from '../data/site';

export function Services() {
  const { hash } = useLocation();
  const [active, setActive] = useState(SESSIONS[0].slug);

  // Scroll to a session when arriving with #hash
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => scrollToEl(document.getElementById(hash.slice(1))), 450);
    return () => clearTimeout(t);
  }, [hash]);

  // Highlight the session currently on screen in the sticky nav
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SESSIONS.forEach((s) => {
      const el = document.getElementById(s.slug);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <>
      <Seo
        title="Photoshoot Sessions — Newborn, Maternity, Cake Smash & Family"
        description="Explore newborn, maternity, baby milestone, cake smash and family photoshoot sessions in Theni. Ideal ages, what’s included and how to book with The Little Bud Photography."
        jsonLd={[
          breadcrumb([{ name: 'Sessions', path: '/sessions' }]),
          faqJsonLd(),
          ...SESSIONS.map((s) => ({
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: `${s.short} in ${SITE.city}`,
            serviceType: `${s.name} photography`,
            description: s.description,
            areaServed: SITE.areas,
            provider: { '@id': `${SITE.url}/#business` },
          })),
        ]}
      />

      <PageHero
        crumb="Sessions"
        eyebrow="Sessions & packages"
        title="Sessions for every"
        accent="little stage"
        text="From the bump to the first birthday and beyond. Each session is calm, safe and fully styled — outfits and props included."
      >
        <div className="flex flex-wrap gap-3">
          <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn-primary">
            <ShoppingBag className="h-4 w-4" /> View packages & prices
          </a>
          <Link to="/planner" className="btn-ghost">
            <CalendarHeart className="h-4 w-4" /> Plan my session dates
          </Link>
        </div>
      </PageHero>

      {/* Sticky session nav */}
      <nav aria-label="Sessions" className="sticky top-16 z-30 border-y border-cocoa-700/5 bg-cream-100/85 backdrop-blur-xl">
        <div className="container-x no-scrollbar flex gap-2 overflow-x-auto py-3">
          {SESSIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.slug}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToEl(document.getElementById(s.slug), -130);
                history.replaceState(null, '', `#${s.slug}`);
              }}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active === s.slug ? 'bg-gold-500 text-ink-900' : 'text-cocoa-600 hover:bg-cream-200'
              }`}
            >
              <SessionIcon name={s.icon} className="h-4 w-4" />
              {s.name}
            </a>
          ))}
        </div>
      </nav>

      <div className="container-x space-y-24 py-20 md:space-y-32 md:py-28">
        {SESSIONS.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <article key={s.id} id={s.slug} className="grid scroll-mt-36 items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
                <div className={`absolute -inset-4 -z-10 rounded-[3rem] ${s.tint.bg} ${flip ? 'rotate-2' : '-rotate-2'}`} aria-hidden />
                <div className="img-curtain aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift sm:aspect-[5/5]">
                  <Visual
                    src={s.image}
                    alt={`${s.short} by ${SITE.name} in ${SITE.city}`}
                    emoji={s.emoji}
                    label={s.image ? undefined : 'photos coming soon'}
                    className="transition-transform duration-[1.5s] hover:scale-105"
                  />
                </div>
                <span className={`absolute -top-5 ${flip ? '-left-3' : '-right-3'} grid h-16 w-16 animate-float place-items-center rounded-full bg-cream-200 shadow-lift ${s.tint.text}`}>
                  <SessionIcon name={s.icon} className="h-7 w-7" />
                </span>
              </div>

              <div>
                <Reveal as="p" className="font-hand text-2xl text-gold-500">
                  0{i + 1} — {s.tagline}
                </Reveal>
                <Reveal as="h2" delay={80} className="mt-2 text-4xl font-medium sm:text-5xl">
                  {s.short}
                </Reveal>
                <Reveal delay={140} className="mt-5 flex flex-wrap gap-2">
                  <Meta icon={Baby}>{s.idealAge}</Meta>
                  <Meta icon={Clock}>{s.duration}</Meta>
                </Reveal>
                <Reveal as="p" delay={200} className="mt-6 text-lg leading-relaxed text-cocoa-500">
                  {s.description}
                </Reveal>

                <Reveal delay={260} className="mt-7 rounded-3xl bg-cream-200 p-6 ring-1 ring-black/[0.06]">
                  <h3 className="font-sans text-sm font-medium uppercase tracking-[.16em] text-cocoa-400">What’s included</h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-3 text-[15px] font-semibold text-cocoa-600">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-taupe-100 text-taupe-600">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={320} className="mt-4 rounded-3xl bg-gold-100/70 p-6">
                  <h3 className="flex items-center gap-2 font-sans text-sm font-medium uppercase tracking-[.16em] text-gold-500">
                    <Lightbulb className="h-4 w-4" /> Good to know
                  </h3>
                  <ul className="mt-3 space-y-2 text-[15px] text-cocoa-600">
                    {s.goodToKnow.map((x) => (
                      <li key={x}>• {x}</li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={380} className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={waLink(`Hi Chandini! I'm interested in a ${s.short}. Could you share packages and available dates?`)}
                    target="_blank"
                    rel="noopener"
                    className="btn-primary"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> Book {s.name.toLowerCase()} session
                  </a>
                  <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn-ghost">
                    <ShoppingBag className="h-4 w-4" /> Prices
                  </a>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>

      {/* Catalogue callout */}
      <section className="container-x">
        <Reveal className="flex flex-col items-center gap-6 rounded-5xl bg-taupe-100 p-8 text-center md:flex-row md:p-12 md:text-left">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-cream-200 text-taupe-600 shadow-soft">
            <ShoppingBag className="h-9 w-9" />
          </span>
          <div className="flex-1">
            <h2 className="text-3xl font-medium">Packages & prices live in our WhatsApp catalogue</h2>
            <p className="mt-2 text-cocoa-500">Always up to date — browse every package, add-on and offer in one tap.</p>
          </div>
          <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn-wa shrink-0">
            <WhatsAppIcon className="h-5 w-5" /> Open catalogue
          </a>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="section scroll-mt-28">
        <div className="container-x max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Questions," accent="answered" />
          <div className="mt-12">
            <FaqList />
          </div>
        </div>
      </section>

      <CtaBanner image={FEATURE.cta} />
    </>
  );
}

export default Services;
