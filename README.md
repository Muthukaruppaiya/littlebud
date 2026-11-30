# The Little Bud Photography — Website

Website for **The Little Bud by Chandini Ramesh**, a newborn and baby photographer in Theni, Tamil Nadu.
Built with React 19, TypeScript, Tailwind CSS and Vite. Motion: GSAP ScrollTrigger + Lenis smooth scrolling.

- Instagram: https://www.instagram.com/thelittlebudphotography/
- WhatsApp catalogue (packages & prices): https://wa.me/c/918248638762

## Pages

| Route | What it does |
|---|---|
| `/` | Intro loader, scroll-scrubbed video hero (plays frame by frame as you scroll), scroll-lit text, velocity marquee, pinned side-scrolling gallery, catalogue list with hover previews, stacking session cards, journey, reviews, FAQ |
| `/sessions` | All five sessions (Newborn, Maternity, Milestones, Cake Smash, Family) with a sticky scroll-spy nav, what's included, tips and FAQ |
| `/catalogue` | The 9 WhatsApp-catalogue collections (Newborn, 100 Days, Sitter, Cake Smash, Bean Bag, Bathtub, Portraits, Lifestyle, Props) in a bento grid, each with a WhatsApp enquiry |
| `/gallery` | Filterable masonry gallery (`?cat=newborn`, etc.) with a fullscreen lightbox that supports swipe and keyboard |
| `/planner` | **Baby Photoshoot Planner**: enter a due date or birth date to get the ideal window for each session, reserve on WhatsApp, or export all dates to a calendar (.ics) |
| `/about` | Photographer story, newborn safety practices, service areas |
| `/contact` | Booking form that builds a ready-to-send WhatsApp message (no backend needed), plus a map and contact links |

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## Editing content (everything lives in `src/data/`)

| File | Contents |
|---|---|
| `site.ts` | Name, phone, WhatsApp, Instagram, address, hours, service areas, **domain** |
| `photos.ts` | Gallery photos and categories (real studio photos in `public/photos/`) |
| `catalogue.ts` | WhatsApp catalogue collections; add `image` to replace an illustrated tile with a photo |
| `sessions.ts` | Session descriptions, ideal ages, durations, inclusions |
| `content.ts` | Testimonials, FAQs, process steps, promises |

### Adding the studio's photos
1. Put the images in `public/photos/` (JPG or WebP, about 1600px on the long edge, under ~400 KB each).
2. In `src/data/photos.ts`, set `src: '/photos/your-file.jpg'` and write a real, descriptive `alt` (this helps SEO).
3. Sessions and catalogue items without a photo (Maternity, Cake Smash, Bean Bag, Bathtub) show an illustrated pastel tile until an `image` is added.

### Hero video
The home hero plays `public/video/*.mp4` frame by frame as you scroll, drawn on a canvas from pre-extracted WebP stills:
- `public/hero-frames/m/`: portrait frames for phones (1080×1920 recommended)
- `public/hero-frames/d/`: landscape frames for desktop (1920×1080 recommended). Each has a sharp centre and soft blurred edges, because the source clip is portrait.

On desktop, each mouse-wheel or trackpad scroll glides smoothly to the next stop (`STOP_FRAMES` and `GLIDE` in `HeroVideo.tsx`): three scrolls play the whole clip and the fourth moves on to the page. Phones use normal touch scrolling over a shorter distance.

The Sessions section below it works the same way: the section pins, and each scroll (or one swipe on phones) slides the next session card up over the last. Both use `addStepScroll` in `src/lib/smooth.ts`.

To swap in a new clip, re-extract both sets and update `FRAME_COUNT` and `STOP_FRAMES` (pick sharp frames, not motion-blurred ones) in `src/components/home/HeroVideo.tsx`. Frames of any size work without code changes:

```bash
ffmpeg -i clip.mp4 -an -vf "scale=1080:1920:flags=lanczos" -c:v libwebp -quality 88 -compression_level 6 public/hero-frames/m/f%03d.webp
ffmpeg -i clip.mp4 -an -filter_complex "[0:v]split[a][b];[a]scale=1920:-2:flags=lanczos,crop=1920:1080:0:961,boxblur=36:2[bg];[b]scale=1248:-2:flags=lanczos,crop=1248:1080:0:386,format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*clip(min(X,W-1-X)/204,0,1)'[fg];[bg][fg]overlay=336:0,format=yuv420p" -c:v libwebp -quality 88 -compression_level 6 public/hero-frames/d/f%03d.webp
```

The Instagram strip on the home page plays this `.mp4` in its first card (loaded only when that card scrolls into view), so keep it in `public/video/`. Add your own Reels in `public/reels/` and list them in `src/data/reels.ts`.

## Before launch: checklist
- [ ] Add photos for Maternity, Cake Smash, Bean Bag and Bathtub (`src/data/sessions.ts`, `src/data/catalogue.ts`), and a portrait of Chandini for the About page.
- [ ] Replace the **sample testimonials** in `src/data/content.ts`. While `sample: true` is set, a "sample — replace" chip appears on the site.
- [ ] Confirm session durations and inclusions in `src/data/sessions.ts`, and the service-area towns in `site.ts`.
- [ ] Add the studio street address and hours in `site.ts`.
- [ ] Set the real domain in `site.ts` (`url`), `index.html` (JSON-LD), `public/robots.txt` and `public/sitemap.xml`. These currently use `thelittlebudphotography.in` as a placeholder.
- [ ] Submit the sitemap in Google Search Console, and link the site from the Google Business Profile and the Instagram bio.

## SEO included
- Per-page title, description, canonical URL and Open Graph/Twitter tags (`src/components/Seo.tsx`)
- JSON-LD: LocalBusiness, Person, Service (one per session), FAQPage, BreadcrumbList, ImageGallery
- `robots.txt`, `sitemap.xml`, `site.webmanifest`, and a 1200×630 social share image (`public/og-image.jpg`)
- Local keywords (Theni, Madurai, Bodinayakanur, …), semantic headings, alt text, lazy-loaded responsive images, and code-split pages

## Deploying
SPA rewrite configs are included for each common host:
- **Vercel**: `vercel.json`
- **Netlify**: `public/_redirects`
- **cPanel / Apache**: `public/.htaccess`

Upload the contents of `dist/` after `npm run build`.
