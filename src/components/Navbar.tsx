import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, SITE, waLink } from '../data/site';
import { BudMark, InstagramIcon, WhatsAppIcon } from './Icons';
import { useScrollY } from '../hooks/useMotion';
import { lockScroll } from '../lib/smooth';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${SITE.name} — home`}>
      <BudMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[-12deg] group-hover:scale-110" />
      <span className="leading-none">
        <span className={`block font-display text-xl font-semibold tracking-tight ${light ? 'text-white' : 'text-cocoa-800'}`}>
          the little bud
        </span>
        <span className={`mt-1 block font-hand text-base ${light ? 'text-blush-200' : 'text-blush-500'}`}>
          by {SITE.photographer}
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const y = useScrollY();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  // Hide on scroll down, show on scroll up
  useEffect(() => {
    if (open) return;
    setHidden(y > lastY.current && y > 400);
    lastY.current = y;
  }, [y, open]);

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

  const scrolled = y > 24;
  const docH = typeof document !== 'undefined' ? document.documentElement.scrollHeight - window.innerHeight : 1;
  const progress = docH > 0 ? Math.min(1, y / docH) : 0;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div
          className={`transition-all duration-500 ${
            scrolled ? 'bg-cream-50/80 py-2.5 shadow-[0_6px_30px_-18px_rgba(69,52,47,.35)] backdrop-blur-xl' : 'py-5'
          }`}
        >
          <div className="container-x flex items-center justify-between gap-6">
            <Logo />

            <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-white/60 p-1.5 ring-1 ring-cocoa-700/5 backdrop-blur lg:flex">
              {NAV_LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-bold transition-all duration-300 ${
                      isActive ? 'bg-blush-500 text-white shadow-md' : 'text-cocoa-600 hover:bg-blush-100 hover:text-blush-600'
                    }`
                  }
                >
                  {l.label}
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
                className="relative z-[70] grid h-11 w-11 place-items-center rounded-full bg-white text-cocoa-700 shadow-soft ring-1 ring-cocoa-700/5 transition hover:scale-105 lg:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
        {/* Reading progress */}
        <div className="h-[3px] origin-left bg-gradient-to-r from-blush-400 via-butter-300 to-sage-400" style={{ transform: `scaleX(${progress})` }} />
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
                    } ${isActive ? 'italic text-blush-500' : 'text-cocoa-800'}`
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
