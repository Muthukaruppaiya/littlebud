import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BudMark } from './components/Icons';
import { useGlobalReveal, useImageFade } from './hooks/useMotion';
import { Cursor } from './components/Cursor';
import { Shutter } from './components/Shutter';
import { Preloader } from './components/Preloader';
import { ScrollTrigger, scrollToTop, startSmoothScroll } from './lib/smooth';
import { markIntroDone } from './lib/intro';
import { Home } from './pages/Home';

// Code-split inner pages so the home page loads fast
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Services = lazy(() => import('./pages/Services'));
const Planner = lazy(() => import('./pages/Planner'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Catalogue = lazy(() => import('./pages/Catalogue'));
const NotFound = lazy(() => import('./pages/NotFound'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) scrollToTop();
  }, [pathname, hash]);
  // Recalculate scroll animations once a new page (and its images) have loaded
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      clearTimeout(t);
      window.removeEventListener('load', onLoad);
    };
  }, [pathname]);
  return null;
}

function Loader() {
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-label="Loading">
      <BudMark className="h-14 w-14 animate-wiggle" />
    </div>
  );
}

function Shell() {
  const { pathname } = useLocation();
  useGlobalReveal();
  useImageFade();
  useEffect(() => {
    startSmoothScroll();
  }, []);
  return (
    <div id="top" className="grain flex min-h-screen flex-col overflow-x-clip">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cream-200 focus:px-5 focus:py-3 focus:font-medium focus:shadow-lift">
        Skip to content
      </a>
      <Preloader onDone={markIntroDone} />
      <Cursor />
      <Shutter />
      <ScrollToTop />
      <Navbar />
      <main id="main" className="flex-1">
        {/* key = pathname gives every page a soft fade-in transition */}
        <div key={pathname}>
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/gallery" element={<Portfolio />} />
              <Route path="/sessions" element={<Services />} />
              <Route path="/planner" element={<Planner />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/catalogue" element={<Catalogue />} />
              {/* Old URLs */}
              <Route path="/portfolio" element={<Navigate to="/gallery" replace />} />
              <Route path="/services" element={<Navigate to="/sessions" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
