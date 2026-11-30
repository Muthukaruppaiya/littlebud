import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { NAV_LINKS, SITE, waLink } from '../data/site';
import { SESSIONS } from '../data/sessions';
import { InstagramIcon, WhatsAppIcon, Heart } from './Icons';
import { Logo } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="lux-ambient relative overflow-hidden border-t border-black/[0.06] bg-cream-50 text-cocoa-600">

      <div className="container-x relative pb-10 pt-20">
        {/* Big CTA line */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-black/[0.08] pb-14 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-light leading-tight text-cocoa-900 sm:text-6xl">
            Let’s capture your little one’s <span className="text-shimmer inline-block pb-1 italic">tiny beginnings.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
            <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn-ghost">
              <ShoppingBag className="h-4 w-4" /> View packages
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <div className="inline-block">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs leading-relaxed text-cocoa-500/80">
              Newborn, maternity, cake smash & family photography in {SITE.city}. Celebrating childhood in photographs.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 ring-1 ring-black/[0.06] transition hover:bg-cream-200"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-tr from-ink-800 to-ink-700 text-white">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-medium">
                {SITE.instagramHandle}
                <span className="block text-xs font-semibold text-cocoa-500/70">{SITE.instagramFollowers} followers</span>
              </span>
            </a>
          </div>

          <div>
            <h3 className="font-sans text-xs font-medium uppercase tracking-[.2em] text-gold-600">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-cocoa-600 hover:text-gold-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-medium uppercase tracking-[.2em] text-gold-600">Sessions</h3>
            <ul className="mt-5 space-y-3">
              {SESSIONS.map((s) => (
                <li key={s.id}>
                  <Link to={`/sessions#${s.slug}`} className="link-underline text-cocoa-600 hover:text-gold-600">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-medium uppercase tracking-[.2em] text-gold-600">Visit & contact</h3>
            <ul className="mt-5 space-y-4 text-cocoa-600">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <a href={SITE.mapLink} target="_blank" rel="noopener" className="hover:text-gold-600">
                  {SITE.address}
                  <span className="block text-sm text-cocoa-500/70">Serving {SITE.areas.slice(1, 5).join(', ')} & nearby</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                <a href={SITE.phoneHref} className="hover:text-gold-600">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-black/[0.08] pt-8 text-sm text-cocoa-500/70 md:flex-row">
          <p>
            © {year} {SITE.name}. All photographs are copyright protected.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-4 w-4 text-gold-400" /> in {SITE.city}
            <a href="#top" className="ml-3 inline-flex items-center gap-1 font-medium text-cocoa-800 hover:text-gold-600">
              Back to top <ArrowUpRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </div>

      {/* Oversized outline wordmark that fills with gold on hover */}
      <p
        aria-hidden
        className="mq-word pointer-events-auto -mb-[0.22em] select-none whitespace-nowrap text-center font-display text-[clamp(4rem,17vw,17rem)] font-light italic leading-none tracking-[-0.04em]"
      >
        the little bud
      </p>
    </footer>
  );
}

export default Footer;
