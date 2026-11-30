import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, SITE, waLink } from '../data/site';
import { BudMark, InstagramIcon, WhatsAppIcon } from './Icons';
import { useScrollDerived, useScrollFrame } from '../hooks/useMotion';
import { lockScroll } from '../lib/smooth';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${SITE.name} — home`}>
      <BudMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-semibold tracking-tight ${light ? 'text-white' : 'text-cocoa-800'}`}>
          the little bud
        </span>
        <span className={`mt-1 block font-hand text-base ${light ? 'text-gold-300' : 'text-gold-500'}`}>
          by {SITE.photographer}
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;
  const progressBar = useRef<HTMLDivElement>(null);
  const scrolled = useScrollDerived((y) => y > 24);

  // Per-frame work writes styles directly; state only changes when "hidden" flips
  useScrollFrame((p, y) => {
    if (progressBar.current) progressBar.current.style.transform = `scaleX(${p})`;
    if (!openRef.current && Math.abs(y - lastY.current) > 6) {
      setHidden(y > lastY.current && y > 400);
      lastY.current = y;
    }
  });

  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onHero = pathname === '/' && !scrolled && !open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div
          className={`transition-all duration-500 ${
            scrolled ? 'border-b border-black/[0.06] bg-white/80 py-3 backdrop-blur-xl backdrop-saturate-150' : 'border-b border-transparent py-6'
          }`}
        >
          <div className="container-x flex items-center justify-between gap-6">
            <Logo light={onHero} />

            <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `group relative py-2 text-[11px] font-normal uppercase tracking-[0.3em] transition-colors duration-500 ${
                      isActive ? (onHero ? 'text-gold-300' : 'text-cocoa-900') : onHero ? 'text-white/80 hover:text-white' : 'text-cocoa-500 hover:text-cocoa-900'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {l.label}
                      <span
                        aria-hidden
                        className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gradient-to-r from-gold-300 to-transparent transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
                          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
              >
                <WhatsAppIcon className="h-4 w-4" /> Book a shoot
              </a>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative z-[70] grid h-11 w-11 place-items-center rounded-full bg-cream-200 text-cocoa-700 shadow-soft ring-1 ring-black/[0.06] transition hover:scale-105 lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
        {/* Reading progress */}
        <div ref={progressBar} className="h-px origin-left scale-x-0 bg-gold-500 will-change-transform" />
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[60] lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-cream-100 transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] ${
            open ? '[clip-path:circle(150%_at_calc(100%-2.5rem)_2.5rem)]' : '[clip-path:circle(0%_at_calc(100%-2.5rem)_2.5rem)]'
          }`}
        >
          <div className="flex h-full flex-col justify-between overflow-y-auto px-7 pb-10 pt-28">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((l, i) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  tabIndex={open ? 0 : -1}
                  style={{ transitionDelay: open ? `${150 + i * 60}ms` : '0ms' }}
                  className={({ isActive }) =>
                    `font-display text-4xl transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                    } ${isActive ? 'italic text-gold-500' : 'text-cocoa-800'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
            <div
              className={`mt-10 space-y-3 transition-all delay-500 duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
            >
              <a href={waLink()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1} className="btn-wa w-full">
                <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href={SITE.phoneHref} tabIndex={open ? 0 : -1} className="btn-ghost">
                  <Phone className="h-4 w-4" /> Call
                </a>
                <a href={SITE.instagramUrl} target="_blank" rel="noopener" tabIndex={open ? 0 : -1} className="btn-ghost">
                  <InstagramIcon className="h-4 w-4" /> Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
