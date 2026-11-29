import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { NAV_LINKS, SITE, waLink } from '../data/site';
import { SESSIONS } from '../data/sessions';
import { InstagramIcon, WhatsAppIcon, Heart } from './Icons';
import { Logo } from './Navbar';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-10 overflow-hidden bg-cocoa-800 text-cream-200">
      {/* Scalloped top edge */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-6 bg-cream-100 [mask:radial-gradient(22px_18px_at_50%_100%,#0000_98%,#000)_50%/44px_100%]" />

      <div className="container-x relative pb-10 pt-20">
        {/* Big CTA line */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-medium leading-tight text-cream-50 sm:text-5xl">
            Let’s capture your little one’s <span className="italic text-blush-300">tiny beginnings.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-wa">
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
            <a href={SITE.catalogueUrl} target="_blank" rel="noopener" className="btn border-2 border-white/20 text-cream-50 hover:-translate-y-0.5 hover:bg-white/10">
              <ShoppingBag className="h-4 w-4" /> View packages
            </a>
          </div>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <div className="rounded-3xl bg-cream-100 p-4 inline-block">
              <Logo />
            </div>
            <p className="mt-6 max-w-xs leading-relaxed text-cream-300/80">
              Newborn, maternity, cake smash & family photography in {SITE.city}. Celebrating childhood in photographs.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener"
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-white/5 py-2 pl-2 pr-5 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold">
                {SITE.instagramHandle}
                <span className="block text-xs font-semibold text-cream-300/70">{SITE.instagramFollowers} followers</span>
              </span>
            </a>
          </div>

          <div>
            <h3 className="font-sans text-xs font-extrabold uppercase tracking-[.2em] text-blush-300">Explore</h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-cream-200 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-extrabold uppercase tracking-[.2em] text-blush-300">Sessions</h3>
            <ul className="mt-5 space-y-3">
              {SESSIONS.map((s) => (
                <li key={s.id}>
                  <Link to={`/sessions#${s.slug}`} className="link-underline text-cream-200 hover:text-white">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-extrabold uppercase tracking-[.2em] text-blush-300">Visit & contact</h3>
            <ul className="mt-5 space-y-4 text-cream-200">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blush-300" />
                <a href={SITE.mapLink} target="_blank" rel="noopener" className="hover:text-white">
                  {SITE.address}
                  <span className="block text-sm text-cream-300/70">Serving {SITE.areas.slice(1, 5).join(', ')} & nearby</span>
                </a>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blush-300" />
                <a href={SITE.phoneHref} className="hover:text-white">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blush-300" />
                {SITE.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-cream-300/70 md:flex-row">
          <p>
            © {year} {SITE.name}. All photographs are copyright protected.
          </p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="h-4 w-4 text-blush-400" /> in {SITE.city}
            <a href="#top" className="ml-3 inline-flex items-center gap-1 font-bold text-cream-100 hover:text-white">
              Back to top <ArrowUpRight className="h-4 w-4" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
