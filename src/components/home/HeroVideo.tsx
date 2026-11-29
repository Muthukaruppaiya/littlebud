import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { gsap, getLenis, reducedMotion, setScrollInterceptor } from '../../lib/smooth';
import { SITE, waLink } from '../../data/site';
import { WhatsAppIcon } from '../Icons';

/**
 * Frames extracted from public/video/*.mp4 (see README: "Hero video").
 *  - m/ : 720×1280 portrait frames for phones / portrait screens
 *  - d/ : 1600×900 landscape frames (sharp centre, soft blurred edges) for landscape screens
 */
const FRAME_COUNT = 71;
const FPS = 24;
const SETS = {
  m: { w: 720, h: 1280, focusY: 0.44 },
  d: { w: 1600, h: 900, focusY: 0.5 },
} as const;
type SetKey = keyof typeof SETS;
const frameSrc = (set: SetKey, i: number) => `/hero-frames/${set}/f${String(i + 1).padStart(3, '0')}.webp`;
const pickSet = (): SetKey => (window.innerWidth >= window.innerHeight ? 'd' : 'm');

const pad = (n: number) => String(n).padStart(2, '0');

/** Each wheel/trackpad gesture glides to the next stop: 3 scrolls play the clip, the 4th moves on */
const STOPS = [0, 1 / 3, 2 / 3, 1];
const GLIDE = 1.35; // seconds per stop
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Full-bleed, scroll-scrubbed video hero. The clip plays frame by frame as you
 * scroll, drawn to a <canvas>. Progress is eased with its own lerp and
 * neighbouring frames are cross-faded, so playback stays silky with 24fps
 * footage. Landscape screens get a landscape crop, portrait screens the full
 * portrait frame. Titles live inside the picture, framed like a viewfinder.
 */
export function HeroVideo({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduce = reducedMotion();
    let alive = true;
    let set: SetKey = pickSet();
    let images: (HTMLImageElement | null)[] = [];
    let generation = 0;

    // Load order: first + last, then coarse-to-fine so scrubbing works while the rest stream in
    const order: number[] = [];
    {
      const seen = new Set<number>();
      const push = (i: number) => {
        if (i >= 0 && i < FRAME_COUNT && !seen.has(i)) {
          seen.add(i);
          order.push(i);
        }
      };
      push(reduce ? FRAME_COUNT - 1 : 0);
      push(reduce ? 0 : FRAME_COUNT - 1);
      for (let step = 16; step >= 1; step >>= 1) for (let i = 0; i < FRAME_COUNT; i += step) push(i);
    }

    let current = reduce ? FRAME_COUNT - 1 : 0; // eased frame position (float)
    let target = current;
    let drawn = -1;
    let dirty = true;
    let lastLabel = -1;

    const loadSet = () => {
      const gen = ++generation;
      images = new Array(FRAME_COUNT).fill(null);
      let next = 0;
      const loadNext = () => {
        if (!alive || gen !== generation || next >= order.length) return;
        const i = order[next++];
        const img = new Image();
        img.decoding = 'async';
        img.src = frameSrc(set, i);
        const done = () => {
          if (!alive || gen !== generation) return;
          images[i] = img;
          dirty = true;
          loadNext();
        };
        img.decode().then(done, () => (img.complete && img.naturalWidth ? done() : loadNext()));
      };
      for (let k = 0; k < 6; k++) loadNext();
    };

    const nearestLoaded = (i: number) => {
      if (images[i]) return images[i];
      for (let d = 1; d < FRAME_COUNT; d++) {
        if (images[i - d]) return images[i - d];
        if (images[i + d]) return images[i + d];
      }
      return null;
    };

    // Canvas sizing
    let W = 0;
    let H = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(cv.clientWidth * dpr));
      H = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== W || cv.height !== H) {
        cv.width = W;
        cv.height = H;
      }
      ctx.imageSmoothingQuality = 'high';
      const want = pickSet();
      if (want !== set) {
        set = want;
        loadSet();
      }
      dirty = true;
    };

    const cover = (img: HTMLImageElement) => {
      const meta = SETS[set];
      const s = Math.max(W / meta.w, H / meta.h);
      const dw = meta.w * s;
      const dh = meta.h * s;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) * meta.focusY, dw, dh);
    };

    const draw = () => {
      const base = Math.min(FRAME_COUNT - 1, Math.floor(current));
      const frac = current - base;
      const a = nearestLoaded(base);
      if (!a) return;
      ctx.globalAlpha = 1;
      cover(a);
      const b = frac > 0.01 && base + 1 < FRAME_COUNT ? images[base + 1] : null;
      if (b) {
        ctx.globalAlpha = frac;
        cover(b);
        ctx.globalAlpha = 1;
      }
      drawn = current;
      dirty = false;

      // Viewfinder read-outs (no React re-render)
      const f = Math.round(current);
      if (f !== lastLabel) {
        lastLabel = f;
        if (timecode.current) timecode.current.textContent = `00:00:${pad(Math.floor(f / FPS))}:${pad(f % FPS)}`;
        if (counter.current) counter.current.textContent = `${String(f + 1).padStart(3, '0')} / ${FRAME_COUNT}`;
      }
    };

    let raf = 0;
    const tick = () => {
      if (!alive) return;
      const diff = target - current;
      // Lenis already smooths the scroll; this light lerp only bridges the 24fps gaps
      current = Math.abs(diff) < 0.001 ? target : current + diff * 0.22;
      if (dirty || current !== drawn) draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    loadSet();
    raf = requestAnimationFrame(tick);
    const ro = new ResizeObserver(resize);
    ro.observe(cv);

    let gctx: gsap.Context | null = null;
    if (!reduce) {
      gctx = gsap.context(() => {
        // One pinned trigger drives both the frames (own lerp) and the text (scrubbed timeline)
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 0.5,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              target = self.progress * (FRAME_COUNT - 1);
            },
          },
        });

        gsap.set('.hv-end-line', { yPercent: 110 });
        const captionIn = (t: string) =>
          gsap.fromTo(t, { opacity: 0, y: 50, filter: 'blur(10px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', ease: 'power2.out', duration: 0.12 });
        const captionOut = (t: string) => gsap.to(t, { opacity: 0, y: -40, filter: 'blur(10px)', ease: 'power2.in', duration: 0.08 });
        tl.to(
          '.hv-title',
          {
            scale: 1.18,
            letterSpacing: '0.06em',
            opacity: 0,
            filter: 'blur(14px)',
            duration: 0.2,
          },
          0.02,
        )
          .to('.hv-intro', { autoAlpha: 0, y: 30, duration: 0.1 }, 0.02)
          .fromTo('.hv-shade', { opacity: 1 }, { opacity: 0.55, duration: 0.25 }, 0)
          .add(captionIn('.hv-mid'), 0.16)
          .add(captionOut('.hv-mid'), 0.42)
          .add(captionIn('.hv-mid2'), 0.5)
          .add(captionOut('.hv-mid2'), 0.74)
          .fromTo('.hv-end-shade', { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.8)
          .fromTo('.hv-end-line', { yPercent: 110 }, { yPercent: 0, ease: 'power3.out', stagger: 0.03, duration: 0.12 }, 0.84)
          .fromTo('.hv-end-fade', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, ease: 'power2.out', stagger: 0.03, duration: 0.1 }, 0.87)
          .to({}, { duration: 0.05 }, 0.95)
          .fromTo('.hv-vf', { scale: 1 }, { scale: 0.97, duration: 1 }, 0)
          .to('.hv-progress', { scaleX: 1, duration: 1 }, 0);
        // Stepped wheel control: one gesture = one smooth glide to the next stop
        const st = tl.scrollTrigger!;
        let gliding = false;
        let cooldownUntil = 0;
        setScrollInterceptor(({ deltaY, event }) => {
          if (event.type !== 'wheel') return true; // touch keeps native momentum
          const lenis = getLenis();
          if (!lenis || Math.abs(deltaY) < 1) return true;
          const y = lenis.targetScroll;
          const len = st.end - st.start;
          const down = deltaY > 0;
          // Only take over inside the hero range
          if (down ? y >= st.end - 2 || y < st.start - 2 : y <= st.start + 2 || y > st.end + 2) return true;
          if (event.cancelable) event.preventDefault();
          if (gliding || performance.now() < cooldownUntil) return false;
          const p = (y - st.start) / len;
          const stop = down ? STOPS.find((s) => s > p + 0.02) : [...STOPS].reverse().find((s) => s < p - 0.02);
          if (stop === undefined) return true;
          gliding = true;
          lenis.scrollTo(st.start + stop * len, {
            duration: GLIDE,
            easing: easeInOut,
            lock: true,
            force: true,
            onComplete: () => {
              gliding = false;
              cooldownUntil = performance.now() + 420; // swallow trackpad inertia tail
            },
          });
          return false;
        });
      }, el);
    }

    return () => {
      setScrollInterceptor(null);
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      gctx?.revert();
    };
  }, []);

  // Entrance once the intro loader has finished
  useLayoutEffect(() => {
    if (!ready || reducedMotion() || !root.current) return;
    const c = gsap.context(() => {
      gsap
        .timeline()
        .from('.hv-canvas', { scale: 1.12, duration: 1.8, ease: 'power3.out' })
        .from(
          '.hv-char',
          {
            yPercent: 120,
            opacity: 0,
            filter: 'blur(12px)',
            rotate: 6,
            stagger: 0.05,
            duration: 1.2,
            ease: 'power4.out',
          },
          0.1,
        )
        .from(
          '.vf-corner',
          {
            opacity: 0,
            scale: 1.6,
            stagger: 0.06,
            duration: 0.8,
            ease: 'power3.out',
          },
          0.3,
        )
        .from(
          '.hv-pop',
          {
            opacity: 0,
            y: 20,
            stagger: 0.08,
            duration: 0.7,
            ease: 'power2.out',
          },
          0.6,
        );
    }, root);
    return () => c.revert();
  }, [ready]);

  const chars = (w: string) =>
    w.split('').map((c, i) => (
      <span key={i} className="hv-char inline-block">
        {c}
      </span>
    ));

  return (
    <section ref={root} className="relative h-[100svh] overflow-hidden bg-cocoa-900" aria-labelledby="hero-title">
      {/* Video canvas */}
      <canvas
        ref={canvas}
        role="img"
        aria-label="Our photographer framing a smiling baby in a fruit-filled bathtub at The Little Bud Photography studio"
        className="hv-canvas absolute inset-0 block h-full w-full"
        data-cursor="Scroll"
      />

      {/* Legibility shades */}
      <div
        aria-hidden
        className="hv-shade pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(35,25,21,.05)_0%,rgba(35,25,21,.45)_100%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cocoa-900/50 to-transparent" />
      <div
        aria-hidden
        className="hv-end-shade pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-900/80 via-cocoa-900/20 to-transparent opacity-0 sm:bg-gradient-to-r sm:from-cocoa-900/75 sm:via-cocoa-900/25"
      />

      {/* Viewfinder frame */}
      <div aria-hidden className="hv-vf pointer-events-none absolute inset-x-4 bottom-4 top-20 z-10 sm:inset-x-8 sm:bottom-8 sm:top-24">
        <span className="vf-corner left-0 top-0 rounded-tl-xl border-l-2 border-t-2" />
        <span className="vf-corner right-0 top-0 rounded-tr-xl border-r-2 border-t-2" />
        <span className="vf-corner bottom-0 left-0 rounded-bl-xl border-b-2 border-l-2" />
        <span className="vf-corner bottom-0 right-0 rounded-br-xl border-b-2 border-r-2" />
        <div className="hv-pop absolute left-5 top-4 flex items-center gap-2 font-sans text-[11px] font-extrabold uppercase tracking-[.2em] text-white/90">
          <span className="vf-blink h-2 w-2 rounded-full bg-[#ff4d4d] shadow-[0_0_10px_#ff4d4d]" /> Rec
          <span ref={timecode} className="ml-2 hidden font-mono tracking-normal text-white/75 sm:inline">
            00:00:00:00
          </span>
        </div>
        <div className="hv-pop absolute right-5 top-4 font-mono text-[11px] text-white/75">
          <span ref={counter}>001 / {FRAME_COUNT}</span>
        </div>
        <div className="hv-pop absolute bottom-4 left-5 hidden font-mono text-[11px] text-white/70 sm:block">ISO 200 · f/2.8 · 1/250</div>
        {/* centre focus mark */}
        <div className="hv-intro absolute left-1/2 top-1/2 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 sm:block">
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/50" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/50" />
        </div>
      </div>

      {/* Title inside the picture */}
      <div className="pointer-events-none absolute inset-x-0 top-[17svh] z-20 text-center sm:top-1/2 sm:-translate-y-[58%]">
        <div className="hv-title">
          <p className="hv-pop hero-title-glow font-hand text-2xl text-butter-100 sm:text-3xl">newborn &amp; baby photography · {SITE.city}</p>
          <h1 id="hero-title" className="hero-title-glow mt-1 font-display font-light leading-[0.82] tracking-[-0.04em] text-white">
            <span className="sr-only">The Little Bud Photography — newborn and baby photographer in {SITE.city}</span>
            <span aria-hidden className="line-mask block text-[clamp(4.6rem,22vw,16rem)]">
              {chars('little')}
            </span>
            <span
              aria-hidden
              className="line-mask -mt-[0.06em] block text-[clamp(4.6rem,22vw,16rem)] italic text-blush-200 [font-variation-settings:'SOFT'_100,'WONK'_1]"
            >
              {chars('bud')}
            </span>
          </h1>
        </div>
      </div>

      {/* Middle caption */}
      <div className="hv-mid pointer-events-none absolute inset-x-0 bottom-[16svh] z-20 px-8 text-center opacity-0 sm:bottom-[14svh] sm:left-[7vw] sm:right-auto sm:max-w-xl sm:px-0 sm:text-left">
        <p className="hero-title-glow font-hand text-3xl text-butter-100">behind every frame</p>
        <p className="hero-title-glow mt-1 font-display text-4xl font-light leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">
          patience, warmth <em className="text-blush-200">&amp; a lot of love.</em>
        </p>
      </div>

      {/* Second caption */}
      <div className="hv-mid2 pointer-events-none absolute inset-x-0 bottom-[16svh] z-20 px-8 text-center opacity-0 sm:bottom-[14svh] sm:left-auto sm:right-[7vw] sm:max-w-xl sm:px-0 sm:text-right">
        <p className="hero-title-glow font-hand text-3xl text-butter-100">gentle &amp; baby-led</p>
        <p className="hero-title-glow mt-1 font-display text-4xl font-light leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">
          every smile, <em className="text-blush-200">at their own pace.</em>
        </p>
      </div>

      {/* End caption */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-7 pb-20 text-center sm:bottom-[12svh] sm:left-[7vw] sm:right-auto sm:max-w-2xl sm:px-0 sm:pb-0 sm:text-left">
        <p className="hv-end-fade invisible font-hand text-3xl text-butter-100 opacity-0">every tiny moment, forever</p>
        <h2 className="mt-1 font-display text-[clamp(2.6rem,6.5vw,6rem)] font-light leading-[0.95] tracking-[-0.035em] text-white">
          <span className="line-mask block">
            <span className="hv-end-line block">Celebrating childhood</span>
          </span>
          <span className="line-mask block">
            <em className="hv-end-line block text-blush-200">in photographs.</em>
          </span>
        </h2>
        <div className="hv-end-fade invisible mt-7 flex justify-center gap-2 opacity-0 sm:justify-start sm:gap-3">
          <a href={waLink()} target="_blank" rel="noopener" className="btn-primary !px-6 !py-3">
            <WhatsAppIcon className="h-4 w-4" /> Book a shoot
          </a>
          <Link to="/catalogue" className="btn-ghost group !bg-white/90 !px-6 !py-3">
            Catalogue <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Opening chrome */}
      <div className="hv-intro absolute inset-x-0 bottom-0 z-30 pb-10 sm:pb-14">
        <div className="flex flex-col items-center gap-5">
          <div className="hv-pop flex gap-2 sm:gap-3">
            <a href={waLink()} target="_blank" rel="noopener" className="btn-primary !px-6 !py-3">
              <WhatsAppIcon className="h-4 w-4" /> Book a shoot
            </a>
            <Link to="/catalogue" className="btn-ghost !bg-white/90 !px-6 !py-3">
              Catalogue
            </Link>
          </div>
          <span className="hv-pop flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[.3em] text-white/85">
            Scroll to play <ArrowDown className="h-4 w-4 animate-bounce" />
          </span>
        </div>
      </div>

      {/* Playback progress */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/10">
        <div className="hv-progress h-full origin-left scale-x-0 bg-blush-400" />
      </div>
    </section>
  );
}

export default HeroVideo;
